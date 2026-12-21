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
    ctLand: "هاتف ثابت", brand: "بيت الليوان", brandSub: "للمقاولات", brandSubFull: "شركة بيت الليوان للمقاولات", langBtn: "EN",
    navServices: "خدماتنا", navSectors: "القطاعات", navAbout: "من نحن", navProcess: "آلية العمل", navContact: "تواصل معنا", navProfile: "الملف التعريفي", ctaProfile: "الملف التعريفي",
    heroEyebrow: "إدارة وتشغيل المرافق المتكاملة · منذ 2000م",
    heroTitle1: "منشآت تعمل", heroTitle2: "على مدار الساعة.",
    heroLead: "شريكك الوطني الموثوق في إدارة وتشغيل المرافق والخدمات المساندة المتكاملة في المملكة العربية السعودية، بمنهجية هندسية منضبطة وكوادر مؤهلة تواكب مستهدفات الجودة والاستدامة.",
    trust1: "جاهزون لمنافسات منصة اعتماد", trust2: "مؤشرات أداء ومستويات خدمة قابلة للقياس", trust3: "السلامة والجودة أولًا",
    statYears: "عامًا منذ 2000م", statResponse: "استجابة للطوارئ الحرجة", fcPpm: "الصيانة الوقائية", fcPpmSub: "الهدف التشغيلي ≥ 99%",
    mq1: "صيانة وتشغيل المباني", mq2: "التكييف والأنظمة الكهروميكانيكية", mq3: "النظافة والضيافة", mq4: "الزراعة والتشجير", mq5: "الري الذكي", mq6: "مكافحة الحشرات والآفات",
    svcKicker: "ماذا نقدّم", svcTitle: "ستة مجالات خدمة. عقد واحد. شريك واحد مسؤول.",
    svcLead: "المقاولات وإعادة التأهيل وإدارة وتشغيل المرافق المتكاملة عبر نقطة تواصل واحدة وعقد موحد يخفض التكاليف ويرفع جودة التنسيق للمنشآت الحكومية والخاصة.",
    s7t: "المقاولات العامة والإنشاءات", s7d: "تنفيذ أعمال البناء للمشاريع الحكومية والتجارية والسكنية — الهيكل الإنشائي والتشطيبات وأعمال الموقع وفق التصاميم المعتمدة والجداول الزمنية ومعايير الجودة.",
    s7c1: "الأعمال الخرسانية والإنشائية", s7c2: "التشطيبات المعمارية", s7c3: "تركيب الأنظمة الكهروميكانيكية", s7c4: "أعمال الموقع والأعمال الخارجية",
    s8t: "ترميم وإعادة تأهيل المباني", s8d: "ترميم المباني القائمة وتحديثها — إصلاح وتدعيم إنشائي وتجديد الواجهات والعزل المائي والتجديد الداخلي الشامل بما يطيل عمر الأصول ويرفع كفاءتها.",
    s8c1: "الإصلاح والتدعيم الإنشائي", s8c2: "تجديد الواجهات", s8c3: "العزل المائي والحراري", s8c4: "التجديد الداخلي",
    mq7: "المقاولات والإنشاءات", mq8: "إعادة تأهيل المباني",
    s1t: "صيانة وتشغيل المباني", s1d: "تشغيل وصيانة الأنظمة الكهروميكانيكية والإنشائية في المباني الحكومية والإدارية والتجارية والسكنية، لتعظيم كفاءة التشغيل وإطالة العمر التشغيلي للمعدات.",
    s1c1: "التكييف والمبردات", s1c2: "الكهرباء والمولدات", s1c3: "السباكة وأنظمة الحريق", s1c4: "الأعمال المدنية والمعمارية",
    s2t: "النظافة والضيافة", s2d: "نظافة يومية للمقرات، وتلميع الرخام والواجهات الزجاجية، وضيافة كبار الشخصيات — وفق معيار الجودة الفندقية.",
    s3t: "الزراعة وتنسيق الحدائق والتشجير", s3d: "مسطحات خضراء ونخيل وأشجار ظل مع شبكات ري ذكية بالتنقيط والرشاشات — دعمًا لمبادرة السعودية الخضراء.",
    s4t: "مكافحة الحشرات والآفات", s4d: "برامج علمية للمكافحة المتكاملة (IPM) بمبيدات مرخصة ومطابقة لاشتراطات الغذاء والدواء وبدون روائح، مع تقارير جاهزة للتفتيش.",
    s5t: "جاهزية للمنافسات الحكومية", s5d: "التزام تام بنظام المنافسات والمشتريات الحكومية ومعايير منصة اعتماد ومتطلبات المحتوى المحلي.",
    s6t: "مستويات خدمة قابلة للقياس", s6d: "التزام تعاقدي بزمن استجابة محدد وتقارير إغلاق موثقة لكل بلاغ تشغيلي.",
    slaV1: "≤ 30 دقيقة", slaV2: "≤ ساعتان", slaV3: "≤ 24 ساعة", sla1: "طوارئ حرجة", sla2: "أعطال عاجلة", sla3: "أعمال روتينية", sla4: "الصيانة الوقائية",
    prjKicker: "القطاعات التي نخدمها", prjTitle: "القطاعات والمنشآت الرئيسية.", prjLead: "حلول تشغيلية مرنة مصممة وفق طبيعة كل منشأة ومتطلبات الامتثال واستمرارية التشغيل الخاصة بها.",
    t1: "القطاع الحكومي", t2: "الشركات", t3: "التعليم", t4: "الصحة", t5: "السكني", t6: "اللوجستي والعام",
    p1t: "الجهات الحكومية والوزارات والبلديات", p2t: "الأبراج التجارية والمقرات الإدارية", p3t: "الجامعات والمدارس والمنشآت التعليمية",
    p4t: "المستشفيات والمراكز الطبية والصحية", p5t: "المجمعات السكنية والفلل والقصور", p6t: "المستودعات والمنشآت اللوجستية والحدائق العامة",
    abKicker: "من نحن", abTitle: "تكامل تشغيلي يرتقي <span class=\"grad\">بكفاءة المنشآت.</span>",
    abP1: "شركة بيت الليوان للمقاولات شركة سعودية ذات مسؤولية محدودة تعود جذور سجلها التجاري إلى عام 2000م، متخصصة في الحلول المتكاملة لإدارة وتشغيل المرافق والخدمات المساندة في القطاعين الحكومي والخاص — ليتفرغ عملاؤنا لأعمالهم الأساسية بينما نحافظ على جاهزية مبانيهم ومسطحاتها الخضراء وسلامتها البيئية على مدار الساعة.",
    abP2: "يرتكز نموذجنا التشغيلي على الصيانة الوقائية الاستباقية، والفرق الميدانية المدربة بزي موحد، والمواد والمعدات المعتمدة، مع تقارير أداء شفافة ومؤشرات أداء ومستويات خدمة دقيقة.",
    v1t: "الالتزام", v1d: "وفق الجداول المتعاقد عليها", v2t: "السلامة أولًا", v2d: "وقاية صارمة ومواد مرخصة", v3t: "الشفافية", v3d: "تقارير قابلة للتدقيق",
    st1: "عامًا من الحضور النظامي منذ 2000م", st2: "مجالات خدمة متكاملة", st3: "جاهزية ميدانية واستجابة للطوارئ", st4: "التزام بمؤشرات الأداء والسلامة",
    prKicker: "كيف نعمل", prTitle: "دورة تشغيل منضبطة من 5 مراحل.",
    pr1t: "المعاينة", pr1d: "مسح هندسي للأنظمة والمسطحات وتحديد الأولويات والمخاطر التشغيلية.",
    pr2t: "التجهيز والاستلام", pr2d: "تجهيز الكوادر بالزي الموحد والمعدات والمواد واعتماد خطة العمل مع العميل.",
    pr3t: "التشغيل", pr3d: "صيانة وقائية ونظافة وضيافة وزراعة ومكافحة بإشراف هندسي يومي.",
    pr4t: "الرقابة والمؤشرات", pr4d: "تقييم أسبوعي وشهري لجودة التنفيذ وفق مؤشرات مستوى الخدمة.",
    pr5t: "التقارير", pr5d: "تقارير تنفيذية شفافة وتوصيات لخفض تكاليف الطاقة والمياه والتشغيل.",
    ctKicker: "التواصل والشراكات", ctTitle: "نسعد بخدمة منشآتكم على مدار الساعة.",
    ctLead: "للعروض الفنية والمالية، أو ملفات التأهيل المسبق، أو لترتيب زيارة معاينة هندسية، شاركونا بعض التفاصيل وسيتواصل معكم فريقنا.",
    ctAddr: "المكتب الرئيسي: الصفا بلازا – طريق الأمير ماجد، جدة", ctReg: "الرقم الوطني الموحد 7002578602 · الرقم الضريبي 3151817081",
    fmName: "الاسم / الجهة", fmEmail: "البريد الإلكتروني", fmPhone: "رقم الهاتف", fmType: "الخدمة المطلوبة",
    fmIfm: "عقد إدارة مرافق متكامل", fmSurvey: "زيارة معاينة هندسية", fmOther: "أخرى", fmMsg: "تفاصيل المنشأة ونطاق العمل", fmSend: "إرسال الطلب",
    fmErr: "يرجى تعبئة الحقول المطلوبة.", fmOk: "شكرًا لك! جارٍ فتح بريدك لإرسال الطلب…",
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

  /* ---------- Generated sector illustrations ---------- */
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
      for (let i = 0; i < 6; i++) { const tx = W * (.08 + i * .17), tr = 12; s += `<circle cx="${tx}" cy="${ground - 12}" r="${tr}" fill="${c3}" opacity=".5"/>`; }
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
      // trees along the ground line (landscaping, not construction)
      for (let i = 0; i < 7; i++) { const tx = W * (.06 + i * .15) + r() * 18, tr = 10 + r() * 9; s += `<line x1="${tx}" y1="${ground}" x2="${tx}" y2="${ground - tr * 1.6}" stroke="${c3}" stroke-opacity=".7" stroke-width="2"/><circle cx="${tx}" cy="${ground - tr * 1.9}" r="${tr}" fill="${c3}" opacity=".55"/>`; }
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
    const body = `Name: ${d.name}\nEmail: ${d.email}\nPhone: ${d.phone || "-"}\nService: ${d.type}\n\n${d.message}`;
    note.textContent = t("fmOk");
    location.href = `mailto:info@bliwan.com?subject=${encodeURIComponent("Service request — " + d.type)}&body=${encodeURIComponent(body)}`;
  });

  /* ---------- Init ---------- */
  $("#year").textContent = new Date().getFullYear();
  if (lang !== "en") applyLang(lang);
})();
