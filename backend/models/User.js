import mongoose from "mongoose";

const UserSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true,  // Evita emails duplicados
        lowercase: true // Normaliza el email
    },
    password: {
        type: String,
        required: true
    },
    buyer: {
        type: Boolean,
        default: false
    },
    seller: {
        type: Boolean,
        default: false
    }
}, {
    timestamps: true // ✅ Agrega createdAt y updatedAt automáticamente
});

export const User = mongoose.model("User", UserSchema);