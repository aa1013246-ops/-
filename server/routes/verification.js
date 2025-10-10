const express = require('express');
const { v4: uuidv4 } = require('uuid');
const router = express.Router();

// تخزين مؤقت للسجلات (في بيئة الإنتاج، استخدم قاعدة بيانات)
const auditLogs = new Map();
const verificationResults = new Map();

// Middleware للتحقق من الموافقة
const checkConsent = (req, res, next) => {
  if (!req.session.consentGiven) {
    return res.status(403).json({
      error: 'No consent provided',
      message: 'User consent is required before verification'
    });
  }
  next();
};

// تسجيل الموافقة
router.post('/consent', (req, res) => {
  console.log('📝 Consent request received:', req.body);
  
  const { consentGiven, language = 'en' } = req.body;
  
  if (!consentGiven) {
    console.log('❌ Consent denied or missing');
    return res.status(400).json({
      error: 'Consent required',
      message: language === 'ar' 
        ? 'الموافقة مطلوبة للمتابعة' 
        : 'Consent is required to proceed'
    });
  }
  
  const consentId = uuidv4();
  const timestamp = new Date().toISOString();
  
  // حفظ الموافقة في الجلسة
  req.session.consentGiven = true;
  req.session.consentId = consentId;
  req.session.consentTimestamp = timestamp;
  
  // تسجيل في audit log
  const logEntry = {
    id: uuidv4(),
    consentId,
    action: 'consent_given',
    timestamp,
    userAgent: req.get('User-Agent'),
    ip: req.ip,
    language
  };
  
  auditLogs.set(logEntry.id, logEntry);
  
  console.log('✅ Consent recorded successfully:', consentId);
  
  res.json({
    success: true,
    consentId,
    message: language === 'ar' 
      ? 'تم تسجيل الموافقة بنجاح' 
      : 'Consent recorded successfully'
  });
});

// التحقق من تطابق البريد الإلكتروني
router.post('/verify', checkConsent, (req, res) => {
  const { googleAuth, paypalAuth } = req.session;
  const consentId = req.session.consentId;
  
  // التحقق من وجود المصادقة لكلا الخدمتين
  if (!googleAuth || !paypalAuth) {
    const logEntry = {
      id: uuidv4(),
      consentId,
      action: 'verification_failed',
      reason: 'missing_authentication',
      timestamp: new Date().toISOString(),
      googleAuth: !!googleAuth,
      paypalAuth: !!paypalAuth
    };
    
    auditLogs.set(logEntry.id, logEntry);
    
    return res.status(400).json({
      result: 'no_consent',
      message: 'Both Google and PayPal authentication required',
      missing: {
        google: !googleAuth,
        paypal: !paypalAuth
      }
    });
  }
  
  // مقارنة البريد الإلكتروني
  const googleEmail = googleAuth.email.toLowerCase().trim();
  const paypalEmail = paypalAuth.email.toLowerCase().trim();
  const isLinked = googleEmail === paypalEmail;
  
  const verificationId = uuidv4();
  const timestamp = new Date().toISOString();
  
  // تسجيل نتيجة التحقق
  const result = {
    id: verificationId,
    consentId,
    result: isLinked ? 'linked' : 'not_linked',
    timestamp,
    // لا نحفظ البريد الإلكتروني الفعلي لأسباب الأمان
    emailsMatch: isLinked,
    googleVerified: googleAuth.verified,
    paypalVerified: paypalAuth.verified
  };
  
  verificationResults.set(verificationId, result);
  
  // تسجيل في audit log
  const logEntry = {
    id: uuidv4(),
    consentId,
    verificationId,
    action: 'email_verification',
    result: result.result,
    timestamp,
    googleVerified: googleAuth.verified,
    paypalVerified: paypalAuth.verified
  };
  
  auditLogs.set(logEntry.id, logEntry);
  
  // حذف البيانات الحساسة من الجلسة بعد التحقق
  delete req.session.googleAuth;
  delete req.session.paypalAuth;
  
  res.json({
    verificationId,
    result: result.result,
    timestamp,
    details: {
      googleVerified: googleAuth.verified,
      paypalVerified: paypalAuth.verified,
      emailsMatch: isLinked
    }
  });
});

// الحصول على سجل التدقيق
router.get('/audit/:consentId', (req, res) => {
  const { consentId } = req.params;
  
  // البحث عن جميع السجلات المرتبطة بمعرف الموافقة
  const logs = Array.from(auditLogs.values())
    .filter(log => log.consentId === consentId)
    .sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp));
  
  if (logs.length === 0) {
    return res.status(404).json({
      error: 'No audit logs found',
      consentId
    });
  }
  
  res.json({
    consentId,
    logs,
    totalEntries: logs.length
  });
});

module.exports = router;
