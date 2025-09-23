// models/Product.js (versión mejorada)
import mongoose from "mongoose";

const ProductSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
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
    currency: {
        type: String,
        default: 'USD'
    },
    description: {
        type: String,
        required: false
    },
    qrGenerated: {
        type: Boolean,
        default: false
    }
}, {
    timestamps: true
});

ProductSchema.index({ userId: 1 });

export const Product = mongoose.model("Product", ProductSchema);