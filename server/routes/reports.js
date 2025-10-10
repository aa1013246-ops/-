const express = require('express');
const PDFDocument = require('pdfkit');
const { v4: uuidv4 } = require('uuid');
const router = express.Router();

// تخزين مؤقت للتقارير (في بيئة الإنتاج، استخدم قاعدة بيانات)
const reports = new Map();

// إنشاء تقرير JSON
router.get('/report/:verificationId', (req, res) => {
  const { verificationId } = req.params;
  const { format = 'json' } = req.query;
  
  // البحث عن نتيجة التحقق
  const verification = Array.from(require('./verification').verificationResults || new Map())
    .find(([id, data]) => id === verificationId);
  
  if (!verification) {
    return res.status(404).json({
      error: 'Verification not found',
      verificationId
    });
  }
  
  const [id, verificationData] = verification;
  
  // إنشاء التقرير
  const report = {
    reportId: uuidv4(),
    verificationId,
    generatedAt: new Date().toISOString(),
    result: verificationData.result,
    timestamp: verificationData.timestamp,
    consentId: verificationData.consentId,
    details: {
      emailsMatch: verificationData.emailsMatch,
      googleVerified: verificationData.googleVerified,
      paypalVerified: verificationData.paypalVerified
    },
    // ملاحظة: لا نتضمن البريد الإلكتروني الفعلي لأسباب الأمان
    disclaimer: 'This report contains verification results without exposing actual email addresses for privacy protection.'
  };
  
  // حفظ التقرير
  reports.set(report.reportId, report);
  
  if (format === 'pdf') {
    // إنشاء تقرير PDF
    const doc = new PDFDocument();
    
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename="verification-report-${verificationId}.pdf"`);
    
    doc.pipe(res);
    
    // إضافة محتوى PDF
    doc.fontSize(20).text('Email Verification Report', 100, 100);
    doc.fontSize(12).text(`Report ID: ${report.reportId}`, 100, 140);
    doc.text(`Verification ID: ${verificationId}`, 100, 160);
    doc.text(`Generated: ${report.generatedAt}`, 100, 180);
    doc.text(`Result: ${report.result.toUpperCase()}`, 100, 200);
    doc.text(`Emails Match: ${report.details.emailsMatch ? 'Yes' : 'No'}`, 100, 220);
    doc.text(`Google Verified: ${report.details.googleVerified ? 'Yes' : 'No'}`, 100, 240);
    doc.text(`PayPal Verified: ${report.details.paypalVerified ? 'Yes' : 'No'}`, 100, 260);
    
    doc.fontSize(10).text(report.disclaimer, 100, 300, { width: 400 });
    
    doc.end();
  } else {
    // إرجاع تقرير JSON
    res.json(report);
  }
});

// حذف البيانات الحساسة
router.delete('/cleanup/:consentId', (req, res) => {
  const { consentId } = req.params;
  
  let deletedCount = 0;
  
  // حذف سجلات التدقيق
  const auditLogs = require('./verification').auditLogs || new Map();
  for (const [key, log] of auditLogs.entries()) {
    if (log.consentId === consentId) {
      auditLogs.delete(key);
      deletedCount++;
    }
  }
  
  // حذف نتائج التحقق
  const verificationResults = require('./verification').verificationResults || new Map();
  for (const [key, result] of verificationResults.entries()) {
    if (result.consentId === consentId) {
      verificationResults.delete(key);
      deletedCount++;
    }
  }
  
  // حذف التقارير
  for (const [key, report] of reports.entries()) {
    if (report.consentId === consentId) {
      reports.delete(key);
      deletedCount++;
    }
  }
  
  res.json({
    success: true,
    message: `Deleted ${deletedCount} records for consent ID: ${consentId}`,
    consentId,
    deletedCount
  });
});

// قائمة التقارير المتاحة
router.get('/reports', (req, res) => {
  const reportList = Array.from(reports.values()).map(report => ({
    reportId: report.reportId,
    verificationId: report.verificationId,
    result: report.result,
    generatedAt: report.generatedAt
  }));
  
  res.json({
    reports: reportList,
    total: reportList.length
  });
});

module.exports = router;
