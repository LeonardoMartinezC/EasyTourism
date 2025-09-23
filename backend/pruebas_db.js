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
  try {
    const response = await fetch(`${BASE_URL}/users/${email}`);
    if (!response.ok) throw new Error(`Error en la petición: ${response.status}`);
    
    const data = await response.json();
    console.log(`📧 Resultado para ${email}:`, data);
    
    return data._id; // o puedes devolver todo el objeto si lo necesitas
  } catch (error) {
    console.error("❌ Error al buscar usuario por email:", error.message);
    return null;
  }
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

  const product = await (await fetch(`${BASE_URL}/products`)).json();
  console.log("\n Productos:", product);
}

async function  getProductByID(userid) {
  const response = await fetch(`${API_URL}/product/${userId}`); 
  return await handleResponse(response);
}

// Verificar login (email y password)
async function verifyLogin(email, password) {
  try {
    const response = await fetch(`${BASE_URL}/users/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email, password })
    });

    const data = await response.json();
    
    if (!response.ok) {
      console.log(`❌ Login falló:`, data.error);
      return { success: false, error: data.error };
    }
    
    console.log(`✅ Login exitoso:`, data.user);
    return { success: true, user: data.user };
    
  } catch (error) {
    console.error("💥 Error en login:", error.message);
    return { success: false, error: error.message };
  }
}

// 🗑️ Eliminar UN cliente por ID
async function deleteClient(clientId) {
  const response = await fetch(`${BASE_URL}/clients/${clientId}`, {
    method: "DELETE",
  });
  const data = await response.json();
  console.log("🗑️ Cliente eliminado:", data);
}

// 🗑️ Eliminar TODOS los clientes
async function deleteAllClients() {
  const response = await fetch(`${BASE_URL}/clients`, {
    method: "DELETE",
  });
  const data = await response.json();
  console.log("🗑️ Todos los clientes eliminados:", data);
}

// 🗑️ Eliminar UNA wallet por ID
async function deleteWallet(walletId) {
  const response = await fetch(`${BASE_URL}/wallets/${walletId}`, {
    method: "DELETE",
  });
  const data = await response.json();
  console.log("🗑️ Wallet eliminada:", data);
}

// 🗑️ Eliminar TODAS las wallets
async function deleteAllWallets() {
  const response = await fetch(`${BASE_URL}/wallets`, {
    method: "DELETE",
  });
  const data = await response.json();
  console.log("🗑️ Todas las wallets eliminadas:", data);
}

// 🗑️ Eliminar UN usuario por email
async function deleteUserByEmail(email) {
  const response = await fetch(`${BASE_URL}/users/${email}`, {
    method: "DELETE",
  });
  const data = await response.json();
  console.log("🗑️ Usuario eliminado:", data);
}

// 🗑️ Eliminar TODOS los usuarios
async function deleteAllUsers() {
  const response = await fetch(`${BASE_URL}/users`, {
    method: "DELETE",
  });
  const data = await response.json();
  console.log("🗑️ Todos los usuarios eliminados:", data);
}

async function deleteEntireDatabase() {
  const response = await fetch(`${BASE_URL}/admin/database`, {
    method: "DELETE",
  });
  const data = await response.json();
  console.log("🗑️ Toda la base de datos eliminada:", data);
}


// ======================
// 🚀 FLUJO DE PRUEBA
// ======================
async function main() {
  try {
    // const userId = await createUser();
    // const walletId = await createWallet(userId);
    // const clientId = await createClient(walletId);

    console.log("\n🔎 Obteniendo todos los datos:");
    await getAll();

    // console.log("\n🗑️ Eliminando cliente...");
    // await deleteClient(clientId);

    // console.log("\n🔎 Datos después de eliminar:");
    // await getAll();

    // console.log("\n📧 Buscando usuario por email...");
    // const foundId = await getUserByEmail('alex@example.com');
    // console.log(`🔑 ID encontrado: ${foundId}`);

    // console.log("\n Eliminando base de datos");
    // await deleteEntireDatabase();

    console.log("\n Entrando por email...");
    const loginResult = await verifyLogin('alex@ejemplo.com', '12345678');
    if (loginResult.success) {
      console.log('Bienvenido:', loginResult.user.name);
    } else {
      console.log('Error:', loginResult.error);
    }

    console.log("\n Encontrarndo productos por id...");
    const respuesta = await getProductByID('68d2d889c01eaaf2b9e5ab7b');
    console.log('Productos de esa ID:', respuesta);

  } catch (error) {
    console.error("❌ Error en las pruebas:", error);
  }
}




main();
