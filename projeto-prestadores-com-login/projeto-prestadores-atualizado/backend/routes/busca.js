const express = require('express');
const router = express.Router();
const pool = require('../config/database');

/**
 * GET /api/busca/categorias
 * Listar todas as categorias de serviço
 */
router.get('/categorias', async (req, res) => {
  try {
    const connection = await pool.getConnection();

    const [categorias] = await connection.query(
      'SELECT id, nome, descricao, icone_url, slug, popularidade FROM categorias_servico WHERE ativo = TRUE ORDER BY popularidade DESC'
    );

    connection.release();

    res.json({
      sucesso: true,
      total: categorias.length,
      categorias: categorias
    });

  } catch (erro) {
    console.error('Erro ao buscar categorias:', erro);
    res.status(500).json({
      sucesso: false,
      mensagem: 'Erro ao buscar categorias',
      erro: process.env.NODE_ENV === 'development' ? erro.message : undefined
    });
  }
});

/**
 * GET /api/busca/empresas
 * Buscar empresas com filtros
 * Query params: q (termo), categoria (id), zona (nome), pagina (número), limite (número)
 */
router.get('/empresas', async (req, res) => {
  try {
    const { q, categoria, zona, pagina = 1, limite = 10 } = req.query;
    const offset = (pagina - 1) * limite;

    const connection = await pool.getConnection();

    let query = `
      SELECT DISTINCT e.id, e.razao_social, e.email, e.telefone, e.whatsapp, 
             e.zona, e.cidade, e.descricao, e.avatar_url, e.logo_url, 
             e.rating, e.total_avaliacoes, e.patrocinado
      FROM empresas e
      LEFT JOIN empresa_categorias ec ON e.id = ec.empresa_id
      LEFT JOIN categorias_servico cs ON ec.categoria_id = cs.id
      WHERE e.ativo = TRUE
    `;

    const params = [];

    // Filtro por termo de busca
    if (q) {
      query += ` AND (e.razao_social LIKE ? OR cs.nome LIKE ?)`;
      params.push(`%${q}%`, `%${q}%`);
    }

    // Filtro por categoria
    if (categoria) {
      query += ` AND ec.categoria_id = ?`;
      params.push(categoria);
    }

    // Filtro por zona
    if (zona) {
      query += ` AND e.zona = ?`;
      params.push(zona);
    }

    // Contar total
    const [countResult] = await connection.query(
      `SELECT COUNT(DISTINCT e.id) as total FROM empresas e
       LEFT JOIN empresa_categorias ec ON e.id = ec.empresa_id
       LEFT JOIN categorias_servico cs ON ec.categoria_id = cs.id
       WHERE e.ativo = TRUE ${q ? 'AND (e.razao_social LIKE ? OR cs.nome LIKE ?)' : ''}
       ${categoria ? 'AND ec.categoria_id = ?' : ''}
       ${zona ? 'AND e.zona = ?' : ''}`,
      params
    );

    // Buscar empresas
    query += ` ORDER BY e.patrocinado DESC, e.rating DESC LIMIT ? OFFSET ?`;
    params.push(parseInt(limite), offset);

    const [empresas] = await connection.query(query, params);

    connection.release();

    res.json({
      sucesso: true,
      total: countResult[0].total,
      pagina: parseInt(pagina),
      limite: parseInt(limite),
      empresas: empresas
    });

  } catch (erro) {
    console.error('Erro ao buscar empresas:', erro);
    res.status(500).json({
      sucesso: false,
      mensagem: 'Erro ao buscar empresas',
      erro: process.env.NODE_ENV === 'development' ? erro.message : undefined
    });
  }
});

/**
 * GET /api/busca/sugestoes
 * Sugestões de busca (categorias e empresas)
 * Query param: q (termo)
 */
router.get('/sugestoes', async (req, res) => {
  try {
    const { q } = req.query;

    if (!q || q.length < 2) {
      return res.json({
        sucesso: true,
        sugestoes: []
      });
    }

    const connection = await pool.getConnection();

    // Buscar categorias
    const [categorias] = await connection.query(
      'SELECT id, nome, slug FROM categorias_servico WHERE nome LIKE ? AND ativo = TRUE LIMIT 5',
      [`%${q}%`]
    );

    // Buscar empresas
    const [empresas] = await connection.query(
      'SELECT id, razao_social as nome FROM empresas WHERE razao_social LIKE ? AND ativo = TRUE LIMIT 5',
      [`%${q}%`]
    );

    connection.release();

    const sugestoes = [
      ...categorias.map(c => ({ tipo: 'categoria', ...c })),
      ...empresas.map(e => ({ tipo: 'empresa', ...e }))
    ];

    res.json({
      sucesso: true,
      sugestoes: sugestoes
    });

  } catch (erro) {
    console.error('Erro ao buscar sugestões:', erro);
    res.status(500).json({
      sucesso: false,
      mensagem: 'Erro ao buscar sugestões',
      erro: process.env.NODE_ENV === 'development' ? erro.message : undefined
    });
  }
});

/**
 * GET /api/busca/recomendacoes
 * Empresas recomendadas por zona
 * Query param: zona (nome)
 */
router.get('/recomendacoes', async (req, res) => {
  try {
    const { zona } = req.query;

    if (!zona) {
      return res.status(400).json({
        sucesso: false,
        mensagem: 'Zona é obrigatória'
      });
    }

    const connection = await pool.getConnection();

    const [empresas] = await connection.query(`
      SELECT e.id, e.razao_social, e.email, e.telefone, e.whatsapp, 
             e.zona, e.cidade, e.descricao, e.avatar_url, e.logo_url, 
             e.rating, e.total_avaliacoes, e.patrocinado,
             GROUP_CONCAT(cs.nome SEPARATOR ', ') as categorias
      FROM empresas e
      LEFT JOIN empresa_categorias ec ON e.id = ec.empresa_id
      LEFT JOIN categorias_servico cs ON ec.categoria_id = cs.id
      WHERE e.ativo = TRUE AND e.zona = ?
      GROUP BY e.id
      ORDER BY e.patrocinado DESC, e.rating DESC
      LIMIT 10
    `, [zona]);

    connection.release();

    res.json({
      sucesso: true,
      total: empresas.length,
      zona: zona,
      empresas: empresas
    });

  } catch (erro) {
    console.error('Erro ao buscar recomendações:', erro);
    res.status(500).json({
      sucesso: false,
      mensagem: 'Erro ao buscar recomendações',
      erro: process.env.NODE_ENV === 'development' ? erro.message : undefined
    });
  }
});

/**
 * GET /api/busca/zonas
 * Listar todas as zonas disponíveis
 */
router.get('/zonas', async (req, res) => {
  try {
    const connection = await pool.getConnection();

    const [zonas] = await connection.query(
      'SELECT DISTINCT zona FROM empresas WHERE ativo = TRUE ORDER BY zona'
    );

    connection.release();

    res.json({
      sucesso: true,
      zonas: zonas.map(z => z.zona)
    });

  } catch (erro) {
    console.error('Erro ao buscar zonas:', erro);
    res.status(500).json({
      sucesso: false,
      mensagem: 'Erro ao buscar zonas',
      erro: process.env.NODE_ENV === 'development' ? erro.message : undefined
    });
  }
});

module.exports = router;
