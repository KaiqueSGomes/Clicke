/**
 * HOME - Página inicial do cliente
 * Design baseado no Figma - COM CARROSSEL FUNCIONANDO + EMPRESAS MOCADAS
 */

const home = {
  // Dados mocados para empresas recomendadas
  empresasMocadas: [
    {
      id: 1,
      razao_social: 'Izemystem',
      rating: 4.7,
      zona: 'Zona Sul',
      categorias: 'Elétrica, CFTV',
      whatsapp: '11988888888',
      email: 'contato@izemystem.com.br',
      patrocinado: true
    },
    {
      id: 3,
      razao_social: "Oak's",
      rating: 4.9,
      zona: 'Zona Leste',
      categorias: 'Elétrica, CFTV',
      whatsapp: '11987654321',
      email: 'contato@oaks.com.br',
      patrocinado: true
    },
    {
      id: 4,
      razao_social: "CLEANER'S",
      rating: 4.7,
      zona: 'Zona Sul',
      categorias: 'Elétrica, CFTV',
      whatsapp: '11986543210',
      email: 'contato@cleaners.com.br',
      patrocinado: true
    }
  ],

  /**
   * Renderizar página home
   */
  render: async () => {
    try {
      // Tentar buscar dados da API
      let categorias = [];
      let recomendacoes = home.empresasMocadas;

      try {
        const categoriasAPI = await api.busca.categorias();
        if (categoriasAPI && categoriasAPI.categorias && categoriasAPI.categorias.length > 0) {
          categorias = categoriasAPI.categorias;
        }
      } catch (e) {
        console.log('Usando categorias mocadas');
      }

      try {
        const recomendacoesAPI = await api.busca.recomendacoes(usuario.get().zona);
        if (recomendacoesAPI && recomendacoesAPI.data && recomendacoesAPI.data.empresas && recomendacoesAPI.data.empresas.length > 0) {
          recomendacoes = recomendacoesAPI.data.empresas;
        }
      } catch (e) {
        console.log('Usando empresas mocadas');
      }

      // Renderizar categorias
      home.renderCategories(categorias);
      
      // Renderizar empresas
      home.renderCompanies(recomendacoes);

      // Setup event listeners
      home.setupEventListeners();

      // Initialize Lucide icons
      if (typeof lucide !== 'undefined') {
        lucide.createIcons();
      }

    } catch (erro) {
      console.error('Erro ao carregar home:', erro);
    }
  },

  /**
   * Renderizar cards de categorias
   */
  renderCategories: (categorias) => {
    // Mapa de imagens dos cards
    const backgroundImages = {
      'Elétrica': 'images/card-eletrica.png',
      'Limpeza': 'images/card-limpeza.png',
      'Encanamento': 'images/card-encanamento.png'
    };

    // Dados mocados com números de empresas
    const empresasPorCategoria = {
      'Elétrica': 104,
      'Limpeza': 130,
      'Encanamento': 142
    };

    // Se não houver categorias da API, usar mocadas
    const cats = categorias && categorias.length > 0 ? categorias : [
      { id: 1, nome: 'Elétrica' },
      { id: 2, nome: 'Limpeza' },
      { id: 3, nome: 'Encanamento' }
    ];

    const carousel = document.getElementById('categoriesCarousel');
    if (carousel) {
      carousel.innerHTML = cats.slice(0, 3).map((cat, index) => `
        <div class="category-card ${index === 1 ? 'large' : ''}" 
             style="background-image: url('${backgroundImages[cat.nome] || ''}')"
             onclick="pageManager.navigate('servicos', { categoria: '${cat.nome}' })">
          <div class="category-fire-count">   
            <img src="images/local_fire_department.png" alt="Foguinho" class="category-fire-icon">
            <span class="category-count">${empresasPorCategoria[cat.nome] || 0}</span>
          </div>
          <div class="category-card-content">
            <h3 class="category-name">${cat.nome}</h3>
          </div>
        </div>
      `).join('');
    }
  },

  /**
   * Renderizar cards de empresas
   */
  renderCompanies: (empresas) => {
    const grid = document.getElementById('companiesGrid');
    if (grid && empresas && empresas.length > 0) {
      grid.innerHTML = empresas.slice(0, 6).map(empresa => `
        <div class="company-card" onclick="pageManager.navigate('empresa', { id: '${empresa.id}' })">
          <div class="company-header">
            <div class="company-avatar">${(empresa.razao_social || 'E').charAt(0)}</div>
            <div class="company-rating">
              <i data-lucide="star"></i>
              <span>${empresa.rating || 4.5}</span>
            </div>
          </div>
          <div class="company-info">
            <h3 class="company-name">${empresa.razao_social}</h3>
            <p class="company-zone">${empresa.zona}</p>
            <p class="company-categories">${empresa.categorias}</p>
          </div>
          <div class="company-actions">
            <a href="https://wa.me/${empresa.whatsapp.replace(/\D/g, '')}" target="_blank" class="action-btn whatsapp">
              <i data-lucide="message-circle"></i>
            </a>
            <a href="mailto:${empresa.email}" class="action-btn email">
              <i data-lucide="mail"></i>
            </a>
          </div>
        </div>
      `).join('');
    }
  },

  /**
   * Setup event listeners
   */
  setupEventListeners: () => {
    const searchInput = document.getElementById('searchInput');
    const searchBtn = document.getElementById('searchBtn');

    if (searchInput) {
      searchInput.addEventListener('keyup', debounce((e) => {
        if (e.target.value.length > 2) {
          // Aqui você pode adicionar busca de sugestões
        }
      }, 300));

      searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter' && e.target.value.length > 0) {
          pageManager.navigate('busca', { q: e.target.value });
        }
      });
    }

    if (searchBtn) {
      searchBtn.addEventListener('click', () => {
        if (searchInput && searchInput.value.length > 0) {
          pageManager.navigate('busca', { q: searchInput.value });
        }
      });
    }
  }
};

