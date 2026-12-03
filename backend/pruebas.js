// Importar la función
import { executeInterledgerPayment } from './pagar.js';
import 'dotenv/config';

// Usar la función
const resultado = await executeInterledgerPayment({
    value: "97", // Monto que quieres enviar
    privateKey: process.env.OPEN_PAYMENTS_PRIVATE_KEY_PATH,
    keyId: process.env.OPEN_PAYMENTS_KEY_ID,
    clientWalletUrl: process.env.OPEN_PAYMENTS_CLIENT_WALLET_URL,
    sendingWalletUrl: process.env.OPEN_PAYMENTS_SENDING_WALLET_URL,
    receivingWalletUrl: process.env.OPEN_PAYMENTS_RECEIVING_WALLET_URL
});

if (resultado.success) {
    console.log("¡Pago exitoso!");
    console.log("El vendedor recibio: ", resultado.outgoingPayment.receiveAmount.value * .01, resultado.outgoingPayment.receiveAmount.assetCode);
    console.log("El comprador pago: ", resultado.outgoingPayment.debitAmount.value * .01, resultado.outgoingPayment.debitAmount.assetCode);
} else {
    console.log("Error:", resultado.error);
}
