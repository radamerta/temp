/* =========================================================
   FITUR PILIH FONT (ON-DEMAND GOOGLE FONTS + REMIX ICONS)
   ========================================================= */
(function () {
  var STORAGE_KEY = "rm_selected_font_preset_v3";

  // SVG Remix Icon (number-0 s/d number-9 + number-10 seragam)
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

  // Konfigurasi 10 Preset + Default
  var PRESETS = {
    default: {
      name: "Default Tema",
      icon: "0",
      gf: null
    },
    fokus: {
      name: "Fokus Minimalis",
      icon: "1",
      heading: "'Exo 2', sans-serif",
      body: "'DM Sans', sans-serif",
      scaleBody: "1",
      gf: "Exo+2:wght@600;700&family=DM+Sans:wght@400;600"
    },
    jurnal: {
      name: "Jurnal Klasik",
      icon: "2",
      heading: "'Lora', Georgia, serif",
      body: "'Source Sans 3', sans-serif",
      scaleBody: "1",
      gf: "Lora:wght@600;700&family=Source+Sans+3:wght@400;600"
    },
    editorial: {
      name: "Editorial Elegan",
      icon: "3",
      heading: "'Playfair Display', Georgia, serif",
      body: "'Lato', sans-serif",
      scaleBody: "1",
      gf: "Playfair+Display:wght@600;700&family=Lato:wght@400;700"
    },
    buku: {
      name: "Mode Buku",
      icon: "4",
      heading: "'Merriweather', Georgia, serif",
      body: "'Merriweather', Georgia, serif",
      scaleBody: "0.94",
      gf: "Merriweather:wght@400;700"
    },
    akademik: {
      name: "Akademik & Kritis",
      icon: "5",
      heading: "'Libre Baskerville', Georgia, serif",
      body: "'PT Sans', sans-serif",
      scaleBody: "1",
      gf: "Libre+Baskerville:wght@400;700&family=PT+Sans:wght@400;700"
    },
    ramah: {
      name: "Ramah & Santai",
      icon: "6",
      heading: "'Quicksand', sans-serif",
      body: "'Nunito Sans', sans-serif",
      scaleBody: "1",
      gf: "Quicksand:wght@600;700&family=Nunito+Sans:wght@400;600"
    },
    tegas: {
      name: "Tegas & Dinamis",
      icon: "7",
      heading: "'Montserrat', sans-serif",
      body: "'Open Sans', sans-serif",
      scaleBody: "1",
      gf: "Montserrat:wght@600;700&family=Open+Sans:wght@400;600"
    },
    retro: {
      name: "Retro Modern",
      icon: "8",
      heading: "'Space Grotesk', sans-serif",
      body: "'Work Sans', sans-serif",
      scaleBody: "1",
      gf: "Space+Grotesk:wght@600;700&family=Work+Sans:wght@400;600"
    },
    aksesibilitas: {
      name: "Aksesibilitas",
      icon: "9",
      heading: "'Atkinson Hyperlegible', sans-serif",
      body: "'Atkinson Hyperlegible', sans-serif",
      scaleBody: "1",
      gf: "Atkinson+Hyperlegible:wght@400;700"
    },
    arsip: {
      name: "Arsip / Teknis",
      icon: "10",
      heading: "'Roboto Slab', Georgia, serif",
      body: "'IBM Plex Mono', monospace",
      scaleBody: "0.94",
      gf: "Roboto+Slab:wght@600;700&family=IBM+Plex+Mono:wght@400;600"
    }
  };

  function loadFontOnDemand(key) {
    var preset = PRESETS[key];
    if (!preset || !preset.gf) return;
    var linkId = "rm-gf-preset-" + key;
    if (document.getElementById(linkId)) return;
    var link = document.createElement("link");
    link.id = linkId;
    link.rel = "stylesheet";
    link.href = "https://googleapis.com" + preset.gf + "&display=swap";
    document.head.appendChild(link);
  }

  function applyFontPreset(key) {
    var html = document.documentElement;
    if (!key || key === "default" || !PRESETS[key]) {
      html.removeAttribute("data-rm-font");
      html.style.removeProperty("--rm-font-h1");
      html.style.removeProperty("--rm-font-sub");
      html.style.removeProperty("--rm-font-body");
      html.style.removeProperty("--rm-scale-body");
      try { localStorage.removeItem(STORAGE_KEY); } catch (e) {}
      updateActiveItem("default");
      return;
    }

    var preset = PRESETS[key];
    loadFontOnDemand(key);
    html.setAttribute("data-rm-font", key);
    html.style.setProperty("--rm-font-h1", preset.heading);
    html.style.setProperty("--rm-font-sub", preset.heading);
    html.style.setProperty("--rm-font-body", preset.body);
    html.style.setProperty("--rm-scale-body", preset.scaleBody || "1");
    try { localStorage.setItem(STORAGE_KEY, key); } catch (e) {}
    updateActiveItem(key);
  }

  function updateActiveItem(activeKey) {
    var items = document.querySelectorAll(".radamerta-font-item");
    items.forEach(function (item) {
      if (item.getAttribute("data-font-key") === activeKey) {
        item.classList.add("active-font");
      } else {
        item.classList.remove("active-font");
      }
    });
  }

  function buildFontMenu() {
    if (document.getElementById("radamerta-font-menu")) return;

    var menu = document.createElement("div");
    menu.id = "radamerta-font-menu";
    menu.setAttribute("role", "menu");

    var header = document.createElement("div");
    header.className = "radamerta-font-header";
    header.textContent = "Pilih Gaya Huruf";
    menu.appendChild(header);

    var list = document.createElement("div");
    list.className = "radamerta-font-list";

    Object.keys(PRESETS).forEach(function (key) {
      var p = PRESETS[key];
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "radamerta-font-item";
      btn.setAttribute("data-font-key", key);
      btn.innerHTML =
        '<span class="radamerta-font-icon">' + (ICONS[p.icon] || "") + "</span>" +
        '<span class="radamerta-font-sep">|</span>' +
        '<span class="radamerta-font-label">' + p.name + "</span>";

      btn.addEventListener("click", function () {
        applyFontPreset(key);
        menu.classList.remove("show");
      });

      list.appendChild(btn);
    });

    menu.appendChild(list);
    document.body.appendChild(menu);
  }

  function positionMenu(btn, menu) {
    var rect = btn.getBoundingClientRect();
    var menuWidth = 225;
    var left = rect.left + rect.width / 2 - menuWidth / 2;
    if (left < 10) left = 10;
    if (left + menuWidth > window.innerWidth - 10) {
      left = window.innerWidth - menuWidth - 10;
    }
    var bottom = window.innerHeight - rect.top + 12;
    menu.style.left = left + "px";
    menu.style.bottom = bottom + "px";
  }

  // Terapkan langsung jika user pernah memilih preset sebelumnya
  var savedPreset = null;
  try { savedPreset = localStorage.getItem(STORAGE_KEY); } catch (e) {}
  if (savedPreset && PRESETS[savedPreset]) {
    applyFontPreset(savedPreset);
  }

  document.addEventListener("DOMContentLoaded", function () {
    buildFontMenu();
    updateActiveItem(savedPreset && PRESETS[savedPreset] ? savedPreset : "default");

    var fontBtn = document.getElementById("ra-font-btn");
    var fontMenu = document.getElementById("radamerta-font-menu");
    if (!fontBtn || !fontMenu) return;

    fontBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      var isOpen = fontMenu.classList.contains("show");
      if (isOpen) {
        fontMenu.classList.remove("show");
      } else {
        positionMenu(fontBtn, fontMenu);
        fontMenu.classList.add("show");
      }
    });

    document.addEventListener("click", function (e) {
      if (!fontMenu.contains(e.target) && e.target !== fontBtn) {
        fontMenu.classList.remove("show");
      }
    });

    window.addEventListener("resize", function () {
      if (fontMenu.classList.contains("show")) {
        positionMenu(fontBtn, fontMenu);
      }
    });
  });
})();

