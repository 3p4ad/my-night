/* ========================================
   MY NIGHT HOTEL
   MAIN JAVASCRIPT
======================================== */


/* ========================================
   TRANSLATIONS
======================================== */

const translations = {

  /* =========================
     KURDISH SORANI
  ========================== */

  ckb: {

    hotel: "هوتێل",

    navHome: "سەرەتا",
    navWhy: "بۆچی ئێمە؟",
    navAbout: "دەربارەی ئێمە",
    navServices: "خزمەتگوزارییەکان",
    navRooms: "ژوورەکان",
    navGallery: "گالەری",
    navLocation: "شوێن",
    navContact: "پەیوەندی",

    heroKicker: "بەخێربێن بۆ",

    heroText:
      "شوێنێکی ئارام بۆ شەوێکی خۆش و مانەوەیەکی جیاواز.",

    bookNow: "ژوورەکان ببینە",


    /* WHY */

    whyKicker:
      "ئێمە چی جیاواز دەکەین؟",

    whyTitle:
      "بۆچی My Night؟",

    whyText:
      "شوێنێک کە ئارامی، پاکیزەیی و خزمەتگوزاریی باش لە یەک شوێن کۆدەکاتەوە.",

    why1Title:
      "ئارامی",

    why1Text:
      "ژینگەیەکی ئارام بۆ پشوودان و مانەوە.",

    why2Title:
      "پاکیزەیی",

    why2Text:
      "گرنگی زۆر بە پاکیزەیی و وردەکاری دەدەین.",

    why3Title:
      "خزمەتگوزاری",

    why3Text:
      "تیمێکی بەڕێز بۆ یارمەتیدانی میوانەکان.",

    why4Title:
      "شوێنی گونجاو",

    why4Long:
      "شوێنێکی گونجاو بۆ گەشت، کار و مانەوەی کورت یان درێژ.",

    why1Long:
      "ژوورەکان و فەزای هوتێلەکە بە شێوەیەک دانراون کە بتوانیت دوور لە دەنگ و قەرەباڵغی پشووبدەیت.",

    why2Long:
      "پاکیزەیی یەکێکە لە بنەما سەرەکییەکانی کارمان و هەموو بەشەکان بە وردی چاودێری دەکرێن.",

    why3Long:
      "تیمەکەمان هەوڵدەدات بە شێوەیەکی خێرا و بەڕێز وەڵامی پێداویستییەکانی میوان بداتەوە.",


    /* ABOUT */

    aboutKicker:
      "دەربارەی هوتێلەکە",

    aboutTitle:
      "My Night، شوێنی مانەوەی ئارام",

    aboutText:
      "ئامانجمان ئەوەیە هەموو میوانێک هەستی بە ئارامی و ڕێز بکا. لە ژوورەکانەوە تا خزمەتگوزارییەکان، هەموو شتێک بۆ ئەزموونێکی خۆش ڕێکخراوە.",

    more:
      "زیاتر",

    aboutLongTitle:
      "مانەوەیەکی جیاواز",

    aboutLong1:
      "My Night هوتێلێکە بۆ ئەو میوانانەی کە ئارامی، پاکیزەیی و خزمەتگوزاریی ڕێکخراو بە نرخێکی گونجاو دەخوازن.",

    aboutLong2:
      "لە ژووری نووستنەوە تا شوێنی پشوودان، ئامانجمان ئەوەیە ئەزموونێکی سادە و خۆش بۆت دروست بکەین.",


    /* SERVICES */

    servicesKicker:
      "خزمەتگوزارییەکانمان",

    servicesTitle:
      "هەموو ئەوەی پێویستتە",

    serviceMore:
      "کلیک بکە بۆ زانیاری",

    service1Title:
      "ژووری نووستن",

    service2Title:
      "مەڵبەندی مەلەوانی",

    service3Title:
      "بەیانیی بەخۆڕایی",

    service4Title:
      "پارکینگی بەخۆڕایی",

    service1Text:
      "ژوورەکانمان بە شێوەیەکی ئارام و پاک ڕێکخراون و بۆ پشوودان ئامادەن.",

    service2Text:
      "مەڵبەندی مەلەوانی بۆ پشوودان و خۆشحاڵی میوانەکان بەردەستە.",

    service3Text:
      "بەیانییەکی خۆش و بەخۆڕایی بۆ میوانەکانی هوتێل.",

    service4Text:
      "شوێنی پارککردنی ئۆتۆمبێل بۆ میوانەکان بەخۆڕاییە.",


    /* ROOMS */

    roomsKicker:
      "ژوورەکانمان",

    roomsTitle:
      "ژوورێکی گونجاو بۆ هەر میوانێک",

    standard:
      "ژووری ستاندارد",

    double:
      "ژووری دووانە",

    twin:
      "ژووری توێن",

    standardShort:
      "ژوورێکی ئارام و گونجاو بۆ یەک یان دوو کەس.",

    doubleShort:
      "ژووری فراوان بە جێگای گەورە بۆ دوو کەس.",

    twinShort:
      "دوو جێگای جیاواز، گونجاو بۆ هاوڕێ یان هاوکار.",

    allRooms:
      "هەموو ژوورەکان",

    allRoomsTitle:
      "هەموو جۆرەکانی ژوور",


    /* GALLERY */

    galleryKicker:
      "وێنەکان",

    galleryTitle:
      "گالەری My Night",


    /* LOCATION */

    locationKicker:
      "شوێن",

    locationTitle:
      "لە کوێین؟",

    locationTextTitle:
      "شوێنی My Night",

    locationText:
      "کلیک لەسەر دوگمەکە بکە بۆ کردنەوەی شوێنەکە لە Google Maps.",

    openMap:
      "شوێنی ڕاستەوخۆ",


    /* CONTACT */

    contactKicker:
      "پەیوەندی",

    contactTitle:
      "پەیوەندیمان پێوە بکە",

    name:
      "ناو",

    phone:
      "ژمارەی مۆبایل",

    message:
      "پەیام",

    sendWhatsapp:
      "ناردن لە واتسئەپ",
      directWhatsapp:
      "واتسئەپ ڕاستەوخۆ",

    callUs:
      "پەیوەندی بە تەلەفۆن"

  },


  /* ========================================
     ARABIC
  ======================================== */

  ar: {

    hotel: "فندق",

    navHome: "الرئيسية",
    navWhy: "لماذا نحن؟",
    navAbout: "من نحن",
    navServices: "خدماتنا",
    navRooms: "الغرف",
    navGallery: "المعرض",
    navLocation: "موقعنا",
    navContact: "اتصل بنا",

    heroKicker:
      "أهلاً بكم في",

    heroText:
      "مكان هادئ لإقامة مريحة وليلة مختلفة.",

    bookNow:
      "استعرض الغرف",


    /* WHY */

    whyKicker:
      "ما الذي يميزنا؟",

    whyTitle:
      "لماذا My Night؟",

    whyText:
      "مكان يجمع الهدوء والنظافة والخدمة الجيدة في مكان واحد.",

    why1Title:
      "الهدوء",

    why1Text:
      "أجواء هادئة للراحة والإقامة.",

    why2Title:
      "النظافة",

    why2Text:
      "نهتم كثيراً بالنظافة والتفاصيل.",

    why3Title:
      "الخدمة",

    why3Text:
      "فريق محترم لمساعدة ضيوفنا.",

    why4Title:
      "موقع مناسب",

    why4Long:
      "موقع مناسب للسفر والعمل والإقامات القصيرة أو الطويلة.",

    why1Long:
      "تم تصميم الغرف وأجواء الفندق لتمنحك وقتاً هادئاً بعيداً عن الضوضاء.",

    why2Long:
      "النظافة من أهم مبادئ عملنا ويتم الاهتمام بكل جزء بعناية.",

    why3Long:
      "فريقنا يسعى للرد على احتياجات الضيوف بسرعة واحترام.",


    /* ABOUT */

    aboutKicker:
      "عن الفندق",

    aboutTitle:
      "My Night، إقامة هادئة",

    aboutText:
      "هدفنا أن يشعر كل ضيف بالراحة والاحترام. من الغرف إلى الخدمات، كل شيء منظم لتجربة ممتعة.",

    more:
      "المزيد",

    aboutLongTitle:
      "إقامة مختلفة",

    aboutLong1:
      "My Night فندق للضيوف الذين يبحثون عن الهدوء والنظافة والخدمة المنظمة بسعر مناسب.",

    aboutLong2:
      "من غرف النوم إلى أماكن الاستراحة، هدفنا تقديم تجربة بسيطة ومريحة.",


    /* SERVICES */

    servicesKicker:
      "خدماتنا",

    servicesTitle:
      "كل ما تحتاجه",

    serviceMore:
      "اضغط للمزيد",

    service1Title:
      "غرفة نوم",

    service2Title:
      "مسبح",

    service3Title:
      "فطور مجاني",

    service4Title:
      "كراج مجاني",

    service1Text:
      "غرف نظيفة وهادئة ومجهزة لراحة الضيوف.",

    service2Text:
      "مسبح متاح للراحة والاستمتاع.",

    service3Text:
      "فطور مجاني ولذيذ لضيوف الفندق.",

    service4Text:
      "موقف سيارات مجاني لضيوف الفندق.",


    /* ROOMS */

    roomsKicker:
      "غرفنا",

    roomsTitle:
      "غرفة مناسبة لكل ضيف",

    standard:
      "الغرفة القياسية",

    double:
      "الغرفة المزدوجة",

    twin:
      "الغرفة التوأم",

    standardShort:
      "غرفة هادئة مناسبة لشخص أو شخصين.",

    doubleShort:
      "غرفة واسعة بسرير كبير لشخصين.",

    twinShort:
      "سريران منفصلان للأصدقاء أو زملاء العمل.",

    allRooms:
      "جميع الغرف",

    allRoomsTitle:
      "جميع أنواع الغرف",


    /* GALLERY */

    galleryKicker:
      "الصور",

    galleryTitle:
      "معرض My Night",


    /* LOCATION */

    locationKicker:
      "الموقع",

    locationTitle:
      "أين نحن؟",

    locationTextTitle:
      "موقع My Night",

    locationText:
      "اضغط على الزر لفتح الموقع في خرائط Google.",

    openMap:
      "فتح الموقع",


    /* CONTACT */

    contactKicker:
      "تواصل معنا",

    contactTitle:
      "اتصل بنا",

    name:
      "الاسم",

    phone:
      "رقم الهاتف",

    message:
      "الرسالة",

    sendWhatsapp:
      "إرسال عبر واتساب",

    directWhatsapp:
      "واتساب مباشر",

    callUs:
      "اتصال هاتفي"

  },


  /* ========================================
     ENGLISH
  ======================================== */

  en: {

    hotel: "Hotel",

    navHome: "Home",
    navWhy: "Why Us",
    navAbout: "About Us",
    navServices: "Services",
    navRooms: "Rooms",
    navGallery: "Gallery",
    navLocation: "Location",
    navContact: "Contact",

    heroKicker:
      "WELCOME TO",

    heroText:
      "A calm place for a comfortable stay and a different night.",

    bookNow:
      "Explore Rooms",


    /* WHY */

    whyKicker:
      "WHAT MAKES US DIFFERENT?",
      whyTitle:
      "Why My Night?",

    whyText:
      "A place combining comfort, cleanliness and good service in one destination.",

    why1Title:
      "Comfort",

    why1Text:
      "A calm atmosphere for rest and a pleasant stay.",

    why2Title:
      "Cleanliness",

    why2Text:
      "We care deeply about cleanliness and details.",

    why3Title:
      "Service",

    why3Text:
      "A respectful team ready to help our guests.",

    why4Title:
      "Great Location",

    why4Long:
      "A convenient place for travel, work and short or long stays.",

    why1Long:
      "Our rooms and hotel atmosphere are designed to give you peaceful time away from noise.",

    why2Long:
      "Cleanliness is one of our core principles and every area is carefully maintained.",

    why3Long:
      "Our team aims to respond to guest needs quickly and respectfully.",


    /* ABOUT */

    aboutKicker:
      "ABOUT THE HOTEL",

    aboutTitle:
      "My Night, a calm stay",

    aboutText:
      "Our goal is for every guest to feel comfortable and respected. From rooms to services, everything is organized for a pleasant experience.",

    more:
      "Learn More",

    aboutLongTitle:
      "A Different Stay",

    aboutLong1:
      "My Night is a hotel for guests looking for comfort, cleanliness and organized service at a reasonable price.",

    aboutLong2:
      "From bedrooms to relaxation areas, our goal is to create a simple and comfortable experience.",


    /* SERVICES */

    servicesKicker:
      "OUR SERVICES",

    servicesTitle:
      "Everything You Need",

    serviceMore:
      "Click for details",

    service1Title:
      "Bedroom",

    service2Title:
      "Swimming Pool",

    service3Title:
      "Free Breakfast",

    service4Title:
      "Free Garage",

    service1Text:
      "Clean, quiet rooms prepared for guest comfort.",

    service2Text:
      "A swimming pool available for relaxation and enjoyment.",

    service3Text:
      "A delicious complimentary breakfast for hotel guests.",

    service4Text:
      "Free parking for hotel guests.",


    /* ROOMS */

    roomsKicker:
      "OUR ROOMS",

    roomsTitle:
      "A Room for Every Guest",

    standard:
      "Standard Room",

    double:
      "Double Room",

    twin:
      "Twin Room",

    standardShort:
      "A calm room suitable for one or two guests.",

    doubleShort:
      "A spacious room with a large bed for two.",

    twinShort:
      "Two separate beds, ideal for friends or colleagues.",

    allRooms:
      "All Rooms",

    allRoomsTitle:
      "All Room Types",


    /* GALLERY */

    galleryKicker:
      "PHOTOS",

    galleryTitle:
      "My Night Gallery",


    /* LOCATION */

    locationKicker:
      "LOCATION",

    locationTitle:
      "Where Are We?",

    locationTextTitle:
      "My Night Location",

    locationText:
      "Click the button to open the location in Google Maps.",

    openMap:
      "Open Location",


    /* CONTACT */

    contactKicker:
      "CONTACT",

    contactTitle:
      "Get in Touch",

    name:
      "Name",

    phone:
      "Phone Number",

    message:
      "Message",

    sendWhatsapp:
      "Send via WhatsApp",

    directWhatsapp:
      "Direct WhatsApp",

    callUs:
      "Call Us"

  }

};


