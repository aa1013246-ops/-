import React, { useState, useEffect } from 'react';
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import axios from 'axios';
import ConsentForm from './components/ConsentForm';
import Dashboard from './components/Dashboard';
import VerificationResult from './components/VerificationResult';

// إعداد axios للعمل مع الكوكيز
axios.defaults.withCredentials = true;

function App() {
  const [language, setLanguage] = useState('en');
  const [authStatus, setAuthStatus] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const location = useLocation();

  // النصوص متعددة اللغات
  const texts = {
    en: {
      title: 'Email Verification PoC',
      subtitle: 'Verify if your Google and PayPal emails match',
      loading: 'Loading...'
    },
    ar: {
      title: 'نموذج أولي للتحقق من البريد الإلكتروني',
      subtitle: 'تحقق من تطابق بريد Google مع PayPal',
      loading: 'جاري التحميل...'
    }
  };

  // التحقق من حالة المصادقة عند تحميل التطبيق
  useEffect(() => {
    checkAuthStatus();
  }, []);

  const checkAuthStatus = async () => {
    try {
      const response = await axios.get('/auth/status');
      setAuthStatus(response.data);
    } catch (error) {
      console.error('Error checking auth status:', error);
      setAuthStatus({ googleAuth: null, paypalAuth: null, isAuthenticated: false });
    } finally {
      setLoading(false);
    }
  };

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'en' ? 'ar' : 'en');
  };

  if (loading) {
    return (
      <div className="container">
        <div className="loading">
          <div className="spinner"></div>
          <p>{texts[language].loading}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container" dir={language === 'ar' ? 'rtl' : 'ltr'}>
      <button className="language-toggle" onClick={toggleLanguage}>
        {language === 'en' ? 'العربية' : 'English'}
      </button>
      
      <div className="header">
        <h1>{texts[language].title}</h1>
        <p>{texts[language].subtitle}</p>
      </div>

      <Routes>
        <Route 
          path="/" 
          element={
            <ConsentForm 
              language={language} 
              onConsentGiven={() => navigate('/dashboard')}
            />
          } 
        />
        <Route 
          path="/dashboard" 
          element={
            <Dashboard 
              language={language}
              authStatus={authStatus}
              onAuthUpdate={checkAuthStatus}
            />
          } 
        />
        <Route 
          path="/result" 
          element={
            <VerificationResult 
              language={language}
            />
          } 
        />
      </Routes>
    </div>
  );
}

export default App;
