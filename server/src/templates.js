// SiteForge templates - Arabic RTL starter designs loaded into the editor.
const STORE_CSS = `
body{margin:0;font-family:'Tajawal',sans-serif;color:#1a1f36;background:#fff}
.tf-container{max-width:1100px;margin:0 auto;padding:0 20px}
.tf-nav{display:flex;align-items:center;justify-content:space-between;padding:18px 0}
.tf-logo{font-size:24px;font-weight:900;color:#7c5cff}
.tf-nav a{color:#1a1f36;text-decoration:none;margin-right:22px;font-weight:500}
.tf-btn{display:inline-block;background:#7c5cff;color:#fff!important;padding:12px 28px;border-radius:10px;text-decoration:none;font-weight:700;border:0;cursor:pointer}
.tf-hero{background:linear-gradient(135deg,#f4f1ff,#eef1ff);padding:80px 0;text-align:center}
.tf-hero h1{font-size:42px;font-weight:900;margin:0 0 16px}
.tf-hero p{font-size:18px;color:#6b7290;max-width:600px;margin:0 auto 28px}
.tf-sec{padding:64px 0}
.tf-sec h2{font-size:30px;font-weight:800;text-align:center;margin:0 0 8px}
.tf-sec .tf-sub{text-align:center;color:#6b7290;margin:0 0 36px}
.tf-feats{display:grid;grid-template-columns:repeat(3,1fr);gap:20px}
.tf-feat{background:#f8f9ff;border:1px solid #e8eaf3;border-radius:14px;padding:26px;text-align:center}
.tf-feat .tf-ic{font-size:32px}
.tf-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:20px}
.tf-card{background:#fff;border:1px solid #e8eaf3;border-radius:14px;overflow:hidden}
.tf-card img{width:100%;height:200px;object-fit:cover}
.tf-card .tf-body{padding:18px}
.tf-card h3{margin:0 0 6px;font-size:18px}
.tf-price{color:#7c5cff;font-weight:800;font-size:18px}
.tf-cta{background:#1a1f36;color:#fff;text-align:center;padding:64px 20px;border-radius:0}
.tf-cta h2{color:#fff;margin:0 0 12px}
.tf-cta p{color:#c9bfff}
.tf-wa{background:#25d366!important}
.tf-foot{background:#0b0e1a;color:#8a90ad;text-align:center;padding:28px;font-size:14px}
@media(max-width:768px){.tf-feats,.tf-grid{grid-template-columns:1fr}.tf-hero h1{font-size:30px}}
`;
const STORE_HTML = `
<header class="tf-container tf-nav">
  <div class="tf-logo">متجري</div>
  <nav><a href="#products">المنتجات</a><a href="#features">مميزاتنا</a><a href="#contact">تواصل</a></nav>
</header>
<section class="tf-hero">
  <div class="tf-container">
    <h1>تسوق أحدث المنتجات بتوصيل سريع</h1>
    <p>جودة مضمونة، دفع عند الاستلام، وخدمة عملاء على مدار الساعة. اطلب دلوقتي ويوصلك لباب البيت.</p>
    <a class="tf-btn" href="#products">تسوق الآن</a>
  </div>
</section>
<section class="tf-sec" id="features">
  <div class="tf-container">
    <h2>ليه تختارنا؟</h2>
    <p class="tf-sub">بنهتم بكل تفصيلة عشان تجربتك تكون الأفضل</p>
    <div class="tf-feats">
      <div class="tf-feat"><div class="tf-ic">🚚</div><h3>توصيل سريع</h3><p>شحن لكل المحافظات خلال ٢-٤ أيام</p></div>
      <div class="tf-feat"><div class="tf-ic">💵</div><h3>الدفع عند الاستلام</h3><p>ادفع لما تستلم، وفودافون كاش متاح</p></div>
      <div class="tf-feat"><div class="tf-ic">↩️</div><h3>إرجاع مجاني</h3><p>استرجاع خلال ١٤ يوم بدون أسئلة</p></div>
    </div>
  </div>
</section>
<section class="tf-sec" id="products" style="background:#f8f9ff">
  <div class="tf-container">
    <h2>منتجاتنا</h2>
    <p class="tf-sub">اختار اللي يناسبك واطلب في دقيقة</p>
    <div class="tf-grid" data-sf-products></div>
  </div>
</section>
<section class="tf-cta" id="contact">
  <h2>عندك سؤال؟ كلمنا واتساب</h2>
  <p>فريقنا جاهز يرد عليك في أي وقت</p>
  <a class="tf-btn tf-wa" data-sf-whatsapp href="#">اطلب على واتساب</a>
</section>
<footer class="tf-foot">© متجري - كل الحقوق محفوظة</footer>
`;

