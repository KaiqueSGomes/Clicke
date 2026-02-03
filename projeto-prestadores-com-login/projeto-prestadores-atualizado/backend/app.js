const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware de CORS
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:8000',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

// Middleware de parsing
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

// Servir arquivos estáticos
app.use(express.static('uploads'));

// Health check
app.get('/api/health', (req, res) => {
  res.json({
    sucesso: true,
    mensagem: 'API está funcionando',
    timestamp: new Date().toISOString()
  });
});

// Rotas da API
app.use('/api/auth', require('./routes/auth'));
app.use('/api/usuarios', require('./routes/usuarios'));
app.use('/api/empresas', require('./routes/empresas'));
app.use('/api/busca', require('./routes/busca'));
app.use('/api/avaliacoes', require('./routes/avaliacoes'));
app.use('/api/contatos', require('./routes/contatos'));

// Rota 404
app.use((req, res) => {
  res.status(404).json({
    sucesso: false,
    mensagem: 'Rota não encontrada',
    path: req.path
  });
});

// Middleware de tratamento de erros
app.use((erro, req, res, next) => {
  console.error('Erro:', erro);
  res.status(erro.status || 500).json({
    sucesso: false,
    mensagem: erro.mensagem || 'Erro interno do servidor',
    erro: process.env.NODE_ENV === 'development' ? erro.message : undefined
  });
});

module.exports = app;
