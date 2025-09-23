import express from "express";
import mongoose from "mongoose";
import cors from "cors"; // ← Importar CORS
import userRoutes from "./routes/userRoutes.js";
import walletRoutes from "./routes/walletRoutes.js";
import clientRoutes from "./routes/clientRoutes.js";
import productRoutes from "./routes/productRoutes.js";
import adminRouter from "./routes/admin.js";

const app = express();

// Configuración de CORS (AGREGAR ESTO)
app.use(cors({
  origin: [
    'http://localhost:3000',  // Backend (si tienes frontend en otro puerto)
    'http://localhost:3001',  // React dev server común
    'http://localhost:5173',  // Vite dev server
    'http://127.0.0.1:3000',
    'http://127.0.0.1:3001'
  ],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'x-token']
}));

// Middleware para parsing JSON (ya lo tienes)
app.use(express.json());

// Conexión a MongoDB (ya lo tienes)
mongoose.connect("mongodb+srv://easytourismdb:5HONLyQlIEyerG19@cluster0.kpevddz.mongodb.net/")
    .then(() => console.log("✅ Conectado a MongoDB"))
    .catch(err => console.error("❌ Error de conexión:", err));

// Rutas (ya las tienes)
app.use("/admin", adminRouter);
app.use("/users", userRoutes);
app.use("/wallets", walletRoutes);
app.use("/clients", clientRoutes);
app.use("/products", productRoutes);

// Ruta de prueba para verificar CORS (AGREGAR ESTA RUTA DE PRUEBA)
app.get("/api/health", (req, res) => {
  res.json({ 
    status: "OK", 
    message: "Backend con CORS funcionando",
    timestamp: new Date().toISOString()
  });
});

export default app;