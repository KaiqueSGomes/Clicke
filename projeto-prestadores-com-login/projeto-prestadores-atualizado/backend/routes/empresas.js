const express = require('express');
const router = express.Router();
const pool = require('../config/database');
const { verificarToken, verificarEmpresa } = require('../middleware/auth');

/**
 * GET /api/empresas/:id
 * Obter detalhes de uma empresa
 */
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const connection = await pool.getConnection();

    const [empresas] = await connection.query(`
      SELECT e.*, 
             GROUP_CONCAT(cs.nome SEPARATOR ', ') as categorias
      FROM empresas e
      LEFT JOIN empresa_categorias ec ON e.id = ec.empresa_id
      LEFT JOIN categorias_servico cs ON ec.categoria_id = cs.id
      WHERE e.id = ? AND e.ativo = TRUE
      GROUP BY e.id
    `, [id]);

    if (empresas.length === 0) {
      connection.release();
      return res.status(404).json({
        sucesso: false,
        mensagem: 'Empresa não encontrada'
      });
    }

    const empresa = empresas[0];

    // Obter avaliações
    const [avaliacoes] = await connection.query(`
      SELECT a.id, a.nota, a.comentario, a.data_criacao, u.nome, u.sobrenome
      FROM avaliacoes a
      JOIN usuarios u ON a.usuario_id = u.id
      WHERE a.empresa_id = ?
      ORDER BY a.data_criacao DESC
      LIMIT 10
    `, [id]);

    connection.release();

    res.json({
      sucesso: true,
      empresa: {
        ...empresa,
        avaliacoes: avaliacoes
      }
    });

  } catch (erro) {
    console.error('Erro ao obter empresa:', erro);
    res.status(500).json({
      sucesso: false,
      mensagem: 'Erro ao obter empresa',
      erro: process.env.NODE_ENV === 'development' ? erro.message : undefined
    });
  }
});

/**
 * GET /api/empresas/:id/analytics
 * Obter analytics da empresa
 */
router.get('/:id/analytics', verificarToken, verificarEmpresa, async (req, res) => {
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

    // Acessos ao perfil (últimos 30 dias)
    const [acessosPerfil] = await connection.query(`
      SELECT COUNT(*) as total
      FROM visualizacoes_perfil
      WHERE empresa_id = ? AND tipo_acesso = 'perfil' AND data_visualizacao >= DATE_SUB(NOW(), INTERVAL 30 DAY)
    `, [id]);

    // Acessos por email
    const [acessosEmail] = await connection.query(`
      SELECT COUNT(*) as total
      FROM visualizacoes_perfil
      WHERE empresa_id = ? AND tipo_acesso = 'email' AND data_visualizacao >= DATE_SUB(NOW(), INTERVAL 30 DAY)
    `, [id]);

    // Acessos por WhatsApp
    const [acessosWhatsapp] = await connection.query(`
      SELECT COUNT(*) as total
      FROM visualizacoes_perfil
      WHERE empresa_id = ? AND tipo_acesso = 'whatsapp' AND data_visualizacao >= DATE_SUB(NOW(), INTERVAL 30 DAY)
    `, [id]);

    connection.release();

    res.json({
      sucesso: true,
      analytics: {
        acessosPerfil: acessosPerfil[0].total,
        acessosEmail: acessosEmail[0].total,
        acessosWhatsapp: acessosWhatsapp[0].total,
        total: acessosPerfil[0].total + acessosEmail[0].total + acessosWhatsapp[0].total
      }
    });

  } catch (erro) {
    console.error('Erro ao obter analytics:', erro);
    res.status(500).json({
      sucesso: false,
      mensagem: 'Erro ao obter analytics',
      erro: process.env.NODE_ENV === 'development' ? erro.message : undefined
    });
  }
});

/**
 * GET /api/empresas/:id/visualizacoes
 * Obter lista de pessoas que visualizaram o perfil
 */
router.get('/:id/visualizacoes', verificarToken, verificarEmpresa, async (req, res) => {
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

    const [visualizacoes] = await connection.query(`
      SELECT DISTINCT u.id, u.nome, u.sobrenome, u.email, COUNT(*) as total_acessos
      FROM visualizacoes_perfil vp
      LEFT JOIN usuarios u ON vp.usuario_id = u.id
      WHERE vp.empresa_id = ?
      GROUP BY u.id
      ORDER BY total_acessos DESC
      LIMIT 20
    `, [id]);

    connection.release();

    res.json({
      sucesso: true,
      total: visualizacoes.length,
      visualizacoes: visualizacoes
    });

  } catch (erro) {
    console.error('Erro ao obter visualizações:', erro);
    res.status(500).json({
      sucesso: false,
      mensagem: 'Erro ao obter visualizações',
      erro: process.env.NODE_ENV === 'development' ? erro.message : undefined
    });
  }
});

module.exports = router;
