import express from "express";
import { Wallet } from "../models/Wallet.js";

const router = express.Router();

router.get("/", async (req, res) => {
    try {
        const wallets = await Wallet.find().populate("userId", "-password");
        res.status(200).json(wallets);
    } catch (error) {
        console.error("Error al obtener wallets:", error);
        res.status(500).json({ error: "Error al obtener wallets" });
    }
});

export default router;