/* ========================================
   ROOM DATA
======================================== */

const roomData = {

  standard: {

    title: {
      ckb: "ژووری ستاندارد",
      ar: "الغرفة القياسية",
      en: "Standard Room"
    },

    price: {
      ckb: "$35 / شەو",
      ar: "35$ / لليلة",
      en: "$35 / night"
    },

    image:
      "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1200&q=85",

    text: {

      ckb:
        "ئەو ژوورەیە کە بچووکترین قەبارە و نرخێکی گونجاو هەیە؛ جێگای گەورە یان دوو جێگای تاک. گونجاوە بۆ یەک یان دوو کەس.",

      ar:
        "أصغر حجماً وبسعر مناسب، مع سرير كبير أو سريرين مفردين. مناسبة لشخص أو شخصين.",

      en:
        "The smallest and most affordable option, with one large bed or two single beds. Suitable for one or two guests."

    }

  },


  double: {
    title: {
      ckb: "ژووری دووانە",
      ar: "الغرفة المزدوجة",
      en: "Double Room"
    },

    price: {
      ckb: "$45 / شەو",
      ar: "45$ / لليلة",
      en: "$45 / night"
    },

    image:
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=85",

    text: {

      ckb:
        "جێگای دووانەی گەورە بۆ دوو کەس و زۆرجار قەبارەکەی لەگەڵ ستاندارد نزیکە.",

      ar:
        "سرير مزدوج كبير لشخصين، وغالباً بنفس مساحة الغرفة القياسية تقريباً.",

      en:
        "A large double bed for two guests, usually around the same size as a standard room."

    }

  },


  twin: {

    title: {
      ckb: "ژووری توێن",
      ar: "الغرفة التوأم",
      en: "Twin Room"
    },

    price: {
      ckb: "$45 / شەو",
      ar: "45$ / لليلة",
      en: "$45 / night"
    },

    image:
      "https://images.unsplash.com/photo-1595576508898-0ad5c879a061?auto=format&fit=crop&w=1200&q=85",

    text: {

      ckb:
        "دوو جێگای جیاواز بۆ هاوڕێ یان هاوکار، بە تایبەتی بۆ دوو کەس.",

      ar:
        "سريران منفصلان، مفضلة للأصدقاء أو زملاء العمل.",

      en:
        "Two separate beds, ideal for friends or colleagues."

    }

  },


  triple: {

    title: {
      ckb: "ژووری سێ کەسی",
      ar: "الغرفة الثلاثية",
      en: "Triple Room"
    },

    price: {
      ckb: "$60 / شەو",
      ar: "60$ / لليلة",
      en: "$60 / night"
    },

    image:
      "https://images.unsplash.com/photo-1591088398332-8a7791972843?auto=format&fit=crop&w=1200&q=85",

    text: {

      ckb:
        "سێ جێگا یان جێگای دووانە لەگەڵ جێگای تاک؛ گونجاو بۆ خێزانە بچووکەکان.",

      ar:
        "3 أسرّة أو سرير مزدوج مع سرير مفرد، مناسبة للعائلات الصغيرة.",

      en:
        "Three beds or a double bed plus a single bed, suitable for small families."

    }

  },


  suite: {

    title: {
      ckb: "سوویت",
      ar: "الجناح Suite",
      en: "Suite"
    },

    price: {
      ckb: "$90 / شەو",
      ar: "90$ / لليلة",
      en: "$90 / night"
    },

    image:
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=85",

    text: {

      ckb:
        "ژووری نووستنەوەی جیاواز لەگەڵ ژووری دانیشتن و شوێنی فراوانتر. جۆرەکانی Junior، Executive و Presidential.",

      ar:
        "غرفة نوم منفصلة مع غرفة معيشة ومساحة أكبر. منها Junior وExecutive وPresidential.",

      en:
        "A separate bedroom with a living area and more space. Types include Junior, Executive and Presidential."

    }

  },


  connecting: {

    title: {
      ckb: "ژوورە پەیوەستەکان",
      ar: "الغرف المتصلة",
      en: "Connecting Rooms"
    },

    price: {
      ckb: "$80 / شەو",
      ar: "80$ / لليلة",
      en: "$80 / night"
    },

    image:
      "https://images.unsplash.com/photo-1590490359683-658d3d23f972?auto=format&fit=crop&w=1200&q=85",

    text: {

      ckb:
        "دوو ژوور بە دەرگای ناوخۆیی پەیوەندیان بە یەکەوە هەیە؛ زۆر گونجاو بۆ خێزانە گەورەکان.",

      ar:
        "غرفتان بينهما باب داخلي، عملية جداً للعائلات الكبيرة.",

      en:
        "Two rooms connected by an internal door, very practical for larger families."

    }

  },


  view: {

    title: {
      ckb: "ژوور بە پێی دیمەن",
      ar: "غرفة حسب الإطلالة",
      en: "View Room"
    },

    price: {
      ckb: "$55 / شەو",
      ar: "55$ / لليلة",
      en: "$55 / night"
    },

    image:
      "https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=1200&q=85",

    text: {

      ckb:
        "ژوورەکان بەپێی دیمەن جیاوازن: دیمەنی شار، دیمەنی دەریا، دیمەنی مەلەوانگە، دیمەنی باخچە یان جۆری دیلوکس.",

      ar:
        "تختلف الغرف حسب الإطلالة: إطلالة على المدينة، إطلالة على البحر، إطلالة على المسبح، إطلالة على الحديقة، أو غرفة ديلوكس.",

      en:
        "Rooms vary by view: city view, sea view, pool view, garden view, or a deluxe option."

    }

  },


  special: {

    title: {
      ckb: "جۆرە تایبەتەکان",
      ar: "أنواع خاصة",
      en: "Special Types"
    },

    price: {
      ckb: "$40+ / شەو",
      ar: "40$+ / لليلة",
      en: "$40+ / night"
    },

    image:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=85",

    text: {

      ckb:
        "جۆرە تایبەتەکان بریتین لە: ژووری تاک، ژووری خێزانی، ژووری گونجاو بۆ کەسانی خاوەن پێداویستی تایبەت، جێگای جگەرەکێشان یان بێ جگەرەکێشان، هەروەها ئاپارتمان یان ستۆدیۆ بۆ مانەوەی درێژ.",

      ar:
        "تشمل الأنواع الخاصة: غرفة فردية، غرفة عائلية، غرفة لذوي الاحتياجات الخاصة، غرف للمدخنين أو غير المدخنين، بالإضافة إلى شقة أو استوديو للإقامات الطويلة.",

      en:
        "Special types include: single rooms, family rooms, accessible rooms, smoking or non-smoking rooms, and apartments or studios for longer stays."

    }

  }

};
/* ========================================
   CURRENT LANGUAGE
======================================== */

