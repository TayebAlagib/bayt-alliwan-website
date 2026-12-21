/* Bayt Al-Liwan — interactions */
(() => {
  const root = document.documentElement;
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch {} },
  };
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- i18n ---------- */
  const AR = {
    brand: "بيت الليوان", brandSub: "للمقاولات", brandSubFull: "شركة بيت الليوان للمقاولات", langBtn: "EN",
    navServices: "خدماتنا", navProjects: "مشاريعنا", navAbout: "من نحن", navProcess: "آلية العمل", navContact: "تواصل معنا", navProfile: "الملف التعريفي", ctaProfile: "الملف التعريفي",
    ctaQuote: "اطلب عرض سعر",
    heroEyebrow: "مقاولات عامة · تصميم وتنفيذ",
    heroTitle1: "نبني مساحات", heroTitle2: "تدوم طويلاً.",
    heroLead: "من الأساسات حتى اللمسات الأخيرة، تنفّذ بيت الليوان المشاريع السكنية والتجارية ومشاريع البنية التحتية بدقة وأمان وإتقان واضح في كل تفصيل.",
    ctaStart: "ابدأ مشروعك", ctaWork: "شاهد أعمالنا",
    trust1: "مرخّصون ومؤمَّنون", trust2: "تسليم في الموعد", trust3: "السلامة أولاً",
    statProjects: "مشروع منجز", statLti: "حوادث", statSafety: "حوادث مضيّعة للوقت",
    fcLive: "البرج B — قيد التنفيذ", fcLiveSub: "الهيكل والأنظمة وفق الجدول",
    mq1: "المقاولات العامة", mq2: "التشطيبات الداخلية", mq3: "الأعمال الكهروميكانيكية", mq4: "الأعمال المدنية والبنية التحتية", mq5: "الترميم", mq6: "إدارة المشاريع",
    svcKicker: "ماذا نقدّم", svcTitle: "شريك واحد في كل مراحل البناء.",
    svcLead: "فرق متكاملة للتنسيق الهندسي والتنفيذ والتسليم — ليتقدّم مشروعك أسرع وبتسليمات أقل بين الأطراف.",
    s1t: "المقاولات العامة", s1d: "فلل وأبراج سكنية ومبانٍ تجارية وصناعية — هيكل وواجهات وتشطيبات بنظام تسليم المفتاح.",
    s1c1: "خرسانة وحديد", s1c2: "تسليم مفتاح", s1c3: "تصميم وتنفيذ",
    s2t: "التشطيبات الداخلية", s2d: "مكاتب ومحلات وفنادق بأعمال نجارة وأسقف وأرضيات وتشطيبات مخصّصة.",
    s3t: "الأعمال الكهروميكانيكية", s3d: "أنظمة التكييف والكهرباء والإنارة والسباكة ومكافحة الحريق والصرف.",
    s4t: "الأعمال المدنية والبنية التحتية", s4d: "أعمال الحفر والطرق والمرافق وتطوير المواقع والأعمال الخارجية.",
    s5t: "الترميم والتأهيل", s5d: "تحديثات وتوسعات وإعادة تأهيل إنشائي تمنح المباني القائمة حياة جديدة.",
    s6t: "إدارة المشاريع", s6d: "تخطيط وضبط تكاليف ومشتريات وضمان جودة مع تقارير أسبوعية شفافة.",
    g1: "التصميم", g2: "الهيكل", g3: "الأنظمة", g4: "التسليم",
    prjKicker: "أعمال مختارة", prjTitle: "مشاريع نفخر بها.",
    fAll: "الكل", fRes: "سكني", fCom: "تجاري", fInf: "بنية تحتية",
    p1t: "مساكن الليوان", p1d: "برج سكني أرضي + ١٢ · ٩٦ وحدة",
    p2t: "تشطيب مقر شركة", p2d: "٤٬٨٠٠ م² تشطيبات مكتبية",
    p3t: "طرق ومرافق حيّ سكني", p3d: "٦٫٥ كم طرق وشبكات صرف وأمطار",
    p4t: "مجمّع فلل خاص", p4d: "١٨ فيلا · تنسيق حدائق ومرافق",
    p5t: "بوليفارد تجاري", p5d: "منصة متعددة الاستخدامات · ٣٢ محلاً",
    p6t: "ساحة لوجستية ومستودعات", p6d: "هياكل حديدية · ٢٢٬٠٠٠ م²",
    abKicker: "من نحن", abTitle: "بيتٌ قائم على الثقة — <span class=\"grad\">بيت الليوان.</span>",
    abP1: "الليوان هو القاعة المفتوحة المرحِّبة في قلب العمارة التقليدية، ومنه استلهمنا اسمنا وأسلوب عملنا: بانفتاح ووضوح، وعملاؤنا في قلب كل قرار.",
    abP2: "نجمع بين خبرة قيادة المواقع وتقنيات البناء الحديثة لننجز مشاريع آمنة، ضمن الميزانية، ومبنية لتدوم.",
    v1t: "الجودة", v1d: "فحص في كل مرحلة", v2t: "السلامة", v2d: "ثقافة صفر إصابات", v3t: "النزاهة", v3d: "تسعير واضح وصادق",
    st1: "سنوات من الخبرة", st2: "مشروع منجز", st3: "كادر فني ماهر", st4: "عملاء متكررون ومُحالون",
    prKicker: "كيف نعمل", prTitle: "طريق واضح من الفكرة حتى التسليم.",
    pr1t: "الاستشارة", pr1d: "ندرس موقعك ومتطلباتك وميزانيتك ونقترح أفضل طريقة للتنفيذ.",
    pr2t: "التخطيط والتسعير", pr2d: "جداول كميات وبرنامج زمني ومنهجيات عمل — بشفافية وأسعار ثابتة.",
    pr3t: "التنفيذ", pr3d: "تنفيذ منضبط بإشراف يومي ومراقبة جودة وتقارير أسبوعية.",
    pr4t: "التسليم", pr4d: "اختبار وتشغيل وتسليم خالٍ من الملاحظات ودعم ما بعد التسليم.",
    ctKicker: "لنبنِ معاً", ctTitle: "حدّثنا عن مشروعك.", ctLead: "شاركنا بعض التفاصيل وسيتواصل معك فريقنا خلال يوم عمل واحد بالخطوات التالية.",
    ctAddr: "المكتب الرئيسي: الصفا بلازا – طريق الأمير ماجد، جدة",
    fmName: "الاسم الكامل", fmEmail: "البريد الإلكتروني", fmPhone: "رقم الهاتف", fmType: "نوع المشروع", fmOther: "أخرى", fmMsg: "تفاصيل المشروع", fmSend: "إرسال الطلب",
    fmErr: "يرجى تعبئة الحقول المطلوبة.", fmOk: "شكراً لك! جارٍ فتح بريدك لإرسال الطلب…",
    rights: "شركة بيت الليوان للمقاولات. جميع الحقوق محفوظة.",
  };
  const EN = { fmErr: "Please fill in the required fields.", fmOk: "Thank you! Opening your email app to send the request…" };
  $$("[data-i18n]").forEach(el => { if (!(el.dataset.i18n in EN)) EN[el.dataset.i18n] = el.innerHTML; });
  let lang = store.get("bl-lang") || "en";
  const t = k => (lang === "ar" ? AR : EN)[k] ?? EN[k] ?? k;

  function applyLang(l) {
    lang = l;
    root.lang = l;
    root.dir = l === "ar" ? "rtl" : "ltr";
    $$("[data-i18n]").forEach(el => { el.innerHTML = t(el.dataset.i18n); });
    document.title = l === "ar" ? "شركة بيت الليوان للمقاولات" : "Bayt Al-Liwan Contracting Company";
    store.set("bl-lang", l);
    requestAnimationFrame(moveThumb);
  }
  $("#lang-toggle").addEventListener("click", () => applyLang(lang === "ar" ? "en" : "ar"));

  /* ---------- Theme ---------- */
  const savedTheme = store.get("bl-theme") || "light"; // warm sand is the default look
  const setTheme = th => {
    root.dataset.theme = th;
    $('meta[name="theme-color"]').content = th === "dark" ? "#24282d" : "#eceff1";
    store.set("bl-theme", th);
  };
  setTheme(savedTheme);
  $("#theme-toggle").addEventListener("click", () => setTheme(root.dataset.theme === "dark" ? "light" : "dark"));

  /* ---------- Chromium refraction enhancement ---------- */
  const brands = navigator.userAgentData?.brands?.map(b => b.brand).join(" ") || "";
  if (/Chromium|Google Chrome|Microsoft Edge/.test(brands)) root.classList.add("supports-refract");

  /* ---------- Mobile menu ---------- */
  const menuBtn = $("#menu-btn"), links = $("#nav-links");
  menuBtn.addEventListener("click", () => {
    const open = links.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", open);
  });
  $$("a", links).forEach(a => a.addEventListener("click", () => {
    links.classList.remove("open"); menuBtn.setAttribute("aria-expanded", "false");
  }));

  /* ---------- Nav state & active section ---------- */
  const nav = $(".nav");
  const onScroll = () => nav.classList.toggle("is-scrolled", scrollY > 40);
  addEventListener("scroll", onScroll, { passive: true }); onScroll();

  const sectionObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      $$("a", links).forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id));
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  $$("main section[id]").forEach(s => sectionObs.observe(s));

  /* ---------- Reveal + counters ---------- */
  const countUp = el => {
    const to = +el.dataset.to, dur = 1600, t0 = performance.now();
    if (reduceMotion || to === 0) { el.textContent = to; return; }
    const tick = now => {
      const p = Math.min(1, (now - t0) / dur), eased = 1 - Math.pow(1 - p, 4);
      el.textContent = Math.round(to * eased);
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  const revealObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add("in");
      $$(".count", e.target).forEach(countUp);
      revealObs.unobserve(e.target);
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
  $$(".reveal").forEach(el => revealObs.observe(el));

  /* ---------- Liquid-glass pointer light + tilt ---------- */
  const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (finePointer) {
    document.addEventListener("pointermove", e => {
      const g = e.target.closest?.(".glass");
      if (!g) return;
      const r = g.getBoundingClientRect();
      g.style.setProperty("--mx", `${e.clientX - r.left}px`);
      g.style.setProperty("--my", `${e.clientY - r.top}px`);
    }, { passive: true });

    if (!reduceMotion) {
      $$("[data-tilt]").forEach(el => {
        if (getComputedStyle(el).animationName !== "none") return; // floating items keep their own motion
        el.addEventListener("pointermove", e => {
          const r = el.getBoundingClientRect();
          const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
          el.style.transition = "transform .15s ease-out";
          el.style.transform = `perspective(900px) rotateX(${(-y * 5).toFixed(2)}deg) rotateY(${(x * 6).toFixed(2)}deg) translateY(-3px)`;
        });
        el.addEventListener("pointerleave", () => {
          el.style.transition = "transform .7s cubic-bezier(.2,.8,.2,1)";
          el.style.transform = "";
        });
      });
    }
  }

  /* ---------- Segmented filter ---------- */
  const seg = $(".segmented"), thumb = $(".seg-thumb", seg);
  function moveThumb() {
    const active = $('[aria-selected="true"]', seg);
    if (!active) return;
    thumb.style.width = active.offsetWidth + "px";
    thumb.style.transform = `translateX(${active.offsetLeft}px)`;
  }
  $$("button", seg).forEach(btn => btn.addEventListener("click", () => {
    $$("button", seg).forEach(b => b.setAttribute("aria-selected", b === btn));
    moveThumb();
    const f = btn.dataset.filter;
    $$(".project").forEach(p => {
      const show = f === "all" || p.dataset.cat === f;
      p.classList.toggle("is-hidden", !show);
      if (show) p.classList.add("in");
    });
  }));
  addEventListener("resize", moveThumb);
  document.fonts?.ready.then(moveThumb);

  /* ---------- Generated project art (placeholder until real photos) ---------- */
  const palettes = {
    teal:  ["#2a3a42", "#0097a7", "#26c0cf", "#d4f1f4"],
    green: ["#2f3d24", "#4e8a1d", "#6bb32e", "#e3f3d4"],
    mix:   ["#3d434a", "#0097a7", "#6bb32e", "#e6ecef"],
  };
  function rng(seed) { return () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646; }
  function art(el) {
    const cat = el.closest(".project").dataset.cat;
    const [c0, c1, c2, c3] = palettes[el.dataset.hue] || palettes.teal;
    const r = rng(+el.dataset.seed || 1);
    const W = 400, H = 500, id = "a" + el.dataset.seed;
    let s = `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="${id}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c0}"/><stop offset=".65" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient>
        <linearGradient id="${id}b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c3}" stop-opacity=".95"/><stop offset="1" stop-color="${c2}" stop-opacity=".55"/></linearGradient>
        <radialGradient id="${id}g" cx=".72" cy=".3" r=".5"><stop offset="0" stop-color="${c3}" stop-opacity=".9"/><stop offset="1" stop-color="${c3}" stop-opacity="0"/></radialGradient>
      </defs>
      <rect width="${W}" height="${H}" fill="url(#${id}s)"/>
      <rect width="${W}" height="${H}" fill="url(#${id}g)"/>`;
    // blueprint grid
    for (let x = 0; x <= W; x += 25) s += `<line x1="${x}" y1="0" x2="${x}" y2="${H}" stroke="#fff" stroke-opacity=".05"/>`;
    for (let y = 0; y <= H; y += 25) s += `<line x1="0" y1="${y}" x2="${W}" y2="${y}" stroke="#fff" stroke-opacity=".05"/>`;
    const ground = H * .78;
    if (cat === "inf") {
      // bridge / road perspective
      s += `<path d="M0 ${ground} Q ${W / 2} ${ground - 150} ${W} ${ground}" fill="none" stroke="url(#${id}b)" stroke-width="10"/>`;
      for (let i = 1; i < 10; i++) {
        const x = (W / 10) * i, t = i / 10, y = (1 - t) * (1 - t) * ground + 2 * (1 - t) * t * (ground - 150) + t * t * ground;
        s += `<line x1="${x}" y1="${y}" x2="${x}" y2="${ground + 60}" stroke="${c3}" stroke-opacity=".55" stroke-width="3"/>`;
      }
      s += `<polygon points="${W * .42},${H} ${W * .49},${ground + 10} ${W * .51},${ground + 10} ${W * .58},${H}" fill="${c3}" opacity=".25"/>`;
      for (let i = 0; i < 4; i++) { const y = ground + 20 + i * 18; s += `<rect x="${W / 2 - 1.5}" y="${y}" width="3" height="${8 + i * 2}" fill="#fff" opacity=".7"/>`; }
      // crane
      s += `<g stroke="${c3}" stroke-opacity=".8" stroke-width="3" fill="none"><line x1="${W * .8}" y1="${ground}" x2="${W * .8}" y2="${H * .18}"/><line x1="${W * .5}" y1="${H * .2}" x2="${W * .95}" y2="${H * .2}"/><line x1="${W * .6}" y1="${H * .2}" x2="${W * .6}" y2="${H * .42}"/></g>`;
    } else {
      // skyline
      const n = cat === "res" ? 6 : 5;
      let x = -10;
      for (let i = 0; i < n; i++) {
        const w = cat === "res" ? 50 + r() * 40 : 70 + r() * 60;
        const h = cat === "res" ? 160 + r() * 220 : 90 + r() * 170;
        const y = ground - h, op = (.35 + r() * .5).toFixed(2);
        s += `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#${id}b)" opacity="${op}" rx="2"/>`;
        for (let wy = y + 14; wy < ground - 12; wy += 16)
          for (let wx = x + 8; wx < x + w - 10; wx += 13)
            if (r() > .35) s += `<rect x="${wx}" y="${wy}" width="6" height="8" fill="#fff" opacity="${(.15 + r() * .6).toFixed(2)}"/>`;
        x += w + 4 + r() * 14;
      }
      // crane on top of highest area
      const cx = W * (.25 + r() * .5);
      s += `<g stroke="${c3}" stroke-opacity=".75" stroke-width="2.5" fill="none"><line x1="${cx}" y1="${ground}" x2="${cx}" y2="${H * .1}"/><line x1="${cx - 60}" y1="${H * .12}" x2="${cx + 130}" y2="${H * .12}"/><line x1="${cx + 100}" y1="${H * .12}" x2="${cx + 100}" y2="${H * .3}"/></g>`;
    }
    s += `<rect y="${ground}" width="${W}" height="${H - ground}" fill="${c0}" opacity=".55"/></svg>`;
    el.innerHTML = s;
  }
  $$(".art").forEach(art);

  /* ---------- Contact form (opens email client — connect a backend/form service to send directly) ---------- */
  const form = $("#contact-form"), note = $("#form-note");
  form.addEventListener("submit", e => {
    e.preventDefault();
    let ok = true;
    $$("[required]", form).forEach(f => {
      const bad = !f.value.trim() || (f.type === "email" && !/^\S+@\S+\.\S+$/.test(f.value));
      f.closest(".field").classList.toggle("invalid", bad);
      if (bad) ok = false;
    });
    if (!ok) { note.textContent = t("fmErr"); return; }
    const d = Object.fromEntries(new FormData(form));
    const body = `Name: ${d.name}\nEmail: ${d.email}\nPhone: ${d.phone || "-"}\nProject type: ${d.type}\n\n${d.message}`;
    note.textContent = t("fmOk");
    location.href = `mailto:info@bliwan.com?subject=${encodeURIComponent("Project enquiry — " + d.type)}&body=${encodeURIComponent(body)}`;
  });

  /* ---------- Init ---------- */
  $("#year").textContent = new Date().getFullYear();
  if (lang !== "en") applyLang(lang); else moveThumb();
})();
