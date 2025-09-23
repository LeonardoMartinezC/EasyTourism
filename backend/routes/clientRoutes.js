import express from "express";
import { Client } from "../models/Client.js";

const router = express.Router();

// GET por walletID populate
router.get("/", async (req, res) => {
    try {
        const clients = await Client.find().populate({
            path: "walletId",
            populate: { path: "userId"}
        });
        res.status(200).json(clients);
    } catch (error) {
        console.error("Error al obtener clientes:", error);
        res.status(500).json({ error: "Error al obtener clientes" });
    }
});

// POST crear cliente
router.post("/", async (req, res) => {
  try {
    const newClient = new Client(req.body);
    const savedClient = await newClient.save();
    res.status(201).json(savedClient);
  } catch (error) {
    res.status(500).json({ error: "Error al crear cliente" });
  }
});

// PUT actualizar cliente por id
router.put("/:id", async (req, res) => {
  try {
    const updatedClient = await Client.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updatedClient) return res.status(404).json({ error: "Cliente no encontrado" });
    res.status(200).json(updatedClient);
  } catch (error) {
    res.status(500).json({ error: "Error al actualizar cliente" });
  }
});

// DELETE eliminar cliente por id
router.delete("/:id", async (req, res) => {
  try {
    const deletedClient = await Client.findByIdAndDelete(req.params.id);
    if (!deletedClient) return res.status(404).json({ error: "Cliente no encontrado" });
    res.status(200).json({ message: "Cliente eliminado correctamente" });
  } catch (error) {
    res.status(500).json({ error: "Error al eliminar cliente" });
  }
});

// DELETE todos los clients
router.delete("/", async (req, res) => {
  try {
    const result = await Client.deleteMany({});
    res.status(200).json({ message: `Se eliminaron ${result.deletedCount} clientes` });
  } catch (error) {
    res.status(500).json({ error: "Error al eliminar todos los clientes" });
  }
});

export default router;