let currentLang =
  localStorage.getItem("myNightLang") || "ckb";


/* ========================================
   APPLY LANGUAGE
======================================== */

function applyLanguage(lang) {

  if (!translations[lang]) {
    lang = "ckb";
  }

  currentLang = lang;

  const dictionary =
    translations[lang];


  /*
     Change HTML language
  */

  document.documentElement.lang = lang;


  /*
     Change direction
  */

  document.documentElement.dir =
    lang === "en"
      ? "ltr"
      : "rtl";


  /*
     Translate all elements
  */

  document
    .querySelectorAll("[data-i18n]")
    .forEach((element) => {

      const key =
        element.dataset.i18n;

      if (
        dictionary[key] === undefined
      ) {
        return;
      }


      /*
         Inputs
      */

      if (
        element.tagName === "INPUT" ||
        element.tagName === "TEXTAREA"
      ) {

        element.placeholder =
          dictionary[key];

      }


      /*
         Normal elements
      */

      else {

        element.textContent =
          dictionary[key];

      }

    });


  /*
     Active language button
  */

  document
    .querySelectorAll(".lang-btn")
    .forEach((button) => {

      button.classList.toggle(
        "active",
        button.dataset.lang === lang
      );

    });


  /*
     Save language
  */

  localStorage.setItem(
    "myNightLang",
    lang
  );


  /*
     Update room page
  */

  updateRoomPageLanguage();
}


