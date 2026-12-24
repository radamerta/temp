/* =========================================================
   1. KONFIGURASI PRESET FONT & PEMUATAN ON-DEMAND
   ========================================================= */
(function () {
  var ICONS = {
    "0": '<svg viewBox="0 0 24 24"><path d="M12 2C15.866 2 19 5.13401 19 9V15C19 18.866 15.866 22 12 22C8.13401 22 5 18.866 5 15V9C5 5.13401 8.13401 2 12 2ZM12 4C9.23858 4 7 6.23858 7 9V15C7 17.7614 9.23858 20 12 20C14.7614 20 17 17.7614 17 15V9C17 6.23858 14.7614 4 12 4Z"/></svg>',
    "1": '<svg viewBox="0 0 24 24"><path d="M14 1.5V22H12V3.704L7.5 4.91V2.839L12.5 1.5H14Z"/></svg>',
    "2": '<svg viewBox="0 0 24 24"><path d="M16 7.5C16 5.29086 14.2091 3.5 12 3.5C9.79086 3.5 8 5.29086 8 7.5H6C6 4.18629 8.68629 1.5 12 1.5C15.3137 1.5 18 4.18629 18 7.5C18 8.95395 17.483 10.2874 16.6231 11.3267L16.4302 11.5471L8.918 20H18V22H6V20.2644L14.9378 10.2147C15.6001 9.4864 16 8.53632 16 7.5Z"/></svg>',
    "3": '<svg viewBox="0 0 24 24"><path d="M18 2V3.362L12.809 9.552C16.265 9.95 18.948 12.885 18.948 16.448C18.948 20.285 15.837 23.396 12 23.396C8.501 23.396 5.605 20.808 5.122 17.442L7.102 17.158C7.446 19.555 9.507 21.396 12 21.396C14.733 21.396 16.948 19.181 16.948 16.448C16.948 13.715 14.733 11.5 12 11.5C11.275 11.5 10.579 11.656 9.947 11.946L9.01 10.985L14.892 4H6V2H18Z"/></svg>',
    "4": '<svg viewBox="0 0 24 24"><path d="M16 1.5V16H19V18H16V22H14V18H4V16.898L14 1.5H16ZM14 16V5.171L6.968 16H14Z"/></svg>',
    "5": '<svg viewBox="0 0 24 24"><path d="M18 2V4H9.3L8.677 9.445C9.687 8.845 10.867 8.5 12.126 8.5C15.853 8.5 18.875 11.522 18.875 15.25C18.875 18.978 15.853 22 12.126 22C8.732 22 5.925 19.496 5.448 16.236L7.427 15.946C7.763 18.241 9.738 20 12.126 20C14.749 20 16.875 17.873 16.875 15.25C16.875 12.627 14.749 10.5 12.126 10.5C10.562 10.5 9.105 11.269 8.219 12.536L6.425 11.682L7.523 2H18Z"/></svg>',
    "6": '<svg viewBox="0 0 24 24"><path d="M14.886 2L10.448 9.686C10.946 9.564 11.466 9.5 12 9.5C15.59 9.5 18.5 12.41 18.5 16C18.5 19.59 15.59 22.5 12 22.5C8.41 22.5 5.5 19.59 5.5 16C5.5 14.725 5.867 13.536 6.501 12.533L12.577 2H14.886ZM12 11.5C9.515 11.5 7.5 13.515 7.5 16C7.5 18.485 9.515 20.5 12 20.5C14.485 20.5 16.5 18.485 16.5 16C16.5 13.515 14.485 11.5 12 11.5Z"/></svg>',
    "7": '<svg viewBox="0 0 24 24"><path d="M19 2V3.5L10.763 21.9995H8.574L16.587 4H6V2H19Z"/></svg>',
    "8": '<svg viewBox="0 0 24 24"><path d="M12 1.5C15.176 1.5 17.75 4.074 17.75 7.25C17.75 8.959 17.004 10.494 15.82 11.547C17.441 12.679 18.5 14.555 18.5 16.678C18.5 20.138 15.695 22.943 12.235 22.943H11.765C8.305 22.943 5.5 20.138 5.5 16.678C5.5 14.555 6.559 12.679 8.18 11.547C6.996 10.494 6.25 8.959 6.25 7.25C6.25 4.074 8.824 1.5 12 1.5ZM12.235 12.678H11.765C9.556 12.678 7.765 14.469 7.765 16.678C7.765 18.887 9.556 20.678 11.765 20.678H12.235C14.444 20.678 16.235 18.887 16.235 16.678C16.235 14.469 14.444 12.678 12.235 12.678ZM12 3.5C9.929 3.5 8.25 5.179 8.25 7.25C8.25 9.321 9.929 11 12 11C14.071 11 15.75 9.321 15.75 7.25C15.75 5.179 14.071 3.5 12 3.5Z"/></svg>',
    "9": '<svg viewBox="0 0 24 24"><path d="M12 1.5C15.59 1.5 18.5 4.41 18.5 8C18.5 9.275 18.133 10.464 17.499 11.467L11.423 22H9.114L13.552 14.314C13.054 14.436 12.534 14.5 12 14.5C8.41 14.5 5.5 11.59 5.5 8C5.5 4.41 8.41 1.5 12 1.5ZM12 3.5C9.515 3.5 7.5 5.515 7.5 8C7.5 10.485 9.515 12.5 12 12.5C14.485 12.5 16.5 10.485 16.5 8C16.5 5.515 14.485 3.5 12 3.5Z"/></svg>',
    "10": '<svg viewBox="0 0 24 24"><path d="M7.5 2V22H5.5V4.204L2 5.14V3.07L6 2H7.5ZM16 2C19.3137 2 22 4.68629 22 8V16C22 19.3137 19.3137 22 16 22C12.6863 22 10 19.3137 10 16V8C10 4.68629 12.6863 2 16 2ZM16 4C13.7909 4 12 5.79086 12 8V16C12 18.2091 13.7909 20 16 20C18.2091 20 20 18.2091 20 16V8C20 5.79086 18.2091 4 16 4Z"/></svg>'
  };

  window.rmFontPresets = [
    {
      id: "main",
      name: "Default Tema",
      icon: ICONS["0"],
      gf: null,
      h1: { font: "Plus Jakarta Sans", scale: 1, weight: 700 },
      sub: { font: "Plus Jakarta Sans", scale: 1, weight: 700 },
      body: { font: "Inter", scale: 1, weight: 400 },
      accent: { font: "Lora", scale: 1, weight: 400 }
    },
    {
      id: "fokus-minimalis",
      name: "Fokus Minimalis",
      icon: ICONS["1"],
      gf: "Exo+2:wght@600;700&family=DM+Sans:wght@400;600",
      h1: { font: "Exo 2", scale: 1, weight: 700 },
      sub: { font: "Exo 2", scale: 1, weight: 600 },
      body: { font: "DM Sans", scale: 1, weight: 400 },
      accent: { font: "Lora", scale: 1, weight: 400 }
    },
    {
      id: "jurnal-klasik",
      name: "Jurnal Klasik",
      icon: ICONS["2"],
      gf: "Lora:wght@600;700&family=Source+Sans+3:wght@400;600",
      h1: { font: "Lora", scale: 1, weight: 700 },
      sub: { font: "Lora", scale: 1, weight: 600 },
      body: { font: "Source Sans 3", scale: 1, weight: 400 },
      accent: { font: "Lora", scale: 1, weight: 400 }
    },
    {
      id: "editorial-elegan",
      name: "Editorial Elegan",
      icon: ICONS["3"],
      gf: "Playfair+Display:wght@600;700&family=Lato:wght@400;700",
      h1: { font: "Playfair Display", scale: 1, weight: 700 },
      sub: { font: "Playfair Display", scale: 1, weight: 600 },
      body: { font: "Lato", scale: 1, weight: 400 },
      accent: { font: "Lora", scale: 1, weight: 400 }
    },
    {
      id: "mode-buku",
      name: "Mode Buku",
      icon: ICONS["4"],
      gf: "Merriweather:wght@400;700",
      h1: { font: "Merriweather", scale: 0.96, weight: 700 },
      sub: { font: "Merriweather", scale: 0.96, weight: 700 },
      body: { font: "Merriweather", scale: 0.94, weight: 400 },
      accent: { font: "Lora", scale: 1, weight: 400 }
    },
    {
      id: "akademik-kritis",
      name: "Akademik & Kritis",
      icon: ICONS["5"],
      gf: "Libre+Baskerville:wght@400;700&family=PT+Sans:wght@400;700",
      h1: { font: "Libre Baskerville", scale: 0.96, weight: 700 },
      sub: { font: "Libre Baskerville", scale: 0.96, weight: 700 },
      body: { font: "PT Sans", scale: 1, weight: 400 },
      accent: { font: "Lora", scale: 1, weight: 400 }
    },
    {
      id: "ramah-santai",
      name: "Ramah & Santai",
      icon: ICONS["6"],
      gf: "Quicksand:wght@600;700&family=Nunito+Sans:wght@400;600",
      h1: { font: "Quicksand", scale: 1, weight: 700 },
      sub: { font: "Quicksand", scale: 1, weight: 600 },
      body: { font: "Nunito Sans", scale: 1, weight: 400 },
      accent: { font: "Lora", scale: 1, weight: 400 }
    },
    {
      id: "tegas-dinamis",
      name: "Tegas & Dinamis",
      icon: ICONS["7"],
      gf: "Montserrat:wght@600;700&family=Open+Sans:wght@400;600",
      h1: { font: "Montserrat", scale: 0.97, weight: 700 },
      sub: { font: "Montserrat", scale: 0.97, weight: 600 },
      body: { font: "Open Sans", scale: 1, weight: 400 },
      accent: { font: "Lora", scale: 1, weight: 400 }
    },
    {
      id: "retro-modern",
      name: "Retro Modern",
      icon: ICONS["8"],
      gf: "Space+Grotesk:wght@600;700&family=Work+Sans:wght@400;600",
      h1: { font: "Space Grotesk", scale: 1, weight: 700 },
      sub: { font: "Space Grotesk", scale: 1, weight: 600 },
      body: { font: "Work Sans", scale: 1, weight: 400 },
      accent: { font: "Lora", scale: 1, weight: 400 }
    },
    {
      id: "aksesibilitas",
      name: "Aksesibilitas",
      icon: ICONS["9"],
      gf: "Atkinson+Hyperlegible:wght@400;700",
      h1: { font: "Atkinson Hyperlegible", scale: 1, weight: 700 },
      sub: { font: "Atkinson Hyperlegible", scale: 1, weight: 700 },
      body: { font: "Atkinson Hyperlegible", scale: 1, weight: 400 },
      accent: { font: "Lora", scale: 1, weight: 400 }
    },
    {
      id: "arsip-teknis",
      name: "Arsip / Teknis",
      icon: ICONS["10"],
      gf: "Roboto+Slab:wght@600;700&family=IBM+Plex+Mono:wght@400;600",
      h1: { font: "Roboto Slab", scale: 1, weight: 700 },
      sub: { font: "Roboto Slab", scale: 1, weight: 600 },
      body: { font: "IBM Plex Mono", scale: 0.94, weight: 400 },
      accent: { font: "Lora", scale: 1, weight: 400 }
    }
  ];

  function loadGoogleFontOnDemand(preset) {
    if (!preset || !preset.gf) return;
    var linkId = "rm-gf-" + preset.id;
    if (document.getElementById(linkId)) return;
    var link = document.createElement("link");
    link.id = linkId;
    link.rel = "stylesheet";
    link.href = ["https://", "fonts.googleapis.com", "/css2?family=", preset.gf, "&display=swap"].join("");
    document.head.appendChild(link);
  }

  window.applyFontPreset = function (presetId) {
    var preset = window.rmFontPresets.find(function (p) { return p.id === presetId; }) || window.rmFontPresets[0];
    var html = document.documentElement;

    if (preset.id === "main") {
      html.removeAttribute("data-rm-font");
      html.style.removeProperty("--rm-font-h1");
      html.style.removeProperty("--rm-scale-h1");
      html.style.removeProperty("--rm-weight-h1");
      html.style.removeProperty("--rm-font-sub");
      html.style.removeProperty("--rm-scale-sub");
      html.style.removeProperty("--rm-weight-sub");
      html.style.removeProperty("--rm-font-body");
      html.style.removeProperty("--rm-scale-body");
      html.style.removeProperty("--rm-weight-body");
      html.style.removeProperty("--rm-font-accent");
      html.style.removeProperty("--rm-scale-accent");
      html.style.removeProperty("--rm-weight-accent");
    } else {
      loadGoogleFontOnDemand(preset);
      html.setAttribute("data-rm-font", preset.id);
      html.style.setProperty("--rm-font-h1", "'" + preset.h1.font + "', sans-serif");
      html.style.setProperty("--rm-scale-h1", preset.h1.scale);
      html.style.setProperty("--rm-weight-h1", preset.h1.weight);
      html.style.setProperty("--rm-font-sub", "'" + preset.sub.font + "', sans-serif");
      html.style.setProperty("--rm-scale-sub", preset.sub.scale);
      html.style.setProperty("--rm-weight-sub", preset.sub.weight);
      html.style.setProperty("--rm-font-body", "'" + preset.body.font + "', sans-serif");
      html.style.setProperty("--rm-scale-body", preset.body.scale);
      html.style.setProperty("--rm-weight-body", preset.body.weight);
      html.style.setProperty("--rm-font-accent", "'" + preset.accent.font + "', serif");
      html.style.setProperty("--rm-scale-accent", preset.accent.scale);
      html.style.setProperty("--rm-weight-accent", preset.accent.weight);
    }

    try {
      localStorage.setItem("rm_font_preset_id", preset.id);
    } catch (e) {}

    document.querySelectorAll(".radamerta-font-item").forEach(function (el) {
      el.classList.toggle("active-font", el.getAttribute("data-preset") === preset.id);
    });
  };
})();

