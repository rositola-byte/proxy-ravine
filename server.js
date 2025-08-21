const express = require("express");
const { createProxyMiddleware } = require("http-proxy-middleware");

const app = express();
const PORT = process.env.PORT || 5000;

// Proxy en /proxy/URL
app.use("/proxy", createProxyMiddleware({
  target: "https://example.com", // cambia este target si quieres un sitio por defecto
  changeOrigin: true,
  pathRewrite: { "^/proxy/": "/" }
}));

// Página principal
app.get("/", (req, res) => {
  res.send("🌊 Ravine Proxy está activo en Render!");
});

app.listen(PORT, () => {
  console.log(`🚀 Proxy corriendo en http://localhost:${PORT}`);
});
