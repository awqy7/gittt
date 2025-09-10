const COINGECKO_API_BASE = 'https://api.coingecko.com/api/v3';

export class BitcoinAPI {
  static async getCurrentPrice(currency = 'usd') {
    try {
      const response = await fetch(
        `${COINGECKO_API_BASE}/simple/price?ids=bitcoin&vs_currencies=${currency}&include_24hr_change=true&include_market_cap=true&include_24hr_vol=true`
      );
      const data = await response.json();
      return data.bitcoin;
    } catch (error) {
      console.error('Erro ao buscar preço do Bitcoin:', error);
      return null;
    }
  }

  static async getPriceHistory(currency = 'usd', days = 7) {
    try {
      const response = await fetch(
        `${COINGECKO_API_BASE}/coins/bitcoin/market_chart?vs_currency=${currency}&days=${days}&interval=daily`
      );
      const data = await response.json();
      return data.prices.map(([timestamp, price]) => ({
        date: new Date(timestamp),
        price: price,
      }));
    } catch (error) {
      console.error('Erro ao buscar histórico do Bitcoin:', error);
      return [];
    }
  }

  static async getMarketData() {
    try {
      const response = await fetch(
        `${COINGECKO_API_BASE}/coins/bitcoin?localization=false&tickers=false&market_data=true&community_data=false&developer_data=false&sparkline=false`
      );
      const data = await response.json();
      return {
        currentPrice: data.market_data.current_price,
        priceChange24h: data.market_data.price_change_24h,
        priceChangePercentage24h: data.market_data.price_change_percentage_24h,
        marketCap: data.market_data.market_cap,
        volume24h: data.market_data.total_volume,
        circulatingSupply: data.market_data.circulating_supply,
        totalSupply: data.market_data.total_supply,
      };
    } catch (error) {
      console.error('Erro ao buscar dados de mercado:', error);
      return null;
    }
  }

  static async getSupportedCurrencies() {
    try {
      const response = await fetch(`${COINGECKO_API_BASE}/simple/supported_vs_currencies`);
      return await response.json();
    } catch (error) {
      console.error('Erro ao buscar moedas suportadas:', error);
      return ['usd', 'eur', 'brl', 'btc'];
    }
  }

  static formatPrice(price, currency = 'usd') {
    if (!price) return 'N/A';
    
    const formatter = new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: currency.toUpperCase(),
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
    
    return formatter.format(price);
  }

  static formatPercentage(percentage) {
    if (!percentage) return '0.00%';
    return `${percentage > 0 ? '+' : ''}${percentage.toFixed(2)}%`;
  }

  static formatMarketCap(marketCap) {
    if (!marketCap) return 'N/A';
    
    if (marketCap >= 1e12) {
      return `$${(marketCap / 1e12).toFixed(2)}T`;
    } else if (marketCap >= 1e9) {
      return `$${(marketCap / 1e9).toFixed(2)}B`;
    } else if (marketCap >= 1e6) {
      return `$${(marketCap / 1e6).toFixed(2)}M`;
    } else {
      return `$${marketCap.toLocaleString()}`;
    }
  }

  static formatVolume(volume) {
    if (!volume) return 'N/A';
    
    if (volume >= 1e12) {
      return `$${(volume / 1e12).toFixed(2)}T`;
    } else if (volume >= 1e9) {
      return `$${(volume / 1e9).toFixed(2)}B`;
    } else if (volume >= 1e6) {
      return `$${(volume / 1e6).toFixed(2)}M`;
    } else {
      return `$${volume.toLocaleString()}`;
    }
  }
}

// Dados mockados para desenvolvimento
export const mockBitcoinData = {
  usd: 45000,
  eur: 42000,
  brl: 225000,
  priceChange24h: 1500,
  priceChangePercentage24h: 3.45,
  marketCap: 850000000000,
  volume24h: 25000000000,
};

export const mockPriceHistory = [
  { date: new Date('2024-01-01'), price: 42000 },
  { date: new Date('2024-01-02'), price: 43000 },
  { date: new Date('2024-01-03'), price: 42500 },
  { date: new Date('2024-01-04'), price: 44000 },
  { date: new Date('2024-01-05'), price: 43500 },
  { date: new Date('2024-01-06'), price: 45000 },
  { date: new Date('2024-01-07'), price: 44500 },
];
