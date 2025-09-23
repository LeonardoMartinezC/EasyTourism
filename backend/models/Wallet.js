import mongoose from "mongoose";

const WalletSchema = new mongoose.Schema({
    userId: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'User',
        required: true
    },
    URL: {
        type: String,
        required: true
    },
    client: {
        type: Boolean,
        default: false
    },
    received: {
        type: Boolean,
        default: false
    },
    sending: {
        type: Boolean,
        default: false
    }
}, {
    timestamps: true // createdAt y updatedAt automáticos
});

// ✅ Índice para búsquedas rápidas por usuario
WalletSchema.index({ userId: 1 });

export const Wallet = mongoose.model("Wallet", WalletSchema);