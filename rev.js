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
   3. FITUR UNDUH ARTIKEL PDF (SINKRON FONT PRESET + HALAMAN)
   ========================================================= */
function generateRadamertaPDF() {
  const btn = document.getElementById("btnDownloadPdf");
  if (!btn) return;
  const originalHtml = btn.innerHTML;
  btn.innerHTML = '<span style="font-size:12px;font-weight:700;">Menyiapkan PDF...</span>';
  btn.disabled = true;

  const getActiveLang = () => {
    const cookieMatch = document.cookie.match(/googtrans=\/[a-zA-Z-]+\/([a-zA-Z-]+)/);
    if (cookieMatch && cookieMatch[1]) return cookieMatch[1].toLowerCase();
    return (document.documentElement.lang || "id").toLowerCase();
  };

  const activeLang = getActiveLang();
  const uiDict = {
    en: {
      aboutHeading: "About Us & Document Information",
      lblTitle: "Article Title",
      lblSubtitle: "Subtitle / Summary",
      lblAuthor: "Author Name",
      lblDate: "Published Date",
      lblLabels: "Labels / Tags",
      lblUrl: "Article Link (URL)",
      pageText: "Page",
      ofText: "of",
      disclaimer:
        "<strong>Information Validation & Accuracy Notice:</strong> Readers are advised not to immediately take all information in this article at face value, but rather to validate, verify, and cross-check from various reliable sources for depth and accuracy of information (except for established basic educational materials).",
      contributor:
        '<strong>Collaboration & Writer Contributors:</strong> Have an interesting idea or want to submit your writing? Send your manuscript to <a href="mailto:radamerta89@gmail.com">radamerta89@gmail.com</a>. Read the complete guidelines, article acceptance terms, and fee/royalty details per article type at <a href="https://radamerta.id">https://radamerta.id</a>.'
    },
    ar: {
      aboutHeading: "معلومات عنا وبيانات المستند",
      lblTitle: "عنوان المقال",
      lblSubtitle: "العنوان الفرعي / الملخص",
      lblAuthor: "اسم الكاتب",
      lblDate: "تاريخ النشر",
      lblLabels: "التصنيفات / الوسوم",
      lblUrl: "رابط المقال (URL)",
      pageText: "صفحة",
      ofText: "من",
      disclaimer:
        "<strong>ملاحظة التحقق ودقة المعلومات:</strong> يُنصح القراء بعدم تصديق جميع المعلومات الواردة في هذا المقال بشكل مطلق، بل التحقق منها ومراجعتها من مصادر موثوقة مختلفة لضمان عمق المعلومات ودقتها (باستثناء المواد التعليمية الأساسية الثابتة).",
      contributor:
        '<strong>التعاون والمساهمون في الكتابة:</strong> هل لديك فكرة مثيرة للاهتمام أو ترغب في إرسال مقالك؟ أرسل مسودتك إلى البريد الإلكتروني <a href="mailto:radamerta89@gmail.com">radamerta89@gmail.com</a>. اقرأ الدليل الكامل وشروط قبول المقالات وتفاصيل المكافآت لكل نوع من المقالات عبر <a href="https://radamerta.id">https://radamerta.id</a>.'
    },
    ko: {
      aboutHeading: "소개 및 문서 정보",
      lblTitle: "게시물 제목",
      lblSubtitle: "부제목 / 요약",
      lblAuthor: "작성자 이름",
      lblDate: "게시일",
      lblLabels: "라벨 / 태그",
      lblUrl: "게시물 링크 (URL)",
      pageText: "페이지",
      ofText: "/",
      disclaimer:
        "<strong>정보 검증 및 정확성 안내:</strong> 독자 여러분께서는 본 게시물의 모든 정보를 무조건적으로 신뢰하기보다, 정보의 깊이와 정확성을 위해 다양한 신뢰할 수 있는 출처를 통해 교차 검증하실 것을 권장합니다 (이미 검증된 기초 교육 자료 제외).",
      contributor:
        '<strong>협업 및 기고 작가 안내:</strong> 흥미로운 아이디어가 있거나 글을 기고하고 싶으신가요? <a href="mailto:radamerta89@gmail.com">radamerta89@gmail.com</a>으로 원고를 보내주세요. 전체 가이드라인, 원고 채택 기준 및 유형별 원고료 상세 안내는 <a href="https://radamerta.id">https://radamerta.id</a>에서 확인하실 수 있습니다.'
    },
    ja: {
      aboutHeading: "当サイトについて・ドキュメント情報",
      lblTitle: "記事タイトル",
      lblSubtitle: "サブタイトル / 概要",
      lblAuthor: "著者名",
      lblDate: "公開日",
      lblLabels: "ラベル / タグ",
      lblUrl: "記事URL",
      pageText: "ページ",
      ofText: "/",
      disclaimer:
        "<strong>情報の検証と正確性に関するご注意：</strong>本記事のすべての情報を鵜呑みにせず、情報の深さと正確性を確保するために、信頼できる複数の情報源から事実確認（クロスチェック）を行うことをお勧めします（確立された基礎教育資料を除く）。",
      contributor:
        '<strong>コラボレーション・寄稿ライター募集：</strong>魅力的なアイデアや記事の投稿をご希望ですか？<a href="mailto:radamerta89@gmail.com">radamerta89@gmail.com</a>まで原稿をお送りください。ガイドライン、採用基準、記事の種類ごとの報酬詳細は <a href="https://radamerta.id">https://radamerta.id</a> をご覧ください。'
    },
    "zh-cn": {
      aboutHeading: "关于我们与文档信息",
      lblTitle: "文章标题",
      lblSubtitle: "副标题 / 摘要",
      lblAuthor: "作者姓名",
      lblDate: "发布日期",
      lblLabels: "标签 / 关键词",
      lblUrl: "文章链接 (URL)",
      pageText: "第",
      ofText: "页 / 共",
      disclaimer:
        "<strong>信息验证与准确性提示：</strong>建议读者不要盲目轻信本文中的所有信息，而应通过多种可靠来源进行核实与交叉验证，以确保信息的深度与准确性（已公认的基础教育资料除外）。",
      contributor:
        '<strong>合作与撰稿人招募：</strong>有精彩的创意或想投稿您的文章吗？请将稿件发送至邮箱 <a href="mailto:radamerta89@gmail.com">radamerta89@gmail.com</a>。有关完整投稿指南、录用标准及各类文章稿酬明细，请访问 <a href="https://radamerta.id">https://radamerta.id</a>。'
    }
  };

  const langBase = activeLang.split("-")[0];
  const dict = uiDict[activeLang] || uiDict[langBase] || null;

  const getTxt = (id, fallback = "") => {
    const el = document.getElementById(id);
    return el && el.innerText.trim() ? el.innerText.trim() : fallback;
  };

  const getUi = (key, fallbackId) => {
    const el = document.querySelector(`#rm-data-ui [data-key="${key}"]`);
    const domText = el && el.innerText.trim() ? el.innerText.trim() : fallbackId;
    if (activeLang !== "id" && domText === fallbackId && dict && dict[key]) {
      return dict[key];
    }
    return domText;
  };

  const siteName = getTxt("rm-data-sitename", "RADAMERTA");
  const siteUrl = window.location.origin;
  const postUrl = window.location.href;
  const footerTaglineEl = document.querySelector("#HTML0019 p.fst-italic");
  const tagline = footerTaglineEl
    ? footerTaglineEl.innerText.trim()
    : getTxt("rm-data-tagline", "Digital Space for Learning & Sharing");

  const headerLogoEl = document.querySelector("#header-section img.navbar-img, #header-section img");
  let logoUrl = "";
  if (headerLogoEl) {
    logoUrl = headerLogoEl.getAttribute("data-src") || headerLogoEl.src || "";
  }

  let siteDescHtml = "";
  const footerWidgetEl = document.querySelector("#HTML0019");
  if (footerWidgetEl) {
    const clonedFooter = footerWidgetEl.cloneNode(true);
    clonedFooter.querySelectorAll("h2, p.fst-italic").forEach((el) => el.remove());
    siteDescHtml = clonedFooter.innerText.trim();
  }
  if (!siteDescHtml) {
    siteDescHtml =
      "Ruang digital terbuka untuk belajar, bertumbuh, dan berbagi gagasan seputar edukasi, teknologi, kreativitas, serta koleksi produk digital praktis.";
  }

  const titleEl = document.getElementById("main-heading") || document.querySelector("h1");
  const postTitle = titleEl ? titleEl.innerText.trim() : getTxt("rm-data-posttitle", document.title);

  const headlineSubEl = document.querySelector("#article-headline p");
  const metaDescTag = document.querySelector('meta[name="description"]');
  let subTitle = headlineSubEl ? headlineSubEl.innerText.trim() : getTxt("rm-data-subtitle", "");
  if (!subTitle && metaDescTag) {
    subTitle = metaDescTag.getAttribute("content") || "-";
  }
  if (!subTitle) subTitle = "-";

  const authorName = getTxt("rm-data-author", "Radamerta");
  const postDate = getTxt("rm-data-date", "-");
  const postLabels = getTxt("rm-data-labels", "-");

  // Tanggal cetak saat ini untuk header PDF
  const printDate = new Date().toLocaleDateString("id-ID", {
    day: "2-digit",
    month: "long",
    year: "numeric"
  });

  const disclaimerEl = document.getElementById("rm-data-disclaimer");
  const domDisclaimer = disclaimerEl ? disclaimerEl.innerHTML : "";
  const isDisclaimerTranslated = domDisclaimer && !domDisclaimer.includes("Pembaca disarankan untuk tidak serta-merta");
  const disclaimerHtml =
    activeLang !== "id" && !isDisclaimerTranslated && dict
      ? dict.disclaimer
      : domDisclaimer ||
        "<strong>Catatan Validasi &amp; Akurasi Informasi:</strong> Pembaca disarankan untuk tetap melakukan validasi, verifikasi, dan kroscek dari berbagai sumber terpercaya.";

  const contributorEl = document.getElementById("rm-data-contributor");
  const domContributor = contributorEl ? contributorEl.innerHTML : "";
  const isContributorTranslated = domContributor && !domContributor.includes("Punya ide menarik atau ingin mengirimkan");
  const contributorHtml =
    activeLang !== "id" && !isContributorTranslated && dict
      ? dict.contributor
      : domContributor ||
        '<strong>Kolaborasi &amp; Kontributor Penulis:</strong> Kirimkan naskah ke email <a href="mailto:radamerta89@gmail.com">radamerta89@gmail.com</a>.';

  const aboutHeading = getUi("aboutHeading", "Tentang Kami & Informasi Dokumen");
  const lblTitle = getUi("lblTitle", "Judul Artikel");
  const lblSubtitle = getUi("lblSubtitle", "Sub Judul / Ringkasan");
  const lblAuthor = getUi("lblAuthor", "Nama Penulis");
  const lblDate = getUi("lblDate", "Tanggal Posting");
  const lblLabels = getUi("lblLabels", "Label / Tag");
  const lblUrl = getUi("lblUrl", "Tautan Artikel (URL)");
  const pageWord = dict ? dict.pageText : "Halaman";
  const ofWord = dict ? dict.ofText : "dari";

  const bodyEl = document.getElementById("article-content");
  if (!bodyEl) {
    alert("Konten artikel tidak ditemukan.");
    btn.innerHTML = originalHtml;
    btn.disabled = false;
    return;
  }

  // Kloning & bersihkan elemen non-artikel (termasuk kotak Daftar Isi / TOC)
  const clonedBody = bodyEl.cloneNode(true);
  clonedBody
    .querySelectorAll(".post-info, script, style, ins, .adsbygoogle, iframe, details, .toc, #table-of-contents, .toc-wrap")
    .forEach((el) => el.remove());

  clonedBody.querySelectorAll("img").forEach((img) => {
    if (img.dataset && img.dataset.src) {
      img.src = img.dataset.src;
    }
    img.removeAttribute("loading");
    img.classList.remove("lazy", "lazy-optim", "lazy-fade");
  });

  const logoHtml = logoUrl
    ? `<img class="end-logo" src="${logoUrl}" alt="Logo ${siteName}"/>`
    : `<div class="end-logo-fallback">${siteName.charAt(0)}</div>`;

  // Sinkronkan preset font aktif
  const activePresetId = localStorage.getItem("rm_font_preset_id") || "main";
  const fp = (window.rmFontPresets || []).find((item) => item.id === activePresetId) || {
    h1: { font: "Plus Jakarta Sans", scale: 1, weight: 700 },
    sub: { font: "Plus Jakarta Sans", scale: 1, weight: 700 },
    body: { font: "Inter", scale: 1, weight: 400 },
    accent: { font: "Lora", scale: 1, weight: 400 }
  };

  const uniqueFonts = [...new Set([fp.h1.font, fp.sub.font, fp.body.font, fp.accent.font])]
    .map((f) => encodeURIComponent(f).replace(/%20/g, "+") + ":ital,wght@0,400;0,600;0,700;1,400")
    .join("&family=");
   const pdfFontLink = `<link href="https://fonts.googleapis.com/css2?family=${uniqueFonts}&display=swap" rel="stylesheet">`;
  const dirAttr = activeLang === "ar" ? 'dir="rtl"' : 'dir="ltr"';

   const pdfHtml = `<!DOCTYPE html>
<html lang="${activeLang}" ${dirAttr}>
<head>
<meta charset="UTF-8">
<title>${postTitle} - ${siteName}</title>
${pdfFontLink}
<style>
  @page {
    size: A4;
    margin: 18mm 16mm 20mm 16mm;
    @top-left {
      content: "${siteName.toUpperCase()}";
      font-family: '${fp.sub.font}', sans-serif;
      font-size: 8pt;
      font-weight: 700;
      color: #64748b;
    }
    @top-right {
      content: "${printDate}";
      font-family: '${fp.body.font}', sans-serif;
      font-size: 8pt;
      color: #64748b;
    }
    @bottom-left {
      content: "${siteUrl}";
      font-family: '${fp.body.font}', sans-serif;
      font-size: 8pt;
      color: #64748b;
    }
    @bottom-right {
      content: "${pageWord} " counter(page) " ${ofWord} " counter(pages);
      font-family: '${fp.sub.font}', sans-serif;
      font-size: 8pt;
      font-weight: 600;
      color: #0A2540;
    }
  }
  @page :first {
    @top-left { content: none; }
    @top-right { content: none; }
  }
  * { box-sizing: border-box; -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
  body {
    font-family: '${fp.body.font}', sans-serif;
    color: #1e293b;
    line-height: 1.7;
    font-size: calc(14px * ${fp.body.scale});
    font-weight: ${fp.body.weight};
    margin: 0;
    padding: 0;
  }
  .pdf-header {
    background-color: #0A2540;
    color: #ffffff;
    padding: 20px 24px;
    border-radius: 8px;
    border-bottom: 5px solid #F5C518;
    margin-bottom: 20px;
  }
  .pdf-top-bar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-bottom: 1px solid rgba(255,255,255,0.18);
    padding-bottom: 10px;
    margin-bottom: 12px;
    font-size: 9pt;
  }
  .pdf-brand { font-weight: 700; color: #F5C518; letter-spacing: 0.5px; font-size: 11.5pt; }
  .pdf-top-meta { color: #cbd5e1; font-size: 8.8pt; text-align: right; }
  .pdf-title {
    font-family: '${fp.h1.font}', sans-serif;
    margin: 0 0 6px 0;
    font-size: calc(24px * ${fp.h1.scale});
    font-weight: ${fp.h1.weight};
    line-height: 1.3;
    color: #ffffff;
  }
  .pdf-subtitle {
    font-family: '${fp.sub.font}', sans-serif;
    margin: 0;
    font-size: calc(14.5px * ${fp.sub.scale});
    color: #93c5fd;
  }
  .pdf-content { text-align: justify; }
  .pdf-content h2, .pdf-content h3, .pdf-content h4 {
    font-family: '${fp.sub.font}', sans-serif;
    color: #0A2540;
    border-left: 4px solid #D98A1C;
    padding-left: 10px;
    margin-top: 20px;
    margin-bottom: 8px;
    break-after: avoid;
  }
  .pdf-content h2 { font-size: calc(19.5px * ${fp.sub.scale}); font-weight: ${fp.sub.weight}; }
  .pdf-content h3 { font-size: calc(16.5px * ${fp.sub.scale}); font-weight: ${fp.sub.weight}; }
  .pdf-content h4 { font-size: calc(15px * ${fp.sub.scale}); font-weight: ${fp.sub.weight}; }
  .pdf-content p, .pdf-content li, .pdf-content div, .pdf-content span {
    font-family: '${fp.body.font}', sans-serif !important;
    font-size: calc(13.5px * ${fp.body.scale});
    font-weight: ${fp.body.weight};
  }
  .pdf-content p { margin-top: 0; margin-bottom: 11px; }
  .pdf-content a { color: #2B8CEE; text-decoration: underline; word-break: break-word; }
  .pdf-content img {
    max-width: 100%;
    height: auto;
    border-radius: 6px;
    border: 1px solid #e2e8f0;
    margin: 12px auto;
    display: block;
    break-inside: avoid;
  }
  .pdf-content table { width: 100%; border-collapse: collapse; margin: 14px 0; font-size: 9.5pt; break-inside: avoid; }
  .pdf-content th {
    font-family: '${fp.sub.font}', sans-serif;
    font-weight: ${fp.sub.weight};
    background-color: #0A2540;
    color: #ffffff;
    padding: 8px;
    border: 1px solid #0A2540;
  }
  .pdf-content td { padding: 8px; border: 1px solid #cbd5e1; }
  .pdf-content blockquote {
    font-family: '${fp.accent.font}', serif;
    font-size: calc(14.5px * ${fp.accent.scale});
    font-weight: ${fp.accent.weight};
    background: #f8fafc;
    border-left: 4px solid #2B8CEE;
    margin: 14px 0;
    padding: 10px 14px;
    font-style: italic;
    color: #334155;
    break-inside: avoid;
  }
  .pdf-last-page { page-break-before: always; break-before: page; padding-top: 4px; }
  .brand-hero {
    background-color: #0A2540;
    color: #ffffff;
    padding: 20px 24px;
    border-radius: 8px;
    border-bottom: 5px solid #F5C518;
    margin-bottom: 18px;
  }
  .brand-hero-title { margin: 0 0 2px 0; font-size: 18pt; font-weight: 700; color: #F5C518; }
  .brand-hero-tagline {
    margin: 0 0 14px 0;
    font-size: 9.5pt;
    font-style: italic;
    color: #93c5fd;
    border-bottom: 1px solid rgba(255,255,255,0.18);
    padding-bottom: 10px;
  }
  .logo-desc-table { width: 100%; border-collapse: collapse; }
  .logo-desc-table td.logo-cell { width: 88px; vertical-align: middle; padding-right: 16px; }
  .end-logo {
    width: 76px;
    height: 76px;
    object-fit: contain;
    background: #ffffff;
    border-radius: 8px;
    padding: 6px;
    border: 2px solid #F5C518;
    display: block;
  }
  .end-logo-fallback {
    width: 76px;
    height: 76px;
    background: #ffffff;
    color: #0A2540;
    font-size: 28pt;
    font-weight: bold;
    border-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    border: 2px solid #F5C518;
  }
  .logo-desc-table td.desc-cell {
    vertical-align: middle;
    color: #f1f5f9;
    font-size: 9.5pt;
    line-height: 1.55;
    text-align: justify;
  }
  .section-heading {
    color: #0A2540;
    font-size: 12pt;
    font-weight: 700;
    border-left: 4px solid #D98A1C;
    padding-left: 10px;
    margin: 18px 0 10px 0;
  }
  .meta-grid { width: 100%; border-collapse: collapse; margin-bottom: 18px; font-size: 9.2pt; }
  .meta-grid td {
    width: 50%;
    border: 1px solid #cbd5e1;
    padding: 10px 12px;
    vertical-align: top;
    background-color: #f8fafc;
  }
  .meta-label {
    font-size: 8pt;
    font-weight: 700;
    text-transform: uppercase;
    color: #64748b;
    margin-bottom: 3px;
    letter-spacing: 0.4px;
  }
  .meta-value { color: #0f172a; font-weight: 500; word-break: break-word; line-height: 1.4; }
  .meta-value a { color: #2B8CEE; text-decoration: underline; }
  .notice-box {
    background-color: #fffbeb;
    border: 1px solid #fde68a;
    border-left: 4px solid #D98A1C;
    border-radius: 6px;
    padding: 12px 15px;
    margin-bottom: 14px;
    font-size: 9pt;
    color: #334155;
    text-align: justify;
    line-height: 1.55;
  }
  .notice-box strong { color: #92400e; }
  .contrib-box {
    background-color: #f0f9ff;
    border: 1px solid #bae6fd;
    border-left: 4px solid #2B8CEE;
    border-radius: 6px;
    padding: 12px 15px;
    font-size: 9pt;
    color: #334155;
    text-align: justify;
    line-height: 1.55;
  }
  .contrib-box strong { color: #0A2540; }
  .contrib-box a { color: #0284c7; font-weight: 600; text-decoration: underline; }
</style>
</head>
<body>
  <div class="pdf-header">
    <div class="pdf-top-bar">
      <span class="pdf-brand">${siteName}</span>
      <span class="pdf-top-meta">${printDate} &bull; ${siteUrl}</span>
    </div>
    <h1 class="pdf-title">${postTitle}</h1>
    <p class="pdf-subtitle">${subTitle}</p>
  </div>
  <div class="pdf-content">${clonedBody.innerHTML}</div>
  <div class="pdf-last-page">
    <div class="brand-hero">
      <h2 class="brand-hero-title">${siteName}</h2>
      <p class="brand-hero-tagline">${tagline}</p>
      <table class="logo-desc-table">
        <tr>
          <td class="logo-cell">${logoHtml}</td>
          <td class="desc-cell">${siteDescHtml}</td>
        </tr>
      </table>
    </div>
    <div class="section-heading">${aboutHeading}</div>
    <table class="meta-grid">
      <tr>
        <td>
          <div class="meta-label">${lblTitle}</div>
          <div class="meta-value">${postTitle}</div>
        </td>
        <td>
          <div class="meta-label">${lblSubtitle}</div>
          <div class="meta-value">${subTitle}</div>
        </td>
      </tr>
      <tr>
        <td>
          <div class="meta-label">${lblAuthor}</div>
          <div class="meta-value">${authorName}</div>
        </td>
        <td>
          <div class="meta-label">${lblDate}</div>
          <div class="meta-value">${postDate}</div>
        </td>
      </tr>
      <tr>
        <td>
          <div class="meta-label">${lblLabels}</div>
          <div class="meta-value">${postLabels}</div>
        </td>
        <td>
          <div class="meta-label">${lblUrl}</div>
          <div class="meta-value"><a href="${postUrl}">${postUrl}</a></div>
        </td>
      </tr>
    </table>
    <div class="notice-box">${disclaimerHtml}</div>
    <div class="contrib-box">${contributorHtml}</div>
  </div>
</body>
</html>`;

  const oldFrame = document.getElementById("rmPrintFrame");
  if (oldFrame) oldFrame.remove();

  const iframe = document.createElement("iframe");
  iframe.id = "rmPrintFrame";
  iframe.style.cssText = "position:fixed;right:0;bottom:0;width:0;height:0;border:0;";
  document.body.appendChild(iframe);

  const frameDoc = iframe.contentWindow.document;
  frameDoc.open();
  frameDoc.write(pdfHtml);
  frameDoc.close();

  const w = iframe.contentWindow;
  const printNow = () => {
    w.focus();
    w.print();
    btn.innerHTML = originalHtml;
    btn.disabled = false;
  };

  if (w.document && w.document.fonts && w.document.fonts.ready) {
    w.document.fonts.ready.then(() => setTimeout(printNow, 450));
  } else {
    setTimeout(printNow, 1300);
  }
}