const REST_CSS = `
body{margin:0;font-family:'Tajawal',sans-serif;color:#2b2118;background:#fffaf4}
.tr-container{max-width:1050px;margin:0 auto;padding:0 20px}
.tr-nav{display:flex;align-items:center;justify-content:space-between;padding:18px 0}
.tr-logo{font-size:24px;font-weight:900;color:#b45309}
.tr-nav a{color:#2b2118;text-decoration:none;margin-right:22px;font-weight:500}
.tr-btn{display:inline-block;background:#b45309;color:#fff!important;padding:12px 28px;border-radius:10px;text-decoration:none;font-weight:700}
.tr-hero{background:linear-gradient(rgba(43,33,24,.55),rgba(43,33,24,.55)),url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1600&q=70') center/cover;color:#fff;padding:120px 0;text-align:center}
.tr-hero h1{font-size:44px;font-weight:900;margin:0 0 14px}
.tr-hero p{font-size:19px;max-width:560px;margin:0 auto 28px;color:#fdeeda}
.tr-sec{padding:64px 0}
.tr-sec h2{font-size:30px;font-weight:800;text-align:center;margin:0 0 8px;color:#7c3f0c}
.tr-sub{text-align:center;color:#8a7a68;margin:0 0 36px}
.tr-menu{display:grid;grid-template-columns:repeat(2,1fr);gap:16px}
.tr-dish{display:flex;justify-content:space-between;align-items:center;background:#fff;border:1px solid #eadfce;border-radius:12px;padding:18px 22px}
.tr-dish h3{margin:0;font-size:17px}
.tr-dish p{margin:4px 0 0;color:#8a7a68;font-size:14px}
.tr-dish .tr-price{color:#b45309;font-weight:800;white-space:nowrap;margin-right:14px}
.tr-cols{display:grid;grid-template-columns:1fr 1fr;gap:36px;align-items:center}
.tr-cols img{width:100%;border-radius:16px}
.tr-foot{background:#2b2118;color:#cbb9a5;text-align:center;padding:28px;font-size:14px}
@media(max-width:768px){.tr-menu,.tr-cols{grid-template-columns:1fr}.tr-hero h1{font-size:30px}}
`;
const REST_HTML = `
<header class="tr-container tr-nav">
  <div class="tr-logo">مطعم النيل</div>
  <nav><a href="#menu">المنيو</a><a href="#about">عنّا</a><a href="#contact">الحجز</a></nav>
</header>
<section class="tr-hero">
  <div class="tr-container">
    <h1>أكل مصري أصيل على ضفاف النيل</h1>
    <p>وصفات من قلب الصعيد بمكونات طازة كل يوم. احجز ترابيزتك دلوقتي.</p>
    <a class="tr-btn" href="#menu">شوف المنيو</a>
  </div>
</section>
<section class="tr-sec" id="menu">
  <div class="tr-container">
    <h2>أشهر الأطباق</h2>
    <p class="tr-sub">تشكيلة من أطباقنا المميزة</p>
    <div class="tr-menu">
      <div class="tr-dish"><div><h3>كبسة لحم ضأن</h3><p>أرز بسمتي بالبهارات مع لحم ضأن مشوي</p></div><span class="tr-price">240 ج.م</span></div>
      <div class="tr-dish"><div><h3>ملوخية بالفراخ</h3><p>ملوخية خضرا على الطريقة الأصلية</p></div><span class="tr-price">120 ج.م</span></div>
      <div class="tr-dish"><div><h3>مشاوي مشكلة</h3><p>كفتة وشيش طاووق وريش على الفحم</p></div><span class="tr-price">310 ج.م</span></div>
      <div class="tr-dish"><div><h3>أم علي بالمكسرات</h3><p>حلويات شرقية تتحضر طازة</p></div><span class="tr-price">65 ج.م</span></div>
    </div>
  </div>
</section>
<section class="tr-sec" id="about" style="background:#fff">
  <div class="tr-container tr-cols">
    <img src="https://images.unsplash.com/photo-1552566626-52f8b828add9?w=900&q=70" alt="جو المطعم">
    <div>
      <h2 style="text-align:right">حكايتنا</h2>
      <p style="color:#8a7a68;line-height:1.9">من سنة ٢٠١٥ واحنا بنقدم أكل بيتي بجودة مطاعم عالمية. كل طبق عندنا ليه حكاية، وكل زبون عندنا ضيف عزيز.</p>
      <a class="tr-btn" data-sf-whatsapp href="#">احجز على واتساب</a>
    </div>
  </div>
</section>
<footer class="tr-foot" id="contact">مفتوحين يومياً من ١٢ ظهراً لـ ١٢ بالليل - © مطعم النيل</footer>
`;

