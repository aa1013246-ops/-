import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';

const VerificationResult = ({ language }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const verificationResult = location.state?.verificationResult;

  // النصوص متعددة اللغات
  const texts = {
    en: {
      title: 'Verification Results',
      linked: 'Emails Match!',
      notLinked: 'Emails Do Not Match',
      linkedDescription: 'Your Google and PayPal email addresses are the same.',
      notLinkedDescription: 'Your Google and PayPal email addresses are different.',
      details: 'Details',
      verificationId: 'Verification ID',
      timestamp: 'Timestamp',
      googleVerified: 'Google Email Verified',
      paypalVerified: 'PayPal Email Verified',
      downloadReport: 'Download Report',
      downloadPDF: 'Download PDF Report',
      downloadJSON: 'Download JSON Report',
      startOver: 'Start Over',
      backToDashboard: 'Back to Dashboard',
      yes: 'Yes',
      no: 'No',
      errorDownload: 'Error downloading report. Please try again.',
      noResultData: 'No verification result data found. Please start the verification process again.'
    },
    ar: {
      title: 'نتائج التحقق',
      linked: 'البريد الإلكتروني متطابق!',
      notLinked: 'البريد الإلكتروني غير متطابق',
      linkedDescription: 'عناوين بريد Google و PayPal الخاصة بك متطابقة.',
      notLinkedDescription: 'عناوين بريد Google و PayPal الخاصة بك مختلفة.',
      details: 'التفاصيل',
      verificationId: 'معرف التحقق',
      timestamp: 'الطابع الزمني',
      googleVerified: 'تم التحقق من بريد Google',
      paypalVerified: 'تم التحقق من بريد PayPal',
      downloadReport: 'تحميل التقرير',
      downloadPDF: 'تحميل تقرير PDF',
      downloadJSON: 'تحميل تقرير JSON',
      startOver: 'البدء من جديد',
      backToDashboard: 'العودة إلى لوحة التحكم',
      yes: 'نعم',
      no: 'لا',
      errorDownload: 'خطأ في تحميل التقرير. يرجى المحاولة مرة أخرى.',
      noResultData: 'لم يتم العثور على بيانات نتيجة التحقق. يرجى بدء عملية التحقق مرة أخرى.'
    }
  };

  // إذا لم تكن هناك بيانات نتيجة، إعادة توجيه إلى الصفحة الرئيسية
  if (!verificationResult) {
    return (
      <div className="card">
        <div className="error-message">
          {texts[language].noResultData}
        </div>
        <div style={{ textAlign: 'center', marginTop: '20px' }}>
          <button 
            className="btn btn-primary"
            onClick={() => navigate('/')}
          >
            {texts[language].startOver}
          </button>
        </div>
      </div>
    );
  }

  const isLinked = verificationResult.result === 'linked';

  const handleDownloadReport = async (format = 'json') => {
    setLoading(true);
    setError('');

    try {
      const response = await axios.get(
        `/api/report/${verificationResult.verificationId}?format=${format}`,
        {
          responseType: format === 'pdf' ? 'blob' : 'json'
        }
      );

      if (format === 'pdf') {
        // تحميل PDF
        const blob = new Blob([response.data], { type: 'application/pdf' });
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `verification-report-${verificationResult.verificationId}.pdf`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        window.URL.revokeObjectURL(url);
      } else {
        // تحميل JSON
        const dataStr = JSON.stringify(response.data, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        const url = window.URL.createObjectURL(dataBlob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `verification-report-${verificationResult.verificationId}.json`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        window.URL.revokeObjectURL(url);
      }
    } catch (error) {
      console.error('Download error:', error);
      setError(texts[language].errorDownload);
    } finally {
      setLoading(false);
    }
  };

  const formatTimestamp = (timestamp) => {
    return new Date(timestamp).toLocaleString(language === 'ar' ? 'ar-SA' : 'en-US');
  };

  return (
    <div className="card">
      <div className="result-card">
        <div className={`result-icon ${isLinked ? 'result-linked' : 'result-not-linked'}`}>
          {isLinked ? '✅' : '❌'}
        </div>
        
        <h2>{isLinked ? texts[language].linked : texts[language].notLinked}</h2>
        <p>
          {isLinked 
            ? texts[language].linkedDescription 
            : texts[language].notLinkedDescription
          }
        </p>

        {error && (
          <div className="error-message">
            {error}
          </div>
        )}

        <div style={{ marginTop: '30px', textAlign: 'left' }}>
          <h3>{texts[language].details}</h3>
          <div style={{ background: '#f8f9fa', padding: '20px', borderRadius: '8px', marginTop: '15px' }}>
            <p><strong>{texts[language].verificationId}:</strong> {verificationResult.verificationId}</p>
            <p><strong>{texts[language].timestamp}:</strong> {formatTimestamp(verificationResult.timestamp)}</p>
            <p>
              <strong>{texts[language].googleVerified}:</strong> {' '}
              {verificationResult.details.googleVerified ? texts[language].yes : texts[language].no}
            </p>
            <p>
              <strong>{texts[language].paypalVerified}:</strong> {' '}
              {verificationResult.details.paypalVerified ? texts[language].yes : texts[language].no}
            </p>
          </div>
        </div>

        <div style={{ marginTop: '30px' }}>
          <h3>{texts[language].downloadReport}</h3>
          <div style={{ marginTop: '15px' }}>
            <button
              className="btn btn-primary"
              onClick={() => handleDownloadReport('json')}
              disabled={loading}
              style={{ marginRight: '10px' }}
            >
              {loading ? '...' : texts[language].downloadJSON}
            </button>
            <button
              className="btn btn-secondary"
              onClick={() => handleDownloadReport('pdf')}
              disabled={loading}
            >
              {loading ? '...' : texts[language].downloadPDF}
            </button>
          </div>
        </div>

        <div style={{ marginTop: '40px' }}>
          <button
            className="btn btn-success"
            onClick={() => navigate('/dashboard')}
            style={{ marginRight: '10px' }}
          >
            {texts[language].backToDashboard}
          </button>
          <button
            className="btn btn-danger"
            onClick={() => navigate('/')}
          >
            {texts[language].startOver}
          </button>
        </div>
      </div>
    </div>
  );
};

export default VerificationResult;
