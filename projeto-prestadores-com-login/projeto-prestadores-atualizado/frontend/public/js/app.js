/**
 * APP - Controlador principal da aplicação
 * Design baseado no Figma
 */

const app = {
  /**
   * Inicializar aplicação
   */


  init: () => {
    console.log('Inicializando aplicação...');
    
    // Verificar se usuário está autenticado
    if (token.isValid()) {
      app.renderApp();
      app.navigateTo(window.location.hash.slice(1) || 'home');
    } else {
      auth.renderLogin();
    }

    // Listener para mudanças de hash
    window.addEventListener('hashchange', () => {
      if (token.isValid()) {
        app.navigateTo(window.location.hash.slice(1) || 'home');
      }
    });
  },

  /**
   * Renderizar layout principal da aplicação
   */
  renderApp: () => {
    const appElement = document.getElementById('app');
    const usuarioAtual = usuario.get();

    appElement.innerHTML = `
      <!-- Header -->
      <header class="header">
        <div class="header-container">
          <a href="#home" class="logo">logo</a>
          
          <nav class="nav-menu">
            <a href="#home" class="nav-link active" data-page="home">Início</a>
            <a href="#servicos" class="nav-link" data-page="servicos">Serviços</a>
            <a href="#perfil" class="nav-link" data-page="perfil">Meu perfil</a>
          </nav>

          <div class="header-actions">
            <div class="header-icon" id="configBtn" title="Configurações">
              <i data-lucide="settings"></i>
            </div>
          </div>
        </div>
      </header>

      <!-- Main Content -->
      <main id="main-content" class="main-content"></main>

      
      <!-- User Menu Dropdown (hidden by default) -->
      <div class="modal-overlay" id="userMenuModal">
        <div class="modal">
          <div class="modal-header">
            <h3 class="modal-title">Configurações</h3>
            <button class="modal-close" id="closeUserMenu">
              <i data-lucide="x"></i>
            </button>
          </div>
          <div class="modal-body">
            <div style="display: flex; align-items: center; gap: 15px; margin-bottom: 20px; padding: 15px; background: var(--fundo-claro); border-radius: 15px;">
              <div class="user-avatar">${usuarioAtual.nome.charAt(0).toUpperCase()}</div>
              <div>
                <div style="font-weight: 700; font-size: 18px;">${usuarioAtual.nome}</div>
                <div style="color: var(--cinza-texto); font-size: 14px;">${usuarioAtual.email}</div>
              </div>
            </div>
            
            <a href="#perfil" class="footer-link" style="color: var(--texto-escuro); padding: 12px 0; border-bottom: 1px solid var(--borda-clara);">
              <i data-lucide="user"></i>
              Minha conta
            </a>
            <a href="#historico" class="footer-link" style="color: var(--texto-escuro); padding: 12px 0; border-bottom: 1px solid var(--borda-clara);">
              <i data-lucide="clock"></i>
              Histórico
            </a>
            <a href="#" id="logoutBtn" class="footer-link" style="color: #FF4444; padding: 12px 0;">
              <i data-lucide="log-out"></i>
              Sair
            </a>
          </div>
        </div>
      </div>
    `;

    // Initialize Lucide icons
    if (typeof lucide !== 'undefined') {
      lucide.createIcons();
    }

    // Event listeners
    document.getElementById('configBtn').addEventListener('click', () => {
      document.getElementById('userMenuModal').classList.add('active');
      if (typeof lucide !== 'undefined') {
        lucide.createIcons();
      }
    });

    document.getElementById('closeUserMenu').addEventListener('click', () => {
      document.getElementById('userMenuModal').classList.remove('active');
    });

    document.getElementById('userMenuModal').addEventListener('click', (e) => {
      if (e.target.id === 'userMenuModal') {
        document.getElementById('userMenuModal').classList.remove('active');
      }
    });

    document.getElementById('logoutBtn').addEventListener('click', async (e) => {
      e.preventDefault();
      try {
        await api.auth.logout();
      } catch (erro) {
        console.error('Erro ao fazer logout:', erro);
      }
      token.remove();
      usuario.remove();
      auth.renderLogin();
    });
  },

  /**
   * Navegar para página
   */
navigateTo: (pagina) => {
  // Extrair apenas o nome da página (sem parâmetros)
  const paginaNome = pagina.split('?')[0];
  
  const mainContent = document.getElementById('main-content');
  const usuarioAtual = usuario.get();

  // Fechar modal se estiver aberto
  const modal = document.getElementById('userMenuModal');
  if (modal) {
    modal.classList.remove('active');
  }

  // Atualizar links ativos
  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('data-page') === paginaNome) {
      link.classList.add('active');
    }
  });

  // Scroll to top
  window.scrollTo(0, 0);

  switch (paginaNome) {
    case 'home':
      if (usuarioAtual.tipo === 'cliente') {
        home.render();
      } else {
        dashboard.render();
      }
      break;
    case 'servicos':
      const categoria = obterParametro('categoria');
      servicos.render(categoria);
      break;
    case 'perfil':
      perfil.render();
      break;
    case 'empresa':
      const empresaId = obterParametro('id');
      if (empresaId) {
        perfil.renderEmpresa(empresaId);
      }
      break;
    case 'busca':
      const query = obterParametro('q');
      busca.render(query);
      break;
    default:
      mainContent.innerHTML = '';
      break;


  }
},


  /**
   * Navegar com parâmetros
   */
  navigate: (pagina, params = {}) => {
    let hash = `#${pagina}`;
    if (Object.keys(params).length > 0) {
      const queryString = Object.entries(params)
        .map(([key, value]) => `${key}=${encodeURIComponent(value)}`)
        .join('&');
      hash += `?${queryString}`;
    }
    window.location.hash = hash;
  }
};

/**
 * Obter parâmetro da URL
 */
function obterParametro(nome) {
  const hash = window.location.hash;
  const queryIndex = hash.indexOf('?');
  if (queryIndex === -1) return null;
  
  const queryString = hash.slice(queryIndex + 1);
  const params = new URLSearchParams(queryString);
  return params.get(nome);
}

// Iniciar aplicação quando DOM estiver pronto
document.addEventListener('DOMContentLoaded', app.init);