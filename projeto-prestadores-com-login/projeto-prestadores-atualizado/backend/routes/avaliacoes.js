const express = require('express');
const router = express.Router();
const pool = require('../config/database');
const { verificarToken, verificarCliente } = require('../middleware/auth');

/**
 * POST /api/avaliacoes
 * Criar nova avaliação
 */
router.post('/', verificarToken, verificarCliente, async (req, res) => {
  try {
    const { empresa_id, nota, comentario } = req.body;
    const usuario_id = req.usuario.id;

    if (!empresa_id || !nota) {
      return res.status(400).json({
        sucesso: false,
        mensagem: 'Empresa e nota são obrigatórios'
      });
    }

    if (nota < 1 || nota > 5) {
      return res.status(400).json({
        sucesso: false,
        mensagem: 'Nota deve ser entre 1 e 5'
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

    // Verificar se já existe avaliação do mesmo usuário
    const [avaliacoes] = await connection.query(
      'SELECT id FROM avaliacoes WHERE usuario_id = ? AND empresa_id = ?',
      [usuario_id, empresa_id]
    );

    if (avaliacoes.length > 0) {
      connection.release();
      return res.status(400).json({
        sucesso: false,
        mensagem: 'Você já avaliou esta empresa'
      });
    }

    // Inserir avaliação
    const [resultado] = await connection.query(
      'INSERT INTO avaliacoes (usuario_id, empresa_id, nota, comentario) VALUES (?, ?, ?, ?)',
      [usuario_id, empresa_id, nota, comentario || null]
    );

    // Atualizar rating da empresa
    const [ratings] = await connection.query(
      'SELECT AVG(nota) as media, COUNT(*) as total FROM avaliacoes WHERE empresa_id = ?',
      [empresa_id]
    );

    await connection.query(
      'UPDATE empresas SET rating = ?, total_avaliacoes = ? WHERE id = ?',
      [ratings[0].media.toFixed(2), ratings[0].total, empresa_id]
    );

    connection.release();

    res.status(201).json({
      sucesso: true,
      mensagem: 'Avaliação criada com sucesso',
      avaliacao: {
        id: resultado.insertId,
        empresa_id: empresa_id,
        nota: nota,
        comentario: comentario
      }
    });

  } catch (erro) {
    console.error('Erro ao criar avaliação:', erro);
    res.status(500).json({
      sucesso: false,
      mensagem: 'Erro ao criar avaliação',
      erro: process.env.NODE_ENV === 'development' ? erro.message : undefined
    });
  }
});

/**
 * GET /api/avaliacoes/empresa/:id
 * Listar avaliações de uma empresa
 */
router.get('/empresa/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const connection = await pool.getConnection();

    const [avaliacoes] = await connection.query(`
      SELECT a.id, a.nota, a.comentario, a.data_criacao, u.nome, u.sobrenome
      FROM avaliacoes a
      JOIN usuarios u ON a.usuario_id = u.id
      WHERE a.empresa_id = ?
      ORDER BY a.data_criacao DESC
    `, [id]);

    connection.release();

    res.json({
      sucesso: true,
      total: avaliacoes.length,
      avaliacoes: avaliacoes
    });

  } catch (erro) {
    console.error('Erro ao listar avaliações:', erro);
    res.status(500).json({
      sucesso: false,
      mensagem: 'Erro ao listar avaliações',
      erro: process.env.NODE_ENV === 'development' ? erro.message : undefined
    });
  }
});

module.exports = router;
