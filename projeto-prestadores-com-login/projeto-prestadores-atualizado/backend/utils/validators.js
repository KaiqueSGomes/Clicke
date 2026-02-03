/**
 * Validadores de entrada
 */

// Validar CPF
function validarCPF(cpf) {
  // Remove caracteres especiais
  cpf = cpf.replace(/[^\d]/g, '');

  // Verifica se tem 11 dígitos
  if (cpf.length !== 11) return false;

  // Verifica se todos os dígitos são iguais
  if (/^(\d)\1{10}$/.test(cpf)) return false;

  // Calcula primeiro dígito verificador
  let soma = 0;
  for (let i = 0; i < 9; i++) {
    soma += parseInt(cpf[i]) * (10 - i);
  }
  let resto = soma % 11;
  let digito1 = resto < 2 ? 0 : 11 - resto;

  // Calcula segundo dígito verificador
  soma = 0;
  for (let i = 0; i < 10; i++) {
    soma += parseInt(cpf[i]) * (11 - i);
  }
  resto = soma % 11;
  let digito2 = resto < 2 ? 0 : 11 - resto;

  // Verifica se os dígitos calculados conferem
  return digito1 === parseInt(cpf[9]) && digito2 === parseInt(cpf[10]);
}

// Validar CNPJ
function validarCNPJ(cnpj) {
  // Remove caracteres especiais
  cnpj = cnpj.replace(/[^\d]/g, '');

  // Verifica se tem 14 dígitos
  if (cnpj.length !== 14) return false;

  // Verifica se todos os dígitos são iguais
  if (/^(\d)\1{13}$/.test(cnpj)) return false;

  // Calcula primeiro dígito verificador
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

  // Calcula segundo dígito verificador
  tamanho = tamanho + 1;
  numeros = cnpj.substring(0, tamanho);
  soma = 0;
  pos = tamanho - 7;

  for (let i = tamanho; i >= 1; i--) {
    soma += numeros.charAt(tamanho - i) * pos--;
    if (pos < 2) pos = 9;
  }

  resultado = soma % 11 < 2 ? 0 : 11 - soma % 11;
  if (resultado !== parseInt(digitos.charAt(1))) return false;

  return true;
}

// Validar email
function validarEmail(email) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
}

// Validar telefone
function validarTelefone(telefone) {
  // Remove caracteres especiais
  const apenasNumeros = telefone.replace(/[^\d]/g, '');
  // Deve ter entre 10 e 11 dígitos
  return apenasNumeros.length >= 10 && apenasNumeros.length <= 11;
}

// Validar CEP
function validarCEP(cep) {
  const regex = /^\d{5}-?\d{3}$/;
  return regex.test(cep);
}

// Validar senha (mínimo 6 caracteres)
function validarSenha(senha) {
  return senha && senha.length >= 6;
}

// Validar URL
function validarURL(url) {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
}

// Formatar CPF
function formatarCPF(cpf) {
  const apenasNumeros = cpf.replace(/[^\d]/g, '');
  return apenasNumeros.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4');
}

// Formatar CNPJ
function formatarCNPJ(cnpj) {
  const apenasNumeros = cnpj.replace(/[^\d]/g, '');
  return apenasNumeros.replace(/(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})/, '$1.$2.$3/$4-$5');
}

// Formatar telefone
function formatarTelefone(telefone) {
  const apenasNumeros = telefone.replace(/[^\d]/g, '');
  if (apenasNumeros.length === 11) {
    return apenasNumeros.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
  }
  return apenasNumeros.replace(/(\d{2})(\d{4})(\d{4})/, '($1) $2-$3');
}

// Formatar CEP
function formatarCEP(cep) {
  const apenasNumeros = cep.replace(/[^\d]/g, '');
  return apenasNumeros.replace(/(\d{5})(\d{3})/, '$1-$2');
}

module.exports = {
  validarCPF,
  validarCNPJ,
  validarEmail,
  validarTelefone,
  validarCEP,
  validarSenha,
  validarURL,
  formatarCPF,
  formatarCNPJ,
  formatarTelefone,
  formatarCEP
};
