/**
 * SERVIDOR FRONTEND
 * Servidor Node.js para servir os arquivos estáticos do frontend
 * e fazer proxy para a API do backend
 */

const express = require('express');
const path = require('path');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.FRONTEND_PORT || 8000;
const API_URL = process.env.API_URL || 'http://localhost:3000';

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Health check
app.get('/health', (req, res) => {
  res.json({
    sucesso: true,
    mensagem: 'Frontend está funcionando',
    timestamp: new Date().toISOString()
  });
});

// Servir index.html para todas as rotas (SPA)
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Catch-all para rotas não encontradas (retorna index.html para SPA)
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Iniciar servidor
const server = app.listen(PORT, () => {
  console.log(`
╔════════════════════════════════════════════════════════════╗
║                                                            ║
║   🌐 Frontend iniciado com sucesso!                       ║
║                                                            ║
║   Endereço: http://localhost:${PORT}                         ║
║   Ambiente: ${process.env.NODE_ENV || 'development'}                          ║
║   API Backend: ${API_URL}                    ║
║                                                            ║
║   Abra no navegador:                                       ║
║   → http://localhost:${PORT}                                  ║
║                                                            ║
╚════════════════════════════════════════════════════════════╝
  `);
});

// Tratamento de erro
server.on('error', (erro) => {
  if (erro.code === 'EADDRINUSE') {
    console.error(`✗ Porta ${PORT} já está em uso`);
    console.log(`\nTente usar outra porta:`);
    console.log(`FRONTEND_PORT=8001 node frontend/server.js`);
  } else {
    console.error('✗ Erro ao iniciar servidor:', erro.message);
  }
  process.exit(1);
});

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('\n✓ SIGTERM recebido. Encerrando servidor...');
  server.close(() => {
    console.log('✓ Servidor encerrado');
    process.exit(0);
  });
});

process.on('SIGINT', () => {
  console.log('\n✓ SIGINT recebido. Encerrando servidor...');
  server.close(() => {
    console.log('✓ Servidor encerrado');
    process.exit(0);
  });
});
