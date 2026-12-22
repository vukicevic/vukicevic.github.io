(function () {
  const translations = {
    en: {
      pageTitle: "ODON Tech | AI System Integration",
      navAi: "01 AI Integration",
      navCap: "02 Local AI",
      navAbout: "03 About",
      navCta: "Discuss a Project →",
      kicker: "AI System Integration",
      heroTitle: "Empower AI agents with structured data.",
      heroSub: "Reliable AI starts with structured context. Connecting business data through a Knowledge Graph allows agents to query facts quickly, accurately, and at lower cost.",
      diagTitle: "FIG 01 // QUERY ARCHITECTURE",
      svgInput: "QUESTION",
      svgNN: "NEURAL NETWORK",
      svgKG: "KNOWLEDGE GRAPH",
      svgQD: "QUERY ↗ ↙ DATA",
      svgResp: "ANSWER",
      legNeural: "NEURAL NETWORK",
      legGraph: "KNOWLEDGE GRAPH",
      tab1: "AI System Integration",
      tab2: "Local AI",
      hero2Kicker: "Local AI",
      hero2Title: "Own your models, weights and data.",
      hero2Sub: "Self-hosted open-weight models run inside your private infrastructure, fine-tuned to align with your mission without sending sensitive data to third-party APIs.",
      diag2Title: "FIG 02 // DATA SOVEREIGNTY",
      svg2Perim: "ON-PREM / VPC PERIMETER",
      svg2Ws: "TEAM WORKSTATIONS",
      svg2Srv: "LOCAL MODEL",
      svg2NoOut: "ZERO EGRESS",
      svg2Ext: "EXTERNAL APIs",
      leg2Ws: "WORKSTATIONS",
      leg2Srv: "LOCAL MODEL",
      aiIndex: "01 / AI System Integration",
      ai1Title: "Unified Knowledge Graphs",
      ai1Desc: "Combine documents and databases into a structured graph that agents can query directly.",
      ai2Title: "Query-Driven AI Agents",
      ai2Desc: "Let agents write queries, search relations, and interpret real data, improving accuracy while reducing latency and inference costs.",
      ai3Title: "Agentic DevOps",
      ai3Desc: "Autonomous deployment pipelines, infrastructure-as-code, monitoring, and disciplined cost control.",
      capIndex: "02 / Local AI",
      cap1Title: "Private Deployment",
      cap1Desc: "Run models and graph infrastructure inside your VPC or on-premise with clear guardrails, automated evaluation, and full audit logs.",
      cap2Title: "Open Weights",
      cap2Desc: "Self-hosted open-weight models running on your hardware, with fine-tuning to align models with your mission and full data sovereignty.",
      cap3Title: "Security & Optimization",
      cap3Desc: "System hardening, access control, threat modeling, and inference performance tuning.",
      aboutIndex: "03 / About ODON Tech",
      aboutTitle: "Engineering in the age of AI.",
      aboutP1: "ODON Tech is a consultancy helping your business implement cutting-edge AI and software engineering projects while bringing out the best in your people.",
      contactEyebrow: "GET IN TOUCH",
      contactTitle: "Planning an AI integration or systems project?",
      contactDesc: "Send a brief note about what you want to build or improve.",
      pib: "PIB: 112048752",
      mb: "MB: 65836807"
    },
    sr: {
      pageTitle: "ODON Tech | Интеграција система ВИ",
      navAi: "01 Интеграција ВИ",
      navCap: "02 Локална ВИ",
      navAbout: "03 О нама",
      navCta: "Започнимо разговор →",
      kicker: "Интеграција система ВИ",
      heroTitle: "Оснажите агенте структурираним подацима.",
      heroSub: "Поуздана вештачка интелигенција почиње структурираним контекстом. Повезивање пословних података кроз граф знања омогућава агентима да брзо, тачно и уз ниже трошкове претражују чињенице.",
      diagTitle: "СЛ. 01 // АРХИТЕКТУРА УПИТА",
      svgInput: "ПИТАЊЕ",
      svgNN: "НЕУРОНСКА МРЕЖА",
      svgKG: "ГРАФ ЗНАЊА",
      svgQD: "УПИТ ↗ ↙ ПОДАЦИ",
      svgResp: "ОДГОВОР",
      legNeural: "НЕУРОНСКА МРЕЖА",
      legGraph: "ГРАФ ЗНАЊА",
      tab1: "Интеграција система ВИ",
      tab2: "Локална ВИ",
      hero2Kicker: "Локална ВИ",
      hero2Title: "Задржите пуну контролу над моделима и подацима.",
      hero2Sub: "Самостално хостовани модели раде унутар ваше приватне инфраструктуре, подешени у складу са вашом мисијом, без слања осетљивих података екстерним сервисима.",
      diag2Title: "СЛ. 02 // СУВЕРЕНИТЕТ ПОДАТАКА",
      svg2Perim: "ON-PREM / VPC ПЕРИМЕТАР",
      svg2Ws: "РАДНЕ СТАНИЦЕ",
      svg2Srv: "ЛОКАЛНИ МОДЕЛ",
      svg2NoOut: "БЕЗ ИЗЛАЗА ПОДАТАКА",
      svg2Ext: "ЕКСТЕРНИ API",
      leg2Ws: "РАДНЕ СТАНИЦЕ",
      leg2Srv: "ЛОКАЛНИ МОДЕЛ",
      aiIndex: "01 / Интеграција система ВИ",
      ai1Title: "Обједињени графови знања",
      ai1Desc: "Повезујемо документацију и базе података у структуриран граф над којим агенти директно извршавају упите.",
      ai2Title: "Агенти вођени упитима",
      ai2Desc: "Агенти пишу упите, претражују везе и тумаче стварне податке, чиме се повећава тачност и смањују кашњење и трошкови.",
      ai3Title: "Агентски DevOps",
      ai3Desc: "Аутономни DevOps процеси, инфраструктура као код, надзор и дисциплинована контрола трошкова.",
      capIndex: "02 / Локална ВИ",
      cap1Title: "Приватна инфраструктура",
      cap1Desc: "Покретање модела и граф инфраструктуре у вашем VPC клауду или локално (on-premise), уз јасна ограничења, евалуацију и ревизионе записе.",
      cap2Title: "Слободни модели",
      cap2Desc: "Самостално хостовани модели на вашем хардверу, уз подешавање ради усклађивања модела са вашом мисијом и пуну контролу података.",
      cap3Title: "Безбедност и оптимизација",
      cap3Desc: "Ојачавање система, контрола приступа, анализа претњи и оптимизација перформанси.",
      aboutIndex: "03 / О компанији ODON Tech",
      aboutTitle: "Инжењерство у доба вештачке интелигенције.",
      aboutP1: "ODON Tech је консултантска компанија која вам помаже да реализујете савремене софтверске пројекте и пројекте ВИ, уз извлачење максимума из ваших запослених.",
      contactEyebrow: "КОНТАКТ",
      contactTitle: "Планирате интеграцију система ВИ или системски пројекат?",
      contactDesc: "Пошаљите нам кратак опис онога што желите да изградите или унапредите.",
      pib: "ПИБ: 112048752",
      mb: "МБ: 65836807"
    }
  };

  const buttons = document.querySelectorAll("[data-lang-btn]");

  function applyLang(lang) {
    const dict = translations[lang] || translations.en;
    document.documentElement.lang = lang === "sr" ? "sr-Cyrl" : "en";
    document.title = dict.pageTitle;

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      const key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) {
        el.textContent = dict[key];
      }
    });

    buttons.forEach(function (btn) {
      btn.classList.toggle("active", btn.getAttribute("data-lang-btn") === lang);
    });

    try {
      localStorage.setItem("odon-lang", lang);
    } catch (e) {}
  }

  if (buttons.length > 0) {
    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        applyLang(btn.getAttribute("data-lang-btn"));
      });
    });

    const params = new URLSearchParams(window.location.search);
    let initial = params.get("lang");
    if (!initial) {
      try {
        initial = localStorage.getItem("odon-lang");
      } catch (e) {}
    }
    applyLang(initial === "sr" ? "sr" : "en");
  }

  // 2-State Hero Switcher (manual tabs + smooth 8s auto-cycle, pauses on hover)
  (function initHeroTabs() {
    const band = document.getElementById("hero");
    if (!band) return;
    const slides = Array.from(band.querySelectorAll(".hero[data-slide]"));
    const tabs = Array.from(band.querySelectorAll(".hero-tab[data-tab]"));
    const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let current = 0;
    let timer = null;
    let userLocked = reduced;

    function setSlide(idx, restartBar) {
      current = (idx + slides.length) % slides.length;
      slides.forEach(function (s, i) {
        s.classList.toggle("active", i === current);
      });
      tabs.forEach(function (t, i) {
        const on = i === current;
        t.classList.toggle("active", on);
        t.setAttribute("aria-selected", on ? "true" : "false");
        if (on && restartBar) {
          const bar = t.querySelector(".hero-tab-bar");
          if (bar) {
            bar.style.animation = "none";
            void bar.offsetWidth;
            bar.style.animation = "";
          }
        }
      });
    }

    function startAuto() {
      if (userLocked) return;
      stopAuto();
      band.classList.add("auto-playing");
      timer = setInterval(function () {
        setSlide(current + 1, true);
      }, 8000);
    }

    function stopAuto() {
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
      band.classList.remove("auto-playing");
    }

    tabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        userLocked = true;
        stopAuto();
        setSlide(parseInt(tab.getAttribute("data-tab"), 10), false);
      });
    });

    band.addEventListener("mouseenter", function () {
      if (!userLocked) stopAuto();
    });
    band.addEventListener("mouseleave", function () {
      if (!userLocked) startAuto();
    });

    if (userLocked) {
      band.classList.remove("auto-playing");
    } else {
      startAuto();
    }
  })();

  // Build packed 5x5x15 3D isometric cube tensor with sparse weighted activation wave
  (function buildTensor() {
    const container = document.getElementById("nnTensor");
    if (!container) return;

    const NS = "http://www.w3.org/2000/svg";
    const C = Math.cos(Math.PI / 6);
    const S = 0.5;
    const OX = 246.0;
    const OY = 254.0;
    const STEP = 9.4;
    const SIZE = 6.9; // crisp air gap between packed cubes
    const X0 = -138.0;
    const Y0 = -18.8;
    const Z0 = 16.0;

    function iso(x, y, z) {
      return [(OX + (x - y) * C).toFixed(1), (OY + (x + y) * S - z).toFixed(1)];
    }

    function pts(list) {
      return list.map(function (p) { return p[0] + "," + p[1]; }).join(" ");
    }

    // Deterministic hash for organic sparse weight activation per (ix, iy, iz)
    function weightHash(ix, iy, iz) {
      let h = (ix * 374761393 + iy * 668265263 + iz * 2147483647) ^ 0x5bf03635;
      h = Math.imul(h ^ (h >>> 13), 1274126177);
      return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
    }

    const cubes = [];
    for (let ix = 0; ix < 15; ix++) {
      for (let iy = 0; iy < 5; iy++) {
        for (let iz = 0; iz < 5; iz++) {
          cubes.push({
            ix: ix,
            iy: iy,
            iz: iz,
            depth: (ix + iy + iz) * 100 + iz
          });
        }
      }
    }

    // Strict back-to-front isometric painter's sort
    cubes.sort(function (a, b) {
      return a.depth - b.depth;
    });

    const frag = document.createDocumentFragment();
    const half = SIZE / 2;

    cubes.forEach(function (c) {
      const cx = X0 + c.ix * STEP;
      const cy = Y0 + c.iy * STEP;
      const cz = Z0 + c.iz * STEP;

      const p000 = iso(cx - half, cy - half, cz - half);
      const p100 = iso(cx + half, cy - half, cz - half);
      const p110 = iso(cx + half, cy + half, cz - half);
      const p010 = iso(cx - half, cy + half, cz - half);
      const p001 = iso(cx - half, cy - half, cz + half);
      const p101 = iso(cx + half, cy - half, cz + half);
      const p111 = iso(cx + half, cy + half, cz + half);
      const p011 = iso(cx - half, cy + half, cz + half);

      const r = weightHash(c.ix, c.iy, c.iz);
      let tier = 0;
      if (r > 0.91) tier = 4;
      else if (r > 0.74) tier = 3;
      else if (r > 0.48) tier = 2;
      else if (r > 0.24) tier = 1;

      const g = document.createElementNS(NS, "g");
      let cls = "vx";
      let delay = null;

      if (tier > 0) {
        const jitter = (weightHash(c.iz, c.ix, c.iy) * 0.020);
        // Continuous fast internal wave (0.40s -> 1.45s) sandwiched between calm Input & Output wires
        const groundMix = weightHash(c.iy, c.iz, c.ix);
        const useGrounded = (c.ix >= 4 && groundMix < (c.ix - 3) / 11);
        cls += (useGrounded ? " g" : " w") + tier;
        delay = (0.06 + c.ix * 0.084 + jitter).toFixed(3) + "s";
      }
      g.setAttribute("class", cls);

      const faces = [
        ["vx-l", [p011, p111, p110, p010]],
        ["vx-r", [p101, p111, p110, p100]],
        ["vx-t", [p001, p101, p111, p011]]
      ];

      faces.forEach(function (f) {
        const poly = document.createElementNS(NS, "polygon");
        poly.setAttribute("class", f[0]);
        poly.setAttribute("points", pts(f[1]));
        if (delay) {
          poly.style.animationDelay = delay;
        }
        g.appendChild(poly);
      });

      frag.appendChild(g);
    });

    container.appendChild(frag);
  })();
})();