/* ========================================
   NAVIGATION
======================================== */

function initNavigation() {

  const menuButton =
    document.getElementById("menuBtn");

  const navigation =
    document.getElementById("mainNav");


  /*
     Mobile menu
  */

  if (
    menuButton &&
    navigation
  ) {

    menuButton.addEventListener(
      "click",
      () => {

        navigation.classList.toggle(
          "open"
        );

      }
    );

  }


  /*
     Close menu after clicking link
  */

  document
    .querySelectorAll(".main-nav a")
    .forEach((link) => {

      link.addEventListener(
        "click",
        () => {

          navigation?.classList.remove(
            "open"
          );

        }
      );

    });

}


/* ========================================
   LANGUAGE BUTTONS
======================================== */

function initLanguageButtons() {

  document
    .querySelectorAll(".lang-btn")
    .forEach((button) => {

      button.addEventListener(
        "click",
        () => {

          applyLanguage(
            button.dataset.lang
          );

        }
      );

    });

}


/* ========================================
   HERO SLIDER
======================================== */

function initHeroSlider() {

  const slides =
    [
      ...document.querySelectorAll(
        ".hero-slide"
      )
    ];

  const dotsContainer =
    document.getElementById(
      "heroDots"
    );


  if (!slides.length) {
    return;
  }


  let currentSlide = 0;


  /*
     Create dots
  */

  slides.forEach(
    (_, index) => {

      if (!dotsContainer) {
        return;
      }

      const dot =
        document.createElement(
          "button"
        );

      dot.type = "button";

      if (index === 0) {
        dot.classList.add(
          "active"
        );
      }

      dot.addEventListener(
        "click",
        () => {

          showSlide(index);

        }
      );

      dotsContainer.appendChild(
        dot
      );

    }
  );
  /*
     Show slide
  */

  function showSlide(index) {

    currentSlide = index;


    slides.forEach(
      (slide, slideIndex) => {

        slide.classList.toggle(
          "active",
          slideIndex === index
        );

      }
    );


    if (dotsContainer) {

      dotsContainer
        .querySelectorAll("button")
        .forEach(
          (dot, dotIndex) => {

            dot.classList.toggle(
              "active",
              dotIndex === index
            );

          }
        );

    }

  }


  /*
     Automatic slider
  */

  setInterval(
    () => {

      const nextSlide =
        (currentSlide + 1) %
        slides.length;

      showSlide(nextSlide);

    },
    5500
  );

}


