import "dotenv/config";
import chalk from "chalk";
import app from "./app.js";
import { sequelize } from "./config/database.js";
import seed from "./database/seed.js";

const PORT = process.env.PORT || 3000;

async function start(){
  console.log(chalk.cyan("⛳ Iniciando API Revista de Golfe..."));
  try{
    await sequelize.authenticate();
    console.log(chalk.green("✅ Banco conectado."));
    await sequelize.sync({ alter: true });
    await seed();
    console.log(chalk.green("🌱 Seed concluído."));
    app.listen(PORT, "0.0.0.0", ()=> console.log(chalk.yellow(`🚀 http://localhost:${PORT}`)));
  }catch(err){
    console.error(chalk.red("❌ Falha ao iniciar:"), err);
    process.exit(1);
  }
}
start();
