import { Router } from "express";
import articleRoutes from "./articleRoutes.js";
import lessonRoutes from "./lessonRoutes.js";
import historyRoutes from "./historyRoutes.js";
import ruleRoutes from "./ruleRoutes.js";
import categoryRoutes from "./categoryRoutes.js";

const router = Router();
router.get("/", (req,res)=>{
  res.json({ message:"🏌️‍♂️ API Revista de Golfe – online",
    endpoints:["/api/artigos","/api/lessons","/api/regras","/api/historia","/api/categorias"] });
});
router.use("/artigos", articleRoutes);
router.use("/lessons", lessonRoutes);
router.use("/regras", ruleRoutes);
router.use("/historia", historyRoutes);
router.use("/categorias", categoryRoutes);
export default router;