/* ========================================
   MODAL HELPERS
======================================== */

function openModal(
  modalId,
  image,
  title,
  text,
  price = ""
) {

  const modal =
    document.getElementById(
      modalId
    );

  if (!modal) {
    return;
  }


  const imageElement =
    modal.querySelector("img");

  const titleElement =
    modal.querySelector("h3");

  const textElement =
    modal.querySelector("p");

  const priceElement =
    modal.querySelector(".price");


  if (imageElement) {
    imageElement.src = image;
  }

  if (titleElement) {
    titleElement.textContent =
      title;
  }

  if (textElement) {
    textElement.textContent =
      text;
  }

  if (priceElement) {
    priceElement.textContent =
      price;
  }


  modal.classList.add("show");

  document.body.classList.add(
    "modal-open"
  );

}


/* ========================================
   CLOSE MODAL
======================================== */

function closeModal(modal) {

  if (!modal) {
    return;
  }

  modal.classList.remove(
    "show"
  );

  document.body.classList.remove(
    "modal-open"
  );

}


/* ========================================
   SERVICE MODALS
======================================== */

function initServiceModals() {

  const services = {

    service1: {

      image:
        "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=85",

      title:
        "service1Title",

      text:
        "service1Text"

    },


    service2: {

      image:
        "https://images.unsplash.com/photo-1572331165267-854da2b10ccc?auto=format&fit=crop&w=1200&q=85",

      title:
        "service2Title",

      text:
        "service2Text"

    },


    service3: {

      image:
        "https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?auto=format&fit=crop&w=1200&q=85",

      title:
        "service3Title",

      text:
        "service3Text"

    },


    service4: {

      image:
        "https://images.unsplash.com/photo-1590674899484-d5640e854abe?auto=format&fit=crop&w=1200&q=85",

      title:
        "service4Title",

      text:
        "service4Text"

    }

  };


  document
    .querySelectorAll(
      "[data-modal]"
    )
    .forEach((button) => {

      button.addEventListener(
        "click",
        () => {

          const service =
            services[
              button.dataset.modal
            ];


          if (!service) {
            return;
          }


          const dictionary =
            translations[
              currentLang
            ];


          openModal(

            "serviceModal",

            service.image,

            dictionary[
              service.title
            ],

            dictionary[
              service.text
            ]

          );

        }
      );

    });

}


