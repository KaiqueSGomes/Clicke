const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const pool = require('../config/database');
const { validarCPF, validarCNPJ, validarEmail, validarTelefone, validarSenha } = require('../utils/validators');
const { verificarToken } = require('../middleware/auth');

/**
 * POST /api/auth/registro-cliente
 * Registrar novo cliente (pessoa física)
 */
router.post('/registro-cliente', async (req, res) => {
  try {
    const { nome, sobrenome, cpf, email, telefone, senha, zona, cidade, estado } = req.body;

    // Validações
    if (!nome || !sobrenome || !cpf || !email || !telefone || !senha || !zona || !cidade || !estado) {
      return res.status(400).json({
        sucesso: false,
        mensagem: 'Todos os campos são obrigatórios'
      });
    }

    if (!validarCPF(cpf)) {
      return res.status(400).json({
        sucesso: false,
        mensagem: 'CPF inválido'
      });
    }

    if (!validarEmail(email)) {
      return res.status(400).json({
        sucesso: false,
        mensagem: 'Email inválido'
      });
    }

    if (!validarTelefone(telefone)) {
      return res.status(400).json({
        sucesso: false,
        mensagem: 'Telefone inválido'
      });
    }

    if (!validarSenha(senha)) {
      return res.status(400).json({
        sucesso: false,
        mensagem: 'Senha deve ter no mínimo 6 caracteres'
      });
    }

    // Verificar se email já existe
    const connection = await pool.getConnection();
    const [usuariosExistentes] = await connection.query(
      'SELECT id FROM usuarios WHERE email = ? OR cpf = ?',
      [email, cpf]
    );

    if (usuariosExistentes.length > 0) {
      connection.release();
      return res.status(400).json({
        sucesso: false,
        mensagem: 'Email ou CPF já cadastrado'
      });
    }

    // Hash da senha
    const senhaHash = await bcrypt.hash(senha, 10);

    // Inserir novo usuário
    const [resultado] = await connection.query(
      'INSERT INTO usuarios (nome, sobrenome, cpf, email, telefone, senha, zona, cidade, estado) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [nome, sobrenome, cpf, email, telefone, senhaHash, zona, cidade, estado]
    );

    const usuarioId = resultado.insertId;

    // Gerar token JWT
    const token = jwt.sign(
      {
        id: usuarioId,
        email: email,
        tipo: 'cliente'
      },
      process.env.JWT_SECRET || 'sua_chave_secreta',
      { expiresIn: process.env.JWT_EXPIRATION || '7d' }
    );

    // Registrar sessão
    await connection.query(
      'INSERT INTO sessoes (usuario_id, token, tipo_usuario) VALUES (?, ?, ?)',
      [usuarioId, token, 'cliente']
    );

    connection.release();

    res.status(201).json({
      sucesso: true,
      mensagem: 'Cliente registrado com sucesso',
      token: token,
      usuario: {
        id: usuarioId,
        nome: nome,
        email: email,
        tipo: 'cliente'
      }
    });

  } catch (erro) {
    console.error('Erro ao registrar cliente:', erro);
    res.status(500).json({
      sucesso: false,
      mensagem: 'Erro ao registrar cliente',
      erro: process.env.NODE_ENV === 'development' ? erro.message : undefined
    });
  }
});

/**
 * POST /api/auth/registro-empresa
 * Registrar nova empresa (primeira etapa)
 */
