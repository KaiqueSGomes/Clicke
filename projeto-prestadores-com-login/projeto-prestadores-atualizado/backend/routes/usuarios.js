const express = require('express');
const router = express.Router();
const pool = require('../config/database');
const { verificarToken, verificarCliente } = require('../middleware/auth');

/**
 * GET /api/usuarios/:id
 * Obter dados do usuário
 */
router.get('/:id', verificarToken, verificarCliente, async (req, res) => {
  try {
    const { id } = req.params;

    // Verificar se o usuário está acessando seus próprios dados
    if (parseInt(id) !== req.usuario.id) {
      return res.status(403).json({
        sucesso: false,
        mensagem: 'Acesso negado'
      });
    }

    const connection = await pool.getConnection();

    const [usuarios] = await connection.query(
      'SELECT id, nome, sobrenome, email, telefone, zona, cidade, estado FROM usuarios WHERE id = ?',
      [id]
    );

    if (usuarios.length === 0) {
      connection.release();
      return res.status(404).json({
        sucesso: false,
        mensagem: 'Usuário não encontrado'
      });
    }

    connection.release();

    res.json({
      sucesso: true,
      usuario: usuarios[0]
    });

  } catch (erro) {
    console.error('Erro ao obter usuário:', erro);
    res.status(500).json({
      sucesso: false,
      mensagem: 'Erro ao obter usuário',
      erro: process.env.NODE_ENV === 'development' ? erro.message : undefined
    });
  }
});

module.exports = router;
