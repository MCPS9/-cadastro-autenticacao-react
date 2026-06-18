const express = require("express");
const cors = require("cors");
const authRoutes = require("./routes/auth");

const app = express();
const PORT = process.env.PORT || 3001;

// Middlewares
app.use(cors());
app.use(express.json());

// Rota de teste/health-check
app.get("/", (req, res) => {
  res.json({ status: "ok", mensagem: "API de Cadastro e Autenticação no ar 🚀" });
});

// Rotas de autenticação
app.use("/api/auth", authRoutes);

// Middleware para rotas não encontradas
app.use((req, res) => {
  res.status(404).json({ mensagem: "Rota não encontrada" });
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
