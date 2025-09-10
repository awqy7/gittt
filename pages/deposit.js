import { useState } from 'react';
import { useRouter } from 'next/router';
import { useTranslation } from 'next-i18next';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import { useAuth } from '../contexts/AuthContext';
import { motion } from 'framer-motion';
import { 
  ArrowLeft, 
  Copy, 
  Download, 
  QrCode, 
  Wallet,
  CheckCircle,
  AlertCircle
} from 'lucide-react';
import QRCode from 'qrcode.react';
import toast from 'react-hot-toast';

export default function DepositScreen() {
  const { t } = useTranslation('common');
  const router = useRouter();
  const { currentUser } = useAuth();
  
  const [amount, setAmount] = useState('');
  const [currency, setCurrency] = useState('BRL');
  const [copied, setCopied] = useState(false);

  const currencies = [
    { code: 'BRL', name: 'Real Brasileiro', symbol: 'R$' },
    { code: 'USD', name: 'Dólar Americano', symbol: '$' },
    { code: 'EUR', name: 'Euro', symbol: '€' },
  ];

  // Dados do PIX (exemplo)
  const pixData = {
    key: 'bitwallet@bitwallet.com',
    keyType: 'email',
    merchantName: 'BitWallet',
    merchantCity: 'São Paulo',
    amount: amount ? parseFloat(amount) : undefined,
  };

  const generatePixString = () => {
    const pixString = `00020126580014br.gov.bcb.pix0136${pixData.key}520400005303986540${pixData.amount ? pixData.amount.toFixed(2) : '0.00'}5802BR5913${pixData.merchantName}6009${pixData.merchantCity}62070503***6304`;
    return pixString;
  };

  const copyPixToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(pixData.key);
      setCopied(true);
      toast.success('Chave PIX copiada!');
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      toast.error('Erro ao copiar chave PIX');
    }
  };

  const downloadQRCode = () => {
    const canvas = document.querySelector('canvas');
    if (canvas) {
      const link = document.createElement('a');
      link.download = 'pix-qr-code.png';
      link.href = canvas.toDataURL();
      link.click();
    }
  };

  const handleDeposit = () => {
    if (!amount || parseFloat(amount) <= 0) {
      toast.error('Digite um valor válido');
      return;
    }
    toast.success('Depósito iniciado! Verifique o QR Code ou chave PIX.');
  };

  const formatAmount = (value) => {
    const numericValue = value.replace(/[^\d.,]/g, '');
    return numericValue;
  };

  return (
    <div className="min-h-screen bg-background p-6">
      {/* Header */}
      <motion.div
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="flex items-center mb-8"
      >
        <button
          onClick={() => router.back()}
          className="mr-4 text-gold-500 hover:text-gold-400 transition-colors"
        >
          <ArrowLeft className="w-6 h-6" />
        </button>
        <div>
          <h1 className="text-3xl font-bold gradient-text">{t('deposit')}</h1>
          <p className="text-textMuted">Adicione fundos à sua carteira</p>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Form Section */}
        <motion.div
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="space-y-6"
        >
          {/* Amount Input */}
          <div className="card">
            <h2 className="text-xl font-semibold text-text mb-4">Valor do Depósito</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-text mb-2">
                  {t('amount')}
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={amount}
                    onChange={(e) => setAmount(formatAmount(e.target.value))}
                    className="input-field w-full pl-12"
                    placeholder="0,00"
                  />
                  <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-textMuted">
                    {currencies.find(c => c.code === currency)?.symbol}
                  </span>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-text mb-2">
                  {t('currency')}
                </label>
                <select
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value)}
                  className="input-field w-full"
                >
                  {currencies.map(curr => (
                    <option key={curr.code} value={curr.code}>
                      {curr.name} ({curr.symbol})
                    </option>
                  ))}
                </select>
              </div>

              <button
                onClick={handleDeposit}
                className="btn-primary w-full py-4"
              >
                Gerar QR Code PIX
              </button>
            </div>
          </div>

          {/* Instructions */}
          <div className="card">
            <h2 className="text-xl font-semibold text-text mb-4">Como fazer o depósito</h2>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-gold-500 rounded-full flex items-center justify-center text-black text-sm font-bold">
                  1
                </div>
                <p className="text-textMuted">
                  Escaneie o QR Code com o app do seu banco ou use a chave PIX
                </p>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-gold-500 rounded-full flex items-center justify-center text-black text-sm font-bold">
                  2
                </div>
                <p className="text-textMuted">
                  Confirme o valor e os dados do destinatário
                </p>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-gold-500 rounded-full flex items-center justify-center text-black text-sm font-bold">
                  3
                </div>
                <p className="text-textMuted">
                  Faça a transferência e aguarde a confirmação
                </p>
              </div>
            </div>
          </div>

          {/* PIX Key */}
          <div className="card">
            <h2 className="text-xl font-semibold text-text mb-4">Chave PIX</h2>
            <div className="flex items-center space-x-4 p-4 bg-surfaceLight rounded-lg">
              <div className="flex-1">
                <p className="text-sm text-textMuted">Chave PIX (E-mail)</p>
                <p className="text-text font-mono">{pixData.key}</p>
              </div>
              <button
                onClick={copyPixToClipboard}
                className={`p-2 rounded-lg transition-colors ${
                  copied 
                    ? 'bg-green-500 text-black' 
                    : 'bg-surface hover:bg-surfaceLight text-gold-500'
                }`}
              >
                {copied ? <CheckCircle className="w-5 h-5" /> : <Copy className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </motion.div>

        {/* QR Code Section */}
        <motion.div
          initial={{ x: 50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="space-y-6"
        >
          {/* QR Code */}
          <div className="card text-center">
            <div className="flex items-center justify-center mb-4">
              <QrCode className="w-6 h-6 text-gold-500 mr-2" />
              <h2 className="text-xl font-semibold text-text">QR Code PIX</h2>
            </div>
            
            <div className="bg-white p-6 rounded-lg inline-block mb-4">
              <QRCode
                value={generatePixString()}
                size={200}
                level="H"
                includeMargin={true}
              />
            </div>

            <div className="flex justify-center space-x-4">
              <button
                onClick={downloadQRCode}
                className="btn-outline flex items-center space-x-2"
              >
                <Download className="w-4 h-4" />
                <span>Baixar</span>
              </button>
            </div>
          </div>

          {/* Payment Info */}
          <div className="card">
            <h2 className="text-xl font-semibold text-text mb-4">Informações do Pagamento</h2>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-textMuted">Beneficiário:</span>
                <span className="text-text">{pixData.merchantName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-textMuted">Chave PIX:</span>
                <span className="text-text font-mono text-sm">{pixData.key}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-textMuted">Cidade:</span>
                <span className="text-text">{pixData.merchantCity}</span>
              </div>
              {amount && (
                <div className="flex justify-between">
                  <span className="text-textMuted">Valor:</span>
                  <span className="text-gold-500 font-semibold">
                    {currencies.find(c => c.code === currency)?.symbol} {parseFloat(amount).toFixed(2)}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Important Notes */}
          <div className="card border-l-4 border-yellow-500">
            <div className="flex items-start space-x-3">
              <AlertCircle className="w-5 h-5 text-yellow-500 mt-0.5" />
              <div>
                <h3 className="font-semibold text-text mb-2">Importante</h3>
                <ul className="text-sm text-textMuted space-y-1">
                  <li>• O depósito será processado em até 30 segundos</li>
                  <li>• Mantenha o comprovante da transferência</li>
                  <li>• Em caso de problemas, entre em contato com o suporte</li>
                </ul>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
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
