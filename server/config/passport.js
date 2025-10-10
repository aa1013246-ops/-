const passport = require('passport');
const GoogleStrategy = require('passport-google-oauth20').Strategy;
const PayPalStrategy = require('passport-paypal-oauth2').Strategy;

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

// إستراتيجية PayPal OAuth
passport.use(new PayPalStrategy({
  clientID: process.env.PAYPAL_CLIENT_ID,
  clientSecret: process.env.PAYPAL_CLIENT_SECRET,
  callbackURL: "/auth/paypal/callback",
  sandbox: process.env.PAYPAL_SANDBOX === 'true',
  scope: ['email']
}, async (accessToken, refreshToken, profile, done) => {
  try {
    // استخراج البيانات المطلوبة من PayPal
    const user = {
      provider: 'paypal',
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
