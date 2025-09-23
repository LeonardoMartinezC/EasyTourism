import express from "express";
import { Client } from "../models/Client.js";

const router = express.Router();

router.get("/", async (req, res) => {
    try {
        const clients = await Client.find().populate({
            path: "walletId",
            populate: { path: "userId", select: "-password" }
        });
        res.status(200).json(clients);
    } catch (error) {
        console.error("Error al obtener clientes:", error);
        res.status(500).json({ error: "Error al obtener clientes" });
    }
});

router.get("/:id", async (req, res) => {
    try {
        const client = await Client.findById(req.params.id).select();
        if (!client) return res.status(404).json({ error: "Wallet no encontrada" });

        res.status(200).json(client);
    } catch (error) {
        
    }
}) 

export default router;