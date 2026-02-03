const jwt = require('jsonwebtoken');

/**
 * Middleware para verificar autenticação via JWT
 */
const verificarToken = (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];

    if (!token) {
      return res.status(401).json({
        sucesso: false,
        mensagem: 'Token não fornecido'
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'sua_chave_secreta');
    
    req.usuario = decoded;
    next();
  } catch (erro) {
    return res.status(401).json({
      sucesso: false,
      mensagem: 'Token inválido ou expirado',
      erro: erro.message
    });
  }
};

/**
 * Middleware para verificar se é cliente
 */
const verificarCliente = (req, res, next) => {
  if (req.usuario?.tipo !== 'cliente') {
    return res.status(403).json({
      sucesso: false,
      mensagem: 'Acesso restrito a clientes'
    });
  }
  next();
};

/**
 * Middleware para verificar se é empresa
 */
const verificarEmpresa = (req, res, next) => {
  if (req.usuario?.tipo !== 'empresa') {
    return res.status(403).json({
      sucesso: false,
      mensagem: 'Acesso restrito a empresas'
    });
  }
  next();
};

/**
 * Middleware para tratamento de erros
 */
const tratarErros = (erro, req, res, next) => {
  console.error('Erro:', erro);

  if (erro.status) {
    return res.status(erro.status).json({
      sucesso: false,
      mensagem: erro.mensagem,
      erro: process.env.NODE_ENV === 'development' ? erro.message : undefined
    });
  }

  res.status(500).json({
    sucesso: false,
    mensagem: 'Erro interno do servidor',
    erro: process.env.NODE_ENV === 'development' ? erro.message : undefined
  });
};

module.exports = {
  verificarToken,
  verificarCliente,
  verificarEmpresa,
  tratarErros
};
