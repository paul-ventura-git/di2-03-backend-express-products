require('dotenv').config();
const express = require("express");
const cors = require("cors");
const authRoutes = require('./routes/auth.routes');
const productsRoutes = require("./routes/products.routes");
const customersRoutes = require("./routes/customers.routes");
const ordersRoutes = require("./routes/orders.routes");

const app = express();

// Validar configuración
/*
if (!process.env.JWT_SECRET) {
  throw new Error('JWT_SECRET is not configured');
}
*/
const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('./docs/swagger');

app.use(express.json());

// Middleware
app.use(cors());

// Rutas de autenticación
app.use('/auth', authRoutes);

app.use("/products", productsRoutes);
app.use("/customers", customersRoutes);
app.use("/orders", ordersRoutes);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Iniciar servidor
const PORT = process.env.PORT || 8080;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});