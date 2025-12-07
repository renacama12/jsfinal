import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";

const Producto = sequelize.define("Producto", {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  nombre: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  precio: {
    type: DataTypes.FLOAT,
    allowNull: false,
  },
  tipo: {
    type: DataTypes.ENUM("Plato", "Bebida"),
    allowNull: false,
    defaultValue: "Plato",
  },
  disponible: {
    type: DataTypes.BOOLEAN,
    defaultValue: true,
  },
});

export default Producto;