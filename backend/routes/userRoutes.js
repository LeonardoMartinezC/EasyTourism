import express from "express";
import { User } from "../models/User.js";

const router = express.Router();

// GET todos los usuarios
router.get("/", async (req, res) => {
    try {
        const users = await User.find().select("-password");
        res.status(200).json(users);
    } catch (error) {
        console.error("Error al obtener los usuarios:", error);
        res.status(500).json({ error: "Error al obtener los usuarios" });
    }
});

// GET un usuario por ID
router.get("/:id", async (req, res) => {
    try {
        const user = await User.findById(req.params.id).select("-password");
        if (!user) return res.status(404).json({ error: "Usuario no encontrado" });

        res.status(200).json(user);
    } catch (error) {
        console.error("Error al obtener el usuario:", error);
        res.status(500).json({ error: "Error al obtener el usuario" });
    }
});

// GET por email
router.get("/:email", async(req, res) => {
    try {
        console.log("📧 Email recibido:", req.params.email);
        console.log("🔍 Buscando en la base de datos...");
        
        const user = await User.findOne({ email: req.params.email });
        
        console.log("👤 Usuario encontrado:", user);
        
        if (!user) {
            console.log("❌ Usuario no encontrado");
            return res.status(404).json({ error:"Usuario no encontrado" });
        }
        
        console.log("✅ Enviando respuesta exitosa");
        res.status(200).json(user);
        
    } catch (error) {
        console.error("💥 Error en el catch:", error);
        console.error("💥 Stack trace:", error.stack);
        res.status(500).json({ error: "Error al buscar usuario", details: error.message });
    }
});

// POST Crear
router.post("/", async (req, res) => {
  try {
    const newUser = new User(req.body);
    const savedUser = await newUser.save();
    res.status(201).json(savedUser);
  } catch (error) {
    res.status(500).json({ error: "Error al crear el usuario" });
  }
});

// PUT Actualizar por email
router.put("/:email", async (req, res) => {
  try {
    const updatedUser = await User.findOneAndUpdate(
      { email: req.params.email },
      req.body,
      { new: true } // <- devuelve el documento actualizado
    );
    if (!updatedUser)
      return res.status(404).json({ error: "Usuario no encontrado" });
    res.status(200).json(updatedUser);
  } catch (error) {
    res.status(500).json({ error: "Error al actualizar el usuario" });
  }
});

// DELETE Eliminar por email
router.delete("/:email", async (req, res) => {
  try {
    const deletedUser = await User.findOneAndDelete({ email: req.params.email });
    if (!deletedUser)
      return res.status(404).json({ error: "Usuario no encontrado" });
    res.status(200).json({ message: "Usuario eliminado correctamente" });
  } catch (error) {
    res.status(500).json({ error: "Error al eliminar el usuario" });
  }
});

// DELETE todos los users
router.delete("/", async (req, res) => {
  try {
    const result = await User.deleteMany({});
    res.status(200).json({ message: `Se eliminaron ${result.deletedCount} usuarios` });
  } catch (error) {
    res.status(500).json({ error: "Error al eliminar todos los usuarios" });
  }
});


export default router;
