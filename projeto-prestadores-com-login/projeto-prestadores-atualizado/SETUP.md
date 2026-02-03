# 🚀 Guia de Instalação e Setup

## Pré-requisitos

Antes de começar, certifique-se de ter instalado:

- **Node.js** (versão 14 ou superior) - [Download](https://nodejs.org/)
- **MySQL** (versão 5.7 ou superior) - [Download](https://dev.mysql.com/downloads/mysql/)
- **Git** (opcional, mas recomendado) - [Download](https://git-scm.com/)

### Verificar instalação

```bash
# Verificar Node.js
node --version
npm --version

# Verificar MySQL
mysql --version
```

---

## 📋 Passo 1: Clonar o Repositório

```bash
# Se usar Git
git clone <seu-repositorio>
cd projeto-prestadores

# Ou extrair o ZIP
unzip projeto-prestadores.zip
cd projeto-prestadores
```

---

## 🗄️ Passo 2: Configurar Banco de Dados

### 2.1 Criar o banco de dados

Abra o **MySQL Workbench** ou use a linha de comando:

```bash
mysql -u root -p < database/schema.sql
mysql -u root -p < database/seeds.sql
```

**Ou manualmente no MySQL Workbench:**

1. Abra MySQL Workbench
2. Conecte-se ao servidor MySQL
3. Abra a aba "File" → "Open SQL Script"
4. Selecione `database/schema.sql`
5. Execute (Ctrl + Shift + Enter)
6. Repita o processo com `database/seeds.sql`

### 2.2 Verificar se funcionou

```bash
mysql -u root -p
# Digite sua senha

# No MySQL:
USE prestadores_db;
SHOW TABLES;
SELECT COUNT(*) FROM usuarios;
SELECT COUNT(*) FROM empresas;
```

---

## ⚙️ Passo 3: Configurar Variáveis de Ambiente

### 3.1 Criar arquivo .env

Copie o arquivo `.env.example` para `.env`:

```bash
cp .env.example .env
```

### 3.2 Editar .env

Abra o arquivo `.env` e configure:

```env
# Banco de Dados
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=sua_senha_mysql
DB_NAME=prestadores_db
DB_PORT=3306

# Servidor
PORT=3000
NODE_ENV=development

# JWT
JWT_SECRET=sua_chave_super_secreta_aqui_123456
JWT_EXPIRATION=7d

# Frontend
FRONTEND_URL=http://localhost:8000
FRONTEND_PORT=8000

# Email (opcional por enquanto)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=seu_email@gmail.com
EMAIL_PASSWORD=sua_senha_app
EMAIL_FROM=noreply@prestadores.com
```

---

## 📦 Passo 4: Instalar Dependências

### 4.1 Backend

```bash
cd backend
npm install
```

### 4.2 Frontend

```bash
cd ../frontend
npm install
```

---

## ▶️ Passo 5: Iniciar os Servidores

### 5.1 Terminal 1 - Backend

```bash
cd backend
npm start
```

Você verá:
```
✓ Conexão com banco de dados estabelecida com sucesso

╔════════════════════════════════════════════════════════════╗
║                                                            ║
║   🚀 Servidor iniciado com sucesso!                       ║
║                                                            ║
║   Endereço: http://localhost:3000                         ║
║   Ambiente: development                                   ║
║                                                            ║
╚════════════════════════════════════════════════════════════╝
```

### 5.2 Terminal 2 - Frontend

```bash
cd frontend
npm start
```

Você verá:
```
╔════════════════════════════════════════════════════════════╗
║                                                            ║
║   🌐 Frontend iniciado com sucesso!                       ║
║                                                            ║
║   Endereço: http://localhost:8000                         ║
║   Ambiente: development                                   ║
║   API Backend: http://localhost:3000                      ║
║                                                            ║
║   Abra no navegador:                                       ║
║   → http://localhost:8000                                 ║
║                                                            ║
╚════════════════════════════════════════════════════════════╝
```

---

## 🌐 Passo 6: Acessar a Aplicação

Abra seu navegador e acesse:

**Frontend:** http://localhost:8000

---

## 🧪 Passo 7: Testar com Dados de Teste

### Dados de Teste Disponíveis

**Clientes (Pessoas):**
- Email: `joao@example.com`
- Senha: `123456`

**Empresas:**
- Email: `eletrica-rapida@example.com`
- Senha: `123456`

### Fluxo de Teste

1. Acesse http://localhost:8000
2. Clique em "Criar" → "Pessoa"
3. Preencha os dados (ou use os dados de teste)
4. Faça login
5. Explore a plataforma!

---

## 🛠️ Modo Desenvolvimento (com Auto-reload)

Se quiser que o servidor reinicie automaticamente quando você fizer mudanças:

### Backend

```bash
cd backend
npm run dev
```

### Frontend

```bash
cd frontend
npm run dev
```

---

## 📝 Estrutura de Pastas

```
projeto-prestadores/
├── backend/
│   ├── config/              # Configurações
│   ├── routes/              # Rotas da API
│   ├── middleware/          # Middlewares
│   ├── utils/               # Funções utilitárias
│   ├── app.js               # App Express
│   ├── server.js            # Inicialização
│   ├── package.json         # Dependências
│   └── .env                 # Variáveis de ambiente
│
├── frontend/
│   ├── public/
│   │   ├── index.html       # HTML principal
│   │   ├── css/             # Estilos
│   │   └── js/              # Scripts
│   ├── server.js            # Servidor frontend
│   ├── package.json         # Dependências
│   └── .env                 # Variáveis de ambiente
│
├── database/
│   ├── schema.sql           # Estrutura do banco
│   └── seeds.sql            # Dados de teste
│
└── docs/                    # Documentação
```

---

## ⚠️ Troubleshooting

### Erro: "Porta 3000 já está em uso"

```bash
# Mudar porta no .env
PORT=3001

# Ou matar o processo (Linux/Mac)
lsof -ti:3000 | xargs kill -9

# Ou (Windows)
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

### Erro: "Conexão com banco de dados recusada"

1. Verificar se MySQL está rodando
2. Verificar credenciais no `.env`
3. Verificar se o banco foi criado:
   ```bash
   mysql -u root -p
   SHOW DATABASES;
   ```

### Erro: "CORS error"

Verificar se `FRONTEND_URL` no `.env` do backend está correto:
```env
FRONTEND_URL=http://localhost:8000
```

### Erro: "API não responde"

1. Verificar se backend está rodando em http://localhost:3000
2. Verificar se há erros no console do backend
3. Testar health check:
   ```bash
   curl http://localhost:3000/api/health
   ```

---

## 📚 Próximos Passos

1. **Explorar a aplicação** e entender o fluxo
2. **Fazer alterações** conforme necessário
3. **Adicionar mais dados** de teste
4. **Preparar para deploy** quando estiver pronto

---

## 🚀 Deploy (Depois)

Quando estiver pronto para colocar em produção, veja o arquivo `DEPLOY.md`.

---

## 📞 Suporte

Se tiver dúvidas:
1. Verifique os logs do console
2. Consulte a documentação da API em `docs/API.md`
3. Verifique o `README.md` para mais informações

---

**Bom desenvolvimento! 🎉**
