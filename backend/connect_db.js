import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import "dotenv/config";
import userRoutes from "./routes/userRoutes.js";
import walletRoutes from "./routes/walletRoutes.js";
import clientRoutes from "./routes/clientRoutes.js";
import productRoutes from "./routes/productRoutes.js";
import adminRouter from "./routes/admin.js";

const app = express();

app.use(cors({
  origin: [
    "http://localhost:3000",
    "http://localhost:3001",
    "http://localhost:5173",
    "http://127.0.0.1:3000",
    "http://127.0.0.1:3001",
  ],
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization", "x-token"],
}));

app.use(express.json());

const mongoUri = process.env.MONGODB_URI;
if (!mongoUri) {
  throw new Error("Falta MONGODB_URI. Copia backend/.env.example como backend/.env y configura la conexión.");
}

mongoose.connect(mongoUri)
  .then(() => console.log("Conectado a MongoDB"))
  .catch((error) => console.error("Error de conexión a MongoDB:", error));

app.use("/admin", adminRouter);
app.use("/users", userRoutes);
app.use("/wallets", walletRoutes);
app.use("/clients", clientRoutes);
app.use("/products", productRoutes);

app.get("/api/health", (_request, response) => {
  response.json({
    status: "OK",
    message: "Backend disponible",
    timestamp: new Date().toISOString(),
  });
});

export default app;
