import { Lesson } from "../models/index.js";

export const list = async (req,res,next)=>{try{
  const rows = await Lesson.findAll({ order:[['id','DESC']] });
  res.json(rows);
}catch(e){next(e)}};

export const get = async (req,res,next)=>{try{
  const row = await Lesson.findByPk(req.params.id);
  if(!row) return res.status(404).json({error:"Aula não encontrada"});
  res.json(row);
}catch(e){next(e)}};

export const create = async (req,res,next)=>{try{
  res.status(201).json(await Lesson.create(req.body));
}catch(e){next(e)}};

export const update = async (req,res,next)=>{try{
  const row = await Lesson.findByPk(req.params.id);
  if(!row) return res.status(404).json({error:"Aula não encontrada"});
  await row.update(req.body);
  res.json(row);
}catch(e){next(e)}};

export const remove = async (req,res,next)=>{try{
  const row = await Lesson.findByPk(req.params.id);
  if(!row) return res.status(404).json({error:"Aula não encontrada"});
  await row.destroy();
  res.json({ok:true});
}catch(e){next(e)}};
