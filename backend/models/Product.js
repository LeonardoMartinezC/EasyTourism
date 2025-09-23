import mongoose from "mongoose";

const ProductSchema = new mongoose.Schema({
    id: Number,
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    price: Number,
    description: String,
    qr: String
});

export const Product = mongoose.model("Product", ProductSchema);