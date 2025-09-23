// Importar la función
import { executeInterledgerPayment } from './pagar.js';

// Usar la función
const resultado = await executeInterledgerPayment({
    value: "97", // Monto que quieres enviar
    privateKey: "private_cliente.key",
    keyId: "df16d5e7-d5f5-4e11-9ab2-56df00346567",
    clientWalletUrl: "https://ilp.interledger-test.dev/jlflousd",
    sendingWalletUrl: "https://ilp.interledger-test.dev/522a2e4d", 
    receivingWalletUrl: "https://ilp.interledger-test.dev/jlflousd"
});

if (resultado.success) {
    console.log("¡Pago exitoso!");
    console.log("El vendedor recibio: ", resultado.outgoingPayment.receiveAmount.value * .01, resultado.outgoingPayment.receiveAmount.assetCode);
    console.log("El comprador pago: ", resultado.outgoingPayment.debitAmount.value * .01, resultado.outgoingPayment.debitAmount.assetCode);
} else {
    console.log("Error:", resultado.error);
}