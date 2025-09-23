import mongoose from "mongoose";

const ClientSchema = new mongoose.Schema({
    walletId: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'Wallet',
        required: true
    },
    privateKey: {
        type: String,
        required: true
    },
    keyId: {
        type: String,
        required: true,
        unique: true // Si keyId debe ser único
    }
}, {
    timestamps: true
});

// Índice para búsquedas rápidas
ClientSchema.index({ walletId: 1 });

export const Client = mongoose.model("Client", ClientSchema);