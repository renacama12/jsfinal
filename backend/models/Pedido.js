import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";

const Pedido = sequelize.define(
  "Pedido",
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    cliente: { type: DataTypes.STRING, allowNull: false },
    mesa: { type: DataTypes.STRING, allowNull: false },
    platillo: { type: DataTypes.STRING, allowNull: false },
    cantidad: { type: DataTypes.INTEGER, allowNull: false },
    total: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
    estado: { type: DataTypes.STRING, allowNull: false },
  },
  {
    tableName: "pedido", 
    timestamps: false,
  }
);

export default Pedido;
