import express from "express";
import { Wallet } from "../models/Wallet.js";

const router = express.Router();

// GET wallets con misma userId
router.get("/", async (req, res) => {
    try {
        const wallets = await Wallet.find().populate("userId");
        res.status(200).json(wallets);
    } catch (error) {
        console.error("Error al obtener wallets:", error);
        res.status(500).json({ error: "Error al obtener wallets" });
    }
});

// GET wallets by userId
router.get("/user/:userId", async (req, res) => {
  try {
    const wallets = await Wallet.find({ userId: req.params.userId }).populate("userId");
    if (!wallets.length) return res.status(404).json({ error: "No se encontraron wallets para este usuario" });
    res.status(200).json(wallets);
  } catch (error) {
    res.status(500).json({ error: "Error al buscar wallets por userId" });
  }
});

// POST crear wallet
router.post("/", async (req, res) => {
  try {
    const newWallet = new Wallet(req.body);
    const savedWallet = await newWallet.save();
    res.status(201).json(savedWallet);
  } catch (error) {
    res.status(500).json({ error: "Error al crear wallet" });
  }
});

// PUT actualizar wallet por id
router.put("/:id", async (req, res) => {
  try {
    const updatedWallet = await Wallet.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updatedWallet) return res.status(404).json({ error: "Wallet no encontrada" });
    res.status(200).json(updatedWallet);
  } catch (error) {
    res.status(500).json({ error: "Error al actualizar wallet" });
  }
});

// DELETE eliminar wallet por id
router.delete("/:id", async (req, res) => {
  try {
    const deletedWallet = await Wallet.findByIdAndDelete(req.params.id);
    if (!deletedWallet) return res.status(404).json({ error: "Wallet no encontrada" });
    res.status(200).json({ message: "Wallet eliminada correctamente" });
  } catch (error) {
    res.status(500).json({ error: "Error al eliminar wallet" });
  }
});

// DELETE todas las wallets
router.delete("/", async (req, res) => {
  try {
    const result = await Wallet.deleteMany({});
    res.status(200).json({ message: `Se eliminaron ${result.deletedCount} wallets` });
  } catch (error) {
    res.status(500).json({ error: "Error al eliminar todas las wallets" });
  }
});


export default router;
