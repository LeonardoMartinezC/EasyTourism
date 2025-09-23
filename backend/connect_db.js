import express from "express";
import mongoose from "mongoose";
import userRoutes from "./routes/userRoutes.js";
import walletRoutes from "./routes/walletRoutes.js";
import clientRoutes from "./routes/clientRoutes.js";

const app = express();

app.use(express.json());

// Conexión a MongoDB
mongoose.connect("mongodb://localhost:27017/miBaseDeDatos")
    .then(() => console.log("✅ Conectado a MongoDB"))
    .catch(err => console.error("❌ Error de conexión:", err));

// Rutas
app.use("/users", userRoutes);
app.use("/wallets", walletRoutes);
app.use("/clients", clientRoutes);

export default app;