# 🌐 BitWallet Web

Versão web do BitWallet desenvolvida com Next.js, Firebase Auth e tradução automática por GPS.

## 🚀 Funcionalidades

### ✅ Implementadas
- **🌍 Tradução Automática por GPS**: Detecta automaticamente o idioma baseado na localização do usuário
- **🔐 Firebase Auth**: Sistema completo de autenticação com registro e login
- **📊 Gráfico Bitcoin em Tempo Real**: Integração com CoinGecko API
- **📱 QR Code PIX**: Geração dinâmica de QR codes para pagamentos
- **🎨 Design Responsivo**: Interface moderna com Tailwind CSS
- **🌐 Multilíngue**: Suporte a 12 idiomas
- **⚡ Animações**: Transições suaves com Framer Motion

### 🎯 Idiomas Suportados
- 🇧🇷 Português (Brasil)
- 🇺🇸 Inglês
- 🇪🇸 Espanhol
- 🇷🇺 Russo
- 🇸🇦 Árabe
- 🇫🇷 Francês
- 🇩🇪 Alemão
- 🇮🇹 Italiano
- 🇯🇵 Japonês
- 🇰🇷 Coreano
- 🇨🇳 Chinês
- 🇮🇳 Hindi

## 🛠️ Tecnologias

- **Next.js 14**: Framework React com SSR
- **Firebase**: Autenticação e banco de dados
- **Tailwind CSS**: Estilização
- **Framer Motion**: Animações
- **Chart.js**: Gráficos
- **i18next**: Internacionalização
- **QRCode.react**: Geração de QR codes

## 📦 Instalação

### 1. Clone o repositório
```bash
git clone https://github.com/seu-usuario/bitwallet.git
cd bitwallet/web
```

### 2. Instale as dependências
```bash
npm install
```

### 3. Configure as variáveis de ambiente
```bash
cp env.example .env.local
```

Edite o arquivo `.env.local` com suas configurações do Firebase:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=sua_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=seu_projeto.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=seu_projeto_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=seu_projeto.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=seu_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=seu_app_id
```

### 4. Configure o Firebase

1. Crie um projeto no [Firebase Console](https://console.firebase.google.com/)
2. Ative a Authentication com Email/Password
3. Crie um banco Firestore
4. Copie as configurações para o `.env.local`

### 5. Execute o projeto
```bash
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000)

## 🏗️ Estrutura do Projeto

```
web/
├── components/          # Componentes reutilizáveis
├── contexts/           # Contextos React (Auth, Bitcoin, Geolocation)
├── lib/               # Bibliotecas e configurações
│   ├── firebase.js    # Configuração Firebase
│   ├── bitcoinAPI.js  # API do Bitcoin
│   └── geolocation.js # Serviços de geolocalização
├── pages/             # Páginas Next.js
│   ├── index.js       # Splash screen
│   ├── language.js    # Seleção de idioma
│   ├── register.js    # Registro
│   ├── login.js       # Login
│   ├── dashboard.js   # Dashboard principal
│   └── deposit.js     # Depósito com PIX
├── public/
│   └── locales/       # Arquivos de tradução
├── styles/
│   └── globals.css    # Estilos globais
└── package.json
```

## 🔧 Configuração do Firebase

### 1. Authentication
- Vá para Authentication > Sign-in method
- Ative Email/Password
- Configure as regras de segurança

### 2. Firestore Database
- Crie um banco Firestore
- Configure as regras de segurança:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

## 🌍 Tradução Automática por GPS

O sistema detecta automaticamente:
- **País do usuário** via geolocalização
- **Idioma preferido** baseado no país
- **Moeda local** para exibição de valores
- **Fuso horário** para formatação de datas

### Fallback
Se a geolocalização falhar, usa:
- Idioma do navegador
- Português como padrão

## 📱 Funcionalidades Principais

### 🏠 Splash Screen
- Animação LED
- Logo animado
- Redirecionamento automático

### 🌐 Seleção de Idioma
- Grid de idiomas com bandeiras
- Detecção automática
- Persistência da escolha

### 📝 Registro
- Validação de idade (mínimo 10 anos)
- Campos obrigatórios
- Integração Firebase Auth
- Dados salvos no Firestore

### 🔐 Login
- Autenticação Firebase
- Validação de formulário
- Redirecionamento para dashboard

### 📊 Dashboard
- Saldo em tempo real
- Preço do Bitcoin
- Gráfico histórico
- Botões de ação (Depósito, Transferência, Pagamento)

### 💰 Depósito PIX
- QR Code dinâmico
- Chave PIX copiável
- Múltiplas moedas
- Download do QR Code

## 🚀 Deploy

### Vercel (Recomendado)
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm run build
# Faça upload da pasta .next
```

## 🔒 Segurança

- Autenticação Firebase
- Validação de formulários
- Sanitização de dados
- HTTPS obrigatório
- Regras de segurança Firestore

## 📈 Performance

- **SSR/SSG**: Renderização otimizada
- **Code Splitting**: Carregamento sob demanda
- **Image Optimization**: Otimização automática
- **Caching**: Cache inteligente
- **Bundle Analysis**: Análise de tamanho

## 🧪 Testes

```bash
# Testes unitários
npm run test

# Testes E2E
npm run test:e2e

# Coverage
npm run test:coverage
```

## 🤝 Contribuição

1. Fork o projeto
2. Crie uma branch (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

## 🆘 Suporte

- 📧 Email: suporte@bitwallet.com
- 💬 Discord: [BitWallet Community](https://discord.gg/bitwallet)
- 📖 Documentação: [docs.bitwallet.com](https://docs.bitwallet.com)

## 🔄 Roadmap

- [ ] Transferência de Bitcoin
- [ ] Pagamento por aproximação
- [ ] Histórico de transações
- [ ] Notificações push
- [ ] Autenticação biométrica
- [ ] Integração com mais exchanges
- [ ] PWA (Progressive Web App)
- [ ] Modo offline
- [ ] Backup de carteira
- [ ] Integração com hardware wallets

---

**BitWallet Web** - Sua independência financeira começa aqui! 🚀
