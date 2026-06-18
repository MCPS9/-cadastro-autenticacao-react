import { useEffect, useState } from "react";
import api from "../services/api";

export default function ListaUsuarios() {
  const [usuarios, setUsuarios] = useState([]);
  const [pagina, setPagina] = useState(1);
  const [totalPaginas, setTotalPaginas] = useState(1);
  const [totalRegistros, setTotalRegistros] = useState(0);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  const LIMITE_POR_PAGINA = 5;

  useEffect(() => {
    async function carregarUsuarios() {
      setCarregando(true);
      setErro("");

      try {
        const resposta = await api.get("/api/auth/usuarios", {
          params: { pagina, limite: LIMITE_POR_PAGINA },
        });

        setUsuarios(resposta.data.usuarios);
        setTotalPaginas(resposta.data.paginacao.totalPaginas);
        setTotalRegistros(resposta.data.paginacao.totalRegistros);
      } catch (erroRequisicao) {
        // Tratamento de falhas explicitamente no bloco catch
        setErro("Não foi possível carregar a lista de usuários.");
        console.error(erroRequisicao);
      } finally {
        setCarregando(false);
      }
    }

    carregarUsuarios();
  }, [pagina]);

  function irParaPaginaAnterior() {
    setPagina((paginaAtual) => Math.max(1, paginaAtual - 1));
  }

  function irParaProximaPagina() {
    setPagina((paginaAtual) => Math.min(totalPaginas, paginaAtual + 1));
  }

  return (
    <div className="lista-container">
      <h2>Usuários cadastrados</h2>
      <p className="texto-suave">Total de registros: {totalRegistros}</p>

      {erro && <div className="mensagem-servidor">{erro}</div>}

      {carregando ? (
        <p className="texto-suave">Carregando...</p>
      ) : (
        <>
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Nome</th>
                <th>E-mail</th>
                <th>Cadastrado em</th>
              </tr>
            </thead>
            <tbody>
              {usuarios.length === 0 ? (
                <tr>
                  <td colSpan={4} className="texto-suave">
                    Nenhum usuário encontrado.
                  </td>
                </tr>
              ) : (
                usuarios.map((usuario) => (
                  <tr key={usuario.id}>
                    <td>{usuario.id}</td>
                    <td>{usuario.nome}</td>
                    <td>{usuario.email}</td>
                    <td>{new Date(usuario.criado_em).toLocaleString("pt-BR")}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>

          <div className="paginacao">
            <button onClick={irParaPaginaAnterior} disabled={pagina === 1}>
              Anterior
            </button>
            <span>
              Página {pagina} de {totalPaginas}
            </span>
            <button
              onClick={irParaProximaPagina}
              disabled={pagina === totalPaginas}
            >
              Próxima
            </button>
          </div>
        </>
      )}
    </div>
  );
}
