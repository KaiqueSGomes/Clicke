require('dotenv').config();
const app = require('./app');

const PORT = process.env.PORT || 3000;

const server = app.listen(PORT, () => {
  console.log(`
╔════════════════════════════════════════════════════════════╗
║                                                            ║
║   🚀 Servidor iniciado com sucesso!                       ║
║                                                            ║
║   Endereço: http://localhost:${PORT}                         ║
║   Ambiente: ${process.env.NODE_ENV || 'development'}                          ║
║                                                            ║
║   Endpoints disponíveis:                                  ║
║   - GET  /api/health                                      ║
║   - POST /api/auth/registro-cliente                       ║
║   - POST /api/auth/registro-empresa                       ║
║   - POST /api/auth/login                                  ║
║   - GET  /api/empresas                                    ║
║   - GET  /api/busca/categorias                            ║
║                                                            ║
╚════════════════════════════════════════════════════════════╝
  `);
});

// Tratamento de erro de conexão
server.on('error', (erro) => {
  if (erro.code === 'EADDRINUSE') {
    console.error(`✗ Porta ${PORT} já está em uso`);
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


