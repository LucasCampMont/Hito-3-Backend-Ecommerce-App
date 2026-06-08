const express = require("express");
const cors = require("cors");
const favoritesRoutes = require("./routes/favoritesRoutes");
const productRoutes = require("./routes/productRoutes");
const authRoutes = require("./routes/authRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Rutas
app.use("/api/products", productRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/favorites", favoritesRoutes);
// Ruta de prueba
app.get("/", (req, res) => {
  res.json({
    message: "API Andesora funcionando correctamente",
  });
});

module.exports = app;