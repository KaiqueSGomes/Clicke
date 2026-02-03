-- ============================================
-- DADOS DE TESTE
-- Plataforma de Prestadores de Serviços
-- ============================================

USE prestadores_db;

-- ============================================
-- INSERIR CATEGORIAS DE SERVIÇO
-- ============================================
INSERT INTO categorias_servico (nome, descricao, slug, popularidade, ativo) VALUES
('Elétrica', 'Serviços elétricos residenciais e comerciais', 'eletrica', 95, TRUE),
('Encanamento', 'Hidráulica e encanamento', 'encanamento', 85, TRUE),
('Limpeza', 'Limpeza e higienização de ambientes', 'limpeza', 90, TRUE),
('Pintura', 'Pintura residencial e comercial', 'pintura', 80, TRUE),
('Manutenção', 'Manutenção geral de imóveis', 'manutencao', 75, TRUE),
('CFTV', 'Câmeras e sistemas de vigilância', 'cftv', 70, TRUE),
('Portões', 'Portões e automação', 'portoes', 65, TRUE),
('Advocacia', 'Serviços jurídicos e consultoria', 'advocacia', 60, TRUE),
('Construção', 'Construção e reforma de imóveis', 'construcao', 85, TRUE),
('Jardinagem', 'Paisagismo e jardinagem', 'jardinagem', 55, TRUE);

