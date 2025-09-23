import express from "express";
import mongoose from "mongoose";

const router = express.Router();

router.delete("/database", async (req, res) => {
  try {
    // ⚠️ Esto elimina TODOS los documentos de TODAS las colecciones
    const collections = Object.keys(mongoose.connection.collections);
    let deletedCount = 0;

    for (const collectionName of collections) {
      const collection = mongoose.connection.collections[collectionName];
      const result = await collection.deleteMany({});
      deletedCount += result.deletedCount;
    }

    res.status(200).json({ message: `Se eliminaron ${deletedCount} documentos de todas las colecciones` });
  } catch (error) {
    console.error("Error al eliminar toda la base de datos:", error);
    res.status(500).json({ error: "Error al eliminar toda la base de datos" });
  }
});

export default router;
