/**
 * BUSCA - Página de busca e filtros
 */

const busca = {
  filtroAtual: {
    q: '',
    categoria: null,
    zona: null,
    pagina: 1
  },

  /**
   * Renderizar página de busca
   */
  render: async () => {
    const mainContent = document.getElementById('main-content');
    mainContent.innerHTML = `
      <div class="container">
        <h2>Buscar Serviços</h2>

        <div class="busca-container">
          <div class="busca-filtros">
            <div class="form-group">
              <label>Buscar</label>
              <input type="text" id="buscaInput" placeholder="Procurar..." class="form-control">
            </div>

            <div class="form-group">
              <label>Categoria</label>
              <select id="categoriasSelect" class="form-control">
                <option value="">Todas as categorias</option>
              </select>
            </div>

            <div class="form-group">
              <label>Zona</label>
              <select id="zonasSelect" class="form-control">
                <option value="">Todas as zonas</option>
              </select>
            </div>

            <button class="btn btn-primary btn-block" id="filtrarBtn">Filtrar</button>
          </div>

          <div class="busca-resultados">
            <div id="resultadosList"></div>
          </div>
        </div>

        <style>
          .busca-container {
            display: grid;
            grid-template-columns: 250px 1fr;
            gap: 2rem;
            margin-top: 2rem;
          }

          .busca-filtros {
            background: white;
            padding: 1.5rem;
            border-radius: var(--border-radius);
            height: fit-content;
            position: sticky;
            top: 100px;
          }

          .busca-resultados {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
            gap: 1.5rem;
          }

          .form-control {
            width: 100%;
            padding: 0.75rem;
            border: 1px solid var(--gray-300);
            border-radius: var(--border-radius);
            font-size: 1rem;
          }

          .form-control:focus {
            outline: none;
            border-color: var(--primary);
            box-shadow: 0 0 0 3px rgba(124, 58, 237, 0.1);
          }

          @media (max-width: 768px) {
            .busca-container {
              grid-template-columns: 1fr;
            }

            .busca-filtros {
              position: static;
            }

            .busca-resultados {
              grid-template-columns: 1fr;
            }
          }
        </style>
      `;

      // Carregar categorias e zonas
      try {
        const [categorias, zonas] = await Promise.all([
          api.busca.categorias(),
          api.busca.zonas()
        ]);

        const categoriasSelect = document.getElementById('categoriasSelect');
        categorias.categorias.forEach(cat => {
          const option = document.createElement('option');
          option.value = cat.id;
          option.textContent = cat.nome;
          categoriasSelect.appendChild(option);
        });

        const zonasSelect = document.getElementById('zonasSelect');
        zonas.zonas.forEach(zona => {
          const option = document.createElement('option');
          option.value = zona;
          option.textContent = zona;
          zonasSelect.appendChild(option);
        });

        // Event listeners
        document.getElementById('buscaInput').addEventListener('keyup', debounce((e) => {
          busca.filtroAtual.q = e.target.value;
          busca.filtroAtual.pagina = 1;
          busca.buscar();
        }, 300));

        document.getElementById('categoriasSelect').addEventListener('change', (e) => {
          busca.filtroAtual.categoria = e.target.value || null;
          busca.filtroAtual.pagina = 1;
          busca.buscar();
        });

        document.getElementById('zonasSelect').addEventListener('change', (e) => {
          busca.filtroAtual.zona = e.target.value || null;
          busca.filtroAtual.pagina = 1;
          busca.buscar();
        });

        document.getElementById('filtrarBtn').addEventListener('click', busca.buscar);

        // Busca inicial
        busca.buscar();

      } catch (erro) {
        document.getElementById('resultadosList').innerHTML = `<div class="alert alert-danger">${erro.message}</div>`;
      }
  },

  /**
   * Buscar empresas
   */
  buscar: async () => {
    try {
      const resultados = await api.busca.empresas(busca.filtroAtual);
      const resultadosList = document.getElementById('resultadosList');

      if (resultados.empresas.length === 0) {
        resultadosList.innerHTML = '<div class="alert alert-info">Nenhuma empresa encontrada</div>';
        return;
      }

      resultadosList.innerHTML = resultados.empresas.map(emp => `
        <div class="empresa-card" onclick="busca.abrirEmpresa(${emp.id})">
          <div class="empresa-header">
            <div class="empresa-avatar">👤</div>
            <div class="empresa-info">
              <h4>${emp.razao_social}</h4>
              <div class="empresa-meta">
                <span class="stars">⭐ ${emp.rating}</span>
                <span class="zona">${emp.zona}</span>
              </div>
            </div>
            ${emp.patrocinado ? '<span class="badge badge-secondary">PATROCINADO</span>' : ''}
          </div>

          <p class="empresa-descricao">${emp.descricao || 'Sem descrição'}</p>

          <div class="empresa-categorias">
            ${emp.categorias ? emp.categorias.split(', ').slice(0, 3).map(cat => `
              <span class="badge badge-primary">${cat}</span>
            `).join('') : ''}
          </div>

          <div class="empresa-contato">
            <a href="${gerarURLWhatsApp(emp.whatsapp)}" target="_blank" class="btn btn-small btn-primary">
              WhatsApp
            </a>
            <a href="${gerarURLEmail(emp.email)}" target="_blank" class="btn btn-small btn-outline">
              Email
            </a>
          </div>
        </div>
      `).join('');

    } catch (erro) {
      document.getElementById('resultadosList').innerHTML = `<div class="alert alert-danger">${erro.message}</div>`;
    }
  },

  /**
   * Filtrar por categoria
   */
  filtrarPorCategoria: (categoriaId) => {
    busca.filtroAtual.categoria = categoriaId;
    busca.filtroAtual.pagina = 1;
    redirecionar('servicos');
    setTimeout(busca.buscar, 100);
  },

  /**
   * Buscar sugestões
   */
  buscarSugestoes: async (termo) => {
    try {
      const res = await api.busca.sugestoes(termo);
      console.log('Sugestões:', res);
    } catch (erro) {
      console.error('Erro ao buscar sugestões:', erro);
    }
  },

  /**
   * Abrir perfil da empresa
   */
  abrirEmpresa: (empresaId) => {
    // Registrar visualização
    api.contatos.registrar({
      empresa_id: empresaId,
      tipo: 'perfil',
      usuario_id: usuario.getId()
    }).catch(e => console.error('Erro ao registrar visualização:', e));

    // Redirecionar
    window.location.hash = `#empresa?id=${empresaId}`;
  }
};

