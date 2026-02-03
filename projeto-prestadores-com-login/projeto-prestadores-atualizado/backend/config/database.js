const mysql = require('mysql2/promise');
require('dotenv').config();

// Pool de conexões com o banco de dados
const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'prestadores_db',
  port: process.env.DB_PORT || 3306,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  enableKeepAlive: true,
  keepAliveInitialDelayMs: 0,
  charset: 'utf8mb4'
});

// Testar conexão
pool.getConnection()
  .then(connection => {
    console.log('✓ Conexão com banco de dados estabelecida com sucesso');
    connection.release();
  })
  .catch(err => {
    console.error('✗ Erro ao conectar ao banco de dados:', err.message);
    process.exit(1);
  });

module.exports = pool;
