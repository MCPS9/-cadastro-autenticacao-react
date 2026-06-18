import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [erroServidor, setErroServidor] = useState("");
  const [enviando, setEnviando] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async (dados) => {
    setErroServidor("");
    setEnviando(true);

    try {
      const resposta = await api.post("/api/auth/login", dados);
      login(resposta.data.usuario);
      navigate("/usuarios");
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
        <h1>Entrar</h1>

        {erroServidor && <div className="mensagem-servidor">{erroServidor}</div>}

        <form onSubmit={handleSubmit(onSubmit)} noValidate>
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
              })}
            />
            {errors.senha && <p className="mensagem-erro">{errors.senha.message}</p>}
          </div>

          <button type="submit" disabled={enviando}>
            {enviando ? "Entrando..." : "Entrar"}
          </button>
        </form>

        <div className="link-alternativo">
          Não tem uma conta? <Link to="/cadastro">Cadastre-se</Link>
        </div>
      </div>
    </div>
  );
}
