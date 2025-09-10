import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function Home() {
  const [currentScreen, setCurrentScreen] = useState('welcome');
  const [selectedLanguage, setSelectedLanguage] = useState('pt');
  const [users, setUsers] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    username: ''
  });

  // Carregar usuários do localStorage
  useEffect(() => {
    const storedUsers = localStorage.getItem('bitwallet_users');
    if (storedUsers) {
      setUsers(JSON.parse(storedUsers));
    }
    
    const storedCurrentUser = localStorage.getItem('bitwallet_current_user');
    if (storedCurrentUser) {
      setCurrentUser(JSON.parse(storedCurrentUser));
      setCurrentScreen('dashboard');
    }
  }, []);

  // Salvar usuários no localStorage
  const saveUsers = (newUsers) => {
    setUsers(newUsers);
    localStorage.setItem('bitwallet_users', JSON.stringify(newUsers));
  };

  // Salvar usuário atual
  const saveCurrentUser = (user) => {
    setCurrentUser(user);
    localStorage.setItem('bitwallet_current_user', JSON.stringify(user));
  };

  const languages = [
    { code: 'pt', name: 'Português', flag: '🇧🇷' },
    { code: 'en', name: 'English', flag: '🇺🇸' },
    { code: 'es', name: 'Español', flag: '🇪🇸' },
    { code: 'fr', name: 'Français', flag: '🇫🇷' },
  ];

  const translations = {
    pt: {
      welcome: 'Bem-vindo à sua independência',
      selectLanguage: 'Selecione seu idioma',
      continue: 'Continuar',
      homeSlogan: 'Troque seu dinheiro por Bitcoin',
      login: 'Fazer Login',
      register: 'Registrar',
      bitcoinPrice: 'Bitcoin (BTC)',
      price: '$43,250.00',
      dashboard: 'Dashboard',
      balance: 'Saldo',
      logout: 'Sair',
      deposit: 'Depósito',
      transfer: 'Transferência',
      nfc: 'Pagamento NFC',
    },
    en: {
      welcome: 'Welcome to your independence',
      selectLanguage: 'Select your language',
      continue: 'Continue',
      homeSlogan: 'Exchange your money for Bitcoin',
      login: 'Login',
      register: 'Register',
      bitcoinPrice: 'Bitcoin (BTC)',
      price: '$43,250.00',
      dashboard: 'Dashboard',
      balance: 'Balance',
      logout: 'Logout',
      deposit: 'Deposit',
      transfer: 'Transfer',
      nfc: 'NFC Payment',
    },
    es: {
      welcome: 'Bienvenido a tu independencia',
      selectLanguage: 'Selecciona tu idioma',
      continue: 'Continuar',
      homeSlogan: 'Cambia tu dinero por Bitcoin',
      login: 'Iniciar Sesión',
      register: 'Registrarse',
      bitcoinPrice: 'Bitcoin (BTC)',
      price: '$43,250.00',
      dashboard: 'Panel',
      balance: 'Saldo',
      logout: 'Salir',
      deposit: 'Depósito',
      transfer: 'Transferencia',
      nfc: 'Pago NFC',
    },
    fr: {
      welcome: 'Bienvenue à votre indépendance',
      selectLanguage: 'Sélectionnez votre langue',
      continue: 'Continuer',
      homeSlogan: 'Échangez votre argent contre Bitcoin',
      login: 'Se connecter',
      register: 'S\'inscrire',
      bitcoinPrice: 'Bitcoin (BTC)',
      price: '$43,250.00',
      dashboard: 'Tableau de bord',
      balance: 'Solde',
      logout: 'Déconnexion',
      deposit: 'Dépôt',
      transfer: 'Transfert',
      nfc: 'Paiement NFC',
    },
  };

  const t = translations[selectedLanguage];

  const handleLogin = (e) => {
    e.preventDefault();
    const user = users.find(u => u.email === formData.email && u.password === formData.password);
    
    if (user) {
      saveCurrentUser(user);
      setCurrentScreen('dashboard');
      alert('Login realizado com sucesso!');
    } else {
      alert('Email ou senha incorretos!');
    }
  };

  const handleRegister = (e) => {
    e.preventDefault();
    
    if (users.find(u => u.email === formData.email)) {
      alert('Email já cadastrado!');
      return;
    }

    const newUser = {
      id: Date.now(),
      email: formData.email,
      password: formData.password,
      username: formData.username,
      balance: 0.00542,
      transactions: [],
      createdAt: new Date().toISOString(),
    };

    const newUsers = [...users, newUser];
    saveUsers(newUsers);
    saveCurrentUser(newUser);
    setCurrentScreen('dashboard');
    alert('Conta criada com sucesso!');
  };

  const handleLogout = () => {
    localStorage.removeItem('bitwallet_current_user');
    setCurrentUser(null);
    setCurrentScreen('welcome');
    setFormData({ email: '', password: '', username: '' });
  };

  if (currentScreen === 'welcome') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white">
        <div className="container mx-auto px-4 py-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-6xl font-bold mb-8 bg-gradient-to-r from-yellow-400 to-green-400 bg-clip-text text-transparent">
              BitWallet
            </h1>
            <p className="text-2xl mb-12 text-gray-300">{t.welcome}</p>
            
            <div className="mb-8">
              <p className="text-lg mb-6">{t.selectLanguage}</p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto">
                {languages.map((lang) => (
                  <motion.button
                    key={lang.code}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setSelectedLanguage(lang.code)}
                    className={`p-4 rounded-lg border-2 transition-all ${
                      selectedLanguage === lang.code
                        ? 'border-yellow-400 bg-yellow-400/10'
                        : 'border-gray-600 hover:border-yellow-400'
                    }`}
                  >
                    <div className="text-3xl mb-2">{lang.flag}</div>
                    <div className="font-semibold">{lang.name}</div>
                  </motion.button>
                ))}
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setCurrentScreen('home')}
              className="bg-gradient-to-r from-yellow-400 to-green-400 text-black font-bold py-4 px-8 rounded-full text-lg hover:shadow-lg transition-all"
            >
              {t.continue} →
            </motion.button>
          </motion.div>
        </div>
      </div>
    );
  }

  if (currentScreen === 'home') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white">
        <div className="container mx-auto px-4 py-20">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="text-center"
          >
            <h1 className="text-5xl font-bold mb-8 bg-gradient-to-r from-yellow-400 to-green-400 bg-clip-text text-transparent">
              BitWallet
            </h1>
            <p className="text-2xl mb-12 text-gray-300">{t.homeSlogan}</p>

            {/* Bitcoin Price Card */}
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 mb-12 max-w-2xl mx-auto border border-gray-700">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-bold">{t.bitcoinPrice}</h2>
                <div className="text-3xl font-bold text-yellow-400">{t.price}</div>
              </div>
              <div className="h-64 bg-gray-700 rounded-lg flex items-center justify-center">
                <p className="text-gray-400">Gráfico Bitcoin em tempo real</p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="grid md:grid-cols-2 gap-6 max-w-2xl mx-auto">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setCurrentScreen('login')}
                className="bg-gradient-to-r from-yellow-400 to-yellow-500 text-black font-bold py-4 px-8 rounded-full text-lg hover:shadow-lg transition-all"
              >
                🔐 {t.login}
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setCurrentScreen('register')}
                className="bg-gradient-to-r from-green-400 to-green-500 text-black font-bold py-4 px-8 rounded-full text-lg hover:shadow-lg transition-all"
              >
                ✨ {t.register}
              </motion.button>
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setCurrentScreen('welcome')}
              className="mt-8 text-yellow-400 hover:text-yellow-300 transition-colors"
            >
              ← Voltar
            </motion.button>
          </motion.div>
        </div>
      </div>
    );
  }

  if (currentScreen === 'login') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white flex items-center justify-center">
        <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 max-w-md w-full mx-4 border border-gray-700">
          <h2 className="text-3xl font-bold text-center mb-8">Login</h2>
          
          <form onSubmit={handleLogin} className="space-y-4">
            <input
              type="email"
              placeholder="Email"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              className="w-full p-4 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:border-yellow-400 focus:outline-none"
              required
            />
            <input
              type="password"
              placeholder="Senha"
              value={formData.password}
              onChange={(e) => setFormData({...formData, password: e.target.value})}
              className="w-full p-4 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:border-yellow-400 focus:outline-none"
              required
            />
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="w-full bg-gradient-to-r from-yellow-400 to-yellow-500 text-black font-bold py-4 rounded-lg hover:shadow-lg transition-all"
            >
              Entrar
            </motion.button>
          </form>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setCurrentScreen('home')}
            className="w-full mt-4 text-yellow-400 hover:text-yellow-300 transition-colors"
          >
            ← Voltar
          </motion.button>
        </div>
      </div>
    );
  }

  if (currentScreen === 'register') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white flex items-center justify-center">
        <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 max-w-md w-full mx-4 border border-gray-700">
          <h2 className="text-3xl font-bold text-center mb-8">Registro</h2>
          
          <form onSubmit={handleRegister} className="space-y-4">
            <input
              type="text"
              placeholder="Nome de usuário"
              value={formData.username}
              onChange={(e) => setFormData({...formData, username: e.target.value})}
              className="w-full p-4 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:border-green-400 focus:outline-none"
              required
            />
            <input
              type="email"
              placeholder="Email"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              className="w-full p-4 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:border-green-400 focus:outline-none"
              required
            />
            <input
              type="password"
              placeholder="Senha"
              value={formData.password}
              onChange={(e) => setFormData({...formData, password: e.target.value})}
              className="w-full p-4 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:border-green-400 focus:outline-none"
              required
            />
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="w-full bg-gradient-to-r from-green-400 to-green-500 text-black font-bold py-4 rounded-lg hover:shadow-lg transition-all"
            >
              Criar Conta
            </motion.button>
          </form>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setCurrentScreen('home')}
            className="w-full mt-4 text-green-400 hover:text-green-300 transition-colors"
          >
            ← Voltar
          </motion.button>
        </div>
      </div>
    );
  }

  if (currentScreen === 'dashboard') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white">
        <div className="container mx-auto px-4 py-20">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="text-center"
          >
            <div className="flex justify-between items-center mb-8">
              <h1 className="text-4xl font-bold bg-gradient-to-r from-yellow-400 to-green-400 bg-clip-text text-transparent">
                {t.dashboard}
              </h1>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleLogout}
                className="text-red-400 hover:text-red-300 transition-colors"
              >
                {t.logout}
              </motion.button>
            </div>

            <div className="mb-8">
              <p className="text-xl text-gray-300 mb-2">Bem-vindo, {currentUser?.username || 'Usuário'}!</p>
              <div className="text-3xl font-bold text-yellow-400 mb-2">
                {currentUser?.balance || 0} BTC
              </div>
              <p className="text-gray-400">≈ $234.50 USD</p>
            </div>

            {/* Action Cards */}
            <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-8">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700 cursor-pointer"
              >
                <div className="text-4xl mb-4">💰</div>
                <h3 className="text-xl font-bold mb-2">{t.deposit}</h3>
                <p className="text-gray-400">Adicionar fundos</p>
              </motion.div>
              
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700 cursor-pointer"
              >
                <div className="text-4xl mb-4">📤</div>
                <h3 className="text-xl font-bold mb-2">{t.transfer}</h3>
                <p className="text-gray-400">Enviar Bitcoin</p>
              </motion.div>
              
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700 cursor-pointer"
              >
                <div className="text-4xl mb-4">📱</div>
                <h3 className="text-xl font-bold mb-2">{t.nfc}</h3>
                <p className="text-gray-400">Pagar por aproximação</p>
              </motion.div>
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setCurrentScreen('home')}
              className="text-yellow-400 hover:text-yellow-300 transition-colors"
            >
              ← Voltar ao Início
            </motion.button>
          </motion.div>
        </div>
      </div>
    );
  }

  return null;
}
