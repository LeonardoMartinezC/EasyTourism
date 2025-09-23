# EasyTourism

# Problemática

Los pagos internacionales enfrentan desafíos importantes que afectan a empresas y consumidores. Uno de los mayores obstáculos es el **alto costo**. Las comisiones bancarias y las tarifas de conversión de moneda a menudo son elevadas, lo que reduce las ganancias de las empresas y el dinero que llega a su destino. Este problema es especialmente grave en sectores como el de viajes, donde las transacciones internacionales son muy frecuentes.

Además de los costos, la **velocidad es otro gran problema**. Las transacciones internacionales pueden tardar varios días en completarse debido a la participación de múltiples bancos y la necesidad de cumplir con diversas regulaciones en distintos países. Esta lentitud puede ser un gran inconveniente para empresas y clientes que necesitan liquidez y rapidez.

Por otro lado, la **integración de sistemas es una tarea compleja**. La falta de un lenguaje común entre las plataformas bancarias y los servicios financieros hace que conectar los sistemas sea un desafío, lo que aumenta los costos y la complejidad operativa. Finalmente, la **seguridad y el cumplimiento normativo son preocupaciones constantes**. La ausencia de protocolos de seguridad sólidos y estándares abiertos hace que las transacciones sean vulnerables a fraudes y a posibles sanciones legales. Todos estos factores limitan la rentabilidad, aumentan los costos y reducen la confianza, especialmente en una economía globalizada.

-----

# Propuesta

Plataforma web para comerciantes y turistas usando *Open Payments*. Permite registrar productos/servicios, generar códigos QR de pago y visualizar transacciones.

-----

## Tecnologías usadas

  - **Backend**: Node.js, Express, MongoDB (Mongoose), CORS, dotenv, bcrypt, JWT
  - **Frontend**: React.js
  - **Pagos**: Open Payments (simulado o API real)
  - **Control de versiones**: Git

-----

Una plataforma de pagos, construida sobre el estándar abierto de Open Payments, resuelve los principales inconvenientes de las transacciones internacionales para turistas y comercios.

Para los **turistas**, elimina la necesidad de realizar engorrosos cambios de divisa en bancos. Al pagar en un comercio adherido, la aplicación garantiza que el monto que se carga en su moneda sea el exacto para que el comercio reciba el valor acordado, gracias a modalidades como `fixed-receive`. Es una experiencia tan sencilla y segura como pagar en su país de origen.

Para los **comercios**, la solución se traduce en agilidad y seguridad. Reciben los pagos de forma directa, sin intermediarios complicados, con la certeza de que el monto recibido es el correcto. Esto no solo mejora la eficiencia en la interacción con el cliente, sino que también les permite captar un mayor volumen de ventas del creciente mercado de turistas internacionales.

# Beneficios para los turistas

**Elimina el cambio de divisas engorroso**

  - No necesitan acudir a bancos o casas de cambio.
  - Pueden pagar directamente en su moneda con total comodidad.

**Pagos exactos garantizados**

  - Gracias a modalidades como `fixed-receive`, el turista paga el monto exacto que se muestra en su moneda.
  - Evita sorpresas por tasas de cambio o comisiones ocultas.

**Experiencia sencilla y segura**

  - Pagar en un comercio local se siente igual de fácil que en su país de origen.
  - Reduce riesgos asociados a llevar efectivo o tarjetas internacionales.

<!-- end list -->

```
+-------------------+
|     Frontend      |  <- React (interfaz web para turista y comerciante)
|-------------------|
| Dashboard, QR     |
| Pagos, Formularios|
+-------------------+
        |
        | HTTP/REST API (fetch, axios)
        v
+-------------------+
|      Backend      |  <- Node.js + Express
|-------------------|
| - Rutas / API     |
| - Lógica de pago  |
| - Autenticación   |
+-------------------+
   |               |
   |               |
   |               |
   v               v
+------------+   +------------------+
| Base de    |   | Open Payments    |
| Datos      |   | Servicio de Pago |
| MongoDB    |   | API/SDK          |
+------------+   +------------------+
```

## Funciones indispensables

  - **Backend**: routes: `listen (PORT)`, `pagar.js` = `/executeInterledgerPayment`
  - **Frontend**: Función `App.js`

-----

