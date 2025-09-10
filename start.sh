#!/bin/bash

echo "========================================"
echo "    BitWallet Web - Inicialização"
echo "========================================"
echo

echo "[1/4] Verificando Node.js..."
if ! command -v node &> /dev/null; then
    echo "ERRO: Node.js não encontrado!"
    echo "Por favor, instale o Node.js em: https://nodejs.org/"
    exit 1
fi
echo "✓ Node.js encontrado"

echo
echo "[2/4] Instalando dependências..."
npm install
if [ $? -ne 0 ]; then
    echo "ERRO: Falha ao instalar dependências!"
    exit 1
fi
echo "✓ Dependências instaladas"

echo
echo "[3/4] Verificando arquivo de ambiente..."
if [ ! -f ".env.local" ]; then
    echo "AVISO: Arquivo .env.local não encontrado!"
    echo "Copiando env.example para .env.local..."
    cp env.example .env.local
    echo
    echo "IMPORTANTE: Configure suas credenciais do Firebase no arquivo .env.local"
    echo "antes de continuar!"
    echo
    read -p "Pressione Enter para continuar..."
fi

echo
echo "[4/4] Iniciando servidor de desenvolvimento..."
echo
echo "========================================"
echo "    BitWallet Web está rodando!"
echo "========================================"
echo
echo "🌐 Acesse: http://localhost:3000"
echo "📱 Mobile: http://localhost:3000"
echo "🖥️  Desktop: http://localhost:3000"
echo
echo "Pressione Ctrl+C para parar o servidor"
echo

npm run dev