-- ============================================
-- INSERIR USUÁRIOS DE TESTE (CLIENTES)
-- ============================================
-- Senha: 123456 (hash bcrypt)
INSERT INTO usuarios (nome, sobrenome, cpf, email, telefone, senha, zona, cidade, estado, email_verificado, ativo) VALUES
('João', 'Silva', '123.456.789-00', 'joao@example.com', '(11) 98765-4321', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcg7b3XeKeUxWdeS86E36gZvQOm', 'Zona Sul', 'São Paulo', 'SP', TRUE, TRUE),
('Maria', 'Santos', '987.654.321-00', 'maria@example.com', '(11) 99876-5432', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcg7b3XeKeUxWdeS86E36gZvQOm', 'Zona Leste', 'São Paulo', 'SP', TRUE, TRUE),
('Pedro', 'Oliveira', '456.789.123-00', 'pedro@example.com', '(11) 97654-3210', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcg7b3XeKeUxWdeS86E36gZvQOm', 'Zona Norte', 'São Paulo', 'SP', TRUE, TRUE),
('Ana', 'Costa', '789.123.456-00', 'ana@example.com', '(11) 96543-2109', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcg7b3XeKeUxWdeS86E36gZvQOm', 'Zona Oeste', 'São Paulo', 'SP', TRUE, TRUE),
('Carlos', 'Ferreira', '321.654.987-00', 'carlos@example.com', '(11) 95432-1098', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcg7b3XeKeUxWdeS86E36gZvQOm', 'Centro', 'São Paulo', 'SP', TRUE, TRUE);

-- ============================================
-- INSERIR EMPRESAS DE TESTE
-- ============================================
-- Senha: 123456 (hash bcrypt)
INSERT INTO empresas (razao_social, cnpj, email, telefone, whatsapp, endereco, numero, zona, cidade, estado, cep, descricao, instagram, facebook, linkedin, senha, rating, total_avaliacoes, patrocinado, email_verificado, ativo) VALUES
('Elétrica Rápida LTDA', '12.345.678/0001-90', 'eletrica-rapida@example.com', '(11) 3333-4444', '(11) 99999-8888', 'Rua das Flores', '123', 'Zona Leste', 'São Paulo', 'SP', '01234-567', 'Somos uma empresa especializada em serviços elétricos com mais de 10 anos de experiência. Atendemos residências e comércios com qualidade e segurança.', '@eletrica_rapida', 'Elétrica Rápida', 'linkedin.com/company/eletrica-rapida', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcg7b3XeKeUxWdeS86E36gZvQOm', 4.9, 150, TRUE, TRUE, TRUE),
('Izemystem Soluções', '98.765.432/0001-12', 'contato@izemystem.com', '(11) 4444-5555', '(11) 98888-7777', 'Avenida Paulista', '1000', 'Zona Sul', 'São Paulo', 'SP', '01311-100', 'Especializada em CFTV, alarmes e sistemas de segurança. Oferecemos soluções completas para sua segurança.', '@izemystem', 'Izemystem', 'linkedin.com/company/izemystem', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcg7b3XeKeUxWdeS86E36gZvQOm', 4.7, 120, TRUE, TRUE, TRUE),
('Oak\'s Serviços Gerais', '55.555.555/0001-55', 'oaks@example.com', '(11) 5555-6666', '(11) 97777-6666', 'Rua Augusta', '500', 'Zona Leste', 'São Paulo', 'SP', '01305-100', 'Limpeza profissional, manutenção e serviços gerais. Confiamos na qualidade e no comprometimento com nossos clientes.', '@oaks_services', 'Oaks Serviços', 'linkedin.com/company/oaks', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcg7b3XeKeUxWdeS86E36gZvQOm', 4.9, 180, TRUE, TRUE, TRUE),
('CLEANER\'S Limpeza Profissional', '77.777.777/0001-77', 'cleaners@example.com', '(11) 6666-7777', '(11) 96666-5555', 'Rua Oscar Freire', '200', 'Zona Sul', 'São Paulo', 'SP', '01426-100', 'Serviços de limpeza residencial e comercial com produtos ecológicos. Garantia de satisfação em todos os trabalhos.', '@cleaners_sp', 'CLEANER\'S', 'linkedin.com/company/cleaners-sp', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcg7b3XeKeUxWdeS86E36gZvQOm', 4.7, 95, TRUE, TRUE, TRUE),
('Pintura Perfeita', '33.333.333/0001-33', 'pintura@example.com', '(11) 7777-8888', '(11) 95555-4444', 'Rua Consolação', '300', 'Zona Oeste', 'São Paulo', 'SP', '01302-100', 'Pintura residencial e comercial com acabamento impecável. Utilizamos tintas de primeira qualidade.', '@pintura_perfeita', 'Pintura Perfeita', 'linkedin.com/company/pintura-perfeita', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcg7b3XeKeUxWdeS86E36gZvQOm', 4.8, 110, FALSE, TRUE, TRUE),
('Encanamentos Brasil', '44.444.444/0001-44', 'encanamentos@example.com', '(11) 8888-9999', '(11) 94444-3333', 'Rua Bandeira', '400', 'Zona Norte', 'São Paulo', 'SP', '02010-100', 'Encanamento, hidráulica e manutenção de sistemas de água. Atendimento rápido e eficiente.', '@encanamentos_brasil', 'Encanamentos Brasil', 'linkedin.com/company/encanamentos-brasil', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcg7b3XeKeUxWdeS86E36gZvQOm', 4.6, 85, FALSE, TRUE, TRUE);

-- ============================================
-- ASSOCIAR CATEGORIAS ÀS EMPRESAS
-- ============================================
-- Elétrica Rápida
INSERT INTO empresa_categorias (empresa_id, categoria_id, principal) VALUES
(1, 1, TRUE),
(1, 5, FALSE),
(1, 6, FALSE);

-- Izemystem
INSERT INTO empresa_categorias (empresa_id, categoria_id, principal) VALUES
(2, 6, TRUE),
(2, 5, FALSE);

-- Oak's
INSERT INTO empresa_categorias (empresa_id, categoria_id, principal) VALUES
(3, 3, TRUE),
(3, 5, FALSE),
(3, 4, FALSE);

-- CLEANER'S
INSERT INTO empresa_categorias (empresa_id, categoria_id, principal) VALUES
(4, 3, TRUE),
(4, 5, FALSE);

-- Pintura Perfeita
INSERT INTO empresa_categorias (empresa_id, categoria_id, principal) VALUES
(5, 4, TRUE),
(5, 5, FALSE);

-- Encanamentos Brasil
INSERT INTO empresa_categorias (empresa_id, categoria_id, principal) VALUES
(6, 2, TRUE),
(6, 5, FALSE),
(6, 1, FALSE);

-- ============================================
-- INSERIR AVALIAÇÕES DE TESTE
-- ============================================
INSERT INTO avaliacoes (usuario_id, empresa_id, nota, comentario) VALUES
(1, 1, 5, 'Excelente serviço! Muito profissional e rápido.'),
(2, 1, 5, 'Recomendo! Trabalho de qualidade.'),
(3, 1, 4, 'Bom atendimento, preço justo.'),
(1, 2, 5, 'Perfeito! Instalação de câmeras ficou ótima.'),
(2, 2, 4, 'Bom profissional, atendimento rápido.'),
(1, 3, 5, 'Limpeza impecável! Voltarei a contratar.'),
(4, 3, 5, 'Muito satisfeito com o resultado.'),
(1, 4, 4, 'Boa limpeza, equipe educada.'),
(5, 4, 5, 'Adorei! Muito profissional.'),
(2, 5, 5, 'Pintura perfeita! Recomendo muito.'),
(3, 5, 4, 'Bom trabalho, acabamento excelente.'),
(1, 6, 4, 'Encanador confiável e rápido.'),
(4, 6, 5, 'Resolveu meu problema rapidinho!');

-- ============================================
-- INSERIR VISUALIZAÇÕES DE TESTE
-- ============================================
INSERT INTO visualizacoes_perfil (usuario_id, empresa_id, tipo_acesso) VALUES
(1, 1, 'perfil'),
(2, 1, 'perfil'),
(3, 1, 'email'),
(1, 2, 'whatsapp'),
(4, 2, 'perfil'),
(5, 2, 'perfil'),
(1, 3, 'perfil'),
(2, 3, 'perfil'),
(3, 3, 'whatsapp'),
(4, 3, 'perfil'),
(1, 4, 'perfil'),
(2, 4, 'email'),
(5, 4, 'perfil'),
(1, 5, 'perfil'),
(3, 5, 'perfil'),
(1, 6, 'whatsapp'),
(2, 6, 'perfil'),
(4, 6, 'perfil');

-- ============================================
-- FIM DOS DADOS DE TESTE
-- ============================================