/* =========================================================
   2. GOOGLE TRANSLATE & UI POPUP (KLONING @V2.3)
   ========================================================= */
function googleTranslateElementInit() {
  if (!window.google || !window.google.translate) return;
  new window.google.translate.TranslateElement(
    {
      pageLanguage: "id",
      includedLanguages: "id,en,ar,zh-CN,ja,ko,jw,su,bbc",
      autoDisplay: false
    },
    "google_translate_element"
  );
}

(function () {
  var gtSrc = ["https://", "translate.googleapis.com", "/translate_a/element.js?cb=googleTranslateElementInit"].join("");

  function ensureGoogleTranslateScript() {
    if (!document.querySelector('script[src*="translate_a/element.js"]')) {
      var s = document.createElement("script");
      s.src = gtSrc;
      s.async = true;
      document.head.appendChild(s);
    }
  }

  function getActiveLang() {
    var m = document.cookie.match(/(?:^|;\s*)googtrans=\/id\/([^;]+)/);
    return m ? m[1] : "id";
  }

  // Izinkan konten artikel & navigasi diterjemahkan, kecualikan brand/penulis
  function normalizeTranslateTargets() {
    document.documentElement.removeAttribute("translate");
    document.documentElement.classList.remove("notranslate");
    if (document.body) {
      document.body.removeAttribute("translate");
      document.body.classList.remove("notranslate");
    }
    document
      .querySelectorAll(
        "header,nav,#navbar-section,.navbar,.navbar-nav,.nav-item,.nav-link,.dropdown-menu,.dropdown-item,.navbar-btn,article,.post-body,.post-title,main,footer"
      )
      .forEach(function (el) {
        el.classList.remove("notranslate");
        el.removeAttribute("translate");
      });
    document
      .querySelectorAll(
        '.navbar-brand,.header-logo,.site-title,.author-name,.post-author,[itemprop="author"],.fn,.vcard,.comment-author,a[rel="author"]'
      )
      .forEach(function (el) {
        el.classList.add("notranslate");
        el.setAttribute("translate", "no");
      });
  }

  function initMenus() {
    normalizeTranslateTargets();

    var savedLang = getActiveLang();
    if (savedLang !== "id") {
      ensureGoogleTranslateScript();
      var tries = 0;
      var poll = setInterval(function () {
        tries++;
        var combo = document.querySelector(".goog-te-combo");
        if (combo && combo.options.length > 1) {
          clearInterval(poll);
          normalizeTranslateTargets();
          if (combo.value !== savedLang) {
            combo.value = savedLang;
            combo.dispatchEvent(new Event("change"));
          }
        }
        if (tries > 40) clearInterval(poll);
      }, 250);
    }

    // Terapkan preset font tersimpan
    var savedPreset = "main";
    try {
      savedPreset = localStorage.getItem("rm_font_preset_id") || "main";
    } catch (e) {}
    window.applyFontPreset(savedPreset);

    // Bangun Popup Pilih Font
    if (!document.getElementById("radamerta-font-menu")) {
      var fontMenu = document.createElement("div");
      fontMenu.id = "radamerta-font-menu";
      fontMenu.className = "notranslate";
      fontMenu.setAttribute("translate", "no");

      var fontHeader = document.createElement("div");
      fontHeader.className = "eduzaid-lang-header";
      fontHeader.textContent = "Pilih Gaya Huruf";
      fontMenu.appendChild(fontHeader);

      var fontList = document.createElement("div");
      fontList.className = "radamerta-font-list";

      window.rmFontPresets.forEach(function (preset) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "radamerta-font-item" + (savedPreset === preset.id ? " active-font" : "");
        btn.setAttribute("data-preset", preset.id);
        btn.innerHTML =
          '<span class="radamerta-font-icon">' +
          preset.icon +
          '</span><span class="radamerta-font-sep">|</span><span class="radamerta-font-label">' +
          preset.name +
          "</span>";
        btn.onclick = function (ev) {
          ev.preventDefault();
          ev.stopPropagation();
          fontMenu.classList.remove("show");
          window.applyFontPreset(preset.id);
        };
        fontList.appendChild(btn);
      });

      fontMenu.appendChild(fontList);
      document.body.appendChild(fontMenu);
    }

    // Bangun Popup Pilih Bahasa
    if (!document.getElementById("eduzaid-lang-menu")) {
      var flags = {
        id: '<svg viewBox="0 0 32 32"><rect width="32" height="16" fill="#CE1126"/><rect y="16" width="32" height="16" fill="#FFF"/></svg>',
        gb: '<svg viewBox="0 0 32 32"><rect width="32" height="32" fill="#012169"/><path d="M0,0L32,32M32,0L0,32" stroke="#FFF" stroke-width="5"/><path d="M0,0L32,32M32,0L0,32" stroke="#C8102E" stroke-width="3"/><path d="M16,0V32M0,16H32" stroke="#FFF" stroke-width="8"/><path d="M16,0V32M0,16H32" stroke="#C8102E" stroke-width="5"/></svg>',
        sa: '<svg viewBox="0 0 32 32"><rect width="32" height="32" fill="#006C35"/><path d="M8,13H24M11,17H21" stroke="#FFF" stroke-width="2" stroke-linecap="round"/><path d="M9,21H23" stroke="#FFF" stroke-width="1.5" stroke-linecap="round"/></svg>',
        cn: '<svg viewBox="0 0 32 32"><rect width="32" height="32" fill="#DE2910"/><polygon points="8,5 9.2,8.5 13,8.5 9.9,10.7 11.1,14.2 8,12 4.9,14.2 6.1,10.7 3,8.5 6.8,8.5" fill="#FFDE00"/><circle cx="15" cy="5" r="1" fill="#FFDE00"/><circle cx="17" cy="8" r="1" fill="#FFDE00"/><circle cx="17" cy="12" r="1" fill="#FFDE00"/><circle cx="15" cy="15" r="1" fill="#FFDE00"/></svg>',
        jp: '<svg viewBox="0 0 32 32"><rect width="32" height="32" fill="#FFF"/><circle cx="16" cy="16" r="7.5" fill="#BC002D"/></svg>',
        kr: '<svg viewBox="0 0 32 32"><rect width="32" height="32" fill="#FFF"/><circle cx="16" cy="16" r="7.5" fill="#CD2E3A"/><path d="M16,8.5A3.75,3.75 0 0,1 16,16A3.75,3.75 0 0,0 16,23.5A7.5,7.5 0 0,1 16,8.5Z" fill="#0047A0"/><path d="M6,8L10,5M22,5L26,8M6,24L10,27M22,27L26,24" stroke="#000" stroke-width="2"/></svg>'
      };

      var languages = [
        { c: "id", n: "Indonesia", g: flags.id },
        { c: "en", n: "English", g: flags.gb },
        { c: "ar", n: "العربية (Arab)", g: flags.sa },
        { c: "zh-CN", n: "中文 (Mandarin)", g: flags.cn },
        { c: "ja", n: "日本語 (Jepang)", g: flags.jp },
        { c: "ko", n: "한국어 (Korea)", g: flags.kr },
        { c: "jw", n: "Basa Jawa", g: flags.id },
        { c: "su", n: "Basa Sunda", g: flags.id },
        { c: "bbc", n: "Batak Toba", g: flags.id }
      ];

      var langMenu = document.createElement("div");
      langMenu.id = "eduzaid-lang-menu";
      langMenu.className = "notranslate";
      langMenu.setAttribute("translate", "no");

      var langHeader = document.createElement("div");
      langHeader.className = "eduzaid-lang-header";
      langHeader.textContent = "Pilih Bahasa";
      langMenu.appendChild(langHeader);

      var langList = document.createElement("div");
      langList.className = "eduzaid-lang-list";

      languages.forEach(function (item) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "eduzaid-lang-item" + (savedLang === item.c ? " active-lang" : "");
        btn.setAttribute("data-lang", item.c);
        btn.innerHTML =
          '<span class="eduzaid-lang-flag">' +
          item.g +
          '</span><span class="eduzaid-lang-sep">|</span><span class="eduzaid-lang-label">' +
          item.n +
          "</span>";

        btn.onclick = function (ev) {
          ev.preventDefault();
          ev.stopPropagation();
          langMenu.classList.remove("show");

          var host = location.hostname;
          var parts = host.split(".");
          var rootDomain = parts.length > 1 ? "." + parts.slice(-2).join(".") : host;

          if (item.c === "id") {
            document.cookie = "googtrans=;expires=Thu,01 Jan 1970 00:00:00 UTC;path=/;";
            document.cookie = "googtrans=;expires=Thu,01 Jan 1970 00:00:00 UTC;path=/;domain=" + host + ";";
            document.cookie = "googtrans=;expires=Thu,01 Jan 1970 00:00:00 UTC;path=/;domain=" + rootDomain + ";";
            location.reload();
            return;
          }

          document.cookie = "googtrans=/id/" + item.c + ";path=/;";
          document.cookie = "googtrans=/id/" + item.c + ";path=/;domain=" + host + ";";
          document.cookie = "googtrans=/id/" + item.c + ";path=/;domain=" + rootDomain + ";";
          normalizeTranslateTargets();

          document.querySelectorAll(".eduzaid-lang-item").forEach(function (el) {
            el.classList.toggle("active-lang", el.getAttribute("data-lang") === item.c);
          });

          ensureGoogleTranslateScript();
          var attempts = 0;
          var waitCombo = setInterval(function () {
            attempts++;
            var combo = document.querySelector(".goog-te-combo");
            if (combo && combo.options.length > 1) {
              clearInterval(waitCombo);
              combo.value = item.c;
              combo.dispatchEvent(new Event("change"));
            } else if (attempts > 30) {
              clearInterval(waitCombo);
              location.reload();
            }
          }, 200);
        };

        langList.appendChild(btn);
      });

      langMenu.appendChild(langList);
      document.body.appendChild(langMenu);
    }

    function positionPopup(btn, menu) {
      var rect = btn.getBoundingClientRect();
      var nav = document.getElementById("navfloat");
      var navRect = nav ? nav.getBoundingClientRect() : rect;
      var topRef = Math.max(navRect.top, rect.top);
      var bottom = window.innerHeight - topRef + 10;
      var width = 220;
      var left = rect.left + rect.width / 2 - width / 2;
      left = Math.max(12, Math.min(left, window.innerWidth - width - 12));
      menu.style.top = "auto";
      menu.style.right = "auto";
      menu.style.bottom = Math.max(12, bottom) + "px";
      menu.style.left = left + "px";
    }

    document.addEventListener(
      "click",
      function (e) {
        var fontBtn = e.target.closest("#ra-font-btn");
        var langBtn = e.target.closest("#ra-translate-btn");
        var fontMenu = document.getElementById("radamerta-font-menu");
        var langMenu = document.getElementById("eduzaid-lang-menu");

        if (fontBtn) {
          e.preventDefault();
          e.stopImmediatePropagation();
          if (langMenu) langMenu.classList.remove("show");
          if (fontMenu) {
            positionPopup(fontBtn, fontMenu);
            fontMenu.classList.toggle("show");
          }
          return;
        }
        if (langBtn) {
          e.preventDefault();
          e.stopImmediatePropagation();
          if (fontMenu) fontMenu.classList.remove("show");
          if (langMenu) {
            positionPopup(langBtn, langMenu);
            langMenu.classList.toggle("show");
          }
          return;
        }
        if (fontMenu && !fontMenu.contains(e.target)) fontMenu.classList.remove("show");
        if (langMenu && !langMenu.contains(e.target)) langMenu.classList.remove("show");
      },
      true
    );
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initMenus);
  } else {
    initMenus();
  }
  window.addEventListener("load", normalizeTranslateTargets);
})();