/* =========================================================
   FITUR PILIH BAHASA (GOOGLE TRANSLATE ON-DEMAND)
   ========================================================= */
(function () {
  var LANGS = [
    {
      code: "id",
      name: "Indonesia",
      flag: '<svg viewBox="0 0 24 24"><rect width="24" height="12" fill="#CE1126"/><rect y="12" width="24" height="12" fill="#FFFFFF"/></svg>'
    },
    {
      code: "en",
      name: "English",
      flag: '<svg viewBox="0 0 24 24"><rect width="24" height="24" fill="#012169"/><path d="M0 0L24 24M24 0L0 24" stroke="#FFF" stroke-width="4"/><path d="M0 0L24 24M24 0L0 24" stroke="#C8102E" stroke-width="2"/><path d="M12 0V24M0 12H24" stroke="#FFF" stroke-width="6"/><path d="M12 0V24M0 12H24" stroke="#C8102E" stroke-width="3.5"/></svg>'
    },
    {
      code: "ar",
      name: "العربية (Arab)",
      flag: '<svg viewBox="0 0 24 24"><rect width="24" height="24" fill="#006C35"/><path d="M6 12H18M9 9H15M8 15H16" stroke="#FFF" stroke-width="2" stroke-linecap="round"/></svg>'
    },
    {
      code: "ko",
      name: "한국어 (Korea)",
      flag: '<svg viewBox="0 0 24 24"><rect width="24" height="24" fill="#FFF"/><circle cx="12" cy="12" r="5" fill="#CD2E3A"/><path d="M12 12a2.5 2.5 0 0 1 5 0 5 5 0 0 1-10 0 2.5 2.5 0 0 0 5 0z" fill="#0047A0"/></svg>'
    },
    {
      code: "ja",
      name: "日本語 (Jepang)",
      flag: '<svg viewBox="0 0 24 24"><rect width="24" height="24" fill="#FFF"/><circle cx="12" cy="12" r="5.5" fill="#BC002D"/></svg>'
    },
    {
      code: "zh-CN",
      name: "中文 (Mandarin)",
      flag: '<svg viewBox="0 0 24 24"><rect width="24" height="24" fill="#DE2910"/><polygon points="6,4 7,7 10,7 7.5,9 8.5,12 6,10 3.5,12 4.5,9 2,7 5,7" fill="#FFDE00"/></svg>'
    },
    {
      code: "jw",
      name: "Basa Jawa",
      flag: '<svg viewBox="0 0 24 24"><rect width="24" height="12" fill="#CE1126"/><rect y="12" width="24" height="12" fill="#FFFFFF"/><circle cx="12" cy="12" r="4" fill="#F5C518"/></svg>'
    },
    {
      code: "su",
      name: "Basa Sunda",
      flag: '<svg viewBox="0 0 24 24"><rect width="24" height="12" fill="#CE1126"/><rect y="12" width="24" height="12" fill="#FFFFFF"/><circle cx="12" cy="12" r="4" fill="#0279B0"/></svg>'
    },
    {
      code: "bbc",
      name: "Batak Toba",
      flag: '<svg viewBox="0 0 24 24"><rect width="24" height="8" fill="#FFFFFF"/><rect y="8" width="24" height="8" fill="#CE1126"/><rect y="16" width="24" height="8" fill="#111111"/></svg>'
    }
  ];

  var gtLoaded = false;

  function getCookieLang() {
    var match = document.cookie.match(/(?:^|;\s*)googtrans=([^;]*)/);
    if (!match) return "id";
    var parts = decodeURIComponent(match[1]).split("/");
    return parts[2] || "id";
  }

  function setTranslateCookie(langCode) {
    var host = window.location.hostname;
    var domainParts = host.split(".");
    var rootDomain = domainParts.length > 2 ? "." + domainParts.slice(-2).join(".") : "." + host;

    if (langCode === "id") {
      document.cookie = "googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
      document.cookie = "googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=" + host + ";";
      document.cookie = "googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=" + rootDomain + ";";
    } else {
      var val = "/id/" + langCode;
      document.cookie = "googtrans=" + val + "; path=/;";
      document.cookie = "googtrans=" + val + "; path=/; domain=" + host + ";";
      document.cookie = "googtrans=" + val + "; path=/; domain=" + rootDomain + ";";
    }
  }

  window.googleTranslateElementInit = function () {
    if (!window.google || !window.google.translate) return;
    new window.google.translate.TranslateElement(
      {
        pageLanguage: "id",
        includedLanguages: "id,en,ar,ko,ja,zh-CN,jw,su,bbc",
        autoDisplay: false
      },
      "google_translate_element"
    );
  };

  function loadGoogleTranslate(callback) {
    if (gtLoaded) {
      if (callback) callback();
      return;
    }
    gtLoaded = true;
    var s = document.createElement("script");
    s.src = "https://google.com";
    s.async = true;
    s.onload = function () {
      if (callback) setTimeout(callback, 400);
    };
    document.body.appendChild(s);
  }

  function triggerTranslate(langCode) {
    setTranslateCookie(langCode);
    updateActiveLang(langCode);

    if (langCode === "id") {
      var select = document.querySelector(".goog-te-combo");
      if (select) {
        select.value = "id";
        select.dispatchEvent(new Event("change"));
      }
      window.location.reload();
      return;
    }

    loadGoogleTranslate(function () {
      var attempts = 0;
      var timer = setInterval(function () {
        attempts++;
        var select = document.querySelector(".goog-te-combo");
        if (select) {
          clearInterval(timer);
          select.value = langCode;
          select.dispatchEvent(new Event("change"));
        } else if (attempts > 25) {
          clearInterval(timer);
          window.location.reload();
        }
      }, 200);
    });
  }

  function updateActiveLang(activeCode) {
    var items = document.querySelectorAll(".eduzaid-lang-item");
    items.forEach(function (item) {
      if (item.getAttribute("data-lang") === activeCode) {
        item.classList.add("active-lang");
      } else {
        item.classList.remove("active-lang");
      }
    });
  }

  function buildLangMenu() {
    if (document.getElementById("eduzaid-lang-menu")) return;

    var menu = document.createElement("div");
    menu.id = "eduzaid-lang-menu";
    menu.className = "notranslate";
    menu.setAttribute("translate", "no");
    menu.setAttribute("role", "menu");

    var header = document.createElement("div");
    header.className = "eduzaid-lang-header";
    header.textContent = "Pilih Bahasa";
    menu.appendChild(header);

    var list = document.createElement("div");
    list.className = "eduzaid-lang-list";

    LANGS.forEach(function (lang) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "eduzaid-lang-item";
      btn.setAttribute("data-lang", lang.code);
      btn.innerHTML =
        '<span class="eduzaid-lang-flag">' + lang.flag + "</span>" +
        '<span class="eduzaid-lang-sep">|</span>' +
        '<span class="eduzaid-lang-label">' + lang.name + "</span>";

      btn.addEventListener("click", function () {
        triggerTranslate(lang.code);
        menu.classList.remove("show");
      });

      list.appendChild(btn);
    });

    menu.appendChild(list);
    document.body.appendChild(menu);
  }

  function positionMenu(btn, menu) {
    var rect = btn.getBoundingClientRect();
    var menuWidth = 225;
    var left = rect.left + rect.width / 2 - menuWidth / 2;
    if (left < 10) left = 10;
    if (left + menuWidth > window.innerWidth - 10) {
      left = window.innerWidth - menuWidth - 10;
    }
    var bottom = window.innerHeight - rect.top + 12;
    menu.style.left = left + "px";
    menu.style.bottom = bottom + "px";
  }

  // Muat Google Translate otomatis hanya jika cookie terjemahan non-ID sedang aktif
  var currentLang = getCookieLang();
  if (currentLang && currentLang !== "id") {
    loadGoogleTranslate();
  }

  document.addEventListener("DOMContentLoaded", function () {
    buildLangMenu();
    updateActiveLang(currentLang);

    var langBtn = document.getElementById("ra-translate-btn");
    var langMenu = document.getElementById("eduzaid-lang-menu");
    var fontMenu = document.getElementById("radamerta-font-menu");
    if (!langBtn || !langMenu) return;

    langBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      // Tutup menu font jika sedang terbuka agar tidak bertumpuk
      if (fontMenu) fontMenu.classList.remove("show");

      var isOpen = langMenu.classList.contains("show");
      if (isOpen) {
        langMenu.classList.remove("show");
      } else {
        positionMenu(langBtn, langMenu);
        langMenu.classList.add("show");
      }
    });

    // Pastikan saat tombol font diklik, menu bahasa juga ikut tertutup
    var fontBtn = document.getElementById("ra-font-btn");
    if (fontBtn) {
      fontBtn.addEventListener("click", function () {
        langMenu.classList.remove("show");
      });
    }

    document.addEventListener("click", function (e) {
      if (!langMenu.contains(e.target) && e.target !== langBtn) {
        langMenu.classList.remove("show");
      }
    });

    window.addEventListener("resize", function () {
      if (langMenu.classList.contains("show")) {
        positionMenu(langBtn, langMenu);
      }
    });
  });
})();
