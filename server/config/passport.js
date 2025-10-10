const passport = require('passport');
const GoogleStrategy = require('passport-google-oauth20').Strategy;

// تسلسل المستخدم للجلسة
passport.serializeUser((user, done) => {
  done(null, user);
});

passport.deserializeUser((user, done) => {
  done(null, user);
});

// إستراتيجية Google OAuth
passport.use(new GoogleStrategy({
  clientID: process.env.GOOGLE_CLIENT_ID,
  clientSecret: process.env.GOOGLE_CLIENT_SECRET,
  callbackURL: "/auth/google/callback",
  scope: ['profile', 'email']
}, async (accessToken, refreshToken, profile, done) => {
  try {
    // استخراج البيانات المطلوبة من Google
    const user = {
      provider: 'google',
      id: profile.id,
      email: profile.emails[0].value,
      name: profile.displayName,
      verified: profile.emails[0].verified,
      accessToken: accessToken, // سيتم حذفه بعد المقارنة
      timestamp: new Date().toISOString()
    };
    
    return done(null, user);
  } catch (error) {
    return done(error, null);
  }
}));

// إستراتيجية PayPal OAuth (محاكاة للتجربة)
// في بيئة الإنتاج، استخدم مكتبة PayPal OAuth الصحيحة
const simulatePayPalAuth = (req, res, next) => {
  // محاكاة مصادقة PayPal للتجربة
  const mockPayPalUser = {
    provider: 'paypal',
    id: 'demo_paypal_user_123',
    email: 'demo@paypal.com',
    name: 'PayPal Demo User',
    verified: true,
    timestamp: new Date().toISOString()
  };
  
  req.user = mockPayPalUser;
  next();
};

module.exports = { simulatePayPalAuth };