const PORT_CSS = `
body{margin:0;font-family:'Tajawal',sans-serif;color:#e6e9f5;background:#0b0e1a}
.tp-container{max-width:1050px;margin:0 auto;padding:0 20px}
.tp-nav{display:flex;align-items:center;justify-content:space-between;padding:20px 0}
.tp-logo{font-size:22px;font-weight:900;color:#7c5cff}
.tp-nav a{color:#e6e9f5;text-decoration:none;margin-right:22px;font-weight:500}
.tp-btn{display:inline-block;background:#7c5cff;color:#fff!important;padding:12px 28px;border-radius:10px;text-decoration:none;font-weight:700}
.tp-hero{padding:110px 0;text-align:center;background:radial-gradient(700px 300px at 50% 0,rgba(124,92,255,.25),transparent)}
.tp-hero h1{font-size:46px;font-weight:900;margin:0 0 14px}
.tp-hero p{color:#8a90ad;font-size:18px;max-width:600px;margin:0 auto 28px}
.tp-sec{padding:64px 0}
.tp-sec h2{font-size:30px;font-weight:800;text-align:center;margin:0 0 36px}
.tp-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:20px}
.tp-card{background:#11152a;border:1px solid #232848;border-radius:14px;padding:26px}
.tp-card h3{margin:0 0 8px;color:#c9bfff}
.tp-card p{color:#8a90ad;font-size:15px;line-height:1.8}
.tp-work img{width:100%;border-radius:14px;border:1px solid #232848}
.tp-foot{border-top:1px solid #232848;color:#8a90ad;text-align:center;padding:28px;font-size:14px}
@media(max-width:768px){.tp-grid{grid-template-columns:1fr}.tp-hero h1{font-size:30px}}
`;
const PORT_HTML = `
<header class="tp-container tp-nav">
  <div class="tp-logo">أحمد.ديف</div>
  <nav><a href="#services">خدماتي</a><a href="#works">أعمالي</a><a href="#contact">تواصل</a></nav>
</header>
<section class="tp-hero">
  <div class="tp-container">
    <h1>مطوّر واجهات ويب<br>بحوّل فكرتك لموقع حقيقي</h1>
    <p>٥ سنين خبرة في React وتطبيقات الويب. بشتغل مع شركات ناشئة وأفراد في مصر والخليج.</p>
    <a class="tp-btn" data-sf-whatsapp href="#">اطلب شغل معايا</a>
  </div>
</section>
<section class="tp-sec" id="services">
  <div class="tp-container">
    <h2>خدماتي</h2>
    <div class="tp-grid">
      <div class="tp-card"><h3>مواقع تعريفية</h3><p>موقع سريع وشيك يعرّف بيك وبخدماتك، متجاوب مع الموبايل.</p></div>
      <div class="tp-card"><h3>متاجر إلكترونية</h3><p>متجر كامل بسلة ودفع ولوحة تحكم سهلة.</p></div>
      <div class="tp-card"><h3>تطبيقات ويب</h3><p>لوحات تحكم وأنظمة إدارة مخصوصة لشغلك.</p></div>
    </div>
  </div>
</section>
<section class="tp-sec" id="works" style="background:#0e1226">
  <div class="tp-container">
    <h2>من أعمالي</h2>
    <div class="tp-grid tp-work">
      <img src="https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=700&q=70" alt="مشروع ١">
      <img src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=700&q=70" alt="مشروع ٢">
      <img src="https://images.unsplash.com/photo-1559028012-481c04fa702d?w=700&q=70" alt="مشروع ٣">
    </div>
  </div>
</section>
<footer class="tp-foot" id="contact">متاح للشغل الحر والدوام - © أحمد.ديف</footer>
`;

