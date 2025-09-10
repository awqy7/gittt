import { createContext, useContext, useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { GeolocationService } from '../lib/geolocation';

const GeolocationContext = createContext();

export function useGeolocation() {
  return useContext(GeolocationContext);
}

export function GeolocationProvider({ children }) {
  const [userLocation, setUserLocation] = useState(null);
  const [detectedLanguage, setDetectedLanguage] = useState('pt');
  const [detectedCurrency, setDetectedCurrency] = useState('BRL');
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  const detectUserLanguage = async () => {
    try {
      setLoading(true);
      const locationData = await GeolocationService.detectUserLanguage();
      
      setUserLocation(locationData);
      setDetectedLanguage(locationData.language);
      
      const currency = await GeolocationService.getCurrencyFromCountry(locationData.countryCode);
      setDetectedCurrency(currency);
      
      // Redirecionar para o idioma detectado se não estiver na página inicial
      if (router.pathname === '/' && locationData.language !== router.locale) {
        router.push('/', '/', { locale: locationData.language });
      }
      
    } catch (error) {
      console.error('Erro na detecção de idioma:', error);
      // Fallback para português
      setDetectedLanguage('pt');
      setDetectedCurrency('BRL');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    detectUserLanguage();
  }, []);

  const value = {
    userLocation,
    detectedLanguage,
    detectedCurrency,
    loading,
    detectUserLanguage,
  };

  return (
    <GeolocationContext.Provider value={value}>
      {children}
    </GeolocationContext.Provider>
  );
}
