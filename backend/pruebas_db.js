import fetch from "node-fetch";

const BASE_URL = "http://localhost:3000"; // Cambia el puerto si usas otro

// ======================
// 🔹 CREAR UN USUARIO
// ======================
async function createUser() {
  const response = await fetch(`${BASE_URL}/users`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: "Alex",
      email: "alex@example.com",
      password: "123456",
      buyer: true,
      seller: false
    }),
  });

  const data = await response.json();
  console.log("🟢 Usuario creado:", data);
  return data._id; // Guarda el ID para crear wallet
}

// ======================
// 🔹 CREAR UNA WALLET
// ======================
async function createWallet(userId) {
  const response = await fetch(`${BASE_URL}/wallets`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      userId,
      URL: "https://example.com/wallet",
      client: true,
      received: false,
      sending: true
    }),
  });

  const data = await response.json();
  console.log("🟢 Wallet creada:", data);
  return data._id;
}

// ======================
// 🔹 CREAR UN CLIENTE
// ======================
async function createClient(walletId) {
  const response = await fetch(`${BASE_URL}/clients`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      walletId,
      privateKey: "abc123",
      keyId: "key001"
    }),
  });

  const data = await response.json();
  console.log("🟢 Cliente creado:", data);
  return data._id;
}

// ======================
// 🔍 BUSCAR USER POR EMAIL
// ======================
async function getUserByEmail(email) {
  const response = await fetch(`${BASE_URL}/users/email/${email}`);
  const data = await response.json();
  console.log(`📧 Resultado para ${email}:`, data);
  return data._id;
}

// ======================
// 🔹 OBTENER TODOS LOS DATOS
// ======================
async function getAll() {
  const users = await (await fetch(`${BASE_URL}/users`)).json();
  console.log("\n👥 Usuarios:", users);

  const wallets = await (await fetch(`${BASE_URL}/wallets`)).json();
  console.log("\n💳 Wallets:", wallets);

  const clients = await (await fetch(`${BASE_URL}/clients`)).json();
  console.log("\n🔑 Clients:", clients);
}

// ======================
// 🔴 ELIMINAR UN CLIENTE
// ======================
async function deleteClient(clientId) {
  const response = await fetch(`${BASE_URL}/clients/${clientId}`, {
    method: "DELETE",
  });

  const data = await response.json();
  console.log("🗑️ Cliente eliminado:", data);
}


// ======================
// 🚀 FLUJO DE PRUEBA
// ======================
async function main() {
  try {
    const userId = await createUser();
    // const walletId = await createWallet(userId);
    // const clientId = await createClient(walletId);

    // console.log("\n🔎 Obteniendo todos los datos:");
    // await getAll();

    // console.log("\n🗑️ Eliminando cliente...");
    // await deleteClient(clientId);

    // console.log("\n🔎 Datos después de eliminar:");
    // await getAll();

    console.log("\n📧 Buscando usuario por email...");
    const foundId = await getUserByEmail("alex@example.com");
    console.log(`🔑 ID encontrado: ${foundId}`);

  } catch (error) {
    console.error("❌ Error en las pruebas:", error);
  }
}




main();