const GYM_CSS = `
body{margin:0;font-family:'Tajawal',sans-serif;color:#101418;background:#fff}
.tg-container{max-width:1100px;margin:0 auto;padding:0 20px}
.tg-nav{display:flex;align-items:center;justify-content:space-between;padding:18px 0}
.tg-logo{font-size:24px;font-weight:900;color:#ef4444}
.tg-nav a{color:#101418;text-decoration:none;margin-right:22px;font-weight:500}
.tg-btn{display:inline-block;background:#ef4444;color:#fff!important;padding:13px 30px;border-radius:10px;text-decoration:none;font-weight:800}
.tg-hero{background:linear-gradient(rgba(16,20,24,.6),rgba(16,20,24,.6)),url('https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1600&q=70') center/cover;color:#fff;padding:110px 0;text-align:center}
.tg-hero h1{font-size:44px;font-weight:900;margin:0 0 14px}
.tg-hero p{font-size:18px;color:#e5e7eb;max-width:560px;margin:0 auto 28px}
.tg-sec{padding:64px 0}
.tg-sec h2{font-size:30px;font-weight:800;text-align:center;margin:0 0 36px}
.tg-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:20px}
.tg-plan{border:2px solid #e5e7eb;border-radius:16px;padding:30px;text-align:center}
.tg-plan.tg-hot{border-color:#ef4444;box-shadow:0 10px 30px rgba(239,68,68,.15)}
.tg-plan h3{margin:0 0 6px;font-size:20px}
.tg-plan .tg-price{font-size:36px;font-weight:900;color:#ef4444;margin:10px 0}
.tg-plan ul{list-style:none;padding:0;margin:0 0 22px;color:#4b5563;line-height:2}
.tg-foot{background:#101418;color:#9ca3af;text-align:center;padding:28px;font-size:14px}
@media(max-width:768px){.tg-grid{grid-template-columns:1fr}.tg-hero h1{font-size:30px}}
`;
const GYM_HTML = `
<header class="tg-container tg-nav">
  <div class="tg-logo">باور جيم</div>
  <nav><a href="#plans">الاشتراكات</a><a href="#programs">البرامج</a><a href="#contact">تواصل</a></nav>
</header>
<section class="tg-hero">
  <div class="tg-container">
    <h1>ابني أقوى نسخة من نفسك</h1>
    <p>أجهزة حديثة، كباتن محترفين، وبرامج تمرين وتغذية مخصوصة ليك. أول حصة تجربة علينا.</p>
    <a class="tg-btn" data-sf-whatsapp href="#">احجز حصتك المجانية</a>
  </div>
</section>
<section class="tg-sec" id="programs">
  <div class="tg-container">
    <h2>برامجنا</h2>
    <div class="tg-grid">
      <div class="tg-plan"><h3>كمال أجسام</h3><p>برامج تضخيم وتنشيف بمتابعة أسبوعية.</p></div>
      <div class="tg-plan"><h3>لياقة وتخسيس</h3><p>كارديو وHIIT مع خطة أكل تناسب هدفك.</p></div>
      <div class="tg-plan"><h3>تدريب شخصي</h3><p>كابتن خاص معاك خطوة بخطوة.</p></div>
    </div>
  </div>
</section>
<section class="tg-sec" id="plans" style="background:#f9fafb">
  <div class="tg-container">
    <h2>الاشتراكات</h2>
    <div class="tg-grid">
      <div class="tg-plan"><h3>شهري</h3><div class="tg-price">٥٠٠ ج</div><ul><li>دخول كل الأيام</li><li>حصة تقييم</li></ul><a class="tg-btn" data-sf-whatsapp href="#">اشترك</a></div>
      <div class="tg-plan tg-hot"><h3>٣ شهور</h3><div class="tg-price">١٢٠٠ ج</div><ul><li>كل مميزات الشهري</li><li>خطة تغذية</li><li>متابعة أسبوعية</li></ul><a class="tg-btn" data-sf-whatsapp href="#">اشترك</a></div>
      <div class="tg-plan"><h3>سنوي</h3><div class="tg-price">٤٠٠٠ ج</div><ul><li>كل المميزات</li><li>تدريب شخصي مرتين</li></ul><a class="tg-btn" data-sf-whatsapp href="#">اشترك</a></div>
    </div>
  </div>
</section>
<footer class="tg-foot" id="contact">مفتوحين من ٦ الصبح لـ ١٢ بالليل - © باور جيم</footer>
`;

