import { Rule } from "../models/index.js";
export const list = async (req,res,next)=>{try{res.json(await Rule.findAll({order:[['id','DESC']]}));}catch(e){next(e)}};
export const get = async (req,res,next)=>{try{const r=await Rule.findByPk(req.params.id); if(!r) return res.status(404).json({error:'Regra não encontrada'}); res.json(r);}catch(e){next(e)}};
export const create = async (req,res,next)=>{try{res.status(201).json(await Rule.create(req.body));}catch(e){next(e)}};
export const update = async (req,res,next)=>{try{const r=await Rule.findByPk(req.params.id); if(!r) return res.status(404).json({error:'Regra não encontrada'}); await r.update(req.body); res.json(r);}catch(e){next(e)}};
export const remove = async (req,res,next)=>{try{const r=await Rule.findByPk(req.params.id); if(!r) return res.status(404).json({error:'Regra não encontrada'}); await r.destroy(); res.json({ok:true});}catch(e){next(e)}};
