require("dotenv").config();

const app = require("./app");
const pool = require("./data/database");

const PORT = process.env.PORT || 5000;

// Verificar conexión a PostgreSQL
pool
  .query("SELECT NOW()")
  .then(() => {
    console.log("✅ PostgreSQL conectado correctamente");
  })
  .catch((error) => {
    console.log("❌ Error conectando a PostgreSQL");
    console.log(error.message);
  });

console.log("JWT_SECRET:", process.env.JWT_SECRET);

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});