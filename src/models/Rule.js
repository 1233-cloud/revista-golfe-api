import { DataTypes } from "sequelize";
import { sequelize } from "../config/database.js";
export const Rule = sequelize.define("Rule", {
  title: { type: DataTypes.STRING, allowNull: false },
  description: { type: DataTypes.TEXT, allowNull: false }
});
