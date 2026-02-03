-- ============================================
-- SCRIPT DE CRIAÇÃO DO BANCO DE DADOS
-- Plataforma de Prestadores de Serviços
-- ============================================

-- Criar banco de dados
CREATE DATABASE IF NOT EXISTS prestadores_db;
USE prestadores_db;

-- ============================================
-- TABELA: usuarios (Clientes/Pessoas Físicas)
-- ============================================
CREATE TABLE usuarios (
  id INT PRIMARY KEY AUTO_INCREMENT,
  nome VARCHAR(100) NOT NULL,
  sobrenome VARCHAR(100) NOT NULL,
  cpf VARCHAR(14) UNIQUE NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  telefone VARCHAR(15) NOT NULL,
  senha VARCHAR(255) NOT NULL,
  zona VARCHAR(50) NOT NULL,
  cidade VARCHAR(100) NOT NULL,
  estado VARCHAR(2) NOT NULL,
  latitude DECIMAL(10, 8),
  longitude DECIMAL(11, 8),
  email_verificado BOOLEAN DEFAULT FALSE,
  data_criacao TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  data_atualizacao TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  ativo BOOLEAN DEFAULT TRUE,
  
  INDEX idx_email (email),
  INDEX idx_cpf (cpf),
  INDEX idx_zona (zona),
  INDEX idx_ativo (ativo)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- TABELA: empresas (Prestadores de Serviços)
-- ============================================
CREATE TABLE empresas (
  id INT PRIMARY KEY AUTO_INCREMENT,
  razao_social VARCHAR(150) NOT NULL,
  cnpj VARCHAR(18) UNIQUE NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  telefone VARCHAR(15) NOT NULL,
  whatsapp VARCHAR(15),
  endereco VARCHAR(255) NOT NULL,
  numero VARCHAR(10),
  complemento VARCHAR(100),
  zona VARCHAR(50) NOT NULL,
  cidade VARCHAR(100) NOT NULL,
  estado VARCHAR(2) NOT NULL,
  cep VARCHAR(9),
  latitude DECIMAL(10, 8),
  longitude DECIMAL(11, 8),
  descricao TEXT,
  avatar_url VARCHAR(255),
  logo_url VARCHAR(255),
  instagram VARCHAR(100),
  facebook VARCHAR(100),
  linkedin VARCHAR(100),
  horario_abertura TIME,
  horario_fechamento TIME,
  senha VARCHAR(255) NOT NULL,
  rating DECIMAL(3, 2) DEFAULT 0,
  total_avaliacoes INT DEFAULT 0,
  patrocinado BOOLEAN DEFAULT FALSE,
  email_verificado BOOLEAN DEFAULT FALSE,
  data_criacao TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  data_atualizacao TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  ativo BOOLEAN DEFAULT TRUE,
  
  INDEX idx_email (email),
  INDEX idx_cnpj (cnpj),
  INDEX idx_zona (zona),
  INDEX idx_patrocinado (patrocinado),
  INDEX idx_ativo (ativo)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- TABELA: categorias_servico
-- ============================================
CREATE TABLE categorias_servico (
  id INT PRIMARY KEY AUTO_INCREMENT,
  nome VARCHAR(100) NOT NULL UNIQUE,
  descricao TEXT,
  icone_url VARCHAR(255),
  slug VARCHAR(100) UNIQUE,
  popularidade INT DEFAULT 0,
  data_criacao TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  ativo BOOLEAN DEFAULT TRUE,
  
  INDEX idx_slug (slug),
  INDEX idx_ativo (ativo)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- TABELA: empresa_categorias (Relacionamento M:N)
-- ============================================
CREATE TABLE empresa_categorias (
  id INT PRIMARY KEY AUTO_INCREMENT,
  empresa_id INT NOT NULL,
  categoria_id INT NOT NULL,
  principal BOOLEAN DEFAULT FALSE,
  data_adicao TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  
  FOREIGN KEY (empresa_id) REFERENCES empresas(id) ON DELETE CASCADE,
  FOREIGN KEY (categoria_id) REFERENCES categorias_servico(id) ON DELETE CASCADE,
  UNIQUE KEY unique_empresa_categoria (empresa_id, categoria_id),
  INDEX idx_categoria (categoria_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- TABELA: avaliacoes
-- ============================================
CREATE TABLE avaliacoes (
  id INT PRIMARY KEY AUTO_INCREMENT,
  usuario_id INT NOT NULL,
  empresa_id INT NOT NULL,
  nota INT NOT NULL CHECK (nota >= 1 AND nota <= 5),
  comentario TEXT,
  data_criacao TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  data_atualizacao TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  
  FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE,
  FOREIGN KEY (empresa_id) REFERENCES empresas(id) ON DELETE CASCADE,
  UNIQUE KEY unique_usuario_empresa (usuario_id, empresa_id),
  INDEX idx_empresa (empresa_id),
  INDEX idx_usuario (usuario_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- TABELA: visualizacoes_perfil
-- ============================================
CREATE TABLE visualizacoes_perfil (
  id INT PRIMARY KEY AUTO_INCREMENT,
  usuario_id INT,
  empresa_id INT NOT NULL,
  tipo_acesso ENUM('perfil', 'email', 'whatsapp') DEFAULT 'perfil',
  data_visualizacao TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  
  FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE SET NULL,
  FOREIGN KEY (empresa_id) REFERENCES empresas(id) ON DELETE CASCADE,
  INDEX idx_empresa_data (empresa_id, data_visualizacao),
  INDEX idx_usuario_data (usuario_id, data_visualizacao)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- TABELA: contatos
-- ============================================
CREATE TABLE contatos (
  id INT PRIMARY KEY AUTO_INCREMENT,
  usuario_id INT,
  empresa_id INT NOT NULL,
  tipo ENUM('whatsapp', 'email', 'telefone') NOT NULL,
  mensagem TEXT,
  data_contato TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  
  FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE SET NULL,
  FOREIGN KEY (empresa_id) REFERENCES empresas(id) ON DELETE CASCADE,
  INDEX idx_empresa_data (empresa_id, data_contato),
  INDEX idx_usuario_data (usuario_id, data_contato)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- TABELA: sessoes
-- ============================================
CREATE TABLE sessoes (
  id INT PRIMARY KEY AUTO_INCREMENT,
  usuario_id INT,
  empresa_id INT,
  token VARCHAR(500) UNIQUE NOT NULL,
  tipo_usuario ENUM('cliente', 'empresa') NOT NULL,
  data_criacao TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  data_expiracao TIMESTAMP,
  ativo BOOLEAN DEFAULT TRUE,
  
  FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE,
  FOREIGN KEY (empresa_id) REFERENCES empresas(id) ON DELETE CASCADE,
  INDEX idx_token (token),
  INDEX idx_ativo (ativo)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- ÍNDICES ADICIONAIS PARA PERFORMANCE
-- ============================================
CREATE INDEX idx_usuarios_zona_ativo ON usuarios(zona, ativo);
CREATE INDEX idx_empresas_zona_ativo ON empresas(zona, ativo);
CREATE INDEX idx_empresas_rating ON empresas(rating DESC);
CREATE INDEX idx_avaliacoes_empresa_nota ON avaliacoes(empresa_id, nota);

-- ============================================
-- FIM DO SCRIPT
-- ============================================