## Requisitos previos

  - [Node.js](https://nodejs.org/) v18+ (incluye npm)
  - [MongoDB](https://www.mongodb.com/) o [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
  - Git

-----

## Instalación

### 1️⃣ Clonar el repositorio

```bash
git clone https://github.com/LeonardoMartinezC/EasyTourism.git
cd EasyTourism
```

### Realizado por:

  - **Backend**: Floreano Hernández José Luis , Velázquez Matus Álvaro Alexander
  - **Frontend**: Salazar Bravo Alejandro Román, Martinez Contreras Leonardo

### Ejecución de Backend

```bash
cd backend
npm install
node server.js
```

### Ejecución de Frontend

```bash
# Selecciona React + JavaScript o React
cd frontend
npm install
npm run dev
```

# English

# EasyTourism

# The Problem

International payments face significant challenges that affect both businesses and consumers. One of the biggest hurdles is the **high cost**. Bank commissions and currency conversion fees are often steep, which reduces business profits and the amount of money that reaches its destination. This issue is especially acute in sectors like travel, where international transactions are very common.

Besides cost, **speed is another major problem**. International transactions can take several days to complete due to the involvement of multiple banks and the need to comply with various regulations in different countries. This slowness can be a major inconvenience for businesses and customers who need liquidity and speed.

Furthermore, **system integration is a complex task**. The lack of a common language between banking platforms and financial services makes connecting systems a challenge, increasing operational costs and complexity. Finally, **security and regulatory compliance are constant concerns**. The absence of robust security protocols and open standards makes transactions vulnerable to fraud and potential legal penalties. All these factors limit profitability, increase costs, and reduce trust, especially in a globalized economy.

-----

# The Proposal

A web platform for merchants and tourists using **Open Payments**. It allows users to register products/services, generate QR payment codes, and view transactions.

-----

## Technologies Used

  - **Backend**: Node.js, Express, MongoDB (Mongoose), CORS, dotenv, bcrypt, JWT
  - **Frontend**: React.js
  - **Payments**: Open Payments (simulated or real API)
  - **Version Control**: Git

-----

A payment platform, built on the open standard of Open Payments, solves the main drawbacks of international transactions for tourists and businesses.

For **tourists**, it eliminates the need for cumbersome currency exchanges at banks. When paying at a participating merchant, the application ensures that the amount charged in their home currency is the exact amount needed for the merchant to receive the agreed-upon value, thanks to methods like "fixed-receive." It's an experience as simple and secure as paying in their home country.

For **merchants**, the solution translates to agility and security. They receive payments directly, without complicated intermediaries, with the certainty that the amount received is correct. This not only improves efficiency in customer interactions but also allows them to capture a larger volume of sales from the growing market of international tourists.

# Benefits for Tourists

**Eliminates cumbersome currency exchange**

  - No need to go to banks or exchange houses.
  - They can pay directly in their own currency with complete convenience.

**Guaranteed exact payments**

  - Thanks to methods like "fixed-receive," the tourist pays the exact amount displayed in their currency.
  - Avoids surprises from exchange rates or hidden fees.

**Simple and secure experience**

  - Paying at a local business feels just as easy as in their home country.
  - Reduces risks associated with carrying cash or international cards.

<!-- end list -->

```
+-------------------+
|     Frontend      |  <- React (web interface for tourist and merchant)
|-------------------|
| Dashboard, QR     |
| Payments, Forms   |
+-------------------+
        |
        | HTTP/REST API (fetch, axios)
        v
+-------------------+
|      Backend      |  <- Node.js + Express
|-------------------|
| - Routes / API    |
| - Payment Logic   |
| - Authentication  |
+-------------------+
   |               |
   |               |
   |               |
   v               v
+------------+   +------------------+
|  Database  |   | Open Payments    |
|  MongoDB   |   | Payment Service  |
|            |   | API/SDK          |
+------------+   +------------------+
```

## Essential Functions

  - **Backend**: routes: listen (PORT), `pagar.js` = `/executeInterledgerPayment`
  - **Frontend**: `App.js` Function

-----

## Prerequisites

  - [Node.js](https://nodejs.org/) v18+ (includes npm)
  - [MongoDB](https://www.mongodb.com/) or [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
  - Git

-----

## Installation

### 1️⃣ Clone the repository

```bash
git clone https://github.com/LeonardoMartinezC/EasyTourism.git
cd EasyTourism
```

### Made by:

  - **Backend**: Floreano Hernández José Luis, Velázquez Matus Álvaro Alexander
  - **Frontend**: Salazar Bravo Alejandro Román, Martinez Contreras Leonardo

### Run Backend

```bash
cd backend
npm install
node server.js
```

### Run Frontend

```bash
# Select React + JavaScript or React
cd frontend
npm install
npm run dev
```