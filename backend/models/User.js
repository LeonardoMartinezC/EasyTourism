import mongoose from "mongoose";

const UserSchema = new mongoose.Schema({
    id: Number,
    name: String,
    email: String,
    password: String,
    buyer: Boolean,
    seller : Boolean
});

export const User = mongoose.model("User", UserSchema);