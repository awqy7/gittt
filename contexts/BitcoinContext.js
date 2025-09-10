import { createContext, useContext, useEffect, useState } from 'react';
import { BitcoinAPI, mockBitcoinData, mockPriceHistory } from '../lib/bitcoinAPI';

const BitcoinContext = createContext();

export function useBitcoin() {
  return useContext(BitcoinContext);
}

export function BitcoinProvider({ children }) {
  const [bitcoinData, setBitcoinData] = useState(mockBitcoinData);
  const [priceHistory, setPriceHistory] = useState(mockPriceHistory);
  const [loading, setLoading] = useState(true);
  const [currency, setCurrency] = useState('BRL');

  const loadBitcoinData = async () => {
    try {
      setLoading(true);
      const data = await BitcoinAPI.getCurrentPrice(currency);
      const history = await BitcoinAPI.getPriceHistory(currency, 7);
      
      if (data) {
        setBitcoinData(data);
      }
      
      if (history.length > 0) {
        setPriceHistory(history);
      }
    } catch (error) {
      console.error('Erro ao carregar dados do Bitcoin:', error);
    } finally {
      setLoading(false);
    }
  };

  const refreshData = async () => {
    await loadBitcoinData();
  };

  useEffect(() => {
    loadBitcoinData();
    
    // Atualizar dados a cada 30 segundos
    const interval = setInterval(loadBitcoinData, 30000);
    
    return () => clearInterval(interval);
  }, [currency]);

  const value = {
    bitcoinData,
    priceHistory,
    loading,
    currency,
    setCurrency,
    refreshData,
  };

  return (
    <BitcoinContext.Provider value={value}>
      {children}
    </BitcoinContext.Provider>
  );
}
