# 🔐 Google-PayPal Email Verification PoC

مشروع إثبات المفهوم (PoC) للتحقق من تطابق البريد الإلكتروني بين Google و PayPal بعد الحصول على موافقة خطية صريحة.

## 📋 المواصفات

### الميزات الأساسية:
- ✅ **نظام الموافقة الخطية** باللغتين العربية والإنجليزية
- ✅ **مصادقة Google OAuth** (scope: email, profile)
- ✅ **مصادقة PayPal OAuth** (scope: email) - محاكاة للتجربة
- ✅ **مقارنة البريد الإلكتروني** بين الخدمتين
- ✅ **سجل التدقيق الشامل** مع timestamps و consent_id
- ✅ **تقارير JSON/PDF** قابلة للتحميل
- ✅ **حماية البيانات** - حذف فوري للـ access tokens

### API Endpoints:
- `GET /auth/google` - مصادقة Google
- `GET /auth/google/callback` - callback Google
- `GET /auth/paypal` - مصادقة PayPal
- `GET /auth/paypal/callback` - callback PayPal
- `POST /api/verify` - التحقق من تطابق البريد
- `GET /api/report/:id` - تحميل التقارير

## 🚀 تشغيل المشروع محلياً

### المتطلبات المسبقة
- Node.js (v14 أو أحدث)
- npm أو yarn

### خطوات التشغيل

1. **استنساخ المستودع:**
```bash
git clone <repository-url>
cd google-paypal-verification-poc
```

2. **تثبيت تبعيات الخادم:**
```bash
cd server
npm install
```

3. **تثبيت تبعيات العميل:**
```bash
cd ../client
npm install
```

4. **إعداد متغيرات البيئة:**
إنشاء ملف `.env` في مجلد `server`:
```env
# Google OAuth
GOOGLE_CLIENT_ID=your_google_client_id_here
GOOGLE_CLIENT_SECRET=your_google_client_secret_here

# PayPal OAuth
PAYPAL_CLIENT_ID=your_paypal_client_id_here
PAYPAL_CLIENT_SECRET=your_paypal_client_secret_here
PAYPAL_SANDBOX=true

# Session
SESSION_SECRET=your_session_secret_here

# URLs
CLIENT_URL=http://localhost:3001
```

5. **تشغيل الخادم:**
```bash
cd server
npm start
```

6. **تشغيل العميل (في terminal منفصل):**
```bash
cd client
PORT=3001 npm start
```

7. **فتح التطبيق:**
افتح المتصفح وانتقل إلى `http://localhost:3001`

## 🌐 نشر التطبيق على Render

### خطوات النشر التلقائي:

1. **رفع الكود إلى GitHub:**
```bash
git add .
git commit -m "Ready for deployment"
git push origin main
```

2. **إنشاء حساب على Render:**
- اذهب إلى [render.com](https://render.com)
- سجل دخول باستخدام GitHub

3. **نشر من render.yaml:**
- في لوحة تحكم Render، اختر "New" → "Blueprint"
- اربط مستودع GitHub الخاص بك
- سيقوم Render بقراءة ملف `render.yaml` تلقائياً
- انقر "Apply" لبدء النشر

4. **إعداد متغيرات البيئة:**
سيتم إعداد المتغيرات تلقائياً من `render.yaml`، لكن يمكنك تحديث:
- `GOOGLE_CLIENT_ID` و `GOOGLE_CLIENT_SECRET` بالقيم الحقيقية
- `PAYPAL_CLIENT_ID` و `PAYPAL_CLIENT_SECRET` بالقيم الحقيقية

### الروابط بعد النشر:
- **Frontend**: `https://google-paypal-verification-frontend.onrender.com`
- **Backend API**: `https://google-paypal-verification-backend.onrender.com`

### نشر يدوي (بديل):

#### نشر Backend:
1. في Render Dashboard: "New" → "Web Service"
2. اربط GitHub repo
3. إعدادات:
   - **Build Command**: `cd server && npm install`
   - **Start Command**: `cd server && npm start`
   - **Environment**: Node
   - **Plan**: Free

#### نشر Frontend:
1. في Render Dashboard: "New" → "Static Site"
2. اربط نفس GitHub repo
3. إعدادات:
   - **Build Command**: `cd client && npm install && npm run build`
   - **Publish Directory**: `client/build`
   - **Environment Variables**: `REACT_APP_API_URL=https://your-backend-url.onrender.com`

## 🧪 اختبار التطبيق

### تدفق الاستخدام:
1. **املأ نموذج الموافقة** باللغة المفضلة
2. **حمّل نموذج التفويض** المطلوب
3. **ادخل معرف الموافقة** الفريد
4. **اختبر مصادقة Google** (يحتاج OAuth credentials حقيقية)
5. **اختبر مصادقة PayPal** (يعمل بالمحاكاة)
6. **شاهد نتيجة المقارنة**: `linked` | `not_linked` | `no_consent`
7. **حمّل التقارير** بصيغتي JSON أو PDF

### النتائج المتوقعة:
- `"linked"`: البريد الإلكتروني متطابق بين الخدمتين
- `"not_linked"`: البريد الإلكتروني غير متطابق
- `"no_consent"`: لم يتم الحصول على موافقة صحيحة

## 🔒 الأمان والخصوصية

### حماية البيانات:
- ✅ حذف فوري لجميع access tokens بعد الاستخدام
- ✅ عدم تخزين دائم للبيانات الحساسة
- ✅ تشفير جلسات المستخدمين
- ✅ سجل تدقيق شامل لجميع العمليات
- ✅ حماية CORS وRate limiting

### متطلبات الموافقة:
- 📋 نموذج موافقة خطية مطلوب قبل أي عملية
- 🔐 معرف موافقة فريد لكل جلسة
- 📝 تسجيل جميع خطوات الموافقة في سجل التدقيق

## 🛠️ التقنيات المستخدمة

### Frontend:
- React 18
- React Router DOM
- Axios
- CSS3 مع دعم RTL

### Backend:
- Node.js
- Express.js
- Passport.js (Google & PayPal OAuth)
- PDFKit (تقارير PDF)
- Helmet (الأمان)
- Express Rate Limit

### النشر:
- Render.com (مجاني)
- GitHub Integration
- Environment Variables Management

## 📞 الدعم

للمساعدة أو الاستفسارات، يرجى فتح issue في المستودع أو التواصل مع فريق التطوير.

---

**ملاحظة**: هذا مشروع إثبات مفهوم (PoC) للأغراض التعليمية والتجريبية. للاستخدام في الإنتاج، يُنصح بمراجعة إضافية للأمان والامتثال.

