// models/Potion.js — definição do Model "Potion"
import { DataTypes } from "sequelize";
import { sequelize } from "../db.js";

// Campos para a vitrine
export const Potion = sequelize.define("Potion", {
  name: {
    type: DataTypes.STRING,
    allowNull: false, // obrigatório
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: false, // obrigatório
  },
  imageUrl: {
    type: DataTypes.STRING,
    allowNull: false, // obrigatório (site usa essa URL)
  },
  price: {
    type: DataTypes.FLOAT, // preço em "moedas"
    allowNull: false,
  },
});
