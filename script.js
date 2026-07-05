/* ==========================================================================
   Jakarta Oriental — script.js
   Handles: language toggle (EN/AR + RTL), mobile nav, menu data + filtering
   ========================================================================== */

(function () {
  "use strict";

  /* ---------------------------------------------------------------------
     1. TRANSLATIONS — page chrome copy
  --------------------------------------------------------------------- */
  const translations = {
    en: {
      brandSub: "Restaurant &amp; Kopi House",
      navAbout: "Our Story",
      navMenu: "Menu",
      navGallery: "Gallery",
      navVisit: "Visit Us",
      heroEyebrow: "Selamat Datang — Jeddah",
      heroTitle1: "Flavors carried",
      heroTitle2: "from the archipelago",
      heroLede: "Sambal pounded fresh, satay charred over coals, rice simmered in coconut milk — Jakarta Oriental brings the table of Indonesia to the coast of the Red Sea.",
      heroCta1: "Explore the Menu",
      heroCta2: "Reserve via Instagram",
      aboutEyebrow: "Our Story",
      aboutTitle: "A warung's heart, in a Jeddah dining room",
      aboutBody1: "Jakarta Oriental opened its doors to bring the honest, deeply-spiced cooking of Java, Sumatra and Bali to the Kingdom — the kind of food you find at a family table, not a hotel buffet. Every sambal is pounded by hand, every satay is fanned over real charcoal, and every pot of rendang simmers for hours until the coconut milk turns to gold.",
      aboutBody2: "Alongside our Indonesian kitchen, we keep a second stove running Chinese-Indonesian favorites — nasi goreng, mie goreng, chop suey — the dishes that grew up alongside Jakarta's own street food.",
      statDishes: "dishes on the menu",
      statSpice: "hand-ground sambal",
      statKitchens: "kitchens, one house",
      menuEyebrow: "Daftar Menu",
      menuTitle: "The Full Menu",
      menuLede: "Prices in Saudi Riyal (SR). Every dish is prepared to order.",
      galleryEyebrow: "Sekilas",
      galleryTitle: "A Glimpse of the Table",
      gal1: "Sambal &amp; Satay",
      gal2: "Soup Kettle",
      gal3: "Banana Leaf Service",
      gal4: "Nasi Goreng Night",
      visitEyebrow: "Find Us",
      visitTitle: "Visit Jakarta Oriental",
      visitAddrLabel: "Address",
      visitAddr: "Jeddah, Makkah Region, Saudi Arabia",
      visitHoursLabel: "Hours",
      visitHours: "Daily · 1:00 PM – 12:30 AM",
      visitPhoneLabel: "Reservations",
      visitServiceLabel: "Service Charge",
      visitService: "15% — included on all dine-in checks",
      followEyebrow: "Follow the Kitchen",
      followTitle: "Daily specials live on social",
      visitCta: "See Tonight's Menu",
      footerTagline: "Indonesian &amp; Oriental cuisine, cooked the honest way — Jeddah, Saudi Arabia.",
      footerCopy: "© 2026 Jakarta Oriental Restaurant. All rights reserved."
    },
    ar: {
      brandSub: "مطعم وبيت قهوة",
      navAbout: "قصتنا",
      navMenu: "قائمة الطعام",
      navGallery: "معرض الصور",
      navVisit: "زورونا",
      heroEyebrow: "سلامة داتانج — جدة",
      heroTitle1: "نكهات وصلت",
      heroTitle2: "من الأرخبيل الإندونيسي",
      heroLede: "سامبال يُطحن طازجًا، وساتيه يُشوى على الفحم، وأرز يُطهى ببطء في حليب جوز الهند — مطعم جاكرتا أورينتال يقدّم مائدة إندونيسيا على ساحل البحر الأحمر.",
      heroCta1: "تصفح قائمة الطعام",
      heroCta2: "احجز عبر إنستغرام",
      aboutEyebrow: "قصتنا",
      aboutTitle: "قلب الوارونج الإندونيسي، في قلب جدة",
      aboutBody1: "افتتح مطعم جاكرتا أورينتال أبوابه ليقدّم للمملكة الطبخ الأصيل الغني بالتوابل من جاوة وسومطرة وبالي — طعام المائدة العائلية، لا بوفيه الفنادق. كل سامبال يُطحن يدويًا، وكل ساتيه يُشوى على الفحم الحقيقي، وكل قدر رندنغ يُطهى ببطء لساعات حتى يتحوّل حليب جوز الهند إلى ذهب.",
      aboutBody2: "إلى جانب مطبخنا الإندونيسي، نُبقي موقدًا ثانيًا يُعِدّ أطباقنا الصينية الإندونيسية المفضلة — نasi غورينغ، ومي غورينغ، وتشوب سوي — الأطباق التي نشأت جنبًا إلى جنب مع طعام الشارع في جاكرتا.",
      statDishes: "طبقًا في القائمة",
      statSpice: "سامبال مطحون يدويًا",
      statKitchens: "مطبخان، بيت واحد",
      menuEyebrow: "قائمة الطعام",
      menuTitle: "القائمة الكاملة",
      menuLede: "الأسعار بالريال السعودي. يُحضَّر كل طبق عند الطلب.",
      galleryEyebrow: "لمحة",
      galleryTitle: "لمحة من المائدة",
      gal1: "سامبال وساتيه",
      gal2: "قدر الشوربة",
      gal3: "التقديم على ورق الموز",
      gal4: "ليلة نasi غورينغ",
      visitEyebrow: "موقعنا",
      visitTitle: "زوروا جاكرتا أورينتال",
      visitAddrLabel: "العنوان",
      visitAddr: "جدة، منطقة مكة المكرمة، المملكة العربية السعودية",
      visitHoursLabel: "ساعات العمل",
      visitHours: "يوميًا · 1:00 ظهرًا – 12:30 ليلًا",
      visitPhoneLabel: "الحجوزات",
      visitServiceLabel: "رسوم الخدمة",
      visitService: "١٥٪ — مشمولة في جميع فواتير الصالة",
      followEyebrow: "تابعوا المطبخ",
      followTitle: "عروضنا اليومية على حساباتنا",
      visitCta: "شاهد قائمة الليلة",
      footerTagline: "مطبخ إندونيسي وشرقي أصيل — جدة، المملكة العربية السعودية.",
      footerCopy: "© 2026 مطعم جاكرتا أورينتال. جميع الحقوق محفوظة."
    }
  };

  /* ---------------------------------------------------------------------
     2. MENU DATA — category key, Indonesian name, English gloss, Arabic gloss, price (SR)
  --------------------------------------------------------------------- */
  const categories = [
    { key: "appetizers", en: "Appetizers",              ar: "المقبلات" },
    { key: "soups",      en: "Soups",                   ar: "الشوربات" },
    { key: "salads",     en: "Indonesian Salads",       ar: "السلطات الإندونيسية" },
    { key: "mains",      en: "Indonesian Mains",        ar: "الأطباق الإندونيسية" },
    { key: "oriental",   en: "Chinese &amp; Oriental",  ar: "الأطباق الصينية والشرقية" }
  ];

  const menu = [
    { cat:"appetizers", indo:"Lumpia Goreng", en:"Fried Spring Roll", ar:"فطائر ملفوفة", price:30 },

    { cat:"soups", indo:"Soto Jakarta", en:"Soup with Coconut Milk, Jakarta Style", ar:"شوربة سوتو جاكرتا بالحليب", price:38 },
    { cat:"soups", indo:"Soup Ayam", en:"Indonesian Chicken Soup", ar:"شوربة دجاج إندونيسية", price:37 },
    { cat:"soups", indo:"Soup Bontut", en:"Oxtail Soup", ar:"شوربة ذيل الثور", price:50 },
    { cat:"soups", indo:"Soto Ayam", en:"Indonesian Chicken Soup, Special", ar:"شوربة سوتو دجاج خاصة", price:37 },
    { cat:"soups", indo:"Soto Madura", en:"Beef Soup, Madura Style", ar:"شوربة سوتو مادورا باللحم", price:37 },
    { cat:"soups", indo:"Cream Chicken Soup", en:"Cream of Chicken Soup", ar:"شوربة دجاج بالكريمة", price:37 },
    { cat:"soups", indo:"Cream Mushroom Soup", en:"Cream of Mushroom Soup", ar:"شوربة الفطر بالكريمة", price:37 },
    { cat:"soups", indo:"Oriental Soup", en:"Oriental Soup with Fish Cake", ar:"شوربة شرقية بكعك السمك", price:19 },
    { cat:"soups", indo:"Soup Kambing", en:"Lamb Soup", ar:"شوربة لحم غنم", price:37 },

    { cat:"salads", indo:"Nasi Pecel", en:"Rice &amp; Vegetables with Peanut Sauce", ar:"أرز مع خضار وصلصة الفول السوداني", price:34 },
    { cat:"salads", indo:"Gado-gado Ulek", en:"Mixed Vegetables with Peanut Sauce, Special", ar:"سلطة خضار إندونيسية خاصة بصلصة الفول السوداني", price:34 },
    { cat:"salads", indo:"Sambal Terasi", en:"Indonesian Shrimp-Paste Hot Sauce", ar:"صلصة فلفل حارة إندونيسية مميزة", price:13 },
    { cat:"salads", indo:"Lalaban Pasundan", en:"Sundanese Vegetable Salad", ar:"سلطة خضار سوندية", price:17 },
    { cat:"salads", indo:"Gado-gado Siram", en:"Mixed Vegetables with Peanut Sauce", ar:"سلطة خضار إندونيسية بصلصة الفول السوداني", price:32 },
    { cat:"salads", indo:"Asinan", en:"Indonesian Salad in Sweet &amp; Sour Sauce", ar:"سلطة إندونيسية بصوص حامض حلو", price:32 },

    { cat:"mains", indo:"Ikan Goreng Belado", en:"Fried Fish with Hot Sauce", ar:"سمك مقلي مع صلصة فلفل حارة", price:65 },
    { cat:"mains", indo:"Frikadel", en:"Indonesian Meatball Fritters", ar:"كفتة مقلية", price:19 },
    { cat:"mains", indo:"Ayam Goreng Kecap", en:"Fried Chicken with Soy Sauce", ar:"دجاج مقلي مع صوص الصويا", price:40 },
    { cat:"mains", indo:"Udang Panggang", en:"Roasted Shrimp", ar:"جمبري مشوي", price:63 },
    { cat:"mains", indo:"Otak Goreng", en:"Fried Brain", ar:"نخاع مقلي", price:39 },
    { cat:"mains", indo:"Tempe Belado", en:"Fried Tempeh with Hot Sauce", ar:"تمبي مقلي بالفلفل الحار", price:22 },
    { cat:"mains", indo:"Tumis Buncis Tempe", en:"Sautéed Green Beans with Tempeh", ar:"فاصوليا مقلية بالتمبي", price:34 },
    { cat:"mains", indo:"Oseng-Oseng Kambing", en:"Sautéed Lamb with Vegetables", ar:"لحم غنم أوصال مع خضار وفلفل أخضر مقلي", price:50 },
    { cat:"mains", indo:"Empal", en:"Deep Fried Beef Slices", ar:"لحم شرائح مقلي", price:49 },
    { cat:"mains", indo:"Sayur Lodeh", en:"Mixed Vegetables in Coconut Broth", ar:"شوربة خضار مشكل مع جوز الهند", price:30 },
    { cat:"mains", indo:"Udang Goreng", en:"Fried Shrimp", ar:"جمبري بانيه مقلي", price:65 },
    { cat:"mains", indo:"Ayam Goreng Saus Asam Manis", en:"Fried Chicken with Sweet &amp; Sour Sauce", ar:"دجاج بانيه مع صوص حامض حلو", price:49 },
    { cat:"mains", indo:"Ayam Bakar Bali", en:"Charcoaled Chicken, Bali Style", ar:"دجاج مشوي على طريقة بالي", price:37 },
    { cat:"mains", indo:"Ayam Goreng Yogya", en:"Fried Chicken, Yogyakarta Style", ar:"دجاج مقلي على طريقة جوججا", price:40 },
    { cat:"mains", indo:"Rendang Pariaman", en:"Beef in Hot Coconut Sauce", ar:"لحم بقر مع جوز الهند الحار", price:38 },
    { cat:"mains", indo:"Nasi Putih", en:"Steamed White Rice", ar:"أرز أبيض", price:11 },
    { cat:"mains", indo:"Ikan Goreng Acar", en:"Fried Fish with Sweet &amp; Sour Vegetables", ar:"سمك مقلي مع خضار حامض حلو", price:71 },
    { cat:"mains", indo:"Gulai Otak", en:"Brain Curry", ar:"كاري بالمخ", price:39 },
    { cat:"mains", indo:"Gulai Telur", en:"Boiled Egg in Curry Sauce", ar:"كاري بالبيض المسلوق", price:22 },
    { cat:"mains", indo:"Sate Ayam", en:"Chicken Satay", ar:"لحم دجاج أوصال مشوي", price:32 },
    { cat:"mains", indo:"Sate Kambing", en:"Lamb Satay", ar:"لحم غنم أوصال مشوي", price:32 },
    { cat:"mains", indo:"Gulai Ayam", en:"Chicken Curry", ar:"كاري بالدجاج", price:37 },
    { cat:"mains", indo:"Sayur Asam", en:"Sour Vegetable Soup", ar:"خضار مشكل بمرق حامض الطعم", price:30 },
    { cat:"mains", indo:"Belado Gabus", en:"Fried Dried Fish with Hot Sauce", ar:"سمك ناشف مقلي بصلصة فلفل حارة", price:47 },
    { cat:"mains", indo:"Sambal Goreng Udang", en:"Shrimp in Hot Coconut Sauce", ar:"جمبري مقلي مع جوز الهند وفلفل أحمر حار", price:71 },
    { cat:"mains", indo:"Krupuk", en:"Shrimp Crackers", ar:"كروبك مقلي", price:13 },
    { cat:"mains", indo:"Emping", en:"Melinjo Crackers", ar:"إمبينق مقلي", price:16 },
    { cat:"mains", indo:"Nasi Goreng Special", en:"Fried Rice, Special", ar:"أرز مقلي خاص بالدجاج والجمبري والبيض", price:59 },
    { cat:"mains", indo:"Telur Belado", en:"Boiled Egg with Hot Sauce", ar:"بيض مسلوق بصوص حار", price:20 },
    { cat:"mains", indo:"Dendeng Belado", en:"Crispy Fried Beef with Hot Sauce", ar:"لحم بقري شرائح ناشفة بصوص حار", price:39 },
    { cat:"mains", indo:"Tumis Buncis Udang", en:"Sautéed Green Beans with Shrimp", ar:"فاصوليا بالروبيان", price:53 },
    { cat:"mains", indo:"Nasi Rames", en:"Indonesian Mixed Rice Platter", ar:"طبق أرز مشكل بالمقبلات الإندونيسية", price:34 },

    { cat:"oriental", indo:"Mie Bakso", en:"Meatball Soup with Noodles", ar:"مرقة لحم مع معكرونة", price:34 },
    { cat:"oriental", indo:"Soup Bakso", en:"Meatball Soup", ar:"مرقة لحم", price:33 },
    { cat:"oriental", indo:"Nasi Goreng Ayam", en:"Fried Rice with Chicken", ar:"أرز محمص بالدجاج", price:44 },
    { cat:"oriental", indo:"Nasi Goreng Udang", en:"Fried Rice with Shrimp", ar:"أرز محمص بالروبيان", price:59 },
    { cat:"oriental", indo:"Mie Rebus Special", en:"Flat Noodle Soup, Special", ar:"شوربة خصوصية بالمعكرونة المسطحة", price:47 },
    { cat:"oriental", indo:"Udang Goreng Sc", en:"Shrimp, Sweet &amp; Sour", ar:"جمبري مقلي مع خس وفلفل أخضر وأناناس بصوص حامض حلو", price:68 },
    { cat:"oriental", indo:"Chop Souy", en:"Sautéed Mixed Vegetables", ar:"خضار مشكل مقلي مع دجاج ولحم بقر", price:50 },
    { cat:"oriental", indo:"Mie Goreng Special", en:"Fried Noodles, Special", ar:"معكرونة محمصة بالروبيان والخضار والبيض والدجاج", price:78 }
  ];

  /* ---------------------------------------------------------------------
     3. STATE
  --------------------------------------------------------------------- */
  let currentLang = "en";
  let currentCategory = "all";

  /* ---------------------------------------------------------------------
     4. RENDER: menu tabs
  --------------------------------------------------------------------- */
  const tabsEl = document.getElementById("menuTabs");

  function renderTabs() {
    const allLabel = currentLang === "en" ? "All Dishes" : "كل الأطباق";
    let html = `<button type="button" class="menu-tab ${currentCategory === "all" ? "active" : ""}" data-cat="all">${allLabel}</button>`;
    categories.forEach(c => {
      html += `<button type="button" class="menu-tab ${currentCategory === c.key ? "active" : ""}" data-cat="${c.key}">${currentLang === "en" ? c.en : c.ar}</button>`;
    });
    tabsEl.innerHTML = html;

    tabsEl.querySelectorAll(".menu-tab").forEach(btn => {
      btn.addEventListener("click", () => {
        currentCategory = btn.getAttribute("data-cat");
        renderTabs();
        renderMenu();
      });
    });
  }

  /* ---------------------------------------------------------------------
     5. RENDER: menu grid
  --------------------------------------------------------------------- */
  const gridEl = document.getElementById("menuGrid");
  const currencyLabel = { en: "SR", ar: "ريال" };

  function renderMenu() {
    const items = menu.filter(m => currentCategory === "all" || m.cat === currentCategory);
    const catLookup = Object.fromEntries(categories.map(c => [c.key, c]));

    gridEl.innerHTML = items.map(item => {
      const desc = currentLang === "en" ? item.en : item.ar;
      const tag = catLookup[item.cat] ? (currentLang === "en" ? catLookup[item.cat].en : catLookup[item.cat].ar) : "";
      return `
        <article class="menu-card">
          <div class="menu-card-main">
            <span class="menu-card-name">${item.indo}</span>
            <span class="menu-card-desc">${desc}</span>
            <span class="menu-card-tag">${tag}</span>
          </div>
          <div class="menu-card-price">${item.price}<small>${currencyLabel[currentLang]}</small></div>
        </article>`;
    }).join("");
  }

  /* ---------------------------------------------------------------------
     6. LANGUAGE TOGGLE
  --------------------------------------------------------------------- */
  const langButtons = document.querySelectorAll(".lang-btn");

  function applyTranslations() {
    const dict = translations[currentLang];
    document.querySelectorAll("[data-i18n]").forEach(el => {
      const key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) el.innerHTML = dict[key];
    });
  }

  function setLanguage(lang) {
    currentLang = lang;
    document.documentElement.lang = lang === "en" ? "en" : "ar";
    document.documentElement.dir = lang === "en" ? "ltr" : "rtl";

    langButtons.forEach(b => b.classList.toggle("active", b.getAttribute("data-lang") === lang));

    applyTranslations();
    renderTabs();
    renderMenu();
  }

  langButtons.forEach(btn => {
    btn.addEventListener("click", () => setLanguage(btn.getAttribute("data-lang")));
  });

  /* ---------------------------------------------------------------------
     7. MOBILE NAV TOGGLE
  --------------------------------------------------------------------- */
  const navToggle = document.getElementById("navToggle");
  const mainNav = document.getElementById("mainNav");

  navToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  mainNav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });

  /* ---------------------------------------------------------------------
     8. INIT
  --------------------------------------------------------------------- */
  setLanguage("en");
})();