/* ========================================
   ROOM MODALS
======================================== */

function initRoomModals() {

  document
    .querySelectorAll(
      ".room-modal-btn"
    )
    .forEach((button) => {

      button.addEventListener(
        "click",
        () => {

          const room =
            roomData[
              button.dataset.room
            ];


          if (!room) {
            return;
          }


          openModal(

            "roomModal",

            room.image,
            room.title[
              currentLang
            ],

            room.text[
              currentLang
            ],

            room.price[
              currentLang
            ]

          );

        }
      );

    });

}


/* ========================================
   MODAL CLOSE EVENTS
======================================== */

function initModalClose() {

  /*
     Close buttons
  */

  document
    .querySelectorAll(
      ".modal-close"
    )
    .forEach((button) => {

      button.addEventListener(
        "click",
        () => {

          closeModal(
            button.closest(
              ".modal"
            )
          );

        }
      );

    });


  /*
     Click outside modal
  */

  document
    .querySelectorAll(".modal")
    .forEach((modal) => {

      modal.addEventListener(
        "click",
        (event) => {

          if (
            event.target === modal
          ) {

            closeModal(modal);

          }

        }
      );

    });


  /*
     ESC key
  */

  document.addEventListener(
    "keydown",
    (event) => {

      if (
        event.key !== "Escape"
      ) {
        return;
      }


      document
        .querySelectorAll(
          ".modal.show"
        )
        .forEach((modal) => {

          closeModal(modal);

        });

    }
  );

}


