import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";

export default function Cadastro() {
  const navigate = useNavigate();
  const [erroServidor, setErroServidor] = useState("");
  const [sucesso, setSucesso] = useState("");
  const [enviando, setEnviando] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();

  const senha = watch("senha");

  const onSubmit = async (dados) => {
    setErroServidor("");
    setSucesso("");
    setEnviando(true);

    try {
      await api.post("/api/auth/cadastro", dados);
      setSucesso("Cadastro realizado com sucesso! Redirecionando para o login...");

      setTimeout(() => {
        navigate("/login");
      }, 1500);
    } catch (erro) {
      // Tratamento de falhas explicitamente no bloco catch
      if (erro.response?.data?.mensagem) {
        setErroServidor(erro.response.data.mensagem);
      } else {
        setErroServidor("Não foi possível conectar ao servidor. Tente novamente.");
      }
    } finally {
      setEnviando(false);
    }
  };

  return (
    <div className="container">
      <div className="card">
        <h1>Criar conta</h1>

        {erroServidor && <div className="mensagem-servidor">{erroServidor}</div>}
        {sucesso && <div className="mensagem-sucesso">{sucesso}</div>}

        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <div className="campo">
            <label htmlFor="nome">Nome</label>
            <input
              id="nome"
              type="text"
              className={errors.nome ? "com-erro" : ""}
              {...register("nome", {
                required: "O nome é obrigatório",
                minLength: {
                  value: 3,
                  message: "O nome deve ter pelo menos 3 caracteres",
                },
              })}
            />
            {errors.nome && <p className="mensagem-erro">{errors.nome.message}</p>}
          </div>

          <div className="campo">
            <label htmlFor="email">E-mail</label>
            <input
              id="email"
              type="email"
              className={errors.email ? "com-erro" : ""}
              {...register("email", {
                required: "O e-mail é obrigatório",
                pattern: {
                  value: /^\S+@\S+\.\S+$/,
                  message: "E-mail inválido",
                },
              })}
            />
            {errors.email && <p className="mensagem-erro">{errors.email.message}</p>}
          </div>

          <div className="campo">
            <label htmlFor="senha">Senha</label>
            <input
              id="senha"
              type="password"
              className={errors.senha ? "com-erro" : ""}
              {...register("senha", {
                required: "A senha é obrigatória",
                minLength: {
                  value: 8,
                  message: "A senha deve ter no mínimo 8 caracteres",
                },
              })}
            />
            {errors.senha && <p className="mensagem-erro">{errors.senha.message}</p>}
          </div>

          <div className="campo">
            <label htmlFor="confirmarSenha">Confirmar senha</label>
            <input
              id="confirmarSenha"
              type="password"
              className={errors.confirmarSenha ? "com-erro" : ""}
              {...register("confirmarSenha", {
                required: "Confirme sua senha",
                validate: (valor) =>
                  valor === senha || "As senhas não coincidem",
              })}
            />
            {errors.confirmarSenha && (
              <p className="mensagem-erro">{errors.confirmarSenha.message}</p>
            )}
          </div>

          <button type="submit" disabled={enviando}>
            {enviando ? "Cadastrando..." : "Cadastrar"}
          </button>
        </form>

        <div className="link-alternativo">
          Já tem uma conta? <Link to="/login">Entrar</Link>
        </div>
      </div>
    </div>
  );
}
