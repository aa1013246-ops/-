import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import axios from 'axios';
import { API_ENDPOINTS } from '../config/api';

const Dashboard = ({ language, authStatus, onAuthUpdate }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  // النصوص متعددة اللغات
  const texts = useMemo(() => ({
    en: {
      title: 'Authentication Dashboard',
      description: 'Please authenticate with both Google and PayPal to proceed',
      googleAuth: 'Google Authentication',
      paypalAuth: 'PayPal Authentication',
      authenticated: 'Authenticated',
      notAuthenticated: 'Not Authenticated',
      authenticateWith: 'Authenticate with',
      verifyEmails: 'Verify Email Match',
      bothRequired: 'Both Google and PayPal authentication required',
      verificationInProgress: 'Verification in progress...',
      errorVerification: 'Error during verification. Please try again.',
      successGoogle: 'Google authentication successful!',
      successPaypal: 'PayPal authentication successful!',
      logout: 'Logout'
    },
    ar: {
      title: 'لوحة المصادقة',
      description: 'يرجى المصادقة مع كل من Google و PayPal للمتابعة',
      googleAuth: 'مصادقة Google',
      paypalAuth: 'مصادقة PayPal',
      authenticated: 'تم التوثيق',
      notAuthenticated: 'لم يتم التوثيق',
      authenticateWith: 'المصادقة مع',
      verifyEmails: 'التحقق من تطابق البريد',
      bothRequired: 'مطلوب مصادقة كل من Google و PayPal',
      verificationInProgress: 'التحقق قيد التقدم...',
      errorVerification: 'خطأ أثناء التحقق. يرجى المحاولة مرة أخرى.',
      successGoogle: 'تمت مصادقة Google بنجاح!',
      successPaypal: 'تمت مصادقة PayPal بنجاح!',
      logout: 'تسجيل الخروج'
    }
  }), []);

  // التحقق من نجاح المصادقة من URL parameters
  useEffect(() => {
    const googleSuccess = searchParams.get('google');
    const paypalSuccess = searchParams.get('paypal');

    if (googleSuccess === 'success') {
      setSuccess(texts[language].successGoogle);
      onAuthUpdate();
      // إزالة المعامل من URL
      searchParams.delete('google');
      navigate({ search: searchParams.toString() }, { replace: true });
    }

    if (paypalSuccess === 'success') {
      setSuccess(texts[language].successPaypal);
      onAuthUpdate();
      // إزالة المعامل من URL
      searchParams.delete('paypal');
      navigate({ search: searchParams.toString() }, { replace: true });
    }
  }, [searchParams, language, navigate, onAuthUpdate, texts]);

  const handleGoogleAuth = () => {
    window.location.href = API_ENDPOINTS.AUTH_GOOGLE;
  };

  const handlePayPalAuth = () => {
    window.location.href = API_ENDPOINTS.AUTH_PAYPAL;
  };

  const handleVerification = async () => {
    if (!authStatus?.googleAuth || !authStatus?.paypalAuth) {
      setError(texts[language].bothRequired);
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await axios.post(API_ENDPOINTS.VERIFY);
      
      // الانتقال إلى صفحة النتائج مع البيانات
      navigate('/result', { 
        state: { 
          verificationResult: response.data,
          language 
        } 
      });
    } catch (error) {
      console.error('Verification error:', error);
      setError(texts[language].errorVerification);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await axios.post(API_ENDPOINTS.LOGOUT);
      onAuthUpdate();
      navigate('/');
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  return (
    <div className="card">
      <h2>{texts[language].title}</h2>
      <p>{texts[language].description}</p>

      {success && (
        <div className="success-message">
          {success}
        </div>
      )}

      {error && (
        <div className="error-message">
          {error}
        </div>
      )}

      <div style={{ margin: '30px 0' }}>
        {/* Google Authentication Status */}
        <div className={`status-card ${authStatus?.googleAuth ? 'status-success' : 'status-warning'}`}>
          <div>
            <strong>{texts[language].googleAuth}</strong>
            <br />
            <small>
              {authStatus?.googleAuth 
                ? `${texts[language].authenticated}: ${authStatus.googleAuth.email}`
                : texts[language].notAuthenticated
              }
            </small>
          </div>
          {!authStatus?.googleAuth && (
            <button 
              className="btn btn-primary"
              onClick={handleGoogleAuth}
            >
              {texts[language].authenticateWith} Google
            </button>
          )}
        </div>

        {/* PayPal Authentication Status */}
        <div className={`status-card ${authStatus?.paypalAuth ? 'status-success' : 'status-warning'}`}>
          <div>
            <strong>{texts[language].paypalAuth}</strong>
            <br />
            <small>
              {authStatus?.paypalAuth 
                ? `${texts[language].authenticated}: ${authStatus.paypalAuth.email}`
                : texts[language].notAuthenticated
              }
            </small>
          </div>
          {!authStatus?.paypalAuth && (
            <button 
              className="btn btn-secondary"
              onClick={handlePayPalAuth}
            >
              {texts[language].authenticateWith} PayPal
            </button>
          )}
        </div>
      </div>

      {/* Verification Button */}
      <div style={{ textAlign: 'center', marginTop: '30px' }}>
        <button
          className="btn btn-success"
          onClick={handleVerification}
          disabled={!authStatus?.googleAuth || !authStatus?.paypalAuth || loading}
          style={{ marginRight: '10px' }}
        >
          {loading ? texts[language].verificationInProgress : texts[language].verifyEmails}
        </button>

        <button
          className="btn btn-danger"
          onClick={handleLogout}
        >
          {texts[language].logout}
        </button>
      </div>
    </div>
  );
};

export default Dashboard;