/**
 * DASHBOARD - Página do prestador
 */
const dashboard = {
  /**
   * Renderizar dashboard
   */
  render: async () => {
    try {
      const analytics = await api.empresas.analytics(usuario.get().id);

      const mainContent = document.getElementById('main-content');
      mainContent.innerHTML = `
        <div class="container" style="padding-top: 40px;">
          <h2 style="font-size: 32px; font-weight: 700; margin-bottom: 30px;">Dashboard</h2>

          <div class="dashboard-stats">
            <div class="stat-card">
              <div class="stat-icon">
                <i data-lucide="eye"></i>
              </div>
              <div class="stat-value">${analytics.analytics.acessosPerfil}</div>
              <div class="stat-label">Acessos ao Perfil</div>
            </div>

            <div class="stat-card">
              <div class="stat-icon">
                <i data-lucide="mail"></i>
              </div>
              <div class="stat-value">${analytics.analytics.acessosEmail}</div>
              <div class="stat-label">Acessos por Email</div>
            </div>

            <div class="stat-card">
              <div class="stat-icon">
                <i data-lucide="message-circle"></i>
              </div>
              <div class="stat-value">${analytics.analytics.acessosWhatsapp}</div>
              <div class="stat-label">Acessos por WhatsApp</div>
            </div>

            <div class="stat-card">
              <div class="stat-icon">
                <i data-lucide="star"></i>
              </div>
              <div class="stat-value">${analytics.analytics.avaliacaoMedia || '4.5'}</div>
              <div class="stat-label">Avaliação Média</div>
            </div>
          </div>

          <div class="profile-section">
            <h3 class="profile-section-title">Últimas Visualizações</h3>
            <div id="visualizacoesList" class="reviews-list"></div>
          </div>
        </div>
      `;

      // Initialize Lucide icons
      if (typeof lucide !== 'undefined') {
        lucide.createIcons();
      }

      // Carregar visualizações
      const visualizacoes = await api.empresas.visualizacoes(usuario.get().id);
      const vizList = document.getElementById('visualizacoesList');
      
      if (visualizacoes.visualizacoes && visualizacoes.visualizacoes.length > 0) {
        vizList.innerHTML = visualizacoes.visualizacoes.map(v => `
          <div class="review-card">
            <div class="review-header">
              <div class="review-author">
                <div class="review-avatar">${(v.nome || 'A').charAt(0)}</div>
                <div>
                  <div class="review-author-name">${v.nome || 'Usuário anônimo'}</div>
                  <div class="review-date">${v.email || 'Email não fornecido'}</div>
                </div>
              </div>
              <span style="background: var(--roxo-principal); color: white; padding: 5px 15px; border-radius: 20px; font-size: 14px; font-weight: 600;">
                ${v.total_acessos} acessos
              </span>
            </div>
          </div>
        `).join('');
      } else {
        vizList.innerHTML = '<p style="color: var(--cinza-texto); text-align: center; padding: 40px;">Nenhuma visualização ainda</p>';
      }

    } catch (erro) {
      console.error('Erro ao carregar dashboard:', erro);
    }
  }
};

// Inicializar quando a página é carregada
document.addEventListener('DOMContentLoaded', () => {
  const usuarioAtual = usuario.get();
  if (usuarioAtual.tipo === 'cliente') {
    home.render();
  } else {
    dashboard.render();
  }
});
