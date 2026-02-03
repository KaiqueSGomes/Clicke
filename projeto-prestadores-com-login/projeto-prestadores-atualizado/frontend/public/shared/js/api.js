/**
 * API - Chamadas HTTP para o backend
 */

const api = {
  /**
   * Fazer requisição HTTP
   */
  async requisicao(endpoint, opcoes = {}) {
    const url = `${API_URL}${endpoint}`;
    const config = {
      headers: {
        'Content-Type': 'application/json',
        ...opcoes.headers
      },
      ...opcoes
    };

    // Adicionar token se existir
    const t = token.get();
    if (t) {
      config.headers['Authorization'] = `Bearer ${t}`;
    }

    try {
      const response = await fetch(url, config);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.mensagem || 'Erro na requisição');
      }

      return data;
    } catch (erro) {
      console.error('Erro na API:', erro);
      throw erro;
    }
  },

  /**
   * AUTENTICAÇÃO
   */
  auth: {
    registroCliente: (dados) => {
      return api.requisicao('/auth/registro-cliente', {
        method: 'POST',
        body: JSON.stringify(dados)
      });
    },

    registroEmpresa: (dados) => {
      return api.requisicao('/auth/registro-empresa', {
        method: 'POST',
        body: JSON.stringify(dados)
      });
    },

    login: (email, cpf, senha) => {
      return api.requisicao('/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email, cpf, senha })
      });
    },

    logout: () => {
      return api.requisicao('/auth/logout', {
        method: 'POST'
      });
    },

    me: () => {
      return api.requisicao('/auth/me');
    }
  },

  /**
   * BUSCA
   */
  busca: {
    categorias: () => {
      return api.requisicao('/busca/categorias');
    },

    empresas: (filtros = {}) => {
      const params = new URLSearchParams();
      if (filtros.q) params.append('q', filtros.q);
      if (filtros.categoria) params.append('categoria', filtros.categoria);
      if (filtros.zona) params.append('zona', filtros.zona);
      if (filtros.pagina) params.append('pagina', filtros.pagina);
      if (filtros.limite) params.append('limite', filtros.limite);

      return api.requisicao(`/busca/empresas?${params.toString()}`);
    },

    sugestoes: (termo) => {
      return api.requisicao(`/busca/sugestoes?q=${encodeURIComponent(termo)}`);
    },

    recomendacoes: (zona) => {
      return api.requisicao(`/busca/recomendacoes?zona=${encodeURIComponent(zona)}`);
    },

    zonas: () => {
      return api.requisicao('/busca/zonas');
    }
  },

  /**
   * EMPRESAS
   */
  empresas: {
    obter: (id) => {
      return api.requisicao(`/empresas/${id}`);
    },

    analytics: (id) => {
      return api.requisicao(`/empresas/${id}/analytics`);
    },

    visualizacoes: (id) => {
      return api.requisicao(`/empresas/${id}/visualizacoes`);
    }
  },

  /**
   * USUÁRIOS
   */
  usuarios: {
    obter: (id) => {
      return api.requisicao(`/usuarios/${id}`);
    }
  },

  /**
   * AVALIAÇÕES
   */
  avaliacoes: {
    criar: (dados) => {
      return api.requisicao('/avaliacoes', {
        method: 'POST',
        body: JSON.stringify(dados)
      });
    },

    listar: (empresaId) => {
      return api.requisicao(`/avaliacoes/empresa/${empresaId}`);
    }
  },

  /**
   * CONTATOS
   */
  contatos: {
    registrar: (dados) => {
      return api.requisicao('/contatos', {
        method: 'POST',
        body: JSON.stringify(dados)
      });
    },

    listar: (empresaId) => {
      return api.requisicao(`/contatos/empresa/${empresaId}`);
    }
  }
};
