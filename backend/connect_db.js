import express from "express";
import mongoose from "mongoose";
import userRoutes from "./routes/userRoutes.js";
import walletRoutes from "./routes/walletRoutes.js";
import clientRoutes from "./routes/clientRoutes.js";
import productRoutes from "./routes/productRoutes.js";
import adminRouter from "./routes/admin.js"

const app = express();

app.use(express.json());

// Conexión a MongoDB
mongoose.connect("mongodb+srv://easytourismdb:5HONLyQlIEyerG19@cluster0.kpevddz.mongodb.net/")
    .then(() => console.log("✅ Conectado a MongoDB"))
    .catch(err => console.error("❌ Error de conexión:", err));

// Rutas
app.use("/admin", adminRouter);

app.use("/users", userRoutes);
app.use("/wallets", walletRoutes);
app.use("/clients", clientRoutes);
app.use("/products", productRoutes);

export default app;