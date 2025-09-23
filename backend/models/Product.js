import mongoose from "mongoose";

const ProductSchema = new mongoose.Schema({
    id: {
        type: Number,
        required: false
    },
    userId: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'User',
        required: true
    },
    price: {
        type: Number,
        required: true
    },
    description: {
        type: String,
        required: false
    },
    qr: {
        type: String,
        required: false
    }
}, {
    timestamps: true // createdAt y updatedAt automáticos
});

// ✅ Índice para búsquedas rápidas por usuario
ProductSchema.index({ userId: 1 });

export const Product = mongoose.model("Product", ProductSchema);