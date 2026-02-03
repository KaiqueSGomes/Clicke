#!/bin/bash

# Script de inicialização rápida do projeto
# Uso: ./start.sh

echo "╔════════════════════════════════════════════════════════════╗"
echo "║                                                            ║"
echo "║   🚀 Iniciando Plataforma de Prestadores de Serviços      ║"
echo "║                                                            ║"
echo "╚════════════════════════════════════════════════════════════╝"
echo ""

# Cores
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Verificar se Node.js está instalado
if ! command -v node &> /dev/null; then
    echo -e "${RED}✗ Node.js não está instalado${NC}"
    echo "  Faça download em: https://nodejs.org/"
    exit 1
fi

echo -e "${GREEN}✓ Node.js encontrado: $(node --version)${NC}"
echo ""

# Verificar se MySQL está rodando
if ! command -v mysql &> /dev/null; then
    echo -e "${YELLOW}⚠ MySQL não encontrado no PATH${NC}"
    echo "  Certifique-se de que MySQL está instalado e rodando"
    echo ""
fi

# Instalar dependências do backend
echo "📦 Instalando dependências do backend..."
cd backend
if [ ! -d "node_modules" ]; then
    npm install > /dev/null 2>&1
    if [ $? -eq 0 ]; then
        echo -e "${GREEN}✓ Backend pronto${NC}"
    else
        echo -e "${RED}✗ Erro ao instalar dependências do backend${NC}"
        exit 1
    fi
else
    echo -e "${GREEN}✓ Backend já possui dependências${NC}"
fi
cd ..

# Instalar dependências do frontend
echo "📦 Instalando dependências do frontend..."
cd frontend
if [ ! -d "node_modules" ]; then
    npm install > /dev/null 2>&1
    if [ $? -eq 0 ]; then
        echo -e "${GREEN}✓ Frontend pronto${NC}"
    else
        echo -e "${RED}✗ Erro ao instalar dependências do frontend${NC}"
        exit 1
    fi
else
    echo -e "${GREEN}✓ Frontend já possui dependências${NC}"
fi
cd ..

echo ""
echo "╔════════════════════════════════════════════════════════════╗"
echo "║                                                            ║"
echo "║   ✓ Tudo pronto! Iniciando servidores...                  ║"
echo "║                                                            ║"
echo "╚════════════════════════════════════════════════════════════╝"
echo ""

# Iniciar backend em background
echo "🔧 Iniciando Backend (porta 3000)..."
cd backend
npm start &
BACKEND_PID=$!
cd ..

sleep 2

# Iniciar frontend em background
echo "🌐 Iniciando Frontend (porta 8000)..."
cd frontend
npm start &
FRONTEND_PID=$!
cd ..

sleep 2

echo ""
echo "╔════════════════════════════════════════════════════════════╗"
echo "║                                                            ║"
echo "║   ✓ Servidores iniciados com sucesso!                     ║"
echo "║                                                            ║"
echo "║   Backend:  http://localhost:3000                         ║"
echo "║   Frontend: http://localhost:8000                         ║"
echo "║                                                            ║"
echo "║   Abra seu navegador e acesse:                            ║"
echo "║   → http://localhost:8000                                 ║"
echo "║                                                            ║"
echo "║   Para parar, pressione Ctrl+C                            ║"
echo "║                                                            ║"
echo "╚════════════════════════════════════════════════════════════╝"
echo ""

# Aguardar interrupção
trap "kill $BACKEND_PID $FRONTEND_PID; exit" SIGINT SIGTERM

wait
