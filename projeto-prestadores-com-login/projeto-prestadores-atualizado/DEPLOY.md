# 🚀 Guia de Deploy - Hostinger / Hostgator

Quando você estiver pronto para colocar a aplicação em produção, siga este guia.

## 📋 Pré-requisitos

- Conta ativa no Hostinger ou Hostgator
- Acesso FTP ou SSH
- Domínio configurado (opcional)

---

## 🔧 Opção 1: Deploy com Node.js (Recomendado)

### 1.1 Verificar se o Hostinger/Hostgator suporta Node.js

1. Faça login no painel de controle
2. Procure por "Node.js" ou "Aplicações"
3. Se não encontrar, entre em contato com o suporte

### 1.2 Preparar os arquivos

1. Compacte a pasta `projeto-prestadores` em um ZIP
2. Faça upload via FTP ou gerenciador de arquivos

### 1.3 Instalar dependências no servidor

Via SSH (se disponível):

```bash
cd projeto-prestadores
npm install
```

### 1.4 Configurar variáveis de ambiente

1. Crie um arquivo `.env` no servidor com as configurações:

```env
# Banco de Dados
DB_HOST=seu_host_mysql
DB_USER=seu_usuario_mysql
DB_PASSWORD=sua_senha_mysql
DB_NAME=seu_banco_dados
DB_PORT=3306

# Servidor
PORT=3000
NODE_ENV=production

# JWT
JWT_SECRET=uma_chave_super_secreta_e_segura
JWT_EXPIRATION=7d

# Frontend
FRONTEND_URL=https://seu-dominio.com
FRONTEND_PORT=8000
```

### 1.5 Iniciar a aplicação

Via SSH:

```bash
# Instalar PM2 (gerenciador de processos)
npm install -g pm2

# Iniciar backend
pm2 start backend/server.js --name "prestadores-backend"

# Iniciar frontend
pm2 start frontend/server.js --name "prestadores-frontend"

# Salvar configuração
pm2 save

# Configurar para iniciar na reboot
pm2 startup
```

### 1.6 Configurar domínio

No painel do Hostinger/Hostgator:

1. Vá para "Domínios"
2. Aponte o domínio para o IP do servidor
3. Configure um proxy reverso (nginx/Apache) para:
   - Frontend: porta 8000
   - Backend: porta 3000

---

## 🔧 Opção 2: Deploy com Apache + PHP (Alternativa)

Se o Node.js não estiver disponível, você pode usar Apache com PHP como proxy.

### 2.1 Instalar Node.js localmente no servidor

Contate o suporte do Hostinger/Hostgator para instalar Node.js.

### 2.2 Usar .htaccess para proxy

Crie um arquivo `.htaccess` na raiz:

```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  
  # Redirecionar para Node.js
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule ^(.*)$ http://localhost:3000/$1 [P,L]
</IfModule>
```

---

## 🗄️ Configurar Banco de Dados

### No Hostinger/Hostgator:

1. Vá para "Banco de Dados MySQL"
2. Crie um novo banco de dados
3. Crie um usuário MySQL
4. Anote as credenciais

### Importar dados:

Via phpMyAdmin:

1. Acesse phpMyAdmin
2. Crie um novo banco de dados
3. Selecione o banco
4. Vá para "Importar"
5. Selecione `database/schema.sql`
6. Clique em "Executar"
7. Repita com `database/seeds.sql`

---

## 🔒 Segurança

### Checklist de Segurança:

- [ ] Alterar `JWT_SECRET` para uma chave segura
- [ ] Usar HTTPS (SSL/TLS)
- [ ] Configurar firewall
- [ ] Fazer backup regular do banco de dados
- [ ] Manter Node.js atualizado
- [ ] Usar variáveis de ambiente para dados sensíveis

### Habilitar HTTPS:

No Hostinger/Hostgator:

1. Vá para "SSL/TLS"
2. Clique em "Instalar certificado"
3. Escolha "Let's Encrypt" (gratuito)
4. Siga as instruções

---

## 📊 Monitoramento

### Verificar logs:

```bash
# Logs do PM2
pm2 logs

# Logs do aplicação
pm2 logs prestadores-backend
pm2 logs prestadores-frontend
```

### Reiniciar aplicação:

```bash
pm2 restart all
```

### Status:

```bash
pm2 status
```

---

## 🔄 Atualizar Aplicação

Quando fizer mudanças:

```bash
# Atualizar código
cd projeto-prestadores
git pull origin main

# Instalar novas dependências (se houver)
npm install

# Reiniciar
pm2 restart all
```

---

## 🆘 Troubleshooting

### Aplicação não inicia

```bash
# Verificar erros
pm2 logs

# Verificar porta em uso
netstat -tulpn | grep 3000

# Matar processo
kill -9 <PID>
```

### Erro de conexão com banco de dados

1. Verificar credenciais no `.env`
2. Verificar se MySQL está rodando
3. Verificar firewall

### Erro de CORS

1. Verificar `FRONTEND_URL` no `.env` do backend
2. Verificar se frontend está acessível

---

## 📞 Suporte Hostinger/Hostgator

Se tiver problemas:

1. Entre em contato com o suporte técnico
2. Forneça os logs de erro
3. Descreva o que está tentando fazer

---

## ✅ Checklist Final

- [ ] Banco de dados criado e populado
- [ ] Variáveis de ambiente configuradas
- [ ] Node.js instalado no servidor
- [ ] Aplicação iniciada com PM2
- [ ] Domínio apontando para o servidor
- [ ] HTTPS configurado
- [ ] Backup do banco de dados
- [ ] Monitoramento ativo

---

**Parabéns! Sua aplicação está em produção! 🎉**

Para mais informações, consulte a documentação oficial:
- [Hostinger Docs](https://www.hostinger.com.br/tutoriais)
- [Hostgator Docs](https://www.hostgator.com.br/suporte)
