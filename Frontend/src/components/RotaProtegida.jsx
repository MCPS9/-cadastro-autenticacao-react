import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

/**
 * Componente que protege rotas, exigindo autenticação.
 * Usa o AuthContext para verificar se há um usuário logado.
 */
export default function RotaProtegida({ children }) {
  const { autenticado, carregando } = useAuth();

  if (carregando) {
    return <p className="texto-suave" style={{ textAlign: "center", marginTop: 40 }}>Carregando...</p>;
  }

  if (!autenticado) {
    return <Navigate to="/login" replace />;
  }

  return children;
}