/* =========================================================
   3. FITUR UNDUH ARTIKEL PDF (ON-DEMAND + #rm-pdf-data)
   ========================================================= */
(function () {
  var HTML2PDF_CDN = [
    "https://",
    "cloudflare.com",
    "/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js"
  ].join("");

  function loadHtml2Pdf(callback) {
    if (window.html2pdf) {
      callback();
      return;
    }
    var existing = document.querySelector('script[src*="html2pdf"]');
    if (existing) {
      existing.addEventListener("load", callback);
      return;
    }
    var script = document.createElement("script");
    script.src = HTML2PDF_CDN;
    script.async = true;
    script.onload = callback;
    script.onerror = function () {
      alert("Gagal memuat modul PDF. Periksa koneksi internet Anda dan coba lagi.");
      resetPdfButton();
    };
    document.head.appendChild(script);
  }

  function resetPdfButton() {
    var btn = document.getElementById("btnDownloadPdf");
    if (!btn) return;
    btn.disabled = false;
    btn.innerHTML =
      '<svg class="svg-icon fs-3"><use xlink:href="#download"/></svg><span>Unduh PDF</span>';
  }

  function getText(id, fallback) {
    var el = document.getElementById(id);
    return el && el.textContent.trim() ? el.textContent.trim() : (fallback || "");
  }

  function getHtml(id) {
    var el = document.getElementById(id);
    return el ? el.innerHTML.trim() : "";
  }

  function getUiLabel(key, fallback) {
    var el = document.querySelector('#rm-data-ui [data-key="' + key + '"]');
    return el && el.textContent.trim() ? el.textContent.trim() : fallback;
  }

  function sanitizeFilename(title) {
    return (
      (title || "artikel-radamerta")
        .toLowerCase()
        .replace(/[^a-z0-9\s-]/g, "")
        .trim()
        .replace(/\s+/g, "-")
        .substring(0, 75) + ".pdf"
    );
  }

  window.generateRadamertaPDF = function () {
    var btn = document.getElementById("btnDownloadPdf");
    if (btn) {
      btn.disabled = true;
      btn.innerHTML = "<span>Menyiapkan PDF...</span>";
    }

    loadHtml2Pdf(function () {
      var contentEl = document.querySelector("#article-content, .post-body");
      var headlineSection = document.getElementById("article-headline");

      if (!contentEl) {
        alert("Konten artikel tidak ditemukan.");
        resetPdfButton();
        return;
      }

      var siteName = getText("rm-data-sitename", "RADAMERTA.ID");
      var tagline = getText("rm-data-tagline", "");
      var titleText = getText(
        "rm-data-posttitle",
        (document.querySelector("#main-heading, h1") || {}).textContent || document.title
      );
      var descText = getText(
        "rm-data-subtitle",
        (document.querySelector("#article-headline p") || {}).textContent || ""
      );
      var authorText = getText("rm-data-author", "Admin");
      var dateText = getText("rm-data-date", "");
      var labelsText = getText("rm-data-labels", "-");
      var disclaimerHtml = getHtml("rm-data-disclaimer");
      var contributorHtml = getHtml("rm-data-contributor");
      var heroUrl = headlineSection ? headlineSection.getAttribute("data-bg") : "";

      // Kloning isi artikel & bersihkan elemen pengganggu
      var clonedBody = contentEl.cloneNode(true);
      clonedBody
        .querySelectorAll(
          "script, style, ins, iframe, .adsbygoogle, #table-of-contents, .toc-container, #article-share, #article-topics, .rm-pdf-save-bar, #rm-pdf-data, button, .btn"
        )
        .forEach(function (el) {
          el.remove();
        });

      clonedBody.querySelectorAll("img").forEach(function (img) {
        var lazySrc = img.getAttribute("data-src") || img.getAttribute("data-original");
        if (lazySrc) img.setAttribute("src", lazySrc);
        img.removeAttribute("loading");
      });

      // Rakit struktur dokumen PDF
      var container = document.createElement("div");
      container.className = "rm-pdf-wrapper notranslate";

      var activePresetId = null;
      try {
        activePresetId = localStorage.getItem("rm_font_preset_id");
      } catch (e) {}
      if (activePresetId && window.rmFontPresets) {
        var preset = window.rmFontPresets.find(function (p) {
          return p.id === activePresetId;
        });
        if (preset && preset.body && preset.body.font) {
          container.style.setProperty("font-family", "'" + preset.body.font + "', sans-serif", "important");
        }
      }

      var headerHtml = [
        '<div class="rm-pdf-header">',
        "  <div>",
        '    <div class="rm-pdf-brand">' + siteName + "</div>",
        tagline ? '    <div class="rm-pdf-tagline">' + tagline + "</div>" : "",
        "  </div>",
        '  <span class="rm-pdf-badge">ARSIP ARTIKEL PDF</span>',
        "</div>",
        '<h1 class="rm-pdf-title">' + titleText + "</h1>",
        descText ? '<p class="rm-pdf-desc">' + descText + "</p>" : "",
        heroUrl ? '<img class="rm-pdf-hero" crossorigin="anonymous" src="' + heroUrl + '"/>' : ""
      ].join("\n");

      container.innerHTML = headerHtml;

      var bodyWrap = document.createElement("div");
      bodyWrap.className = "rm-pdf-body";
      bodyWrap.appendChild(clonedBody);
      container.appendChild(bodyWrap);

      // Bagian Tentang Kami & Informasi Dokumen (#rm-pdf-data)
      var infoBox = document.createElement("div");
      infoBox.className = "rm-pdf-info-box";
      infoBox.innerHTML = [
        '<div class="rm-pdf-info-heading">' + getUiLabel("aboutHeading", "Tentang Kami & Informasi Dokumen") + "</div>",
        '<table class="rm-pdf-meta-table">',
        '  <tr><td class="rm-pdf-meta-key">' + getUiLabel("lblTitle", "Judul Artikel") + '</td><td class="rm-pdf-meta-val">' + titleText + "</td></tr>",
        descText ? '  <tr><td class="rm-pdf-meta-key">' + getUiLabel("lblSubtitle", "Sub Judul / Ringkasan") + '</td><td class="rm-pdf-meta-val">' + descText + "</td></tr>" : "",
        '  <tr><td class="rm-pdf-meta-key">' + getUiLabel("lblAuthor", "Nama Penulis") + '</td><td class="rm-pdf-meta-val">' + authorText + "</td></tr>",
        dateText ? '  <tr><td class="rm-pdf-meta-key">' + getUiLabel("lblDate", "Tanggal Posting") + '</td><td class="rm-pdf-meta-val">' + dateText + "</td></tr>" : "",
        '  <tr><td class="rm-pdf-meta-key">' + getUiLabel("lblLabels", "Label / Tag") + '</td><td class="rm-pdf-meta-val">' + labelsText + "</td></tr>",
        '  <tr><td class="rm-pdf-meta-key">' + getUiLabel("lblUrl", "Tautan Artikel (URL)") + '</td><td class="rm-pdf-meta-val">' + window.location.href + "</td></tr>",
        "</table>",
        disclaimerHtml ? '<div class="rm-pdf-notice rm-pdf-disclaimer">' + disclaimerHtml + "</div>" : "",
        contributorHtml ? '<div class="rm-pdf-notice rm-pdf-contributor">' + contributorHtml + "</div>" : ""
      ].join("\n");
      container.appendChild(infoBox);

      var opt = {
        margin: [10, 10, 12, 10],
        filename: sanitizeFilename(titleText),
        image: { type: "jpeg", quality: 0.95 },
        html2canvas: {
          scale: 2,
          useCORS: true,
          letterRendering: true,
          scrollY: 0
        },
        jsPDF: { unit: "mm", format: "a4", orientation: "portrait" },
        pagebreak: { mode: ["avoid-all", "css", "legacy"] }
      };

      window
        .html2pdf()
        .set(opt)
        .from(container)
        .save()
        .then(function () {
          resetPdfButton();
        })
        .catch(function () {
          resetPdfButton();
        });
    });
  };

  document.addEventListener("click", function (e) {
    var pdfBtn = e.target.closest("#btnDownloadPdf");
    if (pdfBtn) {
      e.preventDefault();
      window.generateRadamertaPDF();
    }
  });
})();
