# ⚡ Quick Start - Iniciar em 5 Minutos

## 🎯 Resumo Rápido

```bash
# 1. Instalar dependências
cd backend && npm install && cd ..
cd frontend && npm install && cd ..

# 2. Configurar banco de dados
mysql -u root -p < database/schema.sql
mysql -u root -p < database/seeds.sql

# 3. Configurar .env
cp .env.example .env
# Edite o arquivo .env com suas credenciais

# 4. Iniciar
# Terminal 1:
cd backend && npm start

# Terminal 2:
cd frontend && npm start

# 5. Acessar
# Abra: http://localhost:8000
```

---

## 🚀 Inicialização Automática

### Linux / Mac

```bash
./start.sh
```

### Windows

```bash
start.bat
```

---

## 📝 Dados de Teste

**Cliente:**
- Email: `joao@example.com`
- Senha: `123456`

**Empresa:**
- Email: `eletrica-rapida@example.com`
- Senha: `123456`

---

## 🔗 URLs

- **Frontend:** http://localhost:8000
- **Backend API:** http://localhost:3000
- **Health Check:** http://localhost:3000/api/health

---

## 🆘 Problemas Comuns

### Porta em uso

```bash
# Linux/Mac
lsof -ti:3000 | xargs kill -9

# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

### Banco de dados não conecta

Verificar `.env`:
```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=sua_senha
DB_NAME=prestadores_db
```

### CORS error

Verificar se `FRONTEND_URL` no `.env` está correto:
```env
FRONTEND_URL=http://localhost:8000
```

---

## 📚 Documentação Completa

- **Setup Detalhado:** `SETUP.md`
- **Deploy:** `DEPLOY.md`
- **README:** `README.md`

---

**Pronto! Agora você pode começar a desenvolver! 🎉**
