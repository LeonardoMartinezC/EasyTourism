import mongoose from "mongoose";

const WalletSchema = new mongoose.Schema({
    id: Number,
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    URL: String,
    client: Boolean,
    received: Boolean,
    sending: Boolean
});

export const Wallet = mongoose.model("Wallet", WalletSchema);