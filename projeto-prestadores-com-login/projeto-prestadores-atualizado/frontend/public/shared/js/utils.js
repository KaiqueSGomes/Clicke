/**
 * UTILITÁRIOS - Funções auxiliares
 */

// Configuração da API
const API_URL = 'http://localhost:3000/api';

// Armazenamento local
const storage = {
  set: (key, value) => localStorage.setItem(key, JSON.stringify(value)),
  get: (key) => {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : null;
  },
  remove: (key) => localStorage.removeItem(key),
  clear: () => localStorage.clear()
};

// Token JWT
const token = {
  set: (t) => storage.set('token', t),
  get: () => storage.get('token'),
  remove: () => storage.remove('token'),
  isValid: () => {
    const t = token.get();
    return t && t.length > 0;
  }
};

// Usuário
const usuario = {
  set: (u) => storage.set('usuario', u),
  get: () => storage.get('usuario'),
  remove: () => storage.remove('usuario'),
  getTipo: () => usuario.get()?.tipo || null,
  getId: () => usuario.get()?.id || null
};

/**
 * Validadores
 */
const validadores = {
  email: (email) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  },

  cpf: (cpf) => {
    cpf = cpf.replace(/[^\d]/g, '');
    if (cpf.length !== 11) return false;
    if (/^(\d)\1{10}$/.test(cpf)) return false;

    let soma = 0;
    for (let i = 0; i < 9; i++) {
      soma += parseInt(cpf[i]) * (10 - i);
    }
    let resto = soma % 11;
    let digito1 = resto < 2 ? 0 : 11 - resto;

    soma = 0;
    for (let i = 0; i < 10; i++) {
      soma += parseInt(cpf[i]) * (11 - i);
    }
    resto = soma % 11;
    let digito2 = resto < 2 ? 0 : 11 - resto;

    return digito1 === parseInt(cpf[9]) && digito2 === parseInt(cpf[10]);
  },

  cnpj: (cnpj) => {
    cnpj = cnpj.replace(/[^\d]/g, '');
    if (cnpj.length !== 14) return false;
    if (/^(\d)\1{13}$/.test(cnpj)) return false;

    let tamanho = cnpj.length - 2;
    let numeros = cnpj.substring(0, tamanho);
    let digitos = cnpj.substring(tamanho);
    let soma = 0;
    let pos = tamanho - 7;

    for (let i = tamanho; i >= 1; i--) {
      soma += numeros.charAt(tamanho - i) * pos--;
      if (pos < 2) pos = 9;
    }

    let resultado = soma % 11 < 2 ? 0 : 11 - soma % 11;
    if (resultado !== parseInt(digitos.charAt(0))) return false;

    tamanho = tamanho + 1;
    numeros = cnpj.substring(0, tamanho);
    soma = 0;
    pos = tamanho - 7;

    for (let i = tamanho; i >= 1; i--) {
      soma += numeros.charAt(tamanho - i) * pos--;
      if (pos < 2) pos = 9;
    }

    resultado = soma % 11 < 2 ? 0 : 11 - soma % 11;
    return resultado === parseInt(digitos.charAt(1));
  },

  telefone: (telefone) => {
    const apenasNumeros = telefone.replace(/[^\d]/g, '');
    return apenasNumeros.length >= 10 && apenasNumeros.length <= 11;
  },

  cep: (cep) => {
    const regex = /^\d{5}-?\d{3}$/;
    return regex.test(cep);
  },

  senha: (senha) => {
    return senha && senha.length >= 6;
  }
};

/**
 * Formatadores
 */
const formatadores = {
  cpf: (cpf) => {
    const apenasNumeros = cpf.replace(/[^\d]/g, '');
    return apenasNumeros.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4');
  },

  cnpj: (cnpj) => {
    const apenasNumeros = cnpj.replace(/[^\d]/g, '');
    return apenasNumeros.replace(/(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})/, '$1.$2.$3/$4-$5');
  },

  telefone: (telefone) => {
    const apenasNumeros = telefone.replace(/[^\d]/g, '');
    if (apenasNumeros.length === 11) {
      return apenasNumeros.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
    }
    return apenasNumeros.replace(/(\d{2})(\d{4})(\d{4})/, '($1) $2-$3');
  },

  cep: (cep) => {
    const apenasNumeros = cep.replace(/[^\d]/g, '');
    return apenasNumeros.replace(/(\d{5})(\d{3})/, '$1-$2');
  },

  moeda: (valor) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(valor);
  },

  data: (data) => {
    return new Intl.DateTimeFormat('pt-BR', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    }).format(new Date(data));
  },

  dataHora: (data) => {
    return new Intl.DateTimeFormat('pt-BR', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    }).format(new Date(data));
  }
};

/**
 * Buscar endereço por CEP (ViaCEP)
 */
