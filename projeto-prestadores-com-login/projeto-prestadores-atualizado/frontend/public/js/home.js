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
    const mainContent = document.getElementById('main-content');
    mainContent.innerHTML = `
      <div class="loading-overlay">
        <div class="spinner"></div>
      </div>
    `;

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

      mainContent.innerHTML = `
        <!-- Banner Section -->
        <section class="banner-section">
          <div class="banner-container">
            <div class="banner-placeholder asset-animated-images"></div>
          </div>
          <div class="carousel-indicators">
            <div class="carousel-dot asset-ellipse-60 active"></div>
            <div class="carousel-dot asset-ellipse-50"></div>
            <div class="carousel-dot asset-ellipse-51"></div>
          </div>
        </section>

        <!-- Search Section -->
        <section class="search-section">
          <div class="search-container">
            <div class="search-bar-wrapper">
              <input 
                type="text" 
                id="searchInput" 
                class="search-bar-input" 
                placeholder="Procurar um profissional..."
              >
              <button class="search-bar-button" id="searchBtn">
                <i data-lucide="search" class="search-icon"></i>
              </button>
            </div>
          </div>
        </section>

        <!-- Categories Section -->
        <section class="categories-section">
          <div class="container">
            <div class="section-header">
              <h2 class="section-title">Serviços mais procurados:</h2>
              <a href="#servicos" class="ver-mais">Ver mais</a>
            </div>
            
            <!-- Carrossel com 3 cards visíveis -->
            <div class="carousel-wrapper">
              <div class="carousel-container" id="categoriesCarousel">
                ${home.renderCategories(categorias)}
              </div>
            </div>
          </div>
        </section>

        <!-- Companies Section -->
        <section class="companies-section">
          <div class="container">
            <div class="section-header">
              <h2 class="section-title">
                Empresas recomendadas na sua região: 
                <span class="section-subtitle">(Pernambucanos)</span>
              </h2>
              <a href="#empresas" class="ver-mais ver-mais-laranja">Ver mais</a>
            </div>
            ${home.renderCompanies(recomendacoes)}
          </div>
        </section>

        <!-- Boost Section -->
        <section class="boost-section">
          <div class="boost-container">
            <div class="boost-content">
              <h1 class="boost-title">Impulsione sua empresa!</h1>
              <p class="boost-subtitle">Anuncie seus serviços e alcance milhares de clientes em todo o Brasil.</p>
              <button class="boost-btn">
                Quero anunciar
                <i data-lucide="arrow-right"></i>
              </button>
            </div>
          </div>
        </section>

        <!-- Footer -->
        <footer class="footer">
          <div class="footer-top">
            <h2 class="footer-title">Halse</h2>
            
            <div class="footer-section">
              <h4 class="footer-section-title">Acesso rápido</h4>
              <a href="#" class="footer-link">Início</a>
              <a href="#" class="footer-link">Serviços</a>
              <a href="#" class="footer-link">Meu perfil</a>
            </div>
            
            <div class="footer-section">
              <h4 class="footer-section-title">Contato</h4>
              <a href="#" class="footer-link">
                <i data-lucide="mail"></i>
                contato@halse.com.br
              </a>
              <a href="#" class="footer-link">
                <i data-lucide="phone"></i>
                (11) 99999-9999
              </a>
            </div>
            
            <div class="footer-cta">
              <p class="footer-cta-text">Quer impulsionar sua empresa?</p>
              <button class="footer-cta-btn">
                Impulsionar
                <i data-lucide="arrow-right"></i>
              </button>
            </div>
          </div>
          
          <div class="footer-bottom">
            <span class="footer-policy">Política de Privacidade</span>
            <span class="footer-policy">Termos de Uso</span>
          </div>
        </footer>
      `;

      // Initialize Lucide icons
      if (typeof lucide !== 'undefined') {
        lucide.createIcons();
      }

      // Event listeners
      const searchInput = document.getElementById('searchInput');
      const searchBtn = document.getElementById('searchBtn');

      if (searchInput) {
        searchInput.addEventListener('keyup', debounce((e) => {
          if (e.target.value.length > 2) {
            busca.buscarSugestoes(e.target.value);
          }
        }, 300));

        searchInput.addEventListener('keypress', (e) => {
          if (e.key === 'Enter' && e.target.value.length > 0) {
            app.navigate('busca', { q: e.target.value });
          }
        });
      }

      if (searchBtn) {
        searchBtn.addEventListener('click', () => {
          if (searchInput.value.length > 0) {
            app.navigate('busca', { q: searchInput.value });
          }
        });
      }

    } catch (erro) {
      console.error('Erro ao carregar home:', erro);
      mainContent.innerHTML = `
        <div class="container">
          <div class="toast error">${erro.message}</div>
        </div>
      `;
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

    return cats.slice(0, 3).map((cat, index) => `
      <div class="category-card ${index === 1 ? 'large' : ''}" 
           style="background-image: url('${backgroundImages[cat.nome] || ''}')"
           onclick="app.navigate('servicos', { categoria: '${cat.nome}' })">
        <div class="category-fire-count">   
          <img src="images/local_fire_department.png" alt="Foguinho" class="category-fire-icon">
          <span class="category-count">${empresasPorCategoria[cat.nome] || 0}</span>
        </div>
        <div class="category-card-content">
          <h3 class="category-name">${cat.nome}</h3>
        </div>
      </div>
    `).join('');
  },

  /**
   * Renderizar cards de empresas
   */
  renderCompanies: (empresas) => {
    return `<div class="companies-container" style="background-image: url('images/companies-container2.png')">
      <div class="companies-grid"></div>
    </div>`;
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
    const mainContent = document.getElementById('main-content');
    mainContent.innerHTML = `
      <div class="loading-overlay">
        <div class="spinner"></div>
      </div>
    `;

    try {
      const analytics = await api.empresas.analytics(usuario.get().id);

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
      mainContent.innerHTML = `
        <div class="container">
          <div class="toast error">${erro.message}</div>
        </div>
      `;
    }
  }
};