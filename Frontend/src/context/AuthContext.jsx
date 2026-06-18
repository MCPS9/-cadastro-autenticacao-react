import { createContext, useContext, useEffect, useState } from "react";

// Context responsável por guardar o estado do usuário autenticado
// e disponibilizá-lo para toda a aplicação, sem precisar passar
// props manualmente entre componentes (prop drilling).
const AuthContext = createContext(null);

const STORAGE_KEY = "@cadastro-app:usuario";

export function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(null);
  const [carregando, setCarregando] = useState(true);

  // Ao iniciar a aplicação, verifica se já existe um usuário
  // salvo localmente (sessão simples no localStorage).
  useEffect(() => {
    const armazenado = localStorage.getItem(STORAGE_KEY);
    if (armazenado) {
      try {
        setUsuario(JSON.parse(armazenado));
      } catch {
        localStorage.removeItem(STORAGE_KEY);
      }
    }
    setCarregando(false);
  }, []);

  function login(dadosUsuario) {
    setUsuario(dadosUsuario);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(dadosUsuario));
  }

  function logout() {
    setUsuario(null);
    localStorage.removeItem(STORAGE_KEY);
  }

  return (
    <AuthContext.Provider
      value={{
        usuario,
        autenticado: !!usuario,
        carregando,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

// Hook customizado para consumir o contexto de autenticação
export function useAuth() {
  const contexto = useContext(AuthContext);
  if (!contexto) {
    throw new Error("useAuth deve ser usado dentro de um AuthProvider");
  }
  return contexto;
}
