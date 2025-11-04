import { DataTypes } from "sequelize";
import { sequelize } from "../config/database.js";
export const History = sequelize.define("History", {
  title: { type: DataTypes.STRING, allowNull: false },
  content: { type: DataTypes.TEXT, allowNull: false },
  image_url: DataTypes.STRING
});
