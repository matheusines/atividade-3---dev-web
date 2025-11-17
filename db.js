// db.js — configura o Sequelize com SQLite em memória (dado some ao reiniciar)
import { Sequelize } from "sequelize";

// OBS: storage ":memory:" cumpre o requisito
export const sequelize = new Sequelize({
  dialect: "sqlite",
  storage: ":memory:",
  logging: false, 
});
