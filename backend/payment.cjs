// payment.cjs

const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');

// Importa las funciones que has creado en pagar.js
const { executeInterledgerPayment, continueInterledgerPayment } = require('./pagar.js');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware para procesar JSON y habilitar CORS
app.use(bodyParser.json());
app.use(cors());

// ---
// Ruta 1: Inicia el proceso de pago y obtiene la URL de aprobación si es necesaria
// ---
app.post('/api/payment/start', async (req, res) => {
    try {
        const {
            value,
            privateKey,
            keyId,
            clientWalletUrl,
            sendingWalletUrl,
            receivingWalletUrl
        } = req.body;

        const response = await executeInterledgerPayment({
            value,
            privateKey,
            keyId,
            clientWalletUrl,
            sendingWalletUrl,
            receivingWalletUrl
        });

        // Asegúrate de que la respuesta tenga siempre una propiedad para la redirección o el éxito.
        if (response.redirectUrl) {
            // Devuelve un objeto claro para el frontend
            res.json({
                success: false, // Indica que aún no está completo
                requiresRedirect: true,
                redirectUrl: response.redirectUrl,
                continueUri: response.continueUri,
                continueAccessToken: response.continueAccessToken,
                quoteId: response.quoteId, // Asegúrate de que tu pagar.js devuelva este valor
                sendingWalletUrl: response.sendingWalletUrl // y este también
            });
        } else if (response.success) {
            // El pago se completó sin necesidad de redirección.
            res.json({ success: true, outgoingPayment: response.outgoingPayment });
        } else {
            // Si la función de pago falló por alguna razón
            res.status(400).json(response);
        }

    } catch (error) {
        console.error('Error en API de pago (start):', error);
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});
// ---
// Ruta 2: Continúa el proceso de pago después de que el usuario lo aprueba en su navegador
// ---
app.post('/api/payment/continue', async (req, res) => {
    try {
        const { continueUri, continueAccessToken, quoteId, sendingWalletUrl } = req.body;

        // Llama a la función que continúa el pago
        const resultado = await continueInterledgerPayment({
            continueUri,
            continueAccessToken,
            quoteId,
            sendingWalletUrl
        });
        
        // Devuelve el resultado del pago completado al frontend
        res.json(resultado);

    } catch (error) {
        console.error('Error en API de pago (continue):', error);
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

// Inicia el servidor para que se quede escuchando
app.listen(PORT, () => {
    console.log(`Servidor de API escuchando en el puerto ${PORT}`);
});