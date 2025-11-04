import { Article, Category } from "../models/index.js";

export const list = async (req,res,next)=>{try{
  const q = req.query.q;
  const where = q ? { title: { [ (await import('sequelize')).Op.like]: `%${q}%` } } : undefined;
  const rows = await Article.findAll({ where, order:[['id','DESC']], include:[Category]});
  res.json(rows);
}catch(e){next(e)}};

export const get = async (req,res,next)=>{try{
  const row = await Article.findByPk(req.params.id, { include:[Category]});
  if(!row) return res.status(404).json({error:"Artigo não encontrado"});
  res.json(row);
}catch(e){next(e)}};

export const create = async (req,res,next)=>{try{
  const row = await Article.create(req.body);
  res.status(201).json(row);
}catch(e){next(e)}};

export const update = async (req,res,next)=>{try{
  const row = await Article.findByPk(req.params.id);
  if(!row) return res.status(404).json({error:"Artigo não encontrado"});
  await row.update(req.body);
  res.json(row);
}catch(e){next(e)}};

export const remove = async (req,res,next)=>{try{
  const row = await Article.findByPk(req.params.id);
  if(!row) return res.status(404).json({error:"Artigo não encontrado"});
  await row.destroy();
  res.json({ok:true});
}catch(e){next(e)}};
