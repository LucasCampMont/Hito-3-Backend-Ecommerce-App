const express = require("express");
const cors = require("cors");

const favoritesRoutes = require("./routes/favoritesRoutes");
const productRoutes = require("./routes/productRoutes");
const authRoutes = require("./routes/authRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/products", productRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/favorites", favoritesRoutes);

app.get("/", (req, res) => {
  res.json({
    message: "API Andesora funcionando correctamente",
  });
});

module.exports = app;