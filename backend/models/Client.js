import mongoose from "mongoose";

const ClientSchema = new mongoose.Schema({
    id: Number,
    walletId: { type: mongoose.Schema.Types.ObjectId, ref: 'Wallet' },
    privateKey: String,
    keyId: String
});

export const Client = mongoose.model("Client", ClientSchema);