import { DataTypes } from "sequelize";
import { sequelize } from "../config/database.js";
export const Article = sequelize.define("Article", {
  title: { type: DataTypes.STRING, allowNull: false },
  content: { type: DataTypes.TEXT, allowNull: false },
  author: DataTypes.STRING,
  image_url: DataTypes.STRING,
  tags: DataTypes.STRING,
  views: { type: DataTypes.INTEGER, defaultValue: 0 },
  likes: { type: DataTypes.INTEGER, defaultValue: 0 }
});
