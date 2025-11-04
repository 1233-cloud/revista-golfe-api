import { History } from "../models/index.js";
export const list = async (req,res,next)=>{try{res.json(await History.findAll({order:[['id','DESC']]}));}catch(e){next(e)}};
export const get = async (req,res,next)=>{try{const r=await History.findByPk(req.params.id); if(!r) return res.status(404).json({error:'Registro histórico não encontrado'}); res.json(r);}catch(e){next(e)}};
export const create = async (req,res,next)=>{try{res.status(201).json(await History.create(req.body));}catch(e){next(e)}};
export const update = async (req,res,next)=>{try{const r=await History.findByPk(req.params.id); if(!r) return res.status(404).json({error:'Registro histórico não encontrado'}); await r.update(req.body); res.json(r);}catch(e){next(e)}};
export const remove = async (req,res,next)=>{try{const r=await History.findByPk(req.params.id); if(!r) return res.status(404).json({error:'Registro histórico não encontrado'}); await r.destroy(); res.json({ok:true});}catch(e){next(e)}};
