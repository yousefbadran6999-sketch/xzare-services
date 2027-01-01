/* Al Kelany Grills — Editorial Hospitality JS (Cart Drawer, Scroll Header, Reveal, Live Concierge Pass, EN/AR) */
(function () {
  const MENU = [
    {
      id: "mix-grill", cat: "grills", img: "img/dish-mixgrill.jpg", featured: true,
      tag_ar: "توقيع الكيلاني", tag_en: "House Signature",
      name_ar: "ميكس جريل الكيلاني", name_en: "Al Kelany Signature Mix Grill",
      desc_ar: "كباب ضاني مختار، كفتة حاتي بلدي، وشيش طاووق على الفحم الطبيعي مع طحينة السمسم وخبز ساخن.",
      desc_en: "Charcoal-seared lamb kebab, spiced hati kofta, and shish tawook with house sesame tahini and warm flatbread.",
      price: 340
    },
    {
      id: "family-siniya", cat: "trays", img: "img/dish-feast.jpg", featured: true,
      tag_ar: "للعائلات · 4–5 أفراد", tag_en: "Family · Serves 4–5",
      name_ar: "صينية اللمة العائلية", name_en: "Grand Family Siniya",
      desc_ar: "صينية نحاسية غنية بالمشويات المشكلة، حمام محشي فريك، أرز بسمتي بالخلطة، طاجن ملوخية، والسلطات الكاملة.",
      desc_en: "Ornate copper feast of mixed charcoal grills, stuffed pigeons, spiced basmati rice, molokhia, and full mezze.",
      price: 1250
    },
    {
      id: "akkawi-tagine", cat: "tagines", img: "img/dish-tagine.jpg", featured: true,
      tag_ar: "فرن فلاحي", tag_en: "Clay Oven",
      name_ar: "طاجن عكاوي بالبصل المكرمل", name_en: "Braised Akkawi Clay Tagine",
      desc_ar: "عكاوي بلدي مطهوة ببطء في الفخار مع صوص البصل المكرمل والبهارات الشرقية الدافئة.",
      desc_en: "Slow-braised Egyptian oxtail in earthenware clay with caramelized sweet onions and warm spices.",
      price: 365
    },
    {
      id: "kofta-hati", cat: "grills", img: "img/dish-mixgrill.jpg", featured: false,
      tag_ar: "فحم طبيعي", tag_en: "Hardwood Charcoal",
      name_ar: "نصف كيلو كفتة حاتي", name_en: "Half Kilo Hati Kofta",
      desc_ar: "لحم بلدي مفروم طازج بتتبيلة الكيلاني الأصلية مشوي على الجمر مع طماطم وبصل مشوي.",
      desc_en: "Freshly minced beef and lamb kofta grilled over glowing hardwood charcoal.",
      price: 290
    },
    {
      id: "kebab-lamb", cat: "grills", img: "img/hero-grill.jpg", featured: false,
      tag_ar: "لحم ضاني", tag_en: "Prime Lamb",
      name_ar: "نصف كيلو كباب ضاني", name_en: "Prime Lamb Kebab (500g)",
      desc_ar: "قطع ضاني طرية متبلة ليلة كاملة ومشوية على نار هادئة لتحتفظ بعصارتها الغنية.",
      desc_en: "Overnight-marinated tender lamb cubes seared over natural charcoal.",
      price: 420
    },
    {
      id: "royal-feast", cat: "trays", img: "img/dish-feast.jpg", featured: false,
      tag_ar: "عزومات · 7–8 أفراد", tag_en: "Banquet · Serves 7–8",
      name_ar: "صينية العزومة الملكية", name_en: "Royal Banquet Feast Tray",
      desc_ar: "1.5 كيلو مشويات مشكلة، 4 حمام محشي، طاجن عكاوي، أرز بالمكسرات، وتشكيلة مقبلات كاملة.",
      desc_en: "1.5 kg mixed grills, 4 stuffed pigeons, Akkawi clay tagine, nut-spiced rice, and full mezze.",
      price: 2150
    },
    {
      id: "veal-tagine", cat: "tagines", img: "img/dish-tagine.jpg", featured: false,
      tag_ar: "طاجن فخار", tag_en: "Earthenware",
      name_ar: "طاجن لحمة بتلو بالبصل", name_en: "Veal & Caramelized Onion Tagine",
      desc_ar: "مكعبات بتلو طرية مطهوة في الفخار مع بصل مكرمل وبهارات عربية وتُقدم مع خبز بلدي.",
      desc_en: "Tender veal simmered in clay with sweet onions and aromatic herbs.",
      price: 310
    },
    {
      id: "mezze-set", cat: "sides", img: "img/hero-grill.jpg", featured: false,
      tag_ar: "مشاركة للطاولة", tag_en: "Table Sharing",
      name_ar: "سفرة مقبلات وسلطات الكيلاني", name_en: "House Mezze & Salads",
      desc_ar: "طحينة سمسم أصلي، بابا غنوج مشوي، سلطة بلدي طازجة، باذنجان مخلل، وعيش ساخن.",
      desc_en: "Sesame tahini, smoky baba ghanoush, crisp baladi salad, pickled eggplant, and puffed bread.",
      price: 95
    }
  ];

  const isEn = () => document.documentElement.lang === "en";
  const getCart = () => { try { return JSON.parse(localStorage.getItem("kl_cart") || "[]"); } catch { return []; } };
  const saveCart = (c) => { localStorage.setItem("kl_cart", JSON.stringify(c)); renderCart(); };

  window.klAddToCart = (id) => {
    const cart = getCart();
    const hit = cart.find((x) => x.id === id);
    if (hit) hit.qty += 1; else cart.push({ id, qty: 1 });
    saveCart(cart);
    window.klOpenDrawer();
  };
  window.klChangeQty = (id, d) => {
    let cart = getCart();
    const hit = cart.find((x) => x.id === id);
    if (!hit) return;
    hit.qty += d;
    if (hit.qty <= 0) cart = cart.filter((x) => x.id !== id);
    saveCart(cart);
  };
  window.klOpenDrawer = () => {
    document.getElementById("cartDrawer")?.classList.add("open");
    document.getElementById("drawerBackdrop")?.classList.add("open");
  };
  window.klCloseDrawer = () => {
    document.getElementById("cartDrawer")?.classList.remove("open");
    document.getElementById("drawerBackdrop")?.classList.remove("open");
  };

  function dishMarkup(item) {
    const en = isEn();
    return `
      <article class="showcase-item">
        <div class="showcase-photo">
          <img src="${item.img}" alt="${en ? item.name_en : item.name_ar}" loading="lazy" />
          <span class="showcase-tag">${en ? item.tag_en : item.tag_ar}</span>
        </div>
        <div class="showcase-top">
          <h3>${en ? item.name_en : item.name_ar}</h3>
          <span class="showcase-price"><bdi dir="ltr">${item.price.toLocaleString()}</bdi> ${en ? "EGP" : "ج.م"}</span>
        </div>
        <p class="showcase-desc">${en ? item.desc_en : item.desc_ar}</p>
        <button class="showcase-add" type="button" onclick="klAddToCart('${item.id}')">${en ? "+ Add to Tray" : "+ أضف للطلب"}</button>
      </article>
    `;
  }

  function renderGrids() {
    const f = document.getElementById("featuredGrid");
    if (f) f.innerHTML = MENU.filter((i) => i.featured).map(dishMarkup).join("");
    const m = document.getElementById("fullMenuGrid");
    if (m) {
      const cat = m.dataset.cat || "all";
      const q = (document.getElementById("menuSearch")?.value || "").trim().toLowerCase();
      const rows = MENU.filter((i) => (cat === "all" || i.cat === cat) && (!q || `${i.name_ar} ${i.name_en} ${i.desc_ar}`.toLowerCase().includes(q)));
      m.innerHTML = rows.length ? rows.map(dishMarkup).join("") : `<p style="color:var(--ink-muted)">${isEn() ? "No matching dishes." : "لا توجد أصناف مطابقة."}</p>`;
    }
  }

  function renderCart() {
    const cart = getCart();
    const count = cart.reduce((s, x) => s + x.qty, 0);
    const total = cart.reduce((s, x) => { const it = MENU.find((m) => m.id === x.id); return s + (it ? it.price * x.qty : 0); }, 0);
    document.querySelectorAll(".cart-badge").forEach((el) => { el.textContent = String(count); });

    const body = document.getElementById("drawerBody");
    const totEl = document.getElementById("drawerTotal");
    if (body) {
      body.innerHTML = !cart.length
        ? `<p style="color:var(--ink-muted);margin-top:28px">${isEn() ? "Your dining tray is currently empty." : "سلة الطلبات فارغة حالياً."}</p>`
        : cart.map((c) => {
            const it = MENU.find((m) => m.id === c.id);
            if (!it) return "";
            return `<div class="drawer-row"><div><strong style="display:block;font-size:14.5px">${isEn() ? it.name_en : it.name_ar}</strong><small style="color:var(--ink-muted)"><bdi dir="ltr">${(it.price * c.qty).toLocaleString()}</bdi> ${isEn() ? "EGP" : "ج.م"}</small></div><div class="qty-box"><button type="button" onclick="klChangeQty('${c.id}',-1)">−</button><span>${c.qty}</span><button type="button" onclick="klChangeQty('${c.id}',1)">+</button></div></div>`;
          }).join("");
    }
    if (totEl) totEl.innerHTML = `<bdi dir="ltr">${total.toLocaleString()}</bdi> ${isEn() ? "EGP" : "ج.م"}`;

    const passCart = document.getElementById("passCart");
    if (passCart) {
      if (!cart.length) {
        passCart.innerHTML = `<span style="opacity:0.65">${isEn() ? "No dishes pre-attached — add optional trays from Menu" : "لا توجد أصناف مرفقة بعد — يمكنك الإضافة من المنيو"}</span>`;
      } else {
        passCart.innerHTML =
          cart.map((c) => {
            const it = MENU.find((m) => m.id === c.id);
            return it ? `<div style="display:flex;justify-content:space-between;margin-bottom:4px"><span>${c.qty}× ${isEn() ? it.name_en : it.name_ar}</span><strong><bdi dir="ltr">${(it.price * c.qty).toLocaleString()}</bdi></strong></div>` : "";
          }).join("") +
          `<div style="display:flex;justify-content:space-between;color:var(--gold);font-weight:700;margin-top:8px;padding-top:8px;border-top:1px solid rgba(246,242,235,0.16)"><span>${isEn() ? "Estimated Order" : "الإجمالي التقديري"}</span><span><bdi dir="ltr">${total.toLocaleString()}</bdi> ${isEn() ? "EGP" : "ج.م"}</span></div>`;
      }
    }
  }

  // Bilingual Engine
  const AR = {};
  document.querySelectorAll("[data-en]").forEach((el, i) => { el.dataset.k = "k" + i; AR["k" + i] = el.innerHTML; });
  function applyLang(lang) {
    const en = lang === "en";
    document.documentElement.lang = en ? "en" : "ar";
    document.documentElement.dir = en ? "ltr" : "rtl";
    localStorage.setItem("kl_lang", en ? "en" : "ar");
    document.querySelectorAll("[data-en]").forEach((el) => { el.innerHTML = en ? el.dataset.en : AR[el.dataset.k]; });
    const btn = document.getElementById("langToggle");
    if (btn) btn.textContent = en ? "العربية" : "EN";
    renderGrids();
    renderCart();
  }
  document.getElementById("langToggle")?.addEventListener("click", () => applyLang(isEn() ? "ar" : "en"));
  document.getElementById("menuToggle")?.addEventListener("click", () => document.getElementById("navLinks")?.classList.toggle("open"));

  // Header scroll transition over hero
  const hdr = document.getElementById("siteHeader");
  if (hdr && hdr.classList.contains("over-hero")) {
    window.addEventListener("scroll", () => {
      hdr.classList.toggle("scrolled", window.scrollY > 40);
    }, { passive: true });
  }

  // Subtle scroll reveals
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && reveals.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("visible"));
  }

  // Menu Tabs & Search
  document.querySelectorAll(".tab-link").forEach((t) => {
    t.addEventListener("click", () => {
      document.querySelectorAll(".tab-link").forEach((x) => x.classList.remove("active"));
      t.classList.add("active");
      const g = document.getElementById("fullMenuGrid");
      if (g) { g.dataset.cat = t.dataset.cat; renderGrids(); }
    });
  });
  document.getElementById("menuSearch")?.addEventListener("input", renderGrids);

  // Split-Screen Concierge Reservation State
  const rForm = document.getElementById("reserveForm");
  if (rForm) {
    const st = { mode: "طاولة عائلية", guests: "4 ضيوف", date: new Date().toISOString().slice(0, 10), time: "7:00 م", seating: "صالة العائلات" };
    const dIn = document.getElementById("resDate");
    if (dIn) { dIn.value = st.date; dIn.min = st.date; dIn.addEventListener("change", () => { st.date = dIn.value; sync(); }); }
    const sync = () => {
      const s = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
      s("pMode", st.mode); s("pGuests", st.guests); s("pDate", st.date); s("pTime", st.time); s("pSeating", st.seating);
    };
    const bindGroup = (attr, key) => {
      document.querySelectorAll(`[${attr}]`).forEach((b) => {
        b.addEventListener("click", () => {
          document.querySelectorAll(`[${attr}]`).forEach((x) => x.classList.remove("active"));
          b.classList.add("active");
          st[key] = b.getAttribute(attr);
          sync();
        });
      });
    };
    bindGroup("data-mode", "mode");
    bindGroup("data-guests", "guests");
    bindGroup("data-time", "time");
    bindGroup("data-seating", "seating");
    sync();

    rForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const ref = "KLN-" + Math.floor(1000 + Math.random() * 9000);
      const name = document.getElementById("resName").value.trim();
      const tkt = document.getElementById("confirmTicket");
      tkt.style.display = "block";
      tkt.innerHTML = isEn()
        ? `<div style="color:var(--gold);font-size:12px;letter-spacing:0.12em;margin-bottom:6px">DIGITAL RESERVATION PASS · ${ref}</div><strong style="font-size:18px;display:block;margin-bottom:6px">Thank you, ${name}</strong><p style="font-size:14px;opacity:0.82">${st.mode} · ${st.guests} · ${st.date} at ${st.time}. In production, instant WhatsApp confirmation is dispatched from the New Damietta branch desk.</p>`
        : `<div style="color:var(--gold);font-size:12px;letter-spacing:0.06em;margin-bottom:6px">تذكرة حجز رقمية · <bdi dir="ltr">${ref}</bdi></div><strong style="font-size:18px;display:block;margin-bottom:6px">أهلاً بك يا ${name}</strong><p style="font-size:14px;opacity:0.84">${st.mode} · ${st.guests} · <bdi dir="ltr">${st.date}</bdi> الساعة ${st.time}. في النسخة الإنتاجية يُرسل تأكيد فوري عبر الواتساب من استقبال فرع دمياط الجديدة.</p>`;
    });
  }

  applyLang(localStorage.getItem("kl_lang") || "ar");
})();
