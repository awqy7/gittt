export class GeolocationService {
  static async getCurrentLocation() {
    return new Promise((resolve, reject) => {
      if (!navigator.geolocation) {
        reject(new Error('Geolocalização não suportada'));
        return;
      }

      navigator.geolocation.getCurrentPosition(
        (position) => {
          resolve({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
          });
        },
        (error) => {
          reject(error);
        },
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 60000,
        }
      );
    });
  }

  static async getCountryFromCoordinates(latitude, longitude) {
    try {
      const response = await fetch(
        `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${latitude}&longitude=${longitude}&localityLanguage=pt`
      );
      const data = await response.json();
      return {
        country: data.countryName,
        countryCode: data.countryCode,
        city: data.city,
        region: data.principalSubdivision,
      };
    } catch (error) {
      console.error('Erro ao obter país das coordenadas:', error);
      return null;
    }
  }

  static getLanguageFromCountry(countryCode) {
    const countryLanguageMap = {
      BR: 'pt',
      US: 'en',
      CA: 'en',
      GB: 'en',
      ES: 'es',
      MX: 'es',
      RU: 'ru',
      SA: 'ar',
      AE: 'ar',
      FR: 'fr',
      DE: 'de',
      IT: 'it',
      JP: 'ja',
      KR: 'ko',
      CN: 'zh',
      IN: 'hi',
      BO: 'es',
      AR: 'es',
      CL: 'es',
      CO: 'es',
      PE: 'es',
      VE: 'es',
      UY: 'es',
      PY: 'es',
    };

    return countryLanguageMap[countryCode] || 'en';
  }

  static async detectUserLanguage() {
    try {
      // Primeiro, tenta usar a API de geolocalização do navegador
      const position = await this.getCurrentLocation();
      const locationData = await this.getCountryFromCoordinates(
        position.latitude,
        position.longitude
      );

      if (locationData) {
        const detectedLanguage = this.getLanguageFromCountry(locationData.countryCode);
        return {
          language: detectedLanguage,
          country: locationData.country,
          countryCode: locationData.countryCode,
          city: locationData.city,
        };
      }
    } catch (error) {
      console.log('Erro na detecção automática de idioma:', error);
    }

    // Fallback: usa o idioma do navegador
    const browserLanguage = navigator.language || navigator.userLanguage;
    const languageCode = browserLanguage.split('-')[0];
    
    return {
      language: languageCode,
      country: 'Desconhecido',
      countryCode: 'UN',
      city: 'Desconhecido',
    };
  }

  static async getTimezone() {
    try {
      return Intl.DateTimeFormat().resolvedOptions().timeZone;
    } catch (error) {
      return 'UTC';
    }
  }

  static async getCurrencyFromCountry(countryCode) {
    const countryCurrencyMap = {
      BR: 'BRL',
      US: 'USD',
      CA: 'CAD',
      GB: 'GBP',
      EU: 'EUR',
      RU: 'RUB',
      SA: 'SAR',
      AE: 'AED',
      JP: 'JPY',
      KR: 'KRW',
      CN: 'CNY',
      IN: 'INR',
      BO: 'BOB',
      AR: 'ARS',
      CL: 'CLP',
      CO: 'COP',
      PE: 'PEN',
      VE: 'VES',
      UY: 'UYU',
      PY: 'PYG',
    };

    return countryCurrencyMap[countryCode] || 'USD';
  }
}
