# EasyTourism

Prototipo académico de una plataforma de pagos para turistas y comercios basada en el estándar Open Payments. La aplicación permite registrar usuarios, wallets y productos, iniciar flujos de pago y operar desde una interfaz web.

> Estado: prototipo educativo. No debe utilizarse para procesar pagos reales sin una revisión de seguridad, cumplimiento normativo y manejo de credenciales.

## Arquitectura

```text
React + Vite
     │ REST
     ▼
Node.js + Express ─────► Open Payments
     │
     ▼
MongoDB
```

| Componente | Tecnología | Responsabilidad |
| --- | --- | --- |
| `frontend/` | React, Vite | Experiencia para turistas y comercios |
| `backend/` | Node.js, Express | API, usuarios, wallets, productos y pagos |
| MongoDB | Mongoose | Persistencia de la aplicación |
| Open Payments | SDK de Interledger | Flujo experimental de pagos |

## Requisitos

- Node.js 18 o posterior.
- Una instancia local o remota de MongoDB.
- Credenciales de prueba de Open Payments para ejecutar el flujo de pagos.

## Instalación

```bash
git clone https://github.com/LeonardoMartinezC/EasyTourism.git
cd EasyTourism

cd backend
npm install
cd ../frontend
npm install
```

Las dependencias se instalan localmente y no se versionan en Git.

## Configuración segura

1. Copia `backend/.env.example` como `backend/.env`.
2. Completa los valores en tu archivo local.
3. Guarda la clave privada fuera del repositorio y asigna su ruta a `OPEN_PAYMENTS_PRIVATE_KEY_PATH`.

```dotenv
MONGODB_URI=mongodb://localhost:27017/easytourism
OPEN_PAYMENTS_PRIVATE_KEY_PATH=C:/ruta/segura/private.key
OPEN_PAYMENTS_KEY_ID=
OPEN_PAYMENTS_CLIENT_WALLET_URL=
```

Los archivos `.env` y `*.key` están excluidos mediante `.gitignore`. Nunca uses credenciales de producción en ejemplos, issues o commits.

## Ejecución

En una terminal:

```bash
cd backend
npm start
```

En otra terminal:

```bash
cd frontend
npm run dev
```

La interfaz de desarrollo de Vite queda disponible normalmente en `http://localhost:5173` y la API en `http://localhost:3000`.

## Verificación

```bash
cd frontend
npm run lint
npm run build
```

El endpoint `GET /api/health` permite comprobar que el backend está activo.

## Equipo

- Backend: José Luis Floreano Hernández y Álvaro Alexander Velázquez Matus.
- Frontend: Alejandro Román Salazar Bravo y Leonardo Martínez Contreras.

## Seguridad

Si detectas una vulnerabilidad, utiliza el reporte privado de la pestaña **Security**. No publiques secretos en un issue.
