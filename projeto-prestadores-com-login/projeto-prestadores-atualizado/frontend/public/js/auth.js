/**
 * AUTENTICAÇÃO - Login e Registro
 * Design PIXEL PERFECT baseado no Figma + Funcionalidade que FUNCIONA
 */

const auth = {
  /**
   * Renderizar página de login - PIXEL PERFECT + FUNCIONAL
   */
  renderLogin: () => {
    const app = document.getElementById('app');
    app.innerHTML = `
    <div class="card">
        <div class="card-left">
            <img src="images/imagem-roxo.png" alt="Design" class="card-image">
        </div>
        <div class="card-right">
            <div class="login-right">
            <h1 class="login-title">Olá!</h1>
            <p class="login-subtitle">Bem vindo à Halse.</p>

            <form id="loginForm" class="login-form">
              <div class="form-group">
                <input type="text" name="emailOuCpf" class="form-input" placeholder="Digite seu E-mail ou CPF" required>
              </div>

              <div class="form-group">
                <input type="password" name="senha" class="form-input" placeholder="Digite sua senha" required>
              </div>

              <div class="divider">
                <span class="divider-line"></span>
                <span class="divider-text">OU</span>
                <span class="divider-line"></span>
              </div>

              <button type="button" class="btn-google" id="googleBtn">
                Entrar com o Google
                <svg class="google-icon" width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M15.68 8.18c0-.54-.05-1.06-.14-1.56H8v2.95h4.3c-.19 1-.76 1.85-1.62 2.42v2.01h2.62c1.53-1.41 2.41-3.49 2.41-5.82z" fill="#4285F4"/>
                  <path d="M8 16c2.19 0 4.03-.73 5.37-1.96l-2.62-2.01c-.73.49-1.65.78-2.75.78-2.11 0-3.9-1.42-4.54-3.33H.76v2.08C2.08 14.09 4.84 16 8 16z" fill="#34A853"/>
                  <path d="M3.46 9.48c-.16-.49-.26-1-.26-1.53s.09-1.05.26-1.53V4.34H.76C.27 5.33 0 6.43 0 7.95s.27 2.62.76 3.61l2.7-2.08z" fill="#FBBC05"/>
                  <path d="M8 3.18c1.19 0 2.26.41 3.1 1.21l2.32-2.32C12.03.79 10.19 0 8 0 4.84 0 2.08 1.91.76 4.34l2.7 2.08c.64-1.91 2.43-3.24 4.54-3.24z" fill="#EB4335"/>
                </svg>
              </button>

              <button type="submit" class="btn-primary">Entrar</button>
            </form>

            <div class="login-footer">
              Não tem uma conta? <a href="#" id="criarLink">Criar</a>
            </div>
          </div>
        </div>
    </div>
    `;

    // Event listeners
    document.getElementById('loginForm').addEventListener('submit', auth.handleLogin);
    document.getElementById('criarLink').addEventListener('click', (e) => {
      e.preventDefault();
      auth.renderEscolhaCadastro();
    });
    document.getElementById('googleBtn').addEventListener('click', () => {
      mostrarNotificacao('Login com Google em desenvolvimento', 'info');
    });
  },

  /**
   * Renderizar escolha de tipo de cadastro
   */
  renderEscolhaCadastro: () => {
    const app = document.getElementById('app');
    app.innerHTML = `
     <div class="card">
        <div class="card-left">
            <img src="images/imagem-roxo.png" alt="Design" class="card-image">
        </div>
        <div class="card-right">
            <div class="login-right">
            <p class="login-subtitle2">Criar Conta</p>
            <p class="login-subtitle22">Como você deseja se cadastrar?</p>
              <button type="button" class="btn-empresa" id="empresaBtn">
                Prestador / Empresa 
              </button>
              <button type="submit" class="btn-pessoa" id="pessoaBtn">Pessoa</button>

              <div class="login-footer">
                Já tem uma conta? <a href="#" id="voltarBtn">Voltar ao Login</a>
              </div>    
          </div>
        </div>
    </div>
    `;

    document.getElementById('voltarBtn').addEventListener('click', () => {
      auth.renderLogin();
    });

    document.getElementById('pessoaBtn').addEventListener('click', () => {
      auth.renderRegistroPessoa();
    });

    document.getElementById('empresaBtn').addEventListener('click', () => {
      auth.renderRegistroEmpresa();
    });
  },

  /**
   * Renderizar registro de pessoa
   */
  renderRegistroPessoa: () => {
    const app = document.getElementById('app');
    app.innerHTML = `
      <div class="card">

        <div class="card-left">
            <img src="images/imagem-roxo.png" alt="Design" class="card-image">
        </div>

        <div class="card-right">
            <div class="login-right">
            <h1 class="login-title">Criar Conta</h1>
            <p class="login-subtitle">Pessoa Física</p>

          <div class="form-container">
            <form id="registroForm" class="login-form">
              <div class="form-group">
                <input type="text" name="nome" class="form-input-pessoa" placeholder="Seu nome completo" required>
              </div>

              <div class="form-group">
                <input type="email" name="email" class="form-input-pessoa" placeholder="Seu e-mail" required>
              </div>

              <div class="form-group">
                <input type="text" name="cpf" class="form-input-pessoa" placeholder="CPF (sem pontuação)" required>
              </div>
              </form>

              <form id="registroForm" class="login-form">
              <div class="form-group">
                <input type="password" name="senha" class="form-input-pessoa" placeholder="Crie uma senha" required>
              </div>

              <div class="form-group">
                <input type="password" name="confirmaSenha" class="form-input-pessoa" placeholder="Confirme sua senha" required>
              </div>

              <div class="form-group">
                <input type="tel" name="telefone" class="form-input-pessoa" placeholder="Seu telefone" required>
              </div>
            </form>
          </div>
          <button type="submit" class="btn-primary">Criar Conta</button>
            </div>
              <div class="login-footer">
                Já tem uma conta? <a href="#" id="voltarBtn">Voltar ao Login</a>
              </div>  
        </div>

    </div>
    `;

    document.getElementById('voltarBtn').addEventListener('click', () => {
      auth.renderEscolhaCadastro();
    });

    document.getElementById('registroForm').addEventListener('submit', auth.handleRegistroPessoa);
  },

  /**
   * Renderizar registro de empresa
   */
  renderRegistroEmpresa: () => {
    const app = document.getElementById('app');
    app.innerHTML = `
      <div class="card">
        <div class="card-left">
            <img src="images/imagem-roxo.png" alt="Design" class="card-image">
        </div>

        <div class="card-right">
            <div class="login-right-empresa">
              <h1 class="login-title">Criar Conta</h1>
              <p class="login-subtitle">Empresa</p>

              <form id="registroEmpresaForm" class="form-container">
              <div class="form-group-empresa">
                <label class="form-label2">Razão Social</label>
                <input type="text" name="razaoSocial" class="form-input-empresa" placeholder="Razão Social" required>
              </div>
              <div class="form-group-empresa">
                <label class="form-label2">E-mail</label>
                <input type="email" name="email" class="form-input-empresa" placeholder="E-mail da empresa" required>
              </div>
              </form>
              <form id="registroEmpresaForm" class="form-container">
              <div class="form-group-empresa">
                <label class="form-label2">CNPJ</label>
                <input type="text" name="cnpj" class="form-input-empresa" placeholder="CNPJ (sem pontuação)" required>
              </div>

              <div class="form-group-empresa">
                <label class="form-label2 ">Telefone</label>
                <input type="tel" name="telefone" class="form-input-empresa" placeholder="Telefone / Whatsapp" required>
              </div>
            </form>
              <button type="submit" class="btn-primary" id="btn-proximo">Proximo</button>
              <div class="login-footer">
                Já tem uma conta? <a href="#" id="voltarBtn">Voltar ao Login</a>
              </div>  
          </div>
        </div>
    </div>
    `;

    document.getElementById('voltarBtn').addEventListener('click', () => {
      auth.renderEscolhaCadastro();
    });

    document.getElementById('btn-proximo').addEventListener('click', () => {
      auth.renderRegistroEmpresaProximo();
    });
  },


renderRegistroEmpresaProximo: () => {
    const app = document.getElementById('app');
    app.innerHTML = `
      <div class="card">
        <div class="card-left">
            <img src="images/imagem-roxo.png" alt="Design" class="card-image">
        </div>

        <div class="card-right">
            <div class="login-right-empresa2">
              <h1 class="login-title">Criar Conta</h1>
              <p class="login-subtitle">Empresa</p>

              <form id="registroEmpresaForm" class="form-container">
              <div class="form-group-empresa">
                <input type="password" name="senha" class="form-input-empresa2" placeholder="Crie uma senha" required>
              </div>
              </form>
              <form id="registroEmpresaForm" class="form-container">
              <div class="form-group-empresa">
                <input type="password" name="confirmaSenha" class="form-input-empresa2" placeholder="Confirme sua senha" required>
              </div>
            </form>

            <div class="form-group-empresa">
  <label class="form-label">Categorias</label>
  <div class="categoria-dropdown">
    <button type="button" class="categoria-btn" id="categoriaBtnDropdown">
      Selecione uma ou mais categorias:
      <svg width="12" height="8" viewBox="0 0 12 8" fill="none">
        <path d="M1 1L6 6L11 1" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      </svg>
    </button>
    <div class="categoria-menu" id="categoriaMenu">
      <div class="categoria-item" data-value="eletrica">Elétrica</div>
      <div class="categoria-item" data-value="seguranca">Segurança</div>
      <div class="categoria-item" data-value="pintura">Pintura</div>
      <div class="categoria-item" data-value="limpeza">Limpeza</div>
      <div class="categoria-item" data-value="outro">Outro</div>
    </div>
  </div>
  <input type="text" id="categoriaCustom" class="form-input-pessoa" placeholder="Digite sua categoria" style="display: none; margin-top: 10px;">
</div>
              <button type="submit" class="btn-primary" id="btn-proximo">Criar Conta</button>
              <div class="login-footer">
                Já tem uma conta? <a href="#" id="voltarBtn">Voltar ao Login</a>
              </div>  
          </div>
        </div>
    </div>
    `;
    
            // ← COLOQUE O JAVASCRIPT AQUI, DEPOIS DO innerHTML
    const categoriaBtnDropdown = document.getElementById('categoriaBtnDropdown');
    const categoriaMenu = document.getElementById('categoriaMenu');
    const categoriaItems = document.querySelectorAll('.categoria-item');
    const categoriaCustom = document.getElementById('categoriaCustom');

    categoriaBtnDropdown.addEventListener('click', (e) => {
      e.preventDefault();
      categoriaMenu.classList.toggle('active');
      categoriaBtnDropdown.classList.toggle('active');
    });

    categoriaItems.forEach(item => {
      item.addEventListener('click', (e) => {
        e.preventDefault();
        const value = item.dataset.value;
        
        if (value === 'outro') {
          categoriaCustom.style.display = 'block';
          categoriaCustom.focus();
          item.classList.add('selected');
        } else {
          categoriaCustom.style.display = 'none';
          item.classList.add('selected');
        }
        
        categoriaItems.forEach(i => {
          if (i !== item) i.classList.remove('selected');
        });
        
        categoriaMenu.classList.remove('active');
        categoriaBtnDropdown.classList.remove('active');
        categoriaBtnDropdown.textContent = item.textContent;
      });
    });

    document.addEventListener('click', (e) => {
      if (!e.target.closest('.categoria-dropdown')) {
        categoriaMenu.classList.remove('active');
        categoriaBtnDropdown.classList.remove('active');
      }
    });

    // Event listeners do form
    document.getElementById('registroEmpresaForm').addEventListener('submit', auth.handleRegistroEmpresa);
    document.getElementById('voltarBtn').addEventListener('click', () => {
      auth.renderEscolhaCadastro();
    });

    document.getElementById('voltarBtn').addEventListener('click', () => {
      auth.renderRegistroEmpresa();
    });

    document.getElementById('registroEmpresaForm').addEventListener('submit', auth.handleRegistroEmpresa);
  

  
  },














  /**
   * Handle Login - FUNCIONAL COM ESTILIZAÇÃO BONITA
   */
  handleLogin: async (e) => {
    e.preventDefault();
    const form = e.target;
    const emailOuCpf = form.querySelector('[name="emailOuCpf"]').value;
    const senha = form.querySelector('[name="senha"]').value;

    const botao = form.querySelector('button[type="submit"]');
    botao.disabled = true;
    botao.innerHTML = '<span class="loading"></span> Entrando...';

    try {
      // ✅ CORRIGIDO: Detecta se é email ou CPF
      let email = null;
      let cpf = null;

      if (emailOuCpf.includes('@')) {
        // É email
        email = emailOuCpf;
      } else {
        // É CPF - remove formatação
        cpf = emailOuCpf.replace(/\D/g, '');
      }

      // ✅ Passa os 3 parâmetros corretamente
      const res = await api.auth.login(email, cpf, senha);

      if (res.sucesso) {
  token.set(res.token);
  usuario.set(res.usuario);
  mostrarNotificacao('Login realizado com sucesso!', 'success');
  
  // ✅ Chama app.renderApp() ANTES de redirecionar
  app.renderApp();
  
  if (res.usuario.tipo === 'cliente') {
    app.navigateTo('home');
  } else {
    app.navigateTo('dashboard');
  }
}

    } catch (erro) {
      mostrarNotificacao(erro.message || 'Erro ao fazer login', 'danger');
    } finally {
      botao.disabled = false;
      botao.innerHTML = 'Entrar';
    }
  },


  /**
   * Handle Registro Pessoa
   */
  handleRegistroPessoa: async (e) => {
    e.preventDefault();
    const form = e.target;
    const dados = {
      nome: form.querySelector('[name="nome"]').value,
      email: form.querySelector('[name="email"]').value,
      cpf: form.querySelector('[name="cpf"]').value,
      telefone: form.querySelector('[name="telefone"]').value,
      senha: form.querySelector('[name="senha"]').value,
      confirmaSenha: form.querySelector('[name="confirmaSenha"]').value
    };

    if (dados.senha !== dados.confirmaSenha) {
      mostrarNotificacao('As senhas não coincidem', 'danger');
      return;
    }

    const botao = form.querySelector('button[type="submit"]');
    botao.disabled = true;
    botao.innerHTML = '<span class="loading"></span> Criando conta...';

    try {
      const res = await api.auth.registroCliente(dados);
      if (res.sucesso) {
        mostrarNotificacao('Conta criada com sucesso! Faça login.', 'success');
        setTimeout(() => auth.renderLogin(), 2000);
      }
    } catch (erro) {
      mostrarNotificacao(erro.message || 'Erro ao criar conta', 'danger');
    } finally {
      botao.disabled = false;
      botao.innerHTML = 'Criar Conta';
    }
  },

  /**
   * Handle Registro Empresa
   */
  handleRegistroEmpresa: async (e) => {
    e.preventDefault();
    const form = e.target;
    const dados = {
      nomeEmpresa: form.querySelector('[name="nomeEmpresa"]').value,
      email: form.querySelector('[name="email"]').value,
      cnpj: form.querySelector('[name="cnpj"]').value,
      telefone: form.querySelector('[name="telefone"]').value,
      senha: form.querySelector('[name="senha"]').value,
      confirmaSenha: form.querySelector('[name="confirmaSenha"]').value
    };

    if (dados.senha !== dados.confirmaSenha) {
      mostrarNotificacao('As senhas não coincidem', 'danger');
      return;
    }

    const botao = form.querySelector('button[type="submit"]');
    botao.disabled = true;
    botao.innerHTML = '<span class="loading"></span> Criando conta...';

    try {
      const res = await api.auth.registroEmpresa(dados);
      if (res.sucesso) {
        mostrarNotificacao('Conta criada com sucesso! Faça login.', 'success');
        setTimeout(() => auth.renderLogin(), 2000);
      }
    } catch (erro) {
      mostrarNotificacao(erro.message || 'Erro ao criar conta', 'danger');
    } finally {
      botao.disabled = false;
      botao.innerHTML = 'Criar Conta';
    }
  }
};