const perfil = {
  render: async () => {
    const mainContent = document.getElementById('main-content');

    // Limpa o conteúdo anterior e define o fundo
    mainContent.innerHTML = '';
    mainContent.style.backgroundColor = '#F4F6F8';
    mainContent.style.backgroundImage = 'none';

    // Dados mocados do usuário e empresas
    const usuario = {
      nome: "Kaique Gomes",
      email: "eletricarapido@gmail.com",
      telefone: "+55 (11) 98354-8665",
      endereco: "Av. Cupecê, 2109 - Diadema"
    };

    const empresasSalvas = [
      {
        id: 1,
        nome: 'Izemystem',
        rating: 4.7,
        zona: 'Zona Sul',
        categorias: ['Elétrica', 'CFTV'],
        patrocinado: true
      },
      {
        id: 2,
        nome: "Oak's",
        rating: 4.9,
        zona: 'Zona Leste',
        categorias: ['Elétrica', 'CFTV'],
        patrocinado: true
      }
    ];

    const historicoEmpresas = [
      {
        id: 3,
        nome: "CLEANER'S",
        rating: 4.7,
        zona: 'Zona Sul',
        categorias: ['Elétrica', 'CFTV'],
        patrocinado: false
      },
      {
        id: 4,
        nome: 'ElectroTech',
        rating: 4.5,
        zona: 'Zona Norte',
        categorias: ['Elétrica', 'Automação'],
        patrocinado: false
      }
    ];

    // Template HTML da página de perfil
    const profileHTML = `
      <div class="profile-page-background"></div>
      <div class="profile-container">
        <div class="profile-card">
          <div class="profile-avatar">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-user"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
          </div>
          <h1 class="profile-name">${usuario.nome}</h1>
          <div class="profile-info">
            <div class="profile-info-item">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-mail"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
              <span>${usuario.email}</span>
            </div>
            <div class="profile-info-item">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-phone"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
              <span>${usuario.telefone}</span>
            </div>
            <div class="profile-info-item">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-map-pin"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
              <span>${usuario.endereco}</span>
            </div>
          </div>
        </div>

        <div class="profile-section">
          <h2 class="profile-section-title">Empresas Salvas:</h2>
          <div class="profile-companies-grid">
            ${empresasSalvas.map(empresa => renderCompanyCard(empresa)).join('')}
          </div>
        </div>

        <div class="profile-section">
          <h2 class="profile-section-title">Histórico de empresas:</h2>
          <div class="profile-companies-grid">
            ${historicoEmpresas.map(empresa => renderCompanyCard(empresa)).join('')}
          </div>
        </div>
      </div>
    `;

    mainContent.innerHTML = profileHTML;
    lucide.createIcons(); // Para renderizar os ícones
  }
};

// Função para renderizar o card da empresa (reutilizando a lógica)
function renderCompanyCard(empresa) {
  return `
    <div class="company-card-profile">
        <div class="company-header-servicos">
            <div class="company-info-servicos">
                <div class="company-avatar-servicos">${empresa.nome.charAt(0).toUpperCase()}</div>
                <div class="company-details-servicos">
                    <div class="company-name-servicos">${empresa.nome}</div>
                    <div class="company-rating-servicos">
                        <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
                        ${empresa.rating} - ${empresa.zona}
                    </div>
                </div>
            </div>
            ${empresa.patrocinado ? `<div class="company-badge-servicos">PATROCINADO</div>` : ''}
        </div>
        <div class="company-tags-servicos">
            ${empresa.categorias.map(cat => `<span class="company-tag-servicos">${cat}</span>`).join('')}
        </div>
        <div class="company-footer-servicos">
             <a href="#" class="company-whatsapp-servicos">Whatsapp</a>
        </div>
    </div>
  `;
}