import {
    createAuthenticatedClient,
    OpenPaymentsClientError,
    isFinalizedGrant,
} from "@interledger/open-payments";
import Readline from "readline";
import open from "open";
/**
 * Ejecuta un pago completo entre dos wallets usando Interledger
 * @param {Object} params - Parámetros de configuración
 * @param {string} params.value - Monto del pago (como string)
 * @param {string} params.privateKey - Clave privada para la autenticación
 * @param {string} params.keyId - ID de la clave
 * @param {string} params.clientWalletUrl - URL del wallet cliente (para autenticación)
 * @param {string} params.sendingWalletUrl - URL del wallet que envía el pago
 * @param {string} params.receivingWalletUrl - URL del wallet que recibe el pago
 * @returns {Promise<Object>} - Resultado del pago creado
 */
async function executeInterledgerPayment({
    value,
    privateKey,
    keyId,
    clientWalletUrl,
    sendingWalletUrl,
    receivingWalletUrl
}) {
    try {
        // Crear cliente autenticado
        const client = await createAuthenticatedClient({
            walletAddressUrl: clientWalletUrl,
            privateKey: privateKey,
            keyId: keyId
        });

        // Obtener direcciones de wallet
        const sendingWalletAddress = await client.walletAddress.get({
            url: sendingWalletUrl,
        });
        
        const receivingWalletAddress = await client.walletAddress.get({
            url: receivingWalletUrl,
        });

        console.log(
            "Got wallet addresses. We will set up a payment between the sending and the receiving wallet address",
            { receivingWalletAddress, sendingWalletAddress }
        );

        // Solicitar grant para incoming payment
        const incomingPaymentGrant = await client.grant.request(
            {
                url: receivingWalletAddress.authServer,
            }, 
            {
                access_token: {
                    access: [
                        {
                            type: "incoming-payment",
                            actions: ["create"],
                        }
                    ]
                }
            }
        );

        if (!isFinalizedGrant(incomingPaymentGrant)) {
            throw new Error(
                `The incoming payment grant should be finalized, but it is not. Please check the auth server at ${receivingWalletAddress.authServer}`
            );
        }

        console.log("Got incoming payment grant", { incomingPaymentGrant });

        // Crear incoming payment
        const incomingPayment = await client.incomingPayment.create(
            {
                url: receivingWalletAddress.resourceServer,
                accessToken: incomingPaymentGrant.access_token.value,
            },
            {
                walletAddress: receivingWalletAddress.id,
                incomingAmount: {
                    assetCode: receivingWalletAddress.assetCode,
                    assetScale: receivingWalletAddress.assetScale,
                    value: value,
                }, 
            }
        );

        console.log("Created incoming payment", { incomingPayment });

        // Solicitar grant para quote
        const quoteGrant = await client.grant.request(
            {
                url: receivingWalletAddress.authServer,
            },
            {
                access_token: {
                    access: [
                        {
                            type: "quote",
                            actions: ["create"],
                        }
                    ]
                }
            }
        );

        if (!isFinalizedGrant(quoteGrant)) {
            throw new Error(
                `The quote grant should be finalized, but it is not. Please check the auth server at ${sendingWalletAddress.authServer}`
            );
        }

        console.log("Got quote grant", { quoteGrant });

        // Crear quote
        const quote = await client.quote.create(
            {
                url: receivingWalletAddress.resourceServer,
                accessToken: quoteGrant.access_token.value,
            }, 
            {
                walletAddress: sendingWalletAddress.id,
                receiver: incomingPayment.id,
                method: "ilp"
            }
        );

        console.log("Created quote", { quote });

        // Solicitar grant para outgoing payment
        const outgoingPaymentGrant = await client.grant.request(
            {
                url: sendingWalletAddress.authServer,
            },
            {
                access_token: {
                    access: [
                        {
                            type: "outgoing-payment",
                            actions: ["create"],
                            limits: {
                                debitAmount: quote.debitAmount
                            },
                            identifier: sendingWalletAddress.id
                        }
                    ]
                },
                interact: {
                    start: ["redirect"],
                },
            }
        );

        console.log("Got outgoing payment grant", { outgoingPaymentGrant });

        // Función auxiliar para pedir input del usuario
        function askUser(query) {
            const rl = Readline.createInterface({
                input: process.stdin,
                output: process.stdout,
            });
            return new Promise(resolve =>
                rl.question(query, ans => {
                    rl.close();
                    resolve(ans);
                })
            );
        }

        // Mostrar URL para aprobación del grant
        if (outgoingPaymentGrant.interact && outgoingPaymentGrant.interact.redirect) {
            console.log("\n¡Debes aprobar este grant para continuar el pago!");
            console.log("Abre la siguiente URL en tu navegador:");
            await open(outgoingPaymentGrant.interact.redirect);
            console.log("\nDespués de aceptar, vuelve a esta consola y presiona Enter...");
        }

        // Esperar confirmación del usuario
        await askUser("Presione enter para continuar con el pago saliente (debe aceptar el grant en la web)...");

        // Continuar con el grant finalizado
        const finalizedOutgoingPaymentGrant = await client.grant.continue({
            url: outgoingPaymentGrant.continue.uri,
            accessToken: outgoingPaymentGrant.continue.access_token.value,
        });

        if (!isFinalizedGrant(finalizedOutgoingPaymentGrant)) {
            throw new Error(
                `The outgoing payment grant should be finalized, but it is not. Please check the auth server at ${sendingWalletAddress.authServer}`
            );
        }

        // Crear el outgoing payment
        const outgoingPayment = await client.outgoingPayment.create(
            {
                url: sendingWalletAddress.resourceServer,
                accessToken: finalizedOutgoingPaymentGrant.access_token.value,
            },
            {
                walletAddress: sendingWalletAddress.id,
                quoteId: quote.id,
            }
        );

        console.log("Created outgoing payment", { outgoingPayment });

        return {
            success: true,
            outgoingPayment,
            incomingPayment,
            quote
        };

    } catch (error) {
        console.error("Error during payment execution:", error);
        return {
            success: false,
            error: error.message
        };
    }
}


// Exportar la función para uso en otros módulos
export { executeInterledgerPayment };