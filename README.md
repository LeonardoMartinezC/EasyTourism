# EasyTourism


Los pagos internacionales enfrentan desafíos importantes que afectan a empresas y consumidores. Uno de los mayores obstáculos es el alto costo. Las comisiones bancarias y las tarifas de conversión de moneda a menudo son elevadas, lo que reduce las ganancias de las empresas y el dinero que llega a su destino. Este problema es especialmente grave en sectores como el de viajes, donde las transacciones internacionales son muy frecuentes.
Además de los costos, la velocidad es otro gran problema. Las transacciones internacionales pueden tardar varios días en completarse debido a la participación de múltiples bancos y la necesidad de cumplir con diversas regulaciones en distintos países. Esta lentitud puede ser un gran inconveniente para empresas y clientes que necesitan liquidez y rapidez.
Por otro lado, la integración de sistemas es una tarea compleja. La falta de un lenguaje común entre las plataformas bancarias y los servicios financieros hace que conectar los sistemas sea un desafío, lo que aumenta los costos y la complejidad operativa. Finalmente, la seguridad y el cumplimiento normativo son preocupaciones constantes. La ausencia de protocolos de seguridad sólidos y estándares abiertos hace que las transacciones sean vulnerables a fraudes y a posibles sanciones legales. Todos estos factores limitan la rentabilidad, aumentan los costos y reducen la confianza, especialmente en una economía globalizada.





Plataforma web para comerciantes y turistas usando *Open Payments*. Permite registrar productos/servicios, generar códigos QR de pago y visualizar transacciones.

---

## Tecnologías usadas

- *Backend*: Node.js, Express, MongoDB (Mongoose), CORS, dotenv, bcrypt, JWT
- *Frontend*: React.js
- *Pagos*: Open Payments (simulado o API real)
- *Control de versiones*: Git

---
Una plataforma de pagos, construida sobre el estándar abierto de Open Payments, resuelve los principales inconvenientes de las transacciones internacionales para turistas y comercios.
Para los turistas, elimina la necesidad de realizar engorrosos cambios de divisa en bancos. Al pagar en un comercio adherido, la aplicación garantiza que el monto que se carga en su moneda sea el exacto para que el comercio reciba el valor acordado, gracias a modalidades como fixed-receive. Es una experiencia tan sencilla y segura como pagar en su país de origen.
Para los comercios, la solución se traduce en agilidad y seguridad. Reciben los pagos de forma directa, sin intermediarios complicados, con la certeza de que el monto recibido es el correcto. Esto no solo mejora la eficiencia en la interacción con el cliente, sino que también les permite captar un mayor volumen de ventas del creciente mercado de turistas internacionales.

# Beneficios para los turistas

Elimina el cambio de divisas engorroso

No necesitan acudir a bancos o casas de cambio.

Pueden pagar directamente en su moneda con total comodidad.

Pagos exactos garantizados

Gracias a modalidades como fixed-receive, el turista paga el monto exacto que se muestra en su moneda.

Evita sorpresas por tasas de cambio o comisiones ocultas.

Experiencia sencilla y segura

Pagar en un comercio local se siente igual de fácil que en su país de origen.

Reduce riesgos asociados a llevar efectivo o tarjetas internacionales.

+-------------------+
|     Frontend      |  <- React (interfaz web para turista y comerciante)
|-------------------|
|  Dashboard, QR    |
|  Pagos, Formularios|
+-------------------+
          |
          | HTTP/REST API (fetch, axios)
          v
+-------------------+
|     Backend       |  <- Node.js + Express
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
## Funciones indespensables 
- *Backend*: routes: listen (PORT), pagar.js =/executeIntreledgerPayment
- *Frontend*: Funion App.js



---
## Requisitos previos

- [Node.js](https://nodejs.org/) v18+ (incluye npm)
- [MongoDB](https://www.mongodb.com/) o [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
- Git

---

## Instalación

### 1️⃣ Clonar el repositorio

<!-- ```bash -->
# git clone https://github.com/LeonardoMartinezC/EasyTourism.git
# cd EasyTourism




### Realizado por:
- *Backend*: Floreano Hernández José Luis , Velázquez Matus Álvaro Alexander
- *Frontend*: Salazar Bravo Alejandro Román, Martinez Contreras Leonardo



Ejecucion de Backend
cd backend
npm install
node server.js



Ejecucion de Frontend
git clone https://github.com/LeonardoMartinezC/EasyTourism.git
cd EasyTourism



npm create vite@latest frontend
# Selecciona React + JavaScript o React + TypeScript
cd frontend
npm install
npm run dev


cd frontend
npm run dev