import { useState } from 'react';
import { useRouter } from 'next/router';
import { useTranslation } from 'next-i18next';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import { useAuth } from '../contexts/AuthContext';
import { useGeolocation } from '../contexts/GeolocationContext';
import { motion } from 'framer-motion';
import { User, Lock, Calendar, Globe, ArrowLeft } from 'lucide-react';
import toast from 'react-hot-toast';

export default function RegisterScreen() {
  const { t } = useTranslation('common');
  const router = useRouter();
  const { signup } = useAuth();
  const { detectedLanguage, detectedCurrency } = useGeolocation();
  
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
    birthDate: '',
    gender: '',
    language: detectedLanguage || 'pt',
    currency: detectedCurrency || 'BRL',
  });
  
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const validateForm = () => {
    const newErrors = {};

    if (!formData.username.trim()) {
      newErrors.username = t('requiredField');
    } else if (formData.username.length < 3) {
      newErrors.username = 'Nome de usuário deve ter pelo menos 3 caracteres';
    }

    if (!formData.email.trim()) {
      newErrors.email = t('requiredField');
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = t('invalidEmail');
    }

    if (!formData.password) {
      newErrors.password = t('requiredField');
    } else if (formData.password.length < 6) {
      newErrors.password = 'Senha deve ter pelo menos 6 caracteres';
    }

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = t('passwordMismatch');
    }

    if (!formData.birthDate) {
      newErrors.birthDate = t('requiredField');
    } else {
      const age = new Date().getFullYear() - new Date(formData.birthDate).getFullYear();
      if (age < 10) {
        newErrors.birthDate = t('minAge');
      }
    }

    if (!formData.gender) {
      newErrors.gender = t('requiredField');
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setLoading(true);
    
    try {
      await signup(formData.email, formData.password, formData);
      router.push('/login');
    } catch (error) {
      console.error('Erro no registro:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6">
      {/* Header */}
      <motion.div
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-8"
      >
        <button
          onClick={() => router.back()}
          className="absolute top-8 left-8 text-gold-500 hover:text-gold-400 transition-colors"
        >
          <ArrowLeft className="w-6 h-6" />
        </button>
        
        <h1 className="text-4xl font-bold gradient-text mb-2">BitWallet</h1>
        <h2 className="text-2xl text-gold-500 font-semibold">{t('register')}</h2>
        <p className="text-textMuted">{t('welcome')}</p>
      </motion.div>

      {/* Form */}
      <motion.form
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        onSubmit={handleSubmit}
        className="w-full max-w-md space-y-6"
      >
        {/* Username */}
        <div>
          <label className="block text-sm font-medium text-text mb-2">
            <User className="w-4 h-4 inline mr-2" />
            {t('username')}
          </label>
          <input
            type="text"
            value={formData.username}
            onChange={(e) => handleInputChange('username', e.target.value)}
            className={`input-field w-full ${errors.username ? 'border-error' : ''}`}
            placeholder="Digite seu nome de usuário"
          />
          {errors.username && <p className="text-error text-sm mt-1">{errors.username}</p>}
        </div>

        {/* Email */}
        <div>
          <label className="block text-sm font-medium text-text mb-2">
            <User className="w-4 h-4 inline mr-2" />
            {t('email')}
          </label>
          <input
            type="email"
            value={formData.email}
            onChange={(e) => handleInputChange('email', e.target.value)}
            className={`input-field w-full ${errors.email ? 'border-error' : ''}`}
            placeholder="Digite seu e-mail"
          />
          {errors.email && <p className="text-error text-sm mt-1">{errors.email}</p>}
        </div>

        {/* Password */}
        <div>
          <label className="block text-sm font-medium text-text mb-2">
            <Lock className="w-4 h-4 inline mr-2" />
            {t('password')}
          </label>
          <input
            type="password"
            value={formData.password}
            onChange={(e) => handleInputChange('password', e.target.value)}
            className={`input-field w-full ${errors.password ? 'border-error' : ''}`}
            placeholder="Digite sua senha"
          />
          {errors.password && <p className="text-error text-sm mt-1">{errors.password}</p>}
        </div>

        {/* Confirm Password */}
        <div>
          <label className="block text-sm font-medium text-text mb-2">
            <Lock className="w-4 h-4 inline mr-2" />
            {t('confirmPassword')}
          </label>
          <input
            type="password"
            value={formData.confirmPassword}
            onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
            className={`input-field w-full ${errors.confirmPassword ? 'border-error' : ''}`}
            placeholder="Confirme sua senha"
          />
          {errors.confirmPassword && <p className="text-error text-sm mt-1">{errors.confirmPassword}</p>}
        </div>

        {/* Birth Date */}
        <div>
          <label className="block text-sm font-medium text-text mb-2">
            <Calendar className="w-4 h-4 inline mr-2" />
            {t('birthDate')}
          </label>
          <input
            type="date"
            value={formData.birthDate}
            onChange={(e) => handleInputChange('birthDate', e.target.value)}
            className={`input-field w-full ${errors.birthDate ? 'border-error' : ''}`}
          />
          {errors.birthDate && <p className="text-error text-sm mt-1">{errors.birthDate}</p>}
        </div>

        {/* Gender */}
        <div>
          <label className="block text-sm font-medium text-text mb-2">
            {t('gender')}
          </label>
          <select
            value={formData.gender}
            onChange={(e) => handleInputChange('gender', e.target.value)}
            className={`input-field w-full ${errors.gender ? 'border-error' : ''}`}
          >
            <option value="">Selecione o gênero</option>
            <option value="male">{t('male')}</option>
            <option value="female">{t('female')}</option>
            <option value="other">{t('other')}</option>
          </select>
          {errors.gender && <p className="text-error text-sm mt-1">{errors.gender}</p>}
        </div>

        {/* Language */}
        <div>
          <label className="block text-sm font-medium text-text mb-2">
            <Globe className="w-4 h-4 inline mr-2" />
            {t('language')}
          </label>
          <select
            value={formData.language}
            onChange={(e) => handleInputChange('language', e.target.value)}
            className="input-field w-full"
          >
            <option value="pt">Português</option>
            <option value="en">English</option>
            <option value="es">Español</option>
            <option value="ru">Русский</option>
            <option value="ar">العربية</option>
            <option value="fr">Français</option>
            <option value="de">Deutsch</option>
            <option value="it">Italiano</option>
            <option value="ja">日本語</option>
            <option value="ko">한국어</option>
            <option value="zh">中文</option>
            <option value="hi">हिन्दी</option>
          </select>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading}
          className="btn-primary w-full py-4 text-lg disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? t('loading') : t('register')}
        </button>

        {/* Login Link */}
        <div className="text-center">
          <p className="text-textMuted">
            Já tem uma conta?{' '}
            <button
              type="button"
              onClick={() => router.push('/login')}
              className="text-gold-500 hover:text-gold-400 transition-colors"
            >
              {t('login')}
            </button>
          </p>
        </div>
      </motion.form>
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
