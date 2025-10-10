# Google-PayPal Email Verification PoC

نموذج أولي (Proof of Concept) لمقارنة البريد الإلكتروني بين Google و PayPal مع نظام الموافقة والتفويض الخطي.

## 📋 المواصفات

### الميزات الرئيسية
- ✅ مصادقة Google OAuth (scope: email, profile)
- ✅ مصادقة PayPal OAuth (scope: email)
- ✅ مقارنة البريد الإلكتروني بين الخدمتين
- ✅ نظام موافقة خطية صريحة (AR/EN)
- ✅ سجل تدقيق شامل مع timestamps
- ✅ تقارير JSON/PDF قابلة للتحميل
- ✅ حذف البيانات الحساسة
- ✅ واجهة مستخدم متعددة اللغات

### النتائج المحتملة
- `linked`: البريد الإلكتروني متطابق
- `not_linked`: البريد الإلكتروني غير متطابق  
- `no_consent`: لا توجد موافقة أو مصادقة ناقصة

## 🚀 التشغيل السريع

### المتطلبات المسبقة
- Node.js (v16 أو أحدث)
- npm أو yarn
- حسابات Google و PayPal للمطورين

### 1. تحميل وتثبيت التبعيات
```bash
git clone <repository-url>
cd google-paypal-verification-poc
npm run install-all
```

### 2. إعداد متغيرات البيئة

انسخ ملف `.env.example` إلى `.env` في مجلد `server`:
```bash
cp server/.env.example server/.env
```

قم بتحديث الملف بالقيم الصحيحة:
```env
# Google OAuth Configuration
GOOGLE_CLIENT_ID=your_google_client_id_here
GOOGLE_CLIENT_SECRET=your_google_client_secret_here

# PayPal OAuth Configuration  
PAYPAL_CLIENT_ID=your_paypal_client_id_here
PAYPAL_CLIENT_SECRET=your_paypal_client_secret_here
PAYPAL_SANDBOX=true

# Server Configuration
PORT=5000
SESSION_SECRET=your_session_secret_here
CLIENT_URL=http://localhost:3000

# Environment
NODE_ENV=development
```

### 3. تشغيل التطبيق
```bash
npm run dev
```

سيتم تشغيل:
- Backend على: http://localhost:5000
- Frontend على: http://localhost:3000

## ⚙️ إعداد OAuth

### Google OAuth Setup

