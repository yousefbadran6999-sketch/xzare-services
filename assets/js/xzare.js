/* XZARE Bilingual Engine (EN/AR) + Mobile Nav + Agent-Routed Intake Handler */
(function () {
  const AR = {
    // Nav & Global
    nav_home: "الرئيسية",
    nav_services: "الخدمات",
    nav_work: "الأعمال",
    nav_products: "المنتجات",
    nav_contact: "ابدأ مشروعاً",
    nav_cta: "ابدأ مشروعاً",
    footer_tagline: "شركة هندسة برمجيات وأتمتة ذكاء اصطناعي وإنتاج رقمي — نُصمّم ونبني أنظمة عملية جاهزة للتشغيل.",
    footer_col_company: "الشركة",
    footer_col_capabilities: "القدرات",
    footer_col_channels: "القنوات المباشرة",
    footer_copy: "© 2026 XZARE — يوسف بدران. جميع الحقوق محفوظة.",
    footer_status: "التشغيل المستقل نشط · استقبال المشاريع مفتوح",

    // Home Page
    home_eyebrow: "هندسة الأنظمة · أتمتة الذكاء الاصطناعي · الإنتاج الرقمي",
    home_h1: "نُهندس البرمجيات، وأنظمة الذكاء الاصطناعي، والوسائط التجارية — بدقة جاهزة للإنتاج.",
    home_lead: "XZARE استوديو هندسي وتقني يبني أنظمة برمجية مخصصة، وتدفقات عمل ذكية ثنائية اللغة، وفيديوهات تجارية عالية الدقة، ومنتجات رقمية مختبرة. تسليم بالمراحل، وجودة برمجية قابلة للقياس.",
    home_cta_primary: "ابدأ مشروعاً",
    home_cta_secondary: "استعرض الأعمال والمشاريع",
    fact_1_v: "مراحل ثابتة",
    fact_1_l: "نطاق واضح ومخرجات قابلة للاختبار قبل كل دفعة",
    fact_2_v: "عربي وإنجليزي",
    fact_2_l: "واجهات وأنظمة ذكاء اصطناعي مبنية أصلاً للغتين",
    fact_3_v: "اختبار مستقل",
    fact_3_l: "مراجعة كود وفحص جودة آلي قبل تسليم أي مشروع",
    fact_4_v: "استجابة مباشرة",
    fact_4_l: "ملخصات المشاريع تُوجَّه فوراً لمكتب الهندسة والمبيعات",
    home_cap_h2: "أربعة خطوط هندسية متكاملة تحت سقف واحد.",
    home_cap_p: "لا نقدم قوالب جاهزة مكررة. كل مشروع يُصمم ليعمل بثبات، ويتوسع بسهولة، ويحقق أثراً تجارياً واضحاً.",
    cap1_t: "هندسة الأنظمة والبرمجيات",
    cap1_d: "بناء تطبيقات الويب، الخوادم البرمجية، لوحات التحكم الإدارية، وقواعد البيانات الموثوقة باستخدام Python وFastAPI وتقنيات الويب الحديثة.",
    cap1_m: "أنظمة ويب · APIs · لوحات تحكم",
    cap2_t: "أتمتة الأعمال والوكلاء الأذكياء",
    cap2_d: "تصميم أنظمة تشغيل ذاتية لفرز رسائل العملاء، مزامنة الـ CRM، معالجة المستندات، وربط أدوات الشركة الحالية بالذكاء الاصطناعي.",
    cap2_m: "توجيه آلي · CRM · وكلاء عمل",
    cap3_t: "الإنتاج المرئي التجاري والموشن",
    cap3_d: "إنتاج عروض منتجات SaaS (16:9) وإعلانات قصيرة (9:16) بدقة 1080p مع مونتاج احترافي وهندسة صوتية نظيفة.",
    cap3_m: "SaaS Demos · Reels · Motion",
    cap4_t: "المنتجات الرقمية والأدوات الجاهزة",
    cap4_d: "تطوير أدوات عمل قابلة للتوزيع ومختبرة بالكامل، تشمل منظومة AgencyOS ومجموعة قوالب الأعمال والتصميم.",
    cap4_m: "أدوات محلية · قوالب أعمال",
    link_explore_services: "استكشف تفاصيل الخدمات",
    link_view_work: "عرض دراسة الحالة",
    link_view_products: "استعرض المنتجات",
    home_work_h2: "أعمال حقيقية وأنظمة قيد التشغيل.",
    home_work_p: "نماذج من الأنظمة والمنتجات الفعلية التي تم تطويرها واختبارها داخل XZARE.",
    home_closing_h2: "هل لديك نظام، أتمتة، أو منتج رقمي تريد تنفيذه بمعيار هندسي حقيقي؟",

    // Services Page
    srv_eyebrow: "الخدمات الهندسية والتجارية",
    srv_h1: "تنفيذ تقني دقيق. مراحل واضحة. بدون تعقيد غير ضروري.",
    srv_lead: "نعمل مع المؤسسين والشركات الصغيرة والمتوسطة لبناء البرمجيات، أتمتة العمليات، وإنتاج الوسائط التجارية بنطاق محدد ومخرجات قابلة للتحقق.",
    srv_proc_h2: "كيف نُدير التنفيذ من الفكرة حتى التسليم",
    srv_proc_p: "مسار عمل منضبط يقلل المخاطر ويضمن وضوح التكلفة والجدول الزمني منذ اليوم الأول.",
    p1_t: "تحليل النطاق",
    p1_d: "مراجعة المتطلبات، تحديد الأهداف التجارية، وصياغة مواصفات فنية واضحة ومراحل تسليم.",
    p2_t: "المعمارية والتصميم",
    p2_d: "بناء هيكل النظام وتجربة المستخدم بهوية نظيفة سريعة الاستجابة على الكمبيوتر والموبايل.",
    p3_t: "التنفيذ والاختبار",
    p3_d: "تطوير برمجي منظم مع اختبارات آلية ومراجعة جودة مستقلة لكل مكون قبل الإطلاق.",
    p4_t: "التسليم والدعم",
    p4_d: "نشر النسخة الإنتاجية مع التوثيق الكامل، تسليم الشيفرة المصدرية، وخيار الصيانة المستمرة.",

    // Work Page
    work_eyebrow: "الأعمال والمشاريع المنجزة",
    work_h1: "أنظمة ومنتجات مبنية للاختبار الفعلي — لا للعرض النظري فقط.",
    work_lead: "كل مشروع معروض هنا يمثل عملاً حقيقياً قابلاً للتحقق، مع توصيف واضح للمعمارية، الأدوات، والوضع الحالي دون مبالغة.",
    w1_tag: "نظام داخلي حي",
    w1_t: "XZARE Enterprise OS 2.0",
    w1_d: "نظام تشغيل وإدارة متعدد الوكلاء يعمل بشكل مستمر على Windows مع لوحة تحكم حية بـ SSE، وتوزيع مهام تلقائي عبر عدة مزودي ذكاء اصطناعي، وسجل تدقيق مشفّر.",
    w1_s1: "معمارية Python + FastAPI + SQLite WAL مع استعادة تلقائية بعد انقطاع التشغيل.",
    w1_s2: "توجيه تلقائي للمهام بين عدة نماذج مع بوابات مراجعة جودة مستقلة.",
    w1_s3: "لوحة تحكم ثنائية اللغة (عربي/إنجليزي) بوضع Light Mode ومراقبة آمنة عبر Tailscale.",
    w2_tag: "مفتوح المصدر · v1.0.0",
    w2_t: "AgencyOS — Lite & Starter",
    w2_d: "منظومة تشغيل تسويقي محلية مبنية لـ Claude Code باللغتين العربية والإنجليزية، مع حزمة اختبارات أمان وتشغيل آلي كاملة (22/22 اختبار ناجح).",
    w2_s1: "نسخة Lite مجانية منشورة على GitHub Releases مع حزمة التشغيل الكاملة.",
    w2_s2: "فحص أمني شامل خالٍ من الأسرار والبيانات الحساسة ومجتاز للتحقق الرسمي.",
    w2_s3: "مرفقة بنموذجين فيديو تجاريين (16:9 للـ SaaS و 9:16 للموبايل).",
    w3_tag: "إصدار تجريبي · Pilot v0.3",
    w3_t: "Xzare-POS — نظام نقاط البيع والمطاعم",
    w3_d: "نظام نقاط بيع وإدارة مخزون مخصص لمتاجر التجزئة والمطاعم، مصمم للعمل المحلي السريع مع دعم الباركود، الورديات، وشاشة المطبخ (KDS).",
    w3_s1: "إدارة مبيعات، فواتير، ومخزون لحظي بواجهة واضحة وسريعة.",
    w3_s2: "جاهز للنشر التجريبي المخصص (Custom Pilot) مع ضبط حسب طبيعة النشاط.",
    w4_tag: "إنتاج مرئي · 1080p",
    w4_t: "عروض SaaS والفيديوهات الإعلانية القصيرة",
    w4_d: "خط إنتاج فيديو تجاري يجمع بين الإخراج الإبداعي، الموشن جرافيك، والمونتاج الاحترافي لتقديم المنتجات الرقمية والتطبيقات بصورة نظيفة ومقنعة.",
    w4_s1: "فيديو SaaS أفقي 16:9 بدقة 1080p (20 ثانية) منشور ضمن إصدار AgencyOS.",
    w4_s2: "إعلان منتج عمودي 9:16 بدقة 1080p (18 ثانية) مهيأ لـ Reels وTikTok.",

    // Products Page
    prod_eyebrow: "المنتجات الرقمية والأدوات",
    prod_h1: "أدوات عملية جاهزة للتحميل والاستخدام الفوري.",
    prod_lead: "إلى جانب المشاريع المخصصة، توفر XZARE منتجات رقمية وحزم قوالب مختبرة متاحة مباشرة عبر GitHub وGumroad.",
    prod_th_name: "المنتج",
    prod_th_desc: "الوصف",
    prod_th_price: "السعر",
    prod_th_action: "الرابط",
    prod_btn_gh: "تحميل من GitHub",
    prod_btn_gum: "عرض في Gumroad",

    // Contact / Intake Page
    cnt_eyebrow: "بوابة طلب الخدمات · مرتبطة بنظام XZARE",
    cnt_h1: "أرسل تفاصيل مشروعك.",
    cnt_lead: "كل طلب يُصاغ تلقائياً كملخص هندسي منظم ويصل مباشرة إلى بريد الاستقبال المراقَب من نظام XZARE لتقييم النطاق وإعداد تقدير المراحل.",
    cnt_side1_t: "كيف يُعالج طلبك؟",
    cnt_side1_d: "يستلم مكتب الاستقبال في XZARE ملخصك المنظم، ويصنّف المتطلبات الفنية والتجارية، ثم نرد عليك بنطاق مقترح ومراحل تنفيذ واضحة بدون أي التزام مسبق.",
    cnt_side2_t: "التواصل المباشر",
    cnt_side2_d: "البريد التجاري الرسمي: yousefbadran6999@gmail.com",
    cnt_side3_t: "وسائل الدفع المعتمدة بعد الاتفاق",
    cnt_side3_d: "InstaPay، التحويل البنكي المحلي (مصر)، أو الدفع المباشر عبر Gumroad للمنتجات الرقمية. لا يُطلب أي دفع قبل اعتماد النطاق.",
    lbl_name: "الاسم أو اسم الشركة",
    lbl_email: "البريد الإلكتروني للرد",
    lbl_service: "مسار الخدمة",
    lbl_budget: "الميزانية التقديرية",
    lbl_timeline: "الجدول الزمني المستهدف",
    lbl_brief: "ملخص المشروع والأهداف",
    btn_submit_brief: "إرسال الملخص الهندسي عبر البريد",
    btn_copy_brief: "نسخ الملخص المنظم",
    btn_download_brief: "تحميل كملف نصي",
    link_gh_repo: "استعراض المستودع على GitHub",
    link_gh_videos: "مشاهدة إصدارات الفيديو المنشورة",
    opt_s1: "هندسة الأنظمة والبرمجيات والمنصات",
    opt_s2: "أتمتة الأعمال والوكلاء الأذكياء (AI)",
    opt_s3: "إنتاج الفيديو التجاري والموشن جرافيك",
    opt_s4: "موقع شركة أو صفحة هبوط احترافية",
    opt_s5: "نشر تجريبي مخصص لنظام Xzare-POS",
    opt_s6: "منتج رقمي أو ترخيص تجاري",
    opt_b1: "من 7,500 إلى 20,000 جنيه (150–400 دولار)",
    opt_b2: "من 20,000 إلى 50,000 جنيه (400–1,000 دولار)",
    opt_b3: "أكثر من 50,000 جنيه (1,000–3,000+ دولار)",
    opt_b4: "يُحدّد بعد مراجعة النطاق الفني",
    opt_t1: "خلال أسبوع إلى أسبوعين",
    opt_t2: "خلال 3 إلى 4 أسابيع",
    opt_t3: "شهر إلى شهرين (مراحل متعددة)",
    opt_t4: "مرن / قيد الاستكشاف",
    ph_name: "مثال: أحمد منصور / شركة أطلس",
    ph_email: "name@company.com",
    ph_brief: "اشرح ما تريد بناءه، الأنظمة المطلوب ربطها، اللغات المطلوبة (عربي/إنجليزي)، ومعايير النجاح..."
  };

  const EN_CACHE = {};
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    EN_CACHE[el.dataset.i18n] = el.textContent;
  });
  const EN_PH_CACHE = {};
  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    EN_PH_CACHE[el.dataset.i18nPlaceholder] = el.getAttribute("placeholder") || "";
  });

  function applyLang(lang) {
    const isAr = lang === "ar";
    document.documentElement.lang = isAr ? "ar" : "en";
    document.documentElement.dir = isAr ? "rtl" : "ltr";
    localStorage.setItem("xzare_lang", isAr ? "ar" : "en");

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.dataset.i18n;
      el.textContent = isAr ? (AR[k] || EN_CACHE[k]) : EN_CACHE[k];
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const k = el.dataset.i18nPlaceholder;
      el.setAttribute("placeholder", isAr ? (AR[k] || EN_PH_CACHE[k]) : EN_PH_CACHE[k]);
    });

    const toggle = document.getElementById("langToggle");
    if (toggle) toggle.textContent = isAr ? "English" : "العربية";
  }

  const savedLang = localStorage.getItem("xzare_lang") || "en";
  applyLang(savedLang);

  const langBtn = document.getElementById("langToggle");
  if (langBtn) {
    langBtn.addEventListener("click", () => {
      const next = document.documentElement.lang === "ar" ? "en" : "ar";
      applyLang(next);
    });
  }

  // Mobile Menu
  const menuBtn = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", () => {
      const open = navLinks.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });
  }

  // Structured Agent-Routed Intake Form (contact.html)
  const form = document.getElementById("xzareIntakeForm");
  if (form) {
    function buildStructuredBrief() {
      const refId = "XZR-" + Date.now().toString(36).toUpperCase().slice(-6);
      const data = {
        intake_ref: refId,
        source: "xzare-corporate-web",
        client_name: document.getElementById("fName").value.trim(),
        reply_email: document.getElementById("fEmail").value.trim(),
        service_track: document.getElementById("fService").value,
        budget_range: document.getElementById("fBudget").value,
        timeline: document.getElementById("fTimeline").value,
        brief: document.getElementById("fBrief").value.trim(),
        submitted_at: new Date().toISOString()
      };
      const text =
        `XZARE PROJECT INTAKE [${data.intake_ref}]\n` +
        `========================================\n` +
        `Client / Company : ${data.client_name}\n` +
        `Reply Email      : ${data.reply_email}\n` +
        `Service Track    : ${data.service_track}\n` +
        `Budget Range     : ${data.budget_range}\n` +
        `Target Timeline  : ${data.timeline}\n` +
        `Submitted (UTC)  : ${data.submitted_at}\n\n` +
        `PROJECT BRIEF:\n${data.brief}\n\n` +
        `--- XZARE_AGENT_PAYLOAD_JSON ---\n` +
        JSON.stringify(data, null, 2);
      return { data, text };
    }

    const preview = document.getElementById("intakePreview");
    const feedback = document.getElementById("formFeedback");

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const { data, text } = buildStructuredBrief();
      if (preview) {
        preview.style.display = "block";
        preview.textContent = text;
      }
      const subject = encodeURIComponent(`[XZARE Intake ${data.intake_ref}] ${data.service_track} — ${data.client_name}`);
      const body = encodeURIComponent(text);
      window.location.href = `mailto:yousefbadran6999@gmail.com?subject=${subject}&body=${body}`;
      if (feedback) {
        feedback.style.display = "block";
        feedback.textContent =
          document.documentElement.lang === "ar"
            ? `تم تجهيز الملخص برقم مرجعي (${data.intake_ref}) وفتح بريدك لإرساله مباشرة إلى yousefbadran6999@gmail.com.`
            : `Structured brief (${data.intake_ref}) prepared and opened in your email client for yousefbadran6999@gmail.com.`;
      }
    });

    const copyBtn = document.getElementById("copyBriefBtn");
    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        if (!form.reportValidity()) return;
        const { data, text } = buildStructuredBrief();
        if (preview) {
          preview.style.display = "block";
          preview.textContent = text;
        }
        try {
          await navigator.clipboard.writeText(text);
          if (feedback) {
            feedback.style.display = "block";
            feedback.textContent =
              document.documentElement.lang === "ar"
                ? `تم نسخ الملخص (${data.intake_ref}). أرسله إلى yousefbadran6999@gmail.com.`
                : `Brief (${data.intake_ref}) copied to clipboard. Send to yousefbadran6999@gmail.com.`;
          }
        } catch {
          if (feedback) {
            feedback.style.display = "block";
            feedback.textContent = "Select and copy the structured brief shown below.";
          }
        }
      });
    }

    const dlBtn = document.getElementById("downloadBriefBtn");
    if (dlBtn) {
      dlBtn.addEventListener("click", () => {
        if (!form.reportValidity()) return;
        const { data, text } = buildStructuredBrief();
        const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `XZARE_Brief_${data.intake_ref}.txt`;
        a.click();
        URL.revokeObjectURL(url);
      });
    }
  }
})();
