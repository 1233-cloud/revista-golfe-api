import express from "express";
import cors from "cors";
import morgan from "morgan";
import routes from "./routes/index.js";
import errorHandler from "./middlewares/errorHandler.js";

const app = express();
app.use(cors());
app.use(express.json({ limit: "1mb" }));
app.use(morgan("dev"));

app.get("/", (req,res)=> res.send('<h1>Revista Golfe API</h1><a href="/api">/api</a>'));
app.use("/api", routes);
app.use(errorHandler);
export default app;