1. اذهب إلى [Google Cloud Console](https://console.cloud.google.com/)
2. أنشئ مشروع جديد أو اختر مشروع موجود
3. فعّل Google+ API
4. اذهب إلى "Credentials" > "Create Credentials" > "OAuth 2.0 Client IDs"
5. اختر "Web application"
6. أضف Authorized redirect URIs:
   ```
   http://localhost:5000/auth/google/callback
   ```
7. انسخ Client ID و Client Secret إلى ملف `.env`

### PayPal OAuth Setup

1. اذهب إلى [PayPal Developer Dashboard](https://developer.paypal.com/)
2. سجل دخول أو أنشئ حساب مطور
3. اذهب إلى "My Apps & Credentials"
4. انقر "Create App"
5. اختر "Default Application" و "Sandbox" للتطوير
6. في App Features، تأكد من تفعيل "Log In with PayPal"
7. أضف Return URL:
   ```
   http://localhost:5000/auth/paypal/callback
   ```
8. انسخ Client ID و Client Secret إلى ملف `.env`

## 🔗 API Endpoints

### Authentication Routes
- `GET /auth/google` - بدء مصادقة Google
- `GET /auth/google/callback` - callback لـ Google OAuth
- `GET /auth/paypal` - بدء مصادقة PayPal  
- `GET /auth/paypal/callback` - callback لـ PayPal OAuth
- `GET /auth/status` - التحقق من حالة المصادقة
- `POST /auth/logout` - تسجيل الخروج

### Verification Routes
- `POST /api/consent` - تسجيل الموافقة
- `POST /api/verify` - التحقق من تطابق البريد
- `GET /api/audit/:consentId` - الحصول على سجل التدقيق

### Report Routes
- `GET /api/report/:verificationId` - إنشاء تقرير (JSON/PDF)
- `GET /api/reports` - قائمة التقارير
- `DELETE /api/cleanup/:consentId` - حذف البيانات الحساسة

## 🏗️ هيكل المشروع

```
├── package.json                 # إعدادات المشروع الرئيسي
├── server/                      # Backend (Node.js/Express)
│   ├── package.json
│   ├── index.js                 # نقطة دخول الخادم
│   ├── .env.example             # مثال متغيرات البيئة
│   ├── config/
│   │   └── passport.js          # إعداد Passport OAuth
│   └── routes/
│       ├── auth.js              # مسارات المصادقة
│       ├── verification.js      # مسارات التحقق
│       └── reports.js           # مسارات التقارير
├── client/                      # Frontend (React)
│   ├── package.json
│   ├── public/
│   │   └── index.html
│   └── src/
│       ├── index.js             # نقطة دخول React
│       ├── App.js               # المكون الرئيسي
│       ├── index.css            # الأنماط الرئيسية
│       └── components/
│           ├── ConsentForm.js   # نموذج الموافقة
│           ├── Dashboard.js     # لوحة المصادقة
│           └── VerificationResult.js # نتائج التحقق
└── README.md                    # هذا الملف
```

## 🔒 الأمان والخصوصية

### حماية البيانات
- ✅ حذف access tokens فوراً بعد الاستخدام
- ✅ عدم تخزين البريد الإلكتروني بشكل دائم
- ✅ تشفير الجلسات
- ✅ Rate limiting للحماية من الهجمات
- ✅ Helmet.js للحماية من الثغرات الأمنية
- ✅ CORS محدود للنطاقات المسموحة

### سجل التدقيق
يتم تسجيل جميع العمليات مع:
- معرف الموافقة (consent_id)
- الطوابع الزمنية
- عنوان IP
- User Agent
- نوع العملية

### حذف البيانات
```bash
# حذف جميع البيانات المرتبطة بمعرف موافقة معين
DELETE /api/cleanup/:consentId
```

## 🌐 الدعم متعدد اللغات

التطبيق يدعم:
- 🇺🇸 الإنجليزية (English)
- 🇸🇦 العربية (Arabic)

يمكن التبديل بين اللغات باستخدام الزر في أعلى يمين الشاشة.

## 🧪 الاختبار

### اختبار محلي
1. تأكد من إعداد OAuth credentials بشكل صحيح
2. شغّل التطبيق: `npm run dev`
3. اذهب إلى: http://localhost:3000
4. اتبع خطوات الموافقة والمصادقة
5. اختبر التحقق مع بريد متطابق وغير متطابق

### اختبار الـ API
```bash
# التحقق من صحة الخادم
curl http://localhost:5000/health

# التحقق من حالة المصادقة
curl -b cookies.txt http://localhost:5000/auth/status
```

## 📝 ملاحظات مهمة

### للإنتاج
- [ ] استخدم قاعدة بيانات حقيقية بدلاً من Map في الذاكرة
- [ ] أضف SSL/HTTPS
- [ ] استخدم Redis لإدارة الجلسات
- [ ] أضف مراقبة وتسجيل متقدم
- [ ] فعّل PayPal Live بدلاً من Sandbox
- [ ] أضف اختبارات وحدة شاملة

### القيود الحالية
- تخزين البيانات في الذاكرة (يُفقد عند إعادة التشغيل)
- لا يوجد دعم للمصادقة متعددة العوامل
- محدود لبريد إلكتروني واحد لكل خدمة

## 🤝 المساهمة

1. Fork المشروع
2. أنشئ branch للميزة الجديدة (`git checkout -b feature/AmazingFeature`)
3. Commit التغييرات (`git commit -m 'Add some AmazingFeature'`)
4. Push إلى Branch (`git push origin feature/AmazingFeature`)
5. افتح Pull Request

## 📄 الترخيص

هذا المشروع مرخص تحت رخصة MIT - انظر ملف [LICENSE](LICENSE) للتفاصيل.

## 🆘 الدعم

إذا واجهت أي مشاكل:

1. تحقق من إعداد OAuth credentials
2. تأكد من تشغيل كل من Frontend و Backend
3. راجع console logs للأخطاء
4. تأكد من إعداد متغيرات البيئة بشكل صحيح

للمساعدة الإضافية، أنشئ issue في المستودع.

---

**تحذير**: هذا نموذج أولي للعرض التوضيحي فقط. لا تستخدمه في بيئة الإنتاج بدون مراجعة أمنية شاملة.
