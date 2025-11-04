export default function errorHandler(err, req, res, next) {
  console.error("💥 Error:", err);
  if (res.headersSent) return next(err);
  res.status(500).json({ error: "Erro interno do servidor", details: String(err?.message || err) });
}
