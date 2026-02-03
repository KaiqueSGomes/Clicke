# Plataforma de Prestadores de Serviços

Uma plataforma web que conecta clientes com prestadores de serviços, permitindo busca, visualização de perfis e contato direto via WhatsApp ou email.

## 🚀 Tecnologias

- **Frontend**: HTML5, CSS3, JavaScript (Vanilla)
- **Backend**: Node.js com Express
- **Banco de Dados**: MySQL
- **Autenticação**: JWT (JSON Web Tokens)
- **Hospedagem**: Hostinger ou Hostgator

## 📋 Pré-requisitos

- Node.js 14+ instalado
- MySQL 5.7+ instalado
- npm ou yarn

## 🔧 Instalação

### 1. Clonar o repositório

```bash
git clone <seu-repositorio>
cd projeto-prestadores
```

### 2. Configurar variáveis de ambiente

Copie o arquivo `.env.example` para `.env` e configure:

```bash
cp .env.example .env
```

Edite o `.env` com suas configurações:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=sua_senha
DB_NAME=prestadores_db
DB_PORT=3306
PORT=3000
NODE_ENV=development
JWT_SECRET=sua_chave_secreta_muito_segura
```

### 3. Criar o banco de dados

Abra o MySQL Workbench e execute o script:

```bash
mysql -u root -p < database/schema.sql
mysql -u root -p < database/seeds.sql
```

Ou copie e cole o conteúdo dos arquivos SQL no MySQL Workbench.

### 4. Instalar dependências do backend

```bash
cd backend
npm install
```

### 5. Iniciar o servidor

```bash
# Modo desenvolvimento (com nodemon)
npm run dev

# Modo produção
npm start
```

O servidor iniciará em `http://localhost:3000`

## 📁 Estrutura do Projeto

```
projeto-prestadores/
├── backend/                 # Código do servidor Node.js
│   ├── config/             # Configurações (banco de dados, etc)
│   ├── controllers/        # Lógica de negócio
│   ├── routes/             # Rotas da API
│   ├── middleware/         # Middlewares (autenticação, etc)
│   ├── utils/              # Funções utilitárias
│   ├── app.js              # Configuração do Express
│   ├── server.js           # Inicialização do servidor
│   └── package.json        # Dependências
│
├── frontend/               # Código do cliente
│   └── public/
│       ├── index.html      # Página principal
│       ├── css/            # Estilos
│       ├── js/             # Scripts
│       └── images/         # Imagens
│
├── database/               # Scripts SQL
│   ├── schema.sql          # Estrutura do banco
│   └── seeds.sql           # Dados de teste
│
└── docs/                   # Documentação
```

## 🔌 Endpoints da API

### Autenticação

- `POST /api/auth/registro-cliente` - Registrar novo cliente
- `POST /api/auth/registro-empresa` - Registrar nova empresa
- `POST /api/auth/login` - Login
- `POST /api/auth/logout` - Logout
- `GET /api/auth/me` - Dados do usuário autenticado

### Busca

- `GET /api/busca/categorias` - Listar categorias
- `GET /api/busca/empresas` - Buscar empresas com filtros
- `GET /api/busca/sugestoes` - Sugestões de busca
- `GET /api/busca/recomendacoes` - Empresas recomendadas por zona
- `GET /api/busca/zonas` - Listar zonas disponíveis

### Empresas

- `GET /api/empresas/:id` - Detalhes da empresa
- `GET /api/empresas/:id/analytics` - Analytics da empresa
- `GET /api/empresas/:id/visualizacoes` - Pessoas que visualizaram

### Avaliações

- `POST /api/avaliacoes` - Criar avaliação
- `GET /api/avaliacoes/empresa/:id` - Listar avaliações

### Contatos

- `POST /api/contatos` - Registrar contato/visualização
- `GET /api/contatos/empresa/:id` - Listar contatos

## 🧪 Dados de Teste

O banco de dados vem com dados de teste inclusos:

**Clientes (Usuários):**
- Email: `joao@example.com` | Senha: `123456`
- Email: `maria@example.com` | Senha: `123456`

**Empresas:**
- Email: `eletrica-rapida@example.com` | Senha: `123456`
- Email: `contato@izemystem.com` | Senha: `123456`

## 📝 Fluxo de Uso

### Cliente

1. Registra-se fornecendo: nome, sobrenome, CPF, email, telefone, zona
2. Faz login com email/CPF e senha
3. Visualiza home com serviços mais procurados
4. Busca empresas por categoria ou nome
5. Visualiza perfil da empresa
6. Entra em contato via WhatsApp ou email

### Empresa

1. Registra-se fornecendo: razão social, CNPJ, email, telefone
2. Completa perfil com: endereço, descrição, categorias, logo
3. Faz login com email e senha
4. Visualiza dashboard com analytics
5. Vê quem visualizou seu perfil
6. Recebe contatos de clientes

## 🔐 Segurança

- Senhas armazenadas com bcrypt (10 salt rounds)
- Autenticação via JWT com expiração de 7 dias
- Validação de entrada em todos os endpoints
- CORS configurado
- SQL injection prevention com prepared statements

## 📱 Frontend

O frontend será desenvolvido em HTML, CSS e JavaScript vanilla, sem dependências externas.

**Páginas principais:**
- Login / Registro
- Home Inicial (cliente)
- Dashboard (empresa)
- Busca e Filtros
- Perfil da Empresa
- Perfil do Usuário

## 🚀 Deploy

### Hostinger / Hostgator

1. Fazer upload dos arquivos via FTP
2. Configurar Node.js no painel de controle
3. Configurar variáveis de ambiente
4. Criar banco de dados MySQL
5. Executar scripts SQL
6. Iniciar aplicação

Veja `docs/DEPLOY.md` para instruções detalhadas.

## 📚 Documentação Adicional

- `docs/API.md` - Documentação completa da API
- `docs/SETUP.md` - Guia de instalação detalhado
- `docs/DEPLOY.md` - Guia de deploy

## 🐛 Troubleshooting

### Erro: "Porta 3000 já está em uso"

```bash
# Mudar porta no .env
PORT=3001
```

### Erro: "Conexão com banco de dados recusada"

Verificar:
- MySQL está rodando?
- Credenciais no `.env` estão corretas?
- Banco de dados foi criado?

### Erro: "CORS error"

Verificar:
- `FRONTEND_URL` no `.env` está correto
- Frontend está na URL correta

## 📞 Suporte

Para dúvidas ou problemas, consulte a documentação ou abra uma issue.

## 📄 Licença

Este projeto está sob licença ISC.

---

**Desenvolvido com ❤️ para conectar clientes e prestadores de serviços**
