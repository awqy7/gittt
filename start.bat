@echo off
echo ========================================
echo    BitWallet Web - Inicializacao
echo ========================================
echo.

echo [1/4] Verificando Node.js...
node --version >nul 2>&1
if errorlevel 1 (
    echo ERRO: Node.js nao encontrado!
    echo Por favor, instale o Node.js em: https://nodejs.org/
    pause
    exit /b 1
)
echo ✓ Node.js encontrado

echo.
echo [2/4] Instalando dependencias...
npm install
if errorlevel 1 (
    echo ERRO: Falha ao instalar dependencias!
    pause
    exit /b 1
)
echo ✓ Dependencias instaladas

echo.
echo [3/4] Verificando arquivo de ambiente...
if not exist ".env.local" (
    echo AVISO: Arquivo .env.local nao encontrado!
    echo Copiando env.example para .env.local...
    copy env.example .env.local
    echo.
    echo IMPORTANTE: Configure suas credenciais do Firebase no arquivo .env.local
    echo antes de continuar!
    echo.
    pause
)

echo.
echo [4/4] Iniciando servidor de desenvolvimento...
echo.
echo ========================================
echo    BitWallet Web esta rodando!
echo ========================================
echo.
echo 🌐 Acesse: http://localhost:3000
echo 📱 Mobile: http://localhost:3000
echo 🖥️  Desktop: http://localhost:3000
echo.
echo Pressione Ctrl+C para parar o servidor
echo.

npm run dev
