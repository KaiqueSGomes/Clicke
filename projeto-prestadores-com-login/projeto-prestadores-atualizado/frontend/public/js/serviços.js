const servicos = {
  render: async (categoria) => {
    const mainContent = document.getElementById('main-content');
    
    // Resetar background para branco
    document.body.classList.add('servicos-page');
    document.body.style.overflow = 'auto';
    document.body.style.width = '100%';
    document.body.style.margin = '0';
    document.body.style.padding = '0';
    
    mainContent.style.backgroundColor = '#FFFFFF';
    mainContent.style.backgroundImage = 'none';
    mainContent.style.width = '100%';
    mainContent.style.overflow = 'visible';
    
    // Dados mocados
    const empresasMocadas = {
      eletrica: [
        {
          id: 1,
          nome: 'Izemystem',
          rating: 4.7,
          zona: 'Zona Sul',
          categorias: ['Elétrica', 'CFTV'],
          whatsapp: '11988888888',
          patrocinado: true
        },
        {
          id: 2,
          nome: "Oak's",
          rating: 4.9,
          zona: 'Zona Leste',
          categorias: ['Elétrica', 'CFTV'],
          whatsapp: '11987654321',
          patrocinado: true
        },
        {
          id: 3,
          nome: "CLEANER'S",
          rating: 4.7,
          zona: 'Zona Sul',
          categorias: ['Elétrica', 'CFTV'],
          whatsapp: '11986543210',
          patrocinado: true
        },
        {
          id: 4,
          nome: 'ElectroTech',
          rating: 4.5,
          zona: 'Zona Norte',
          categorias: ['Elétrica', 'Automação'],
          whatsapp: '11985432109',
          patrocinado: false
        }
      ],
      limpeza: [
        {
          id: 5,
          nome: 'LimpaPro',
          rating: 4.8,
          zona: 'Zona Sul',
          categorias: ['Limpeza', 'Higienização'],
          whatsapp: '11984321098',
          patrocinado: true
        },
        {
          id: 6,
          nome: 'MundoLimpo',
          rating: 4.6,
          zona: 'Zona Leste',
          categorias: ['Limpeza', 'Desinfeção'],
          whatsapp: '11983210987',
          patrocinado: true
        },
        {
          id: 7,
          nome: 'Brilho Total',
          rating: 4.4,
          zona: 'Zona Oeste',
          categorias: ['Limpeza', 'Polimento'],
          whatsapp: '11982109876',
          patrocinado: false
        },
        {
          id: 8,
          nome: 'Limpar Bem',
          rating: 4.7,
          zona: 'Zona Central',
          categorias: ['Limpeza', 'Conservação'],
          whatsapp: '11981098765',
          patrocinado: false
        }
      ],
      pintura: [
        {
          id: 9,
          nome: 'PinturaArt',
          rating: 4.9,
          zona: 'Zona Sul',
          categorias: ['Pintura', 'Decoração'],
          whatsapp: '11980987654',
          patrocinado: true
        },
        {
          id: 10,
          nome: 'ColorBrush',
          rating: 4.5,
          zona: 'Zona Leste',
          categorias: ['Pintura', 'Restauração'],
          whatsapp: '11979876543',
          patrocinado: true
        },
        {
          id: 11,
          nome: 'Tinta e Cor',
          rating: 4.6,
          zona: 'Zona Norte',
          categorias: ['Pintura', 'Impermeabilização'],
          whatsapp: '11978765432',
          patrocinado: false
        },
        {
          id: 12,
          nome: 'Pintor Expert',
          rating: 4.8,
          zona: 'Zona Oeste',
          categorias: ['Pintura', 'Acabamento'],
          whatsapp: '11977654321',
          patrocinado: false
        }
      ]
    };

    const estadoApp = {
      categoriaAtiva: categoria || 'eletrica',
      paginaAtiva: {
        carousel1: 0,
        carousel2: 0,
        carousel3: 0
      }
    };

    const renderizarCards = (empresas, containerId) => {
      const container = document.getElementById(containerId);
      if (!container) return;

      const itemsPerPage = 2;
      const paginaAtual = estadoApp.paginaAtiva[containerId] || 0;
      const inicio = paginaAtual * itemsPerPage;
      const fim = inicio + itemsPerPage;
      const empresasPagina = empresas.slice(inicio, fim);

      container.innerHTML = empresasPagina.map(empresa => `
        <div class="company-card-servicos">
          <div class="company-header-servicos">
            <div class="company-info-servicos">
              <div class="company-avatar-servicos">${empresa.nome.charAt(0).toUpperCase()}</div>
              <div class="company-details-servicos">
                <div class="company-name-servicos">${empresa.nome}</div>
                <div class="company-rating-servicos">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                  </svg>
                  ${empresa.rating} - ${empresa.zona}
                </div>
              </div>
            </div>
            ${empresa.patrocinado ? `<div class="company-badge-servicos">PATROCINADO</div>` : ''}
          </div>
            <div class="teste-servicos">
            
            <div class="company-tags-servicos">
            ${empresa.categorias.map(cat => `<span class="company-tag-servicos">${cat}</span>`).join('')}
          </div>

          <div class="company-footer-servicos">
            <a href="https://wa.me/55${empresa.whatsapp.replace(/\D/g, '')}" target="_blank" class="company-whatsapp-servicos">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.67-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.076 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421-7.403h-.004a9.87 9.87 0 00-4.946 1.347l-.355.214-3.68-.964.984 3.595-.235.364a9.86 9.86 0 1513.6 5.45c.001-.314.014-.628.027-.942A7.006 7.006 0 0011.051 6.979z"/>
              </svg>
              Whatsapp
            </a>
            
            </div>
          
          </div>
        </div>
      `).join('');

      const indicadorId = containerId.replace('companiesCarousel', 'carouselIndicators');
      renderizarIndicadores(empresas.length, itemsPerPage, indicadorId, containerId);
    };

    const renderizarIndicadores = (totalEmpresas, itemsPerPage, indicadorId, containerId) => {
      const container = document.getElementById(indicadorId);
      if (!container) return;

      const totalPaginas = Math.ceil(totalEmpresas / itemsPerPage);
      const paginaAtual = estadoApp.paginaAtiva[containerId] || 0;

      container.innerHTML = Array(totalPaginas)
        .fill(null)
        .map((_, index) => `
          <button class="carousel-dot-servicos ${index === paginaAtual ? 'active' : ''}" 
                  onclick="mudarPagina('${containerId}', ${index})"></button>
        `)
        .join('');
    };

    window.mudarPagina = (containerId, novaPagina) => {
      estadoApp.paginaAtiva[containerId] = novaPagina;
      const empresas = empresasMocadas[estadoApp.categoriaAtiva];
      renderizarCards(empresas, containerId);
    };

    window.mudarCategoria = (categoria) => {
      estadoApp.categoriaAtiva = categoria;
      
      document.querySelectorAll('.category-btn-servicos').forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.category === categoria) {
          btn.classList.add('active');
        }
      });

      const tituloMap = {
        eletrica: 'Empresas mais procuradas para eletrica:',
        limpeza: 'Empresas mais procuradas para limpeza:',
        pintura: 'Empresas mais procuradas para pintura:'
      };

      document.getElementById('sectionTitle-servicos').textContent = tituloMap[categoria];

      estadoApp.paginaAtiva = {
        carousel1: 0,
        carousel2: 0,
        carousel3: 0
      };

      const empresas = empresasMocadas[categoria];
      renderizarCards(empresas, 'companiesCarousel-servicos');
      renderizarCards(empresas, 'companiesCarousel2-servicos');
      renderizarCards(empresas, 'companiesCarousel3-servicos');
    };

    mainContent.innerHTML = `
      <!-- Categories Section -->
      <section class="categories-section-servicos">
        <div class="categories-container-servicos">
          <div class="categories-left-servicos">
            <button class="category-btn-servicos active" data-category="eletrica" onclick="mudarCategoria('eletrica')">
              Elétrica
            </button>
            <button class="category-btn-servicos" data-category="limpeza" onclick="mudarCategoria('limpeza')">
              Limpeza
            </button>
            <button class="category-btn-servicos" data-category="pintura" onclick="mudarCategoria('pintura')">
              Pintura
            </button>
          </div>
        </div>
      </section>

      <!-- Search Section -->
      <section class="search-section-servicos">
        <div class="search-container-servicos">
          <svg class="search-icon-servicos" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="11" cy="11" r="8"></circle>
            <path d="m21 21-4.35-4.35"></path>
          </svg>
          <input 
            type="text" 
            class="search-input-servicos" 
            placeholder="Busque uma empresa ou prestador..."
          >
        </div>
      </section>

      <!-- Companies Section 1 -->
      <section class="companies-section-servicos">
        <h2 class="section-title-servicos" id="sectionTitle-servicos">Empresas mais procuradas para eletrica:</h2>
        
        <div class="companies-carousel-servicos" id="companiesCarousel-servicos">
          <!-- Cards serão renderizados aqui -->
        </div>

        <div class="carousel-indicators-servicos" id="carouselIndicators-servicos">
          <!-- Indicadores serão renderizados aqui -->
        </div>
      </section>

      <!-- Companies Section 2 -->
      <section class="companies-section-servicos">
        <h2 class="section-title-servicos">Perto de mim:</h2>
        
        <div class="companies-carousel-servicos" id="companiesCarousel2-servicos">
          <!-- Cards serão renderizados aqui -->
        </div>

        <div class="carousel-indicators-servicos" id="carouselIndicators2-servicos">
          <!-- Indicadores serão renderizados aqui -->
        </div>
      </section>

      <!-- Companies Section 3 -->
      <section class="companies-section-servicos">
        <h2 class="section-title-servicos">Perto de mim:</h2>
        
        <div class="companies-carousel-servicos" id="companiesCarousel3-servicos">
          <!-- Cards serão renderizados aqui -->
        </div>

        <div class="carousel-indicators-servicos" id="carouselIndicators3-servicos">
          <!-- Indicadores serão renderizados aqui -->
        </div>
      </section>


      <!-- Footer -->
  <footer class="footer-app-servicos">
    <div class="footer-container-servicos">
      <div class="footer-content-servicos">
        <div class="footer-section-app-servicos">
          <h3 class="footer-title-app-servicos">Halse</h3>
          <p class="footer-description-servicos">Conectando clientes e profissionais</p>
        </div>

        <div class="footer-section-app-servicos">
          <h4 class="footer-section-title-app-servicos">Acesso Rápido</h4>
          <a href="#home" class="footer-link-app-servicos">Início</a>
          <a href="#servicos" class="footer-link-app-servicos">Serviços</a>
          <a href="#perfil" class="footer-link-app-servicos">Meu perfil</a>
        </div>

        <div class="footer-section-app-servicos">
          <h4 class="footer-section-title-app-servicos">Contato</h4>
          <a href="mailto:contato@halse.com.br" class="footer-link-app-servicos">
            <i data-lucide="mail"></i>
            contato@halse.com.br
          </a>
          <a href="tel:+5511999999999" class="footer-link-app-servicos">
            <i data-lucide="phone"></i>
            (11) 99999-9999
          </a>
        </div>

        <div class="footer-cta-app-servicos">
          <p class="footer-cta-text-app-servicos">Quer impulsionar sua empresa?</p>
          <button class="footer-cta-btn-app-servicos">
            Impulsionar
            <i data-lucide="arrow-right"></i>
          </button>
        </div>
      </div>

      <div class="footer-bottom-app-servicos">
        <a href="#" class="footer-policy-app-servicos">Política de Privacidade</a>
        <span class="footer-divider-app-servicos">•</span>
        <a href="#" class="footer-policy-app-servicos">Termos de Uso</a>
      </div>
    </div>
  </footer>
    `;

    // Renderizar dados iniciais
    const empresasIniciais = empresasMocadas[estadoApp.categoriaAtiva];
    renderizarCards(empresasIniciais, 'companiesCarousel-servicos');
    renderizarCards(empresasIniciais, 'companiesCarousel2-servicos');
    renderizarCards(empresasIniciais, 'companiesCarousel3-servicos');
  }
};