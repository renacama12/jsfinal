import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";

const Insumo = sequelize.define(
    "Insumo", 
    {
  nombre: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  cantidad: {
    type: DataTypes.DECIMAL(10,2),
    allowNull: false,
    defaultValue: 0.0,
  },
});

export default Insumo;
