import { DataTypes } from "sequelize";
import { sequelize } from "../config/database.js";
export const Lesson = sequelize.define("Lesson", {
  title: { type: DataTypes.STRING, allowNull: false },
  level: { type: DataTypes.STRING, allowNull: false },
  content: { type: DataTypes.TEXT, allowNull: false },
  image_url: DataTypes.STRING,
  tags: DataTypes.STRING,
  views: { type: DataTypes.INTEGER, defaultValue: 0 },
  likes: { type: DataTypes.INTEGER, defaultValue: 0 }
});
