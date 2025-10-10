const express = require('express');
const passport = require('passport');
const router = express.Router();

// Google OAuth routes
router.get('/google', 
  passport.authenticate('google', { 
    scope: ['profile', 'email'] 
  })
);

router.get('/google/callback',
  passport.authenticate('google', { failureRedirect: '/login' }),
  (req, res) => {
    // حفظ بيانات Google في الجلسة
    req.session.googleAuth = {
      email: req.user.email,
      name: req.user.name,
      verified: req.user.verified,
      timestamp: new Date().toISOString()
    };
    
    // حذف access token من الجلسة لأمان إضافي
    delete req.user.accessToken;
    
    // إعادة توجيه إلى الواجهة الأمامية
    res.redirect(`${process.env.CLIENT_URL}/dashboard?google=success`);
  }
);

// PayPal OAuth routes
router.get('/paypal',
  passport.authenticate('paypal', {
    scope: ['email']
  })
);

router.get('/paypal/callback',
  passport.authenticate('paypal', { failureRedirect: '/login' }),
  (req, res) => {
    // حفظ بيانات PayPal في الجلسة
    req.session.paypalAuth = {
      email: req.user.email,
      name: req.user.name,
      verified: req.user.verified,
      timestamp: new Date().toISOString()
    };
    
    // حذف access token من الجلسة لأمان إضافي
    delete req.user.accessToken;
    
    // إعادة توجيه إلى الواجهة الأمامية
    res.redirect(`${process.env.CLIENT_URL}/dashboard?paypal=success`);
  }
);

// تسجيل الخروج
router.post('/logout', (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      return res.status(500).json({ error: 'Failed to logout' });
    }
    res.clearCookie('connect.sid');
    res.json({ message: 'Logged out successfully' });
  });
});

// التحقق من حالة المصادقة
router.get('/status', (req, res) => {
  res.json({
    googleAuth: req.session.googleAuth || null,
    paypalAuth: req.session.paypalAuth || null,
    isAuthenticated: !!(req.session.googleAuth && req.session.paypalAuth)
  });
});

module.exports = router;
