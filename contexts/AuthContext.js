import { createContext, useContext, useEffect, useState } from 'react';
import toast from 'react-hot-toast';

const AuthContext = createContext();

export function useAuth() {
  return useContext(AuthContext);
}

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Simular dados de usuário em localStorage
  const getStoredUser = () => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('bitwallet_user');
      return stored ? JSON.parse(stored) : null;
    }
    return null;
  };

  const storeUser = (userData) => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('bitwallet_user', JSON.stringify(userData));
    }
  };

  const removeStoredUser = () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('bitwallet_user');
    }
  };

  async function signup(email, password, userData) {
    try {
      // Simular criação de usuário
      const newUser = {
        uid: Date.now().toString(),
        email: email,
        username: userData.username,
        birthDate: userData.birthDate,
        gender: userData.gender,
        language: userData.language,
        currency: userData.currency || 'BRL',
        createdAt: new Date(),
        balance: 0.00542, // Saldo inicial simulado
        transactions: [],
      };

      storeUser(newUser);
      setCurrentUser(newUser);
      toast.success('Conta criada com sucesso!');
      return { user: newUser };
    } catch (error) {
      console.error('Erro no cadastro:', error);
      toast.error('Erro ao criar conta: ' + error.message);
      throw error;
    }
  }

  async function login(email, password) {
    try {
      // Simular login - aceita qualquer email/senha
      const user = getStoredUser();
      if (user && user.email === email) {
        setCurrentUser(user);
        toast.success('Login realizado com sucesso!');
        return { user };
      } else {
        // Criar usuário simulado se não existir
        const newUser = {
          uid: Date.now().toString(),
          email: email,
          username: email.split('@')[0],
          balance: 0.00542,
          transactions: [],
          createdAt: new Date(),
        };
        storeUser(newUser);
        setCurrentUser(newUser);
        toast.success('Login realizado com sucesso!');
        return { user: newUser };
      }
    } catch (error) {
      console.error('Erro no login:', error);
      toast.error('Erro no login: ' + error.message);
      throw error;
    }
  }

  async function logout() {
    try {
      removeStoredUser();
      setCurrentUser(null);
      toast.success('Logout realizado com sucesso!');
    } catch (error) {
      console.error('Erro no logout:', error);
      toast.error('Erro no logout: ' + error.message);
    }
  }

  async function getUserData(uid) {
    try {
      const user = getStoredUser();
      return user;
    } catch (error) {
      console.error('Erro ao buscar dados do usuário:', error);
      return null;
    }
  }

  useEffect(() => {
    // Carregar usuário do localStorage na inicialização
    const storedUser = getStoredUser();
    if (storedUser) {
      setCurrentUser(storedUser);
    }
    setLoading(false);
  }, []);

  const value = {
    currentUser,
    signup,
    login,
    logout,
    getUserData,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}
