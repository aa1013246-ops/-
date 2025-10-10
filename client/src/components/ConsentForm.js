import React, { useState } from 'react';
import axios from 'axios';
import { API_ENDPOINTS } from '../config/api';

const ConsentForm = ({ language, onConsentGiven }) => {
  const [consentGiven, setConsentGiven] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // النصوص متعددة اللغات
  const texts = {
    en: {
      title: 'Consent Required',
      description: 'Before proceeding with email verification, please read and accept the following:',
      consentText: `
        I understand and consent to the following:
        
        • This application will access my Google email address through OAuth authentication
        • This application will access my PayPal email address through OAuth authentication  
        • The application will compare these email addresses to determine if they match
        • All access tokens will be deleted immediately after verification
        • No email addresses will be stored permanently
        • An audit log will be maintained for security purposes
        • I can request deletion of all data at any time
        • This is a Proof of Concept (PoC) for demonstration purposes only
        
        By checking this box, I provide explicit written consent for this verification process.
      `,
      checkboxLabel: 'I have read and agree to the above terms',
      continueButton: 'Continue to Verification',
      backButton: 'Back',
      errorRequired: 'You must provide consent to continue',
      errorSubmit: 'Error submitting consent. Please try again.'
    },
    ar: {
      title: 'الموافقة مطلوبة',
      description: 'قبل المتابعة مع التحقق من البريد الإلكتروني، يرجى قراءة وقبول ما يلي:',
      consentText: `
        أفهم وأوافق على ما يلي:
        
        • سيقوم هذا التطبيق بالوصول إلى عنوان بريد Google الخاص بي من خلال مصادقة OAuth
        • سيقوم هذا التطبيق بالوصول إلى عنوان بريد PayPal الخاص بي من خلال مصادقة OAuth
        • سيقوم التطبيق بمقارنة عناوين البريد الإلكتروني هذه لتحديد ما إذا كانت متطابقة
        • سيتم حذف جميع رموز الوصول فوراً بعد التحقق
        • لن يتم تخزين أي عناوين بريد إلكتروني بشكل دائم
        • سيتم الاحتفاظ بسجل تدقيق لأغراض الأمان
        • يمكنني طلب حذف جميع البيانات في أي وقت
        • هذا نموذج أولي (PoC) لأغراض العرض التوضيحي فقط
        
        بوضع علامة في هذا المربع، أقدم موافقة خطية صريحة لعملية التحقق هذه.
      `,
      checkboxLabel: 'لقد قرأت ووافقت على الشروط المذكورة أعلاه',
      continueButton: 'المتابعة إلى التحقق',
      backButton: 'رجوع',
      errorRequired: 'يجب تقديم الموافقة للمتابعة',
      errorSubmit: 'خطأ في إرسال الموافقة. يرجى المحاولة مرة أخرى.'
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!consentGiven) {
      setError(texts[language].errorRequired);
      return;
    }

    setLoading(true);
    setError('');

    try {
      console.log('Submitting consent to:', API_ENDPOINTS.CONSENT);
      const response = await axios.post(API_ENDPOINTS.CONSENT, {
        consentGiven: true,
        language
      });

      console.log('Consent response:', response.data);
      
      if (response.data.success) {
        onConsentGiven();
      } else {
        setError(response.data.message || texts[language].errorSubmit);
      }
    } catch (error) {
      console.error('Error submitting consent:', error);
      
      // More detailed error handling
      if (error.response) {
        // Server responded with error status
        const errorMessage = error.response.data?.message || error.response.data?.error;
        setError(errorMessage || texts[language].errorSubmit);
        console.error('Server error:', error.response.status, error.response.data);
      } else if (error.request) {
        // Request was made but no response received
        setError('Network error. Please check your connection.');
        console.error('Network error:', error.request);
      } else {
        // Something else happened
        setError(texts[language].errorSubmit);
        console.error('Request error:', error.message);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <div className="consent-form">
        <h2>{texts[language].title}</h2>
        <p>{texts[language].description}</p>
        
        <div className="consent-text">
          <pre style={{ whiteSpace: 'pre-wrap', fontFamily: 'inherit' }}>
            {texts[language].consentText}
          </pre>
        </div>

        {error && (
          <div className="error-message">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="checkbox-container">
            <input
              type="checkbox"
              id="consent"
              checked={consentGiven}
              onChange={(e) => setConsentGiven(e.target.checked)}
              required
            />
            <label htmlFor="consent">
              {texts[language].checkboxLabel}
            </label>
          </div>

          <div style={{ textAlign: 'center', marginTop: '30px' }}>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={!consentGiven || loading}
            >
              {loading ? '...' : texts[language].continueButton}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ConsentForm;
