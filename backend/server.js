import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import sequelize from "./config/db.js";
import bcrypt from "bcryptjs";

// ===== Importar Modelos =====
import Usuario from "./models/Usuario.js";
import Pedido from "./models/Pedido.js";
import Producto from "./models/Producto.js"; // nuevo modelo

// ===== Importar Rutas =====
import authRoutes from "./routes/auth.js";
import pedidoRoutes from "./routes/pedidoRoutes.js";
import productosRoutes from "./routes/productos.js";
import insumoRoutes from "./routes/insumoRoutes.js";
import reportesRoutes from "./routes/reportesRoutes.js";
 // nueva ruta

dotenv.config();

const app = express();

// ===== Middlewares =====
app.use(cors());    
app.use(express.json());

// ===== Rutas =====
app.use("/api", authRoutes);
app.use("/api/pedido", pedidoRoutes);
app.use("/api/productos", productosRoutes);
app.use("/api/insumo", insumoRoutes); 
app.use("/api/reportes", reportesRoutes);// nueva ruta

// ===== Ruta raíz =====
app.get("/", (req, res) => {
  res.send("🌊 Servidor backend de Mariscos del Mar funcionando 🚀");
});

// ===== Conexión a la base de datos =====
sequelize
  .sync({ force: false }) // crea las tablas si no existen
  .then(async () => {
    console.log("Conectado a PostgreSQL y sincronizado con Sequelize");

    // Crear usuarios por defecto si la tabla está vacía
    const count = await Usuario.count();
    if (count === 0) {
      const hashed = await bcrypt.hash("1234", 10);
      await Usuario.bulkCreate([
        { usuario: "admin", password: hashed, rol: "administrador" },
        { usuario: "mesero", password: hashed, rol: "mesero" },
        { usuario: "cocinero", password: hashed, rol: "cocinero" },
      ]);
      console.log("👥 Usuarios de prueba creados correctamente");
    }
  })
  .catch((err) => console.error("❌ Error al conectar con la base de datos:", err));

// ===== Servidor =====
const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`🚀 Servidor corriendo en el puerto ${PORT}`));