/* ========================================
   ROOMS PAGE
======================================== */

function initRoomsPage() {

  const roomList =
    document.getElementById(
      "roomList"
    );


  /*
     Only run on rooms.html
  */

  if (!roomList) {
    return;
  }


  /*
     Clear old content
  */

  roomList.innerHTML = "";


  /*
     Create all room cards
  */

  Object.entries(roomData)
    .forEach(
      ([roomKey, room]) => {

        const article =
          document.createElement(
            "article"
          );


        article.className =
          "room-full-card";


        article.innerHTML = `

          <img
            src="${room.image}"
            alt="${room.title[currentLang]}"
          >

          <div>

            <h2>
              ${room.title[currentLang]}
            </h2>

            <div class="price">
              ${room.price[currentLang]}
            </div>

            <p>
              ${room.text[currentLang]}
            </p>

            <button
              class="btn primary room-page-modal-btn"
              data-room="${roomKey}"
              type="button"
            >
              ${translations[currentLang].more}
            </button>

          </div>

        `;


        roomList.appendChild(
          article
        );

      }
    );


  /*
     Add modal buttons
  */

  document
    .querySelectorAll(
      ".room-page-modal-btn"
    )
    .forEach((button) => {

      button.addEventListener(
        "click",
        () => {

          const room =
            roomData[
              button.dataset.room
            ];


          openModal(

            "roomModal",

            room.image,

            room.title[
              currentLang
            ],

            room.text[
              currentLang
            ],

            room.price[
              currentLang
            ]

          );

        }
      );

    });

}