async function buscarEnderecoPorCEP(cep) {
  try {
    const apenasNumeros = cep.replace(/[^\d]/g, '');
    
    if (apenasNumeros.length !== 8) {
      return null;
    }

    const response = await fetch(`https://viacep.com.br/ws/${apenasNumeros}/json/`);
    const data = await response.json();

    if (data.erro) {
      return null;
    }

    return {
      endereco: data.logradouro,
      bairro: data.bairro,
      cidade: data.localidade,
      estado: data.uf,
      cep: formatadores.cep(data.cep)
    };
  } catch (erro) {
    console.error('Erro ao buscar CEP:', erro);
    return null;
  }
}

/**
 * Mostrar notificação
 */
function mostrarNotificacao(mensagem, tipo = 'info', duracao = 3000) {
  const notificacao = document.createElement('div');
  notificacao.className = `alert alert-${tipo}`;
  notificacao.textContent = mensagem;
  notificacao.style.position = 'fixed';
  notificacao.style.top = '1rem';
  notificacao.style.right = '1rem';
  notificacao.style.zIndex = '9999';
  notificacao.style.maxWidth = '400px';

  document.body.appendChild(notificacao);

  setTimeout(() => {
    notificacao.remove();
  }, duracao);
}

/**
 * Mostrar modal
 */
function mostrarModal(titulo, conteudo, botoes = []) {
  const modal = document.createElement('div');
  modal.className = 'modal';
  modal.innerHTML = `
    <div class="modal-overlay"></div>
    <div class="modal-content">
      <div class="modal-header">
        <h3>${titulo}</h3>
        <button class="modal-close">&times;</button>
      </div>
      <div class="modal-body">
        ${conteudo}
      </div>
      <div class="modal-footer">
        ${botoes.map(btn => `<button class="btn btn-${btn.tipo || 'primary'}" data-action="${btn.acao}">${btn.texto}</button>`).join('')}
      </div>
    </div>
  `;

  document.body.appendChild(modal);

  modal.querySelector('.modal-close').addEventListener('click', () => modal.remove());
  modal.querySelector('.modal-overlay').addEventListener('click', () => modal.remove());

  botoes.forEach(btn => {
    const botaoEl = modal.querySelector(`[data-action="${btn.acao}"]`);
    if (botaoEl && btn.callback) {
      botaoEl.addEventListener('click', () => {
        btn.callback();
        modal.remove();
      });
    }
  });

  return modal;
}

/**
 * Redirecionar
 */
function redirecionar(pagina) {
  window.location.hash = `#${pagina}`;
}

/**
 * Obter parâmetro da URL
 */
function obterParametro(nome) {
  const params = new URLSearchParams(window.location.search);
  return params.get(nome);
}

/**
 * Limpar formulário
 */
function limparFormulario(formId) {
  const form = document.getElementById(formId);
  if (form) {
    form.reset();
    form.querySelectorAll('.form-error').forEach(el => el.remove());
  }
}

/**
 * Mostrar erro em formulário
 */
function mostrarErroFormulario(formId, erros) {
  const form = document.getElementById(formId);
  if (!form) return;

  // Limpar erros anteriores
  form.querySelectorAll('.form-error').forEach(el => el.remove());

  // Mostrar novos erros
  Object.keys(erros).forEach(campo => {
    const input = form.querySelector(`[name="${campo}"]`);
    if (input) {
      const erro = document.createElement('div');
      erro.className = 'form-error';
      erro.textContent = erros[campo];
      input.parentElement.appendChild(erro);
    }
  });
}

/**
 * Debounce
 */
function debounce(func, delay) {
  let timeoutId;
  return function (...args) {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func.apply(this, args), delay);
  };
}

/**
 * Throttle
 */
function throttle(func, limit) {
  let inThrottle;
  return function (...args) {
    if (!inThrottle) {
      func.apply(this, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
}

/**
 * Copiar para clipboard
 */
function copiarParaClipboard(texto) {
  navigator.clipboard.writeText(texto).then(() => {
    mostrarNotificacao('Copiado para a área de transferência!', 'success', 2000);
  }).catch(() => {
    mostrarNotificacao('Erro ao copiar', 'danger');
  });
}

/**
 * Gerar URL de WhatsApp
 */
function gerarURLWhatsApp(telefone, mensagem = '') {
  const apenasNumeros = telefone.replace(/[^\d]/g, '');
  const urlMensagem = mensagem ? `&text=${encodeURIComponent(mensagem)}` : '';
  return `https://wa.me/55${apenasNumeros}?${urlMensagem}`;
}

/**
 * Gerar URL de email
 */
function gerarURLEmail(email, assunto = '', corpo = '') {
  return `mailto:${email}?subject=${encodeURIComponent(assunto)}&body=${encodeURIComponent(corpo)}`;
}