router.post('/registro-empresa', async (req, res) => {
  try {
    const { razao_social, cnpj, email, telefone, whatsapp, senha } = req.body;

    // Validações
    if (!razao_social || !cnpj || !email || !telefone || !senha) {
      return res.status(400).json({
        sucesso: false,
        mensagem: 'Todos os campos são obrigatórios'
      });
    }

    if (!validarCNPJ(cnpj)) {
      return res.status(400).json({
        sucesso: false,
        mensagem: 'CNPJ inválido'
      });
    }

    if (!validarEmail(email)) {
      return res.status(400).json({
        sucesso: false,
        mensagem: 'Email inválido'
      });
    }

    if (!validarTelefone(telefone)) {
      return res.status(400).json({
        sucesso: false,
        mensagem: 'Telefone inválido'
      });
    }

    if (!validarSenha(senha)) {
      return res.status(400).json({
        sucesso: false,
        mensagem: 'Senha deve ter no mínimo 6 caracteres'
      });
    }

    // Verificar se email/CNPJ já existe
    const connection = await pool.getConnection();
    const [empresasExistentes] = await connection.query(
      'SELECT id FROM empresas WHERE email = ? OR cnpj = ?',
      [email, cnpj]
    );

    if (empresasExistentes.length > 0) {
      connection.release();
      return res.status(400).json({
        sucesso: false,
        mensagem: 'Email ou CNPJ já cadastrado'
      });
    }

    // Hash da senha
    const senhaHash = await bcrypt.hash(senha, 10);

    // Inserir nova empresa (com dados mínimos)
    const [resultado] = await connection.query(
      'INSERT INTO empresas (razao_social, cnpj, email, telefone, whatsapp, senha, zona, cidade, estado) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [razao_social, cnpj, email, telefone, whatsapp || telefone, senhaHash, 'Centro', 'São Paulo', 'SP']
    );

    const empresaId = resultado.insertId;

    // Gerar token JWT
    const token = jwt.sign(
      {
        id: empresaId,
        email: email,
        tipo: 'empresa'
      },
      process.env.JWT_SECRET || 'sua_chave_secreta',
      { expiresIn: process.env.JWT_EXPIRATION || '7d' }
    );

    // Registrar sessão
    await connection.query(
      'INSERT INTO sessoes (empresa_id, token, tipo_usuario) VALUES (?, ?, ?)',
      [empresaId, token, 'empresa']
    );

    connection.release();

    res.status(201).json({
      sucesso: true,
      mensagem: 'Primeira etapa do cadastro realizada com sucesso',
      token: token,
      empresa: {
        id: empresaId,
        razao_social: razao_social,
        email: email,
        tipo: 'empresa'
      }
    });

  } catch (erro) {
    console.error('Erro ao registrar empresa:', erro);
    res.status(500).json({
      sucesso: false,
      mensagem: 'Erro ao registrar empresa',
      erro: process.env.NODE_ENV === 'development' ? erro.message : undefined
    });
  }
});

/**
 * POST /api/auth/login
 * Login de usuário
 */