/* ========================================
   UPDATE ROOMS PAGE LANGUAGE
======================================== */

function updateRoomPageLanguage() {

  const roomList =
    document.getElementById(
      "roomList"
    );


  if (!roomList) {
    return;
  }


  initRoomsPage();

}


/* ========================================
   WHATSAPP FORM
======================================== */

function initWhatsappForm() {

  const form =
    document.getElementById(
      "whatsappForm"
    );


  if (!form) {
    return;
  }


  form.addEventListener(
    "submit",
    (event) => {

      event.preventDefault();


      const name =
        document
          .getElementById(
            "guestName"
          )
          ?.value
          .trim();


      const phone =
        document
          .getElementById(
            "guestPhone"
          )
          ?.value
          .trim();
          const message =
        document
          .getElementById(
            "guestMessage"
          )
          ?.value
          .trim();


      if (
        !name ||
        !phone ||
        !message
      ) {

        return;

      }


      /*
         WhatsApp message
      */

      const whatsappMessage =
        `My Night Hotel\n` +
        `Name: ${name}\n` +
        `Phone: ${phone}\n` +
        `Message: ${message}`;


      const whatsappURL =

        "https://wa.me/9647830929916" +

        "?text=" +

        encodeURIComponent(
          whatsappMessage
        );


      /*
         Open WhatsApp
      */

      window.open(
        whatsappURL,
        "_blank"
      );

    }
  );

}


/*
/* ========================================
   START WEBSITE
======================================== */

document.addEventListener(
  "DOMContentLoaded",
  () => {


    /*
       Language
    */

    applyLanguage(
      currentLang
    );


    /*
       Navigation
    */

    initNavigation();


    /*
       Language buttons
    */

    initLanguageButtons();


    /*
       Hero slider
    */

    initHeroSlider();


    /*
       Services
    */

    initServiceModals();


    /*
       Rooms
    */

    initRoomModals();


    /*
       Modal close
    */

    initModalClose();


    /*
       Rooms page
    */

    initRoomsPage();


    /*
       WhatsApp
    */

    initWhatsappForm();

  }
);