const SERV_CSS = `
body{margin:0;font-family:'Tajawal',sans-serif;color:#12203a;background:#fff}
.ts-container{max-width:1100px;margin:0 auto;padding:0 20px}
.ts-nav{display:flex;align-items:center;justify-content:space-between;padding:18px 0}
.ts-logo{font-size:24px;font-weight:900;color:#0ea5e9}
.ts-nav a{color:#12203a;text-decoration:none;margin-right:22px;font-weight:500}
.ts-btn{display:inline-block;background:#0ea5e9;color:#fff!important;padding:12px 28px;border-radius:10px;text-decoration:none;font-weight:700}
.ts-hero{background:linear-gradient(135deg,#eef9ff,#f0fdff);padding:90px 0;text-align:center}
.ts-hero h1{font-size:42px;font-weight:900;margin:0 0 16px}
.ts-hero p{font-size:18px;color:#5b6b8c;max-width:620px;margin:0 auto 28px}
.ts-sec{padding:64px 0}
.ts-sec h2{font-size:30px;font-weight:800;text-align:center;margin:0 0 36px}
.ts-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:20px}
.ts-card{background:#f6fbff;border:1px solid #dceefc;border-radius:14px;padding:26px;text-align:center}
.ts-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:20px;text-align:center}
.ts-stat .ts-num{font-size:40px;font-weight:900;color:#0ea5e9}
.ts-quote{background:#f6fbff;border-radius:14px;padding:24px;border:1px solid #dceefc}
.ts-quote p{margin:0 0 10px;color:#33456b;line-height:1.9}
.ts-quote b{color:#0ea5e9}
.ts-foot{background:#12203a;color:#93a5c8;text-align:center;padding:28px;font-size:14px}
@media(max-width:768px){.ts-grid,.ts-stats{grid-template-columns:1fr}.ts-hero h1{font-size:30px}}
`;
const SERV_HTML = `
<header class="ts-container ts-nav">
  <div class="ts-logo">النيل للخدمات</div>
  <nav><a href="#services">خدماتنا</a><a href="#stats">أرقامنا</a><a href="#contact">تواصل</a></nav>
</header>
<section class="ts-hero">
  <div class="ts-container">
    <h1>حلول تسويق وتشغيل للشركات الصغيرة</h1>
    <p>بنساعد المحلات والشركات الناشئة تكبر: سوشيال ميديا، إعلانات ممولة، وأنظمة إدارة بسيطة.</p>
    <a class="ts-btn" data-sf-whatsapp href="#">اطلب استشارة مجانية</a>
  </div>
</section>
<section class="ts-sec" id="services">
  <div class="ts-container">
    <h2>خدماتنا</h2>
    <div class="ts-grid">
      <div class="ts-card"><h3>إدارة السوشيال ميديا</h3><p>محتوى وتصميم ونشر منتظم على كل المنصات.</p></div>
      <div class="ts-card"><h3>إعلانات ممولة</h3><p>حملات فيسبوك وجوجل بميزانيات ذكية وتقارير واضحة.</p></div>
      <div class="ts-card"><h3>مواقع ومتاجر</h3><p>تصميم وتطوير موقعك أو متجرك من الصفر.</p></div>
    </div>
  </div>
</section>
<section class="ts-sec" id="stats" style="background:#f6fbff">
  <div class="ts-container">
    <h2>أرقامنا</h2>
    <div class="ts-stats">
      <div class="ts-stat"><div class="ts-num">+٨٥</div><p>عميل سعيد</p></div>
      <div class="ts-stat"><div class="ts-num">+٣٠٠</div><p>حملة ناجحة</p></div>
      <div class="ts-stat"><div class="ts-num">٥</div><p>سنين خبرة</p></div>
    </div>
  </div>
</section>
<section class="ts-sec">
  <div class="ts-container">
    <h2>آراء عملائنا</h2>
    <div class="ts-grid">
      <div class="ts-quote"><p>"المبيعات زادت ٤٠٪ في أول ٣ شهور. فريق محترم وفاهم السوق."</p><b>- محل ملابس، المنصورة</b></div>
      <div class="ts-quote"><p>"أحسن حاجة إن التقارير واضحة وبنعرف كل جنيه بيروح فين."</p><b>- مطعم، القاهرة</b></div>
      <div class="ts-quote"><p>"سلمونا المتجر في أسبوعين بالظبط زي ما اتفقنا."</p><b>- متجر عطور، الإسكندرية</b></div>
    </div>
  </div>
</section>
<footer class="ts-foot" id="contact">السبت للخميس ٩ص - ٦م - © النيل للخدمات</footer>
`;

const TEMPLATES = [
  { code: 'store', name: 'متجر إلكتروني', desc: 'بيع منتجاتك مع سلة واتساب والدفع عند الاستلام', category: 'تجارة', html: STORE_HTML, css: STORE_CSS },
  { code: 'restaurant', name: 'مطعم / كافيه', desc: 'منيو جذاب وحجوزات واتساب', category: 'مطاعم', html: REST_HTML, css: REST_CSS },
  { code: 'portfolio', name: 'بورتفوليو', desc: 'اعرض شغلك وخدماتك بشكل احترافي', category: 'أعمال حرة', html: PORT_HTML, css: PORT_CSS },
  { code: 'gym', name: 'جيم / ستوديو', desc: 'برامج واشتراكات وحجز حصص', category: 'رياضة', html: GYM_HTML, css: GYM_CSS },
  { code: 'services', name: 'شركة خدمات', desc: 'قدّم خدماتك وابني ثقة مع عملائك', category: 'خدمات', html: SERV_HTML, css: SERV_CSS },
];

module.exports = { TEMPLATES };
