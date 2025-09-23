import express from "express";
import { Product } from "../models/Product.js";

const router = express.Router();

// GET de todos los productos
router.get("/", async (req, res) => {
    try {
        const products = await Product.find().populate('userId', '-password');
        res.status(200).json(products);
    } catch (error) {
        console.error("Error al obtener productos:", error);
        res.status(500).json({ error: "Error al obtener productos" });
    }
});

// GET products by userId
router.get("/product/:userId", async (req, res) => {
  try {
    // 🆕 Convierte el string del ID a un ObjectId de Mongoose
    const userIdAsObjectId = new mongoose.Types.ObjectId(req.params.userId);

    // ✅ Realiza la búsqueda usando el ObjectId
    const products = await Product.find({ userId: userIdAsObjectId });

    if (products.length === 0) {
      return res.status(404).json({ error: "No se encontraron productos para este usuario" });
    }

    res.status(200).json(products);
  } catch (error) {
    console.error("Error al buscar productos por userId:", error);
    res.status(500).json({ error: "Error al buscar productos por userId" });
  }
});

// POST crear producto
router.post("/", async (req, res) => {
  try {
    // 🆕 Convierte el string del ID del body a un ObjectId de Mongoose
    req.body.userId = new mongoose.Types.ObjectId(req.body.userId);

    const newProduct = new Product(req.body);
    const savedProduct = await newProduct.save();
    res.status(201).json(savedProduct);
  } catch (error) {
    res.status(500).json({ error: "Error al crear producto" });
  }
});

// PUT actualizar producto por id
router.put("/:id", async (req, res) => {
  try {
    const updatedProduct = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updatedProduct) return res.status(404).json({ error: "Producto no encontrado" });
    res.status(200).json(updatedProduct);
  } catch (error) {
    res.status(500).json({ error: "Error al actualizar producto" });
  }
});

// DELETE eliminar producto por id
router.delete("/:id", async (req, res) => {
  try {
    const deletedProduct = await Product.findByIdAndDelete(req.params.id);
    if (!deletedProduct) return res.status(404).json({ error: "Producto no encontrado" });
    res.status(200).json({ message: "Producto eliminado correctamente" });
  } catch (error) {
    res.status(500).json({ error: "Error al eliminar producto" });
  }
});

export default router;