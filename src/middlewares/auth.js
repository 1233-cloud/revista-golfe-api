export default function requireAuth(req,res,next){
  const auth = req.headers.authorization || "";
  const token = auth.startsWith("Bearer ") ? auth.slice(7) : null;
  const expected = process.env.TOKEN_SECRETO || "revistaGolfe2025";
  if(!token || token !== expected) return res.status(401).json({error:"Acesso negado"});
  next();
}
