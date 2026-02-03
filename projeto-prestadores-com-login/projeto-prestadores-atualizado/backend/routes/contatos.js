const express = require('express');
const router = express.Router();
const pool = require('../config/database');
const { verificarToken } = require('../middleware/auth');

/**
 * POST /api/contatos
 * Registrar um contato/visualização
 */
router.post('/', async (req, res) => {
  try {
    const { usuario_id, empresa_id, tipo, mensagem } = req.body;

    if (!empresa_id || !tipo) {
      return res.status(400).json({
        sucesso: false,
        mensagem: 'Empresa e tipo são obrigatórios'
      });
    }

    const tiposValidos = ['whatsapp', 'email', 'telefone', 'perfil'];
    if (!tiposValidos.includes(tipo)) {
      return res.status(400).json({
        sucesso: false,
        mensagem: 'Tipo de contato inválido'
      });
    }

    const connection = await pool.getConnection();

    // Verificar se a empresa existe
    const [empresas] = await connection.query(
      'SELECT id FROM empresas WHERE id = ?',
      [empresa_id]
    );

    if (empresas.length === 0) {
      connection.release();
      return res.status(404).json({
        sucesso: false,
        mensagem: 'Empresa não encontrada'
      });
    }

    // Registrar visualização/contato
    if (tipo === 'perfil' || tipo === 'email' || tipo === 'whatsapp') {
      await connection.query(
        'INSERT INTO visualizacoes_perfil (usuario_id, empresa_id, tipo_acesso) VALUES (?, ?, ?)',
        [usuario_id || null, empresa_id, tipo]
      );
    }

    // Se for contato via email ou whatsapp, registrar também na tabela de contatos
    if (tipo === 'email' || tipo === 'whatsapp') {
      await connection.query(
        'INSERT INTO contatos (usuario_id, empresa_id, tipo, mensagem) VALUES (?, ?, ?, ?)',
        [usuario_id || null, empresa_id, tipo, mensagem || null]
      );
    }

    connection.release();

    res.status(201).json({
      sucesso: true,
      mensagem: 'Contato registrado com sucesso'
    });

  } catch (erro) {
    console.error('Erro ao registrar contato:', erro);
    res.status(500).json({
      sucesso: false,
      mensagem: 'Erro ao registrar contato',
      erro: process.env.NODE_ENV === 'development' ? erro.message : undefined
    });
  }
});

/**
 * GET /api/contatos/empresa/:id
 * Listar contatos de uma empresa
 */
router.get('/empresa/:id', verificarToken, async (req, res) => {
  try {
    const { id } = req.params;

    // Verificar se a empresa pertence ao usuário autenticado
    if (parseInt(id) !== req.usuario.id) {
      return res.status(403).json({
        sucesso: false,
        mensagem: 'Acesso negado'
      });
    }

    const connection = await pool.getConnection();

    const [contatos] = await connection.query(`
      SELECT c.id, c.tipo, c.mensagem, c.data_contato, u.nome, u.email, u.telefone
      FROM contatos c
      LEFT JOIN usuarios u ON c.usuario_id = u.id
      WHERE c.empresa_id = ?
      ORDER BY c.data_contato DESC
      LIMIT 50
    `, [id]);

    connection.release();

    res.json({
      sucesso: true,
      total: contatos.length,
      contatos: contatos
    });

  } catch (erro) {
    console.error('Erro ao listar contatos:', erro);
    res.status(500).json({
      sucesso: false,
      mensagem: 'Erro ao listar contatos',
      erro: process.env.NODE_ENV === 'development' ? erro.message : undefined
    });
  }
});

module.exports = router;
