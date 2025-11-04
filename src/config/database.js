import { Sequelize } from "sequelize";
import dotenv from "dotenv";
dotenv.config();

const isPg = !!(process.env.DB_URL && process.env.DB_URL.includes("postgres"));

export const sequelize = isPg
  ? new Sequelize(process.env.DB_URL, { dialect: "postgres", protocol: "postgres", logging: false })
  : new Sequelize({ dialect: "sqlite", storage: "./src/database/golf_mag_api.sqlite", logging: false });
