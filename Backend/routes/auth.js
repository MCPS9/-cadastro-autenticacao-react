const express = require("express");
const bcrypt = require("bcryptjs");
const db = require("../database");

const router = express.Router();

// Expressão para validar formato de e-mail
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Função utilitária de validação dos dados recebidos.
 * Mesmas regras aplicadas no frontend são repetidas aqui,
 * pois NUNCA devemos confiar apenas na validação do cliente.
 */
function validarDadosCadastro({ nome, email, senha, confirmarSenha }) {
  const erros = {};

  if (!nome || nome.trim().length < 3) {
    erros.nome = "O nome deve ter pelo menos 3 caracteres";
  }

  if (!email || !EMAIL_REGEX.test(email)) {
    erros.email = "E-mail inválido";
  }

  if (!senha || senha.length < 8) {
    erros.senha = "A senha deve ter no mínimo 8 caracteres";
  }

  if (confirmarSenha !== undefined && senha !== confirmarSenha) {
    erros.confirmarSenha = "As senhas não coincidem";
  }

  return erros;
}

/**
 * POST /api/auth/cadastro
 * Cria um novo usuário no banco de dados.
 */
router.post("/cadastro", async (req, res) => {
  try {
    const { nome, email, senha, confirmarSenha } = req.body;

    const erros = validarDadosCadastro({ nome, email, senha, confirmarSenha });

    if (Object.keys(erros).length > 0) {
      return res.status(400).json({ mensagem: "Dados inválidos", erros });
    }

    // Verifica se já existe um usuário com esse e-mail
    const usuarioExistente = db
      .prepare("SELECT id FROM usuarios WHERE email = ?")
      .get(email);

    if (usuarioExistente) {
      return res.status(409).json({
        mensagem: "Já existe um usuário cadastrado com esse e-mail",
        erros: { email: "E-mail já cadastrado" },
      });
    }

    // Criptografa a senha antes de salvar
    const senhaCriptografada = await bcrypt.hash(senha, 10);

    const resultado = db
      .prepare("INSERT INTO usuarios (nome, email, senha) VALUES (?, ?, ?)")
      .run(nome.trim(), email.trim().toLowerCase(), senhaCriptografada);

    return res.status(201).json({
      mensagem: "Usuário cadastrado com sucesso",
      usuario: {
        id: resultado.lastInsertRowid,
        nome: nome.trim(),
        email: email.trim().toLowerCase(),
      },
    });
  } catch (erro) {
    console.error("Erro ao cadastrar usuário:", erro);
    return res.status(500).json({ mensagem: "Erro interno no servidor" });
  }
});

/**
 * POST /api/auth/login
 * Autentica um usuário existente.
 */
router.post("/login", async (req, res) => {
  try {
    const { email, senha } = req.body;

    if (!email || !EMAIL_REGEX.test(email)) {
      return res.status(400).json({
        mensagem: "Dados inválidos",
        erros: { email: "E-mail inválido" },
      });
    }

    if (!senha) {
      return res.status(400).json({
        mensagem: "Dados inválidos",
        erros: { senha: "A senha é obrigatória" },
      });
    }

    const usuario = db
      .prepare("SELECT * FROM usuarios WHERE email = ?")
      .get(email.trim().toLowerCase());

    if (!usuario) {
      return res.status(401).json({ mensagem: "E-mail ou senha incorretos" });
    }

    const senhaCorreta = await bcrypt.compare(senha, usuario.senha);

    if (!senhaCorreta) {
      return res.status(401).json({ mensagem: "E-mail ou senha incorretos" });
    }

    return res.status(200).json({
      mensagem: "Login realizado com sucesso",
      usuario: {
        id: usuario.id,
        nome: usuario.nome,
        email: usuario.email,
      },
    });
  } catch (erro) {
    console.error("Erro ao realizar login:", erro);
    return res.status(500).json({ mensagem: "Erro interno no servidor" });
  }
});

/**
 * GET /api/auth/usuarios?pagina=1&limite=5
 * Lista usuários cadastrados de forma PAGINADA.
 * Não retorna a senha por questões de segurança.
 */
router.get("/usuarios", (req, res) => {
  try {
    const pagina = Math.max(1, parseInt(req.query.pagina) || 1);
    const limite = Math.max(1, Math.min(50, parseInt(req.query.limite) || 5));
    const offset = (pagina - 1) * limite;

    const total = db.prepare("SELECT COUNT(*) AS total FROM usuarios").get().total;

    const usuarios = db
      .prepare(
        "SELECT id, nome, email, criado_em FROM usuarios ORDER BY id DESC LIMIT ? OFFSET ?"
      )
      .all(limite, offset);

    const totalPaginas = Math.ceil(total / limite) || 1;

    return res.status(200).json({
      usuarios,
      paginacao: {
        paginaAtual: pagina,
        totalPaginas,
        totalRegistros: total,
        limite,
      },
    });
  } catch (erro) {
    console.error("Erro ao listar usuários:", erro);
    return res.status(500).json({ mensagem: "Erro interno no servidor" });
  }
});

module.exports = router;