document.addEventListener("click", function (e) {
  const pdfBtn = e.target.closest("#btnDownloadPdf");
  if (pdfBtn) {
    e.preventDefault();
    generateRadamertaPDF();
  }
});

/* =========================================================
   4. AUTO-CLOSE MENU MOBILE, BACK-TO-TOP & DARK/LIGHT MODE
   ========================================================= */
(function () {
  // A. Tutup Otomatis Menu Mobile saat Klik di Luar Area Menu
  document.addEventListener("click", function (e) {
    var navCollapse = document.getElementById("navbar-section");
    if (navCollapse && navCollapse.classList.contains("show")) {
      var clickedInsideNav = navCollapse.contains(e.target);
      var clickedToggler = e.target.closest('[data-bs-target="#navbar-section"], .i-menu');
      if (!clickedInsideNav && !clickedToggler) {
        if (window.bootstrap && window.bootstrap.Collapse) {
          window.bootstrap.Collapse.getOrCreateInstance(navCollapse, { toggle: false }).hide();
        } else {
          navCollapse.classList.remove("show");
        }
      }
    }

    // B. Klik Tombol Back-to-Top (#bttBtn)
    var bttClick = e.target.closest("#bttBtn");
    if (bttClick) {
      e.preventDefault();
      e.stopImmediatePropagation();
      window.scrollTo({ top: 0, behavior: "smooth" });
      document.documentElement.scrollTo({ top: 0, behavior: "smooth" });
      document.body.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    // C. Klik Tombol Dark / Light Mode (.i-darkmode)
    var dmClick = e.target.closest(".i-darkmode");
    if (dmClick) {
      e.preventDefault();
      e.stopImmediatePropagation();
      var htmlEl = document.documentElement;
      var currentTheme = htmlEl.getAttribute("data-bs-theme") || "light";
      var nextTheme = currentTheme === "dark" ? "light" : "dark";
      htmlEl.setAttribute("data-bs-theme", nextTheme);
      try {
        localStorage.setItem("themez", nextTheme);
      } catch (err) {}
    }
  }, true);

  // D. Tampilkan / Sembunyikan Ikon BTT saat Scroll
  function initBttScroll() {
    var bttBtn = document.getElementById("bttBtn");
    if (!bttBtn) return;

    function toggleBtt() {
      var scrollPos = window.scrollY || document.documentElement.scrollTop || document.body.scrollTop || 0;
      if (scrollPos > 260) {
        bttBtn.classList.add("show");
      } else {
        bttBtn.classList.remove("show");
      }
    }

    window.addEventListener("scroll", toggleBtt, { passive: true });
    toggleBtt();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initBttScroll);
  } else {
    initBttScroll();
  }
})();
