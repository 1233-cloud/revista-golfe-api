import { Router } from "express";
import { Category } from "../models/index.js";
import requireAuth from "../middlewares/auth.js";
const r = Router();
r.get("/", async (req,res,next)=>{try{res.json(await Category.findAll({order:[['name','ASC']]}));}catch(e){next(e)}});
r.post("/", requireAuth, async (req,res,next)=>{try{res.status(201).json(await Category.create(req.body));}catch(e){next(e)}});
export default r;