/**
 * PERFIL - Página de perfil
 */
const perfil = {
  /**
   * Renderizar perfil do usuário
   */
  render: async () => {
    const mainContent = document.getElementById('main-content');
    const usuarioAtual = usuario.get();

    mainContent.innerHTML = `
      <div class="container">
        <div class="perfil-header">
          <div class="perfil-avatar">👤</div>
          <div class="perfil-info">
            <h2>${usuarioAtual.nome}</h2>
            <p>${usuarioAtual.email}</p>
          </div>
        </div>

        <div class="perfil-grid">
          <div class="perfil-section">
            <h3>Informações Pessoais</h3>
            <div class="info-item">
              <label>Nome:</label>
              <span>${usuarioAtual.nome}</span>
            </div>
            <div class="info-item">
              <label>Email:</label>
              <span>${usuarioAtual.email}</span>
            </div>
            <div class="info-item">
              <label>Telefone:</label>
              <span>${usuarioAtual.telefone || 'Não informado'}</span>
            </div>
            <div class="info-item">
              <label>Zona:</label>
              <span>${usuarioAtual.zona}</span>
            </div>
            <div class="info-item">
              <label>Cidade:</label>
              <span>${usuarioAtual.cidade}</span>
            </div>
          </div>

          <div class="perfil-section">
            <h3>Ações</h3>
            <button class="btn btn-primary btn-block mb-2">Editar Perfil</button>
            <button class="btn btn-outline btn-block">Alterar Senha</button>
          </div>
        </div>
      </div>

      <style>
        .perfil-header {
          display: flex;
          gap: 2rem;
          align-items: center;
          margin-bottom: 2rem;
          padding: 2rem;
          background: white;
          border-radius: var(--border-radius);
        }

        .perfil-avatar {
          width: 100px;
          height: 100px;
          background: var(--primary);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 3rem;
          color: white;
        }

        .perfil-info h2 {
          margin: 0 0 0.5rem 0;
        }

        .perfil-info p {
          margin: 0;
          color: var(--gray-600);
        }

        .perfil-grid {
          display: grid;
          grid-template-columns: 1fr 250px;
          gap: 2rem;
        }

        .perfil-section {
          background: white;
          padding: 1.5rem;
          border-radius: var(--border-radius);
        }

        .perfil-section h3 {
          margin-bottom: 1.5rem;
        }

        .info-item {
          display: flex;
          justify-content: space-between;
          padding: 0.75rem 0;
          border-bottom: 1px solid var(--gray-200);
        }

        .info-item label {
          font-weight: 600;
          color: var(--gray-700);
        }

        .info-item span {
          color: var(--gray-600);
        }

        @media (max-width: 768px) {
          .perfil-header {
            flex-direction: column;
            text-align: center;
          }

          .perfil-grid {
            grid-template-columns: 1fr;
          }
        }
      </style>
    `;
  },

  /**
   * Renderizar perfil da empresa
   */
  renderEmpresa: async (empresaId) => {
    const mainContent = document.getElementById('main-content');
    mainContent.innerHTML = '<div class="container"><div class="loading"></div> Carregando...</div>';

    try {
      const empresaRes = await api.empresas.obter(empresaId);
      const empresa = empresaRes.empresa;

      mainContent.innerHTML = `
        <div class="container">
          <div class="empresa-perfil">
            <div class="empresa-header">
              <div class="empresa-avatar">👤</div>
              <div class="empresa-info">
                <h2>${empresa.razao_social}</h2>
                <div class="empresa-meta">
                  <span class="stars">⭐ ${empresa.rating} (${empresa.total_avaliacoes} avaliações)</span>
                  <span class="zona">${empresa.zona}</span>
                </div>
              </div>
            </div>

            <div class="empresa-content">
              <div class="empresa-main">
                <div class="section">
                  <h3>Sobre</h3>
                  <p>${empresa.descricao || 'Sem descrição'}</p>
                </div>

                <div class="section">
                  <h3>Categorias</h3>
                  <div class="categorias-list">
                    ${empresa.categorias ? empresa.categorias.split(', ').map(cat => `
                      <span class="badge badge-primary">${cat}</span>
                    `).join('') : 'Sem categorias'}
                  </div>
                </div>

                <div class="section">
                  <h3>Avaliações</h3>
                  <div id="avaliacoesList"></div>
                </div>
              </div>

              <div class="empresa-sidebar">
                <div class="contact-card">
                  <h4>Contato</h4>
                  <div class="contact-item">
                    <span>📧</span>
                    <a href="${gerarURLEmail(empresa.email)}">Email</a>
                  </div>
                  <div class="contact-item">
                    <span>📞</span>
                    <a href="tel:${empresa.telefone}">${empresa.telefone}</a>
                  </div>
                  <div class="contact-item">
                    <span>💬</span>
                    <a href="${gerarURLWhatsApp(empresa.whatsapp)}" target="_blank">WhatsApp</a>
                  </div>

                  <button class="btn btn-primary btn-block mt-2" onclick="perfil.abrirFormularioAvaliacao(${empresa.id})">
                    Avaliar
                  </button>
                </div>

                <div class="info-card">
                  <h4>Localização</h4>
                  <p>${empresa.endereco}, ${empresa.numero}</p>
                  <p>${empresa.zona} - ${empresa.cidade}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <style>
          .empresa-perfil {
            background: white;
            border-radius: var(--border-radius);
            overflow: hidden;
          }

          .empresa-header {
            display: flex;
            gap: 2rem;
            padding: 2rem;
            background: linear-gradient(135deg, #7c3aed 0%, #a78bfa 100%);
            color: white;
          }

          .empresa-avatar {
            width: 100px;
            height: 100px;
            background: rgba(255, 255, 255, 0.2);
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 3rem;
            flex-shrink: 0;
          }

          .empresa-info h2 {
            color: white;
            margin: 0 0 0.5rem 0;
          }

          .empresa-meta {
            display: flex;
            gap: 1rem;
            font-size: 0.875rem;
          }

          .empresa-content {
            display: grid;
            grid-template-columns: 1fr 300px;
            gap: 2rem;
            padding: 2rem;
          }

          .section {
            margin-bottom: 2rem;
          }

          .section h3 {
            margin-bottom: 1rem;
          }

          .categorias-list {
            display: flex;
            flex-wrap: wrap;
            gap: 0.5rem;
          }

          .empresa-sidebar {
            display: flex;
            flex-direction: column;
            gap: 1.5rem;
          }

          .contact-card,
          .info-card {
            background: var(--gray-100);
            padding: 1.5rem;
            border-radius: var(--border-radius);
          }

          .contact-card h4,
          .info-card h4 {
            margin-bottom: 1rem;
          }

          .contact-item {
            display: flex;
            align-items: center;
            gap: 0.75rem;
            padding: 0.5rem 0;
          }

          .contact-item a {
            color: var(--primary);
            text-decoration: none;
          }

          .contact-item a:hover {
            text-decoration: underline;
          }

          @media (max-width: 768px) {
            .empresa-header {
              flex-direction: column;
              text-align: center;
            }

            .empresa-content {
              grid-template-columns: 1fr;
            }
          }
        </style>
      `;

      // Carregar avaliações
      try {
        const avaliacoesRes = await api.avaliacoes.listar(empresaId);
        const avaliacoesList = document.getElementById('avaliacoesList');

        if (avaliacoesRes.avaliacoes.length > 0) {
          avaliacoesList.innerHTML = avaliacoesRes.avaliacoes.map(av => `
            <div class="avaliacao-item">
              <div class="avaliacao-header">
                <strong>${av.nome} ${av.sobrenome}</strong>
                <span class="stars">⭐ ${av.nota}</span>
              </div>
              <p>${av.comentario}</p>
              <small>${formatadores.data(av.data_criacao)}</small>
            </div>
          `).join('');
        } else {
          avaliacoesList.innerHTML = '<p>Nenhuma avaliação ainda</p>';
        }
      } catch (erro) {
        console.error('Erro ao carregar avaliações:', erro);
      }

    } catch (erro) {
      mainContent.innerHTML = `<div class="container"><div class="alert alert-danger">${erro.message}</div></div>`;
    }
  },

  /**
   * Abrir formulário de avaliação
   */
  abrirFormularioAvaliacao: (empresaId) => {
    const modal = mostrarModal(
      'Avaliar Empresa',
      `
        <form id="avaliacaoForm">
          <div class="form-group">
            <label>Nota (1-5)</label>
            <select name="nota" required>
              <option value="">Selecione uma nota</option>
              <option value="5">⭐⭐⭐⭐⭐ Excelente</option>
              <option value="4">⭐⭐⭐⭐ Muito Bom</option>
              <option value="3">⭐⭐⭐ Bom</option>
              <option value="2">⭐⭐ Ruim</option>
              <option value="1">⭐ Muito Ruim</option>
            </select>
          </div>

          <div class="form-group">
            <label>Comentário</label>
            <textarea name="comentario" placeholder="Compartilhe sua experiência..."></textarea>
          </div>
        </form>
      `,
      [
        {
          texto: 'Avaliar',
          acao: 'avaliar',
          tipo: 'primary',
          callback: async () => {
            const form = document.getElementById('avaliacaoForm');
            const dados = {
              empresa_id: empresaId,
              nota: parseInt(form.querySelector('[name="nota"]').value),
              comentario: form.querySelector('[name="comentario"]').value
            };

            try {
              await api.avaliacoes.criar(dados);
              mostrarNotificacao('Avaliação enviada com sucesso!', 'success');
              // Recarregar página
              window.location.reload();
            } catch (erro) {
              mostrarNotificacao(erro.message, 'danger');
            }
          }
        },
        {
          texto: 'Cancelar',
          acao: 'cancelar',
          tipo: 'outline'
        }
      ]
    );
  }
};
