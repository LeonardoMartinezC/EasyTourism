import express from "express";
import { User } from "../models/User.js";

const router = express.Router();

// ENDPOINT DE LOGIN SIMPLIFICADO
router.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;

        // Validar campos
        if (!email || !password) {
            return res.status(400).json({ 
                success: false,
                error: "Email y contraseña son requeridos" 
            });
        }

        console.log("🔐 Intentando login para:", email);

        // Buscar usuario por email
        const user = await User.findOne({ email });
        
        if (!user) {
            console.log("❌ Usuario no encontrado");
            return res.status(401).json({ 
                success: false,
                error: "Credenciales inválidas" 
            });
        }

        // VERIFICACIÓN SIMPLE DE CONTRASEÑA (sin hash)
        // Comparación directa porque guardas la contraseña en texto plano
        if (user.password !== password) {
            console.log("❌ Contraseña incorrecta");
            return res.status(401).json({ 
                success: false,
                error: "Credenciales inválidas" 
            });
        }

        console.log("✅ Login exitoso para:", user.email);

        // Devolver datos del usuario (sin password)
        res.status(200).json({
            success: true,
            message: "Login exitoso",
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                buyer: user.buyer,
                seller: user.seller
            }
            // 🚫 No incluimos token por ahora
        });

    } catch (error) {
        console.error("💥 Error en login:", error);
        res.status(500).json({ 
            success: false,
            error: "Error interno del servidor" 
        });
    }
});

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

// GET encontrar usuario - detecta si es ID o email
router.get("/:identifier", async (req, res) => {
    try {
        const { identifier } = req.params;
        let user;
        
        // Si contiene @ es email, sino es ObjectId
        if (identifier.includes('@')) {
            console.log("📧 Buscando por email:", identifier);
            user = await User.findOne({ email: identifier });
        } else {
            console.log("🆔 Buscando por ID:", identifier);
            user = await User.findById(identifier).select("-password");
        }
        
        if (!user) return res.status(404).json({ error: "Usuario no encontrado" });
        res.status(200).json(user);
        
    } catch (error) {
        console.error("💥 Error:", error);
        res.status(500).json({ error: "Error al obtener el usuario" });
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
