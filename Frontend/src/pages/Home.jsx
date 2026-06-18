import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Home() {
  const { autenticado, usuario } = useAuth();

  return (
    <div className="container">
      <div className="card">
        <h1>Bem-vindo</h1>

        {autenticado ? (
          <>
            <p className="texto-suave">
              Você está logado como <strong>{usuario.nome}</strong>.
            </p>
            <Link to="/usuarios">
              <button>Ver usuários cadastrados</button>
            </Link>
          </>
        ) : (
          <>
            <p className="texto-suave">
              Sistema de cadastro e autenticação de usuários.
            </p>
            <Link to="/login">
              <button>Entrar</button>
            </Link>
            <div className="link-alternativo">
              Ainda não tem conta? <Link to="/cadastro">Cadastre-se</Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
