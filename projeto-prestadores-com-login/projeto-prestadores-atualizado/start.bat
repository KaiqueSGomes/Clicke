@echo off
REM Script de inicialização para Windows

echo.
echo ╔════════════════════════════════════════════════════════════╗
echo ║                                                            ║
echo ║   🚀 Iniciando Plataforma de Prestadores de Serviços      ║
echo ║                                                            ║
echo ╚════════════════════════════════════════════════════════════╝
echo.

REM Verificar se Node.js está instalado
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ✗ Node.js não está instalado
    echo   Faça download em: https://nodejs.org/
    pause
    exit /b 1
)

echo ✓ Node.js encontrado
echo.

REM Instalar dependências do backend
echo 📦 Instalando dependências do backend...
cd backend
if not exist "node_modules" (
    call npm install
    if %ERRORLEVEL% EQU 0 (
        echo ✓ Backend pronto
    ) else (
        echo ✗ Erro ao instalar dependências do backend
        pause
        exit /b 1
    )
) else (
    echo ✓ Backend já possui dependências
)
cd ..

REM Instalar dependências do frontend
echo 📦 Instalando dependências do frontend...
cd frontend
if not exist "node_modules" (
    call npm install
    if %ERRORLEVEL% EQU 0 (
        echo ✓ Frontend pronto
    ) else (
        echo ✗ Erro ao instalar dependências do frontend
        pause
        exit /b 1
    )
) else (
    echo ✓ Frontend já possui dependências
)
cd ..

echo.
echo ╔════════════════════════════════════════════════════════════╗
echo ║                                                            ║
echo ║   ✓ Tudo pronto! Iniciando servidores...                  ║
echo ║                                                            ║
echo ╚════════════════════════════════════════════════════════════╝
echo.

REM Iniciar backend
echo 🔧 Iniciando Backend (porta 3000)...
start cmd /k "cd backend && npm start"

REM Aguardar um pouco
timeout /t 2 /nobreak

REM Iniciar frontend
echo 🌐 Iniciando Frontend (porta 8000)...
start cmd /k "cd frontend && npm start"

echo.
echo ╔════════════════════════════════════════════════════════════╗
echo ║                                                            ║
echo ║   ✓ Servidores iniciados com sucesso!                     ║
echo ║                                                            ║
echo ║   Backend:  http://localhost:3000                         ║
echo ║   Frontend: http://localhost:8000                         ║
echo ║                                                            ║
echo ║   Abra seu navegador e acesse:                            ║
echo ║   → http://localhost:8000                                 ║
echo ║                                                            ║
echo ║   Para parar, feche as janelas dos servidores             ║
echo ║                                                            ║
echo ╚════════════════════════════════════════════════════════════╝
echo.

pause
