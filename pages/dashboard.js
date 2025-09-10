import { useEffect } from 'react';
import { useRouter } from 'next/router';
import { useTranslation } from 'next-i18next';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import { useAuth } from '../contexts/AuthContext';
import { useBitcoin } from '../contexts/BitcoinContext';
import { motion } from 'framer-motion';
import { 
  Bitcoin, 
  TrendingUp, 
  TrendingDown, 
  RefreshCw, 
  Settings,
  LogOut,
  Wallet,
  Send,
  QrCode,
  BarChart3
} from 'lucide-react';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

export default function DashboardScreen() {
  const { t } = useTranslation('common');
  const router = useRouter();
  const { currentUser, logout } = useAuth();
  const { bitcoinData, priceHistory, loading, refreshData } = useBitcoin();

  useEffect(() => {
    if (!currentUser) {
      router.push('/login');
    }
  }, [currentUser, router]);

  const handleLogout = async () => {
    await logout();
    router.push('/');
  };

  const formatBalance = (amount) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(amount);
  };

  const formatBitcoinAmount = (amount) => {
    return `${amount.toFixed(8)} BTC`;
  };

  const chartData = {
    labels: priceHistory.map(item => 
      new Date(item.date).toLocaleDateString('pt-BR', { 
        month: 'short', 
        day: 'numeric' 
      })
    ),
    datasets: [
      {
        label: 'Preço do Bitcoin',
        data: priceHistory.map(item => item.price),
        borderColor: '#FFD700',
        backgroundColor: 'rgba(255, 215, 0, 0.1)',
        borderWidth: 2,
        fill: true,
        tension: 0.4,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        backgroundColor: '#111111',
        titleColor: '#FFFFFF',
        bodyColor: '#FFFFFF',
        borderColor: '#333333',
        borderWidth: 1,
      },
    },
    scales: {
      x: {
        grid: {
          color: '#333333',
        },
        ticks: {
          color: '#888888',
        },
      },
      y: {
        grid: {
          color: '#333333',
        },
        ticks: {
          color: '#888888',
          callback: function(value) {
            return new Intl.NumberFormat('pt-BR', {
              style: 'currency',
              currency: 'BRL',
              minimumFractionDigits: 0,
            }).format(value);
          },
        },
      },
    },
  };

  if (!currentUser) {
    return null;
  }

  return (
    <div className="min-h-screen bg-background p-6">
      {/* Header */}
      <motion.div
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="flex justify-between items-center mb-8"
      >
        <div>
          <h1 className="text-3xl font-bold gradient-text">BitWallet</h1>
          <p className="text-textMuted">Olá, {currentUser.username || currentUser.email}</p>
        </div>
        <div className="flex space-x-4">
          <button
            onClick={refreshData}
            disabled={loading}
            className="p-3 bg-surface rounded-lg hover:bg-surfaceLight transition-colors"
          >
            <RefreshCw className={`w-5 h-5 text-gold-500 ${loading ? 'animate-spin' : ''}`} />
          </button>
          <button
            onClick={() => router.push('/settings')}
            className="p-3 bg-surface rounded-lg hover:bg-surfaceLight transition-colors"
          >
            <Settings className="w-5 h-5 text-gold-500" />
          </button>
          <button
            onClick={handleLogout}
            className="p-3 bg-surface rounded-lg hover:bg-surfaceLight transition-colors"
          >
            <LogOut className="w-5 h-5 text-red-500" />
          </button>
        </div>
      </motion.div>

      {/* Balance Card */}
      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="card mb-8"
      >
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold text-text">{t('balance')}</h2>
          <Bitcoin className="w-6 h-6 text-gold-500" />
        </div>
        <div className="text-3xl font-bold text-gold-500 mb-2">
          {formatBalance(currentUser.balance || 0)}
        </div>
        <div className="text-sm text-textMuted">
          {formatBitcoinAmount((currentUser.balance || 0) / (bitcoinData?.brl || 225000))}
        </div>
      </motion.div>

      {/* Bitcoin Price Card */}
      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="card mb-8"
      >
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold text-text">{t('bitcoinPrice')}</h2>
          <div className="flex items-center space-x-2">
            {bitcoinData?.priceChangePercentage24h > 0 ? (
              <TrendingUp className="w-5 h-5 text-green-500" />
            ) : (
              <TrendingDown className="w-5 h-5 text-red-500" />
            )}
            <span className={`text-sm font-semibold ${
              bitcoinData?.priceChangePercentage24h > 0 ? 'text-green-500' : 'text-red-500'
            }`}>
              {bitcoinData?.priceChangePercentage24h > 0 ? '+' : ''}
              {bitcoinData?.priceChangePercentage24h?.toFixed(2)}%
            </span>
          </div>
        </div>
        <div className="text-3xl font-bold text-text mb-2">
          {new Intl.NumberFormat('pt-BR', {
            style: 'currency',
            currency: 'BRL',
          }).format(bitcoinData?.brl || 225000)}
        </div>
        <div className="text-sm text-textMuted">
          Market Cap: {new Intl.NumberFormat('pt-BR', {
            style: 'currency',
            currency: 'BRL',
            notation: 'compact',
          }).format(bitcoinData?.marketCap || 850000000000)}
        </div>
      </motion.div>

      {/* Chart */}
      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="card mb-8"
      >
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold text-text">Histórico de Preços</h2>
          <BarChart3 className="w-5 h-5 text-gold-500" />
        </div>
        <div className="h-64">
          <Line data={chartData} options={chartOptions} />
        </div>
      </motion.div>

      {/* Action Buttons */}
      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.5 }}
        className="grid grid-cols-1 md:grid-cols-3 gap-6"
      >
        <button
          onClick={() => router.push('/deposit')}
          className="card hover:bg-surfaceLight transition-all duration-300 transform hover:scale-105"
        >
          <div className="flex items-center space-x-4">
            <div className="p-3 bg-green-500 bg-opacity-20 rounded-lg">
              <Wallet className="w-8 h-8 text-green-500" />
            </div>
            <div className="text-left">
              <h3 className="font-semibold text-text">{t('deposit')}</h3>
              <p className="text-sm text-textMuted">Adicionar fundos</p>
            </div>
          </div>
        </button>

        <button
          onClick={() => router.push('/transfer')}
          className="card hover:bg-surfaceLight transition-all duration-300 transform hover:scale-105"
        >
          <div className="flex items-center space-x-4">
            <div className="p-3 bg-gold-500 bg-opacity-20 rounded-lg">
              <Send className="w-8 h-8 text-gold-500" />
            </div>
            <div className="text-left">
              <h3 className="font-semibold text-text">{t('transfer')}</h3>
              <p className="text-sm text-textMuted">Enviar Bitcoin</p>
            </div>
          </div>
        </button>

        <button
          onClick={() => router.push('/payment')}
          className="card hover:bg-surfaceLight transition-all duration-300 transform hover:scale-105"
        >
          <div className="flex items-center space-x-4">
            <div className="p-3 bg-blue-500 bg-opacity-20 rounded-lg">
              <QrCode className="w-8 h-8 text-blue-500" />
            </div>
            <div className="text-left">
              <h3 className="font-semibold text-text">{t('payment')}</h3>
              <p className="text-sm text-textMuted">Pagamento por aproximação</p>
            </div>
          </div>
        </button>
      </motion.div>
    </div>
  );
}

export async function getStaticProps({ locale }) {
  return {
    props: {
      ...(await serverSideTranslations(locale, ['common'])),
    },
  };
}
