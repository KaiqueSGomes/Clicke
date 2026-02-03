/**
 * NAVEGAÇÃO - Sistema de carregamento de páginas
 * Permite navegação entre páginas sem recarregar a aplicação
 */

const pageManager = {
  // Configuração das páginas
  pages: {
    'login': { 
      html: 'pages/login/login.html', 
      js: 'pages/login/login.js', 
      css: 'pages/login/login.css',
      requiresAuth: false
    },
    'home': { 
      html: 'pages/home/home.html', 
      js: 'pages/home/home.js', 
      css: 'pages/home/home.css',
      requiresAuth: true
    },
    'busca': { 
      html: 'pages/busca/busca.html', 
      js: 'pages/busca/busca.js', 
      css: 'pages/busca/busca.css',
      requiresAuth: true
    },
    'servicos': { 
      html: 'pages/servicos/servicos.html', 
      js: 'pages/servicos/servicos.js', 
      css: 'pages/servicos/servicos.css',
      requiresAuth: true
    },
    'perfil': { 
      html: 'pages/perfil/perfil.html', 
      js: 'pages/perfil/perfil.js', 
      css: 'pages/perfil/perfil.css',
      requiresAuth: true
    },
    'dashboard': { 
      html: 'pages/dashboard/dashboard.html', 
      js: 'pages/dashboard/dashboard.js', 
      css: 'pages/dashboard/dashboard.css',
      requiresAuth: true
    }
  },

  currentPage: null,
  currentScript: null,

  /**
   * Carregar uma página
   */
  loadPage: async function(pageName, params = {}) {
    const pageConfig = this.pages[pageName];
    
    if (!pageConfig) {
      console.error(`Página ${pageName} não encontrada`);
      return;
    }

    // Verificar autenticação
    if (pageConfig.requiresAuth && !token.isValid()) {
      window.location.hash = '#login';
      return;
    }

    try {
      // Remover script anterior
      if (this.currentScript) {
        document.body.removeChild(this.currentScript);
        this.currentScript = null;
      }

      // Carregar HTML
      const response = await fetch(pageConfig.html);
      if (!response.ok) throw new Error(`Erro ao carregar ${pageConfig.html}`);
      
      const html = await response.text();
      const container = document.getElementById('main-content');
      if (container) {
        container.innerHTML = html;
      }

      // Carregar CSS
      const cssLink = document.getElementById('page-css');
      if (cssLink) {
        cssLink.href = pageConfig.css;
      }

      // Carregar JS
      const script = document.createElement('script');
      script.src = pageConfig.js;
      script.onerror = () => console.error(`Erro ao carregar ${pageConfig.js}`);
      document.body.appendChild(script);
      this.currentScript = script;

      this.currentPage = pageName;

      // Scroll para o topo
      window.scrollTo(0, 0);

      // Reinicializar ícones Lucide se disponível
      if (typeof lucide !== 'undefined') {
        lucide.createIcons();
      }

    } catch (error) {
      console.error(`Erro ao carregar página ${pageName}:`, error);
    }
  },

  /**
   * Navegar para uma página com parâmetros
   */
  navigate: function(pageName, params = {}) {
    let hash = `#${pageName}`;
    if (Object.keys(params).length > 0) {
      const queryString = Object.entries(params)
        .map(([key, value]) => `${key}=${encodeURIComponent(value)}`)
        .join('&');
      hash += `?${queryString}`;
    }
    window.location.hash = hash;
  },

  /**
   * Obter parâmetro da URL
   */
  getParam: function(name) {
    const hash = window.location.hash;
    const queryIndex = hash.indexOf('?');
    if (queryIndex === -1) return null;
    
    const queryString = hash.slice(queryIndex + 1);
    const params = new URLSearchParams(queryString);
    return params.get(name);
  },

  /**
   * Inicializar o gerenciador de páginas
   */
  init: function() {
    // Listener para mudanças de hash
    window.addEventListener('hashchange', () => {
      const hash = window.location.hash.slice(1) || 'home';
      const [page] = hash.split('?');
      this.loadPage(page);
    });

    // Carregar página inicial
    const hash = window.location.hash.slice(1) || 'home';
    const [page] = hash.split('?');
    this.loadPage(page);
  }
};

// Inicializar quando o DOM estiver pronto
document.addEventListener('DOMContentLoaded', () => {
  pageManager.init();
});