router.post('/login', async (req, res) => {
  try {
    const { email, cpf, senha } = req.body;

    if (!senha) {
      return res.status(400).json({
        sucesso: false,
        mensagem: 'Email/CPF e senha são obrigatórios'
      });
    }

    if (!email && !cpf) {
      return res.status(400).json({
        sucesso: false,
        mensagem: 'Email ou CPF é obrigatório'
      });
    }

    const connection = await pool.getConnection();

    // Tentar login como cliente
    if (cpf || (email && email.includes('@'))) {
      const query = cpf 
        ? 'SELECT * FROM usuarios WHERE cpf = ?' 
        : 'SELECT * FROM usuarios WHERE email = ?';
      const param = cpf || email;

      const [usuarios] = await connection.query(query, [param]);

      if (usuarios.length > 0) {
        const usuario = usuarios[0];
        const senhaValida = await bcrypt.compare(senha, usuario.senha);

        if (senhaValida) {
          const token = jwt.sign(
            {
              id: usuario.id,
              email: usuario.email,
              tipo: 'cliente'
            },
            process.env.JWT_SECRET || 'sua_chave_secreta',
            { expiresIn: process.env.JWT_EXPIRATION || '7d' }
          );

          await connection.query(
            'INSERT INTO sessoes (usuario_id, token, tipo_usuario) VALUES (?, ?, ?)',
            [usuario.id, token, 'cliente']
          );

          connection.release();

          return res.json({
            sucesso: true,
            mensagem: 'Login realizado com sucesso',
            token: token,
            usuario: {
              id: usuario.id,
              nome: usuario.nome,
              email: usuario.email,
              tipo: 'cliente'
            }
          });
        }
      }
    }

    // Tentar login como empresa
    const [empresas] = await connection.query(
      'SELECT * FROM empresas WHERE email = ?',
      [email]
    );

    if (empresas.length > 0) {
      const empresa = empresas[0];
      const senhaValida = await bcrypt.compare(senha, empresa.senha);

      if (senhaValida) {
        const token = jwt.sign(
          {
            id: empresa.id,
            email: empresa.email,
            tipo: 'empresa'
          },
          process.env.JWT_SECRET || 'sua_chave_secreta',
          { expiresIn: process.env.JWT_EXPIRATION || '7d' }
        );

        await connection.query(
          'INSERT INTO sessoes (empresa_id, token, tipo_usuario) VALUES (?, ?, ?)',
          [empresa.id, token, 'empresa']
        );

        connection.release();

        return res.json({
          sucesso: true,
          mensagem: 'Login realizado com sucesso',
          token: token,
          usuario: {
            id: empresa.id,
            nome: empresa.razao_social,
            email: empresa.email,
            tipo: 'empresa'
          }
        });
      }
    }

    connection.release();

    res.status(401).json({
      sucesso: false,
      mensagem: 'Email/CPF ou senha incorretos'
    });

  } catch (erro) {
    console.error('Erro ao fazer login:', erro);
    res.status(500).json({
      sucesso: false,
      mensagem: 'Erro ao fazer login',
      erro: process.env.NODE_ENV === 'development' ? erro.message : undefined
    });
  }
});

/**
 * GET /api/auth/me
 * Obter dados do usuário autenticado
 */
router.get('/me', verificarToken, async (req, res) => {
  try {
    const connection = await pool.getConnection();

    if (req.usuario.tipo === 'cliente') {
      const [usuarios] = await connection.query(
        'SELECT id, nome, sobrenome, email, telefone, zona, cidade, estado FROM usuarios WHERE id = ?',
        [req.usuario.id]
      );

      if (usuarios.length === 0) {
        connection.release();
        return res.status(404).json({
          sucesso: false,
          mensagem: 'Usuário não encontrado'
        });
      }

      connection.release();
      return res.json({
        sucesso: true,
        usuario: usuarios[0]
      });
    } else {
      const [empresas] = await connection.query(
        'SELECT id, razao_social, email, telefone, zona, cidade, estado FROM empresas WHERE id = ?',
        [req.usuario.id]
      );

      if (empresas.length === 0) {
        connection.release();
        return res.status(404).json({
          sucesso: false,
          mensagem: 'Empresa não encontrada'
        });
      }

      connection.release();
      return res.json({
        sucesso: true,
        usuario: empresas[0]
      });
    }

  } catch (erro) {
    console.error('Erro ao obter dados do usuário:', erro);
    res.status(500).json({
      sucesso: false,
      mensagem: 'Erro ao obter dados do usuário',
      erro: process.env.NODE_ENV === 'development' ? erro.message : undefined
    });
  }
});

/**
 * POST /api/auth/logout
 * Logout do usuário
 */
router.post('/logout', verificarToken, async (req, res) => {
  try {
    const connection = await pool.getConnection();
    const token = req.headers.authorization?.split(' ')[1];

    await connection.query(
      'UPDATE sessoes SET ativo = FALSE WHERE token = ?',
      [token]
    );

    connection.release();

    res.json({
      sucesso: true,
      mensagem: 'Logout realizado com sucesso'
    });

  } catch (erro) {
    console.error('Erro ao fazer logout:', erro);
    res.status(500).json({
      sucesso: false,
      mensagem: 'Erro ao fazer logout',
      erro: process.env.NODE_ENV === 'development' ? erro.message : undefined
    });
  }
});

module.exports = router;
