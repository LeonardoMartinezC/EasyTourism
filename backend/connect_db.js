import express from "express";
import mongoose from "mongoose";

const app = express();

app.use(express.json());

mongoose.connect("mongodb+srv://easytourismdb:5HONLyQlIEyerG19@cluster0.kpevddz.mongodb.net/")
    .then(() => 
        console.log("Conectado a la base de datos MongoDB")
    )
    .catch((error) => 
        console.error("Error al conectar a la base de datos:", error)
    );


    const UserSchema = new mongoose.Schema({
        id: Number,
        name: String,
        email: String,
        password: String,
        buyer: Boolean,
        seller : Boolean
    });

    const WalletSchema = new mongoose.Schema({
        id: Number,
        userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
        URL: String,
        client: Boolean,
        received: Boolean,
        sending: Boolean
    });

    const ClientSchema = new mongoose.Schema({
        id: Number,
        walletId: { type: mongoose.Schema.Types.ObjectId, ref: 'Wallet' },
        privateKey: String,
        keyId: String
    });


    const User = mongoose.model("User", UserSchema);
    const Wallet = mongoose.model("Wallet", WalletSchema);
    const Client = mongoose.model("Client", ClientSchema);

    // Crear nuevos documentos
    app.post("/users", async (req, res) => {
        try {
            const newUser = new User(req.body);
            const savedUser = await newUser.save();
            res.status(201).json(savedUser);
        } catch (error) {
            console.error("Error al crear el usuario:", error);
            res.status(500).json({ error: "Error al crear el usuario" });
        }
    });
    app.post("/wallets", async (req, res) => {
        try {
            const newWallet = new Wallet(req.body);
            const savedWallet = await newWallet.save();
            res.status(201).json(savedWallet);
        } catch (error) {
            console.error("Error al crear el wallet:", error);
            res.status(500).json({ error: "Error al crear el wallet" });
        }
    });
    app.post("/clients", async (req, res) => {
        try {
            const newClient = new Client(req.body); 
            const savedClient = await newClient.save();
            res.status(201).json(savedClient);
        } catch (error) {
            console.error("Error al crear el cliente:", error);
            res.status(500).json({ error: "Error al crear el cliente" });
        }
    });

    // Obtener todos los documentos
    app.get("/users", async (req, res) => {
        try {
            const users = await User.find();
            res.status(200).json(users);
        } catch (error) {
            console.error("Error al obtener los usuarios:", error);
            res.status(500).json({ error: "Error al obtener los usuarios" });
        }
    });
    app.get("/wallets", async (req, res) => {
        try {
            const wallets = await Wallet.find().populate('userId');
            res.status(200).json(wallets);
        } catch (error) {
            console.error("Error al obtener los wallets:", error);
            res.status(500).json({ error: "Error al obtener los wallets" });
        }
    });
    app.get("/clients", async (req, res) => {
        try {
            const clients = await Client.find().populate({
                path: 'walletId',
                populate: {
                    path: 'userId',
                    model: 'User'
                }
            });
            res.status(200).json(clients);
        } catch (error) {
            console.error("Error al obtener los clientes:", error);
            res.status(500).json({ error: "Error al obtener los clientes" });
        }
    });

    // Obtener documento por ID
    app.get("/users/:id", async (req, res) => {
        try {
            const user = await User.findById(req.params.id);
            if (!user) {
                return res.status(404).json({ error: "Usuario no encontrado" });
            }
            res.status(200).json(user);
        } catch (error) {
            console.error("Error al obtener el usuario:", error);
            res.status(500).json({ error: "Error al obtener el usuario" });
        }
    });

    app.get("/wallets/:id", async (req, res) => {
        try {
            const wallet = await Wallet.findById(req.params.id).populate('userId');
            if (!wallet) {
                return res.status(404).json({ error: "Wallet no encontrado" });
            }
            res.status(200).json(wallet);
        } catch (error) {
            console.error("Error al obtener el wallet:", error);
            res.status(500).json({ error: "Error al obtener el wallet" });
        }
    });

    app.get("/clients/:id", async (req, res) => {
        try {
            const client = await Client.findById(req.params.id).populate({
                path: 'walletId',
                populate: {
                    path: 'userId',
                    model: 'User'
                }
            });
            if (!client) {
                return res.status(404).json({ error: "Cliente no encontrado" });
            }
            res.status(200).json(client);
        } catch (error) {
            console.error("Error al obtener el cliente:", error);
            res.status(500).json({ error: "Error al obtener el cliente" });
        }
    });

    // Actualización por ID
    app.put("/users/:id", async (req, res) => {
        try {
            const updatedUser = await User.findByIdAndUpdate(req.params.id, req.body, { new: true });
            if (!updatedUser) {
                return res.status(404).json({ error: "Usuario no encontrado" });
            }
            res.status(200).json(updatedUser);
        } catch (error) {
            console.error("Error al actualizar el usuario:", error);
            res.status(500).json({ error: "Error al actualizar el usuario" });
        }
    });

    app.put("/wallets/:id", async (req, res) => {
        try {
            const updatedWallet = await Wallet.findByIdAndUpdate(req.params.id, req.body, { new: true });
            if (!updatedWallet) {
                return res.status(404).json({ error: "Wallet no encontrado" });
            }
            res.status(200).json(updatedWallet);
        } catch (error) {
            console.error("Error al actualizar el wallet:", error);
            res.status(500).json({ error: "Error al actualizar el wallet" });
        }
    });
    app.put("/clients/:id", async (req, res) => {
        try {
            const updatedClient = await Client.findByIdAndUpdate(req.params.id, req.body, { new: true });
            if (!updatedClient) {
                return res.status(404).json({ error: "Cliente no encontrado" });
            }
            res.status(200).json(updatedClient);
        } catch (error) {
            console.error("Error al actualizar el cliente:", error);
            res.status(500).json({ error: "Error al actualizar el cliente" });
        }
    });

    // Eliminación por ID
    app.delete("/users/:id", async (req, res) => {
        try {
            const deletedUser = await User.findByIdAndDelete(req.params.id);
            if (!deletedUser) {
                return res.status(404).json({ error: "Usuario no encontrado" });
            }
            res.status(200).json({ message: "Usuario eliminado correctamente" });
        } catch (error) {
            console.error("Error al eliminar el usuario:", error);
            res.status(500).json({ error: "Error al eliminar el usuario" });
        }
    });
    app.delete("/wallets/:id", async (req, res) => {
        try {
            const deletedWallet = await Wallet.findByIdAndDelete(req.params.id);
            if (!deletedWallet) {
                return res.status(404).json({ error: "Wallet no encontrado" });
            }    
            res.status(200).json({ message: "Wallet eliminado correctamente" });
        } catch (error) {
            console.error("Error al eliminar el wallet:", error);
            res.status(500).json({ error: "Error al eliminar el wallet" });
        }
    });
    app.delete("/clients/:id", async (req, res) => {
        try {
            const deletedClient = await Client.findByIdAndDelete(req.params.id);
            if (!deletedClient) {
                return res.status(404).json({ error: "Cliente no encontrado" });
            }
            res.status(200).json({ message: "Cliente eliminado correctamente" });
        } catch (error) {
            console.error("Error al eliminar el cliente:", error);
            res.status(500).json({ error: "Error al eliminar el cliente" });
        }
    });

export { app, User, Wallet, Client };
