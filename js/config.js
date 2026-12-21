/**
 * Wedding Invitation Configuration
 * --------------------------------
 * Update couple details, event schedule, venue info, and couple photos here.
 * All three pages automatically read from this single source of truth.
 */
const WEDDING_CONFIG = {
  pageTitle: "Zunaid & Sharveen · Sadeed & Safreen — Save the Date",

  introVideo: {
    enabled: true,
    posterSrc: "assets/media/envelope-cover.webp",
    src: "assets/media/opening-reveal.mp4",
    openLabel: "Tap to Open Invitation",
    fadeBeforeEndSeconds: 1.15,
  },

  audio: {
    enabled: true,
    src: "assets/media/background-music.mp3",
    loop: true,
  },

  couple: {
    groomNames: ["Zunaid", "Sadeed"],
    brideNames: ["Sharveen", "Safreen"],
    pairs: [
      { groom: "Zunaid", bride: "Sharveen" },
      { groom: "Sadeed", bride: "Safreen" },
    ],
  },

  event: {
    coverHeading: "WEDDING",
    leadLine1: "together with our families",
    leadLine2: "joyfully invite you to celebrate",
    dateFull: "Wednesday, 23 December 2026",
    dateUppercase: "WEDNESDAY, 23 DECEMBER 2026",
    day: "Wednesday",
    date: "23 December 2026",
    time: "11:00 AM",
    dateDots: "23 · 12 · 2026",
    isoDateTime: "2026-12-23T11:00:00+05:30",
    durationHours: 4,
  },

  venue: {
    name: "Zara Convention Centre",
    address: "Ganjimata, Kaikamba",
    mapsUrl: "https://maps.app.goo.gl/uyACWPoVnKaNwzJo9?g_st=ic",
    mapsEmbedUrl: "https://www.google.com/maps?q=Zara+Convention+Centre,+Ganjimata,+Kaikamba&output=embed",
    mapsLabel: "Open in Google Maps",
  },

  pages: {
    page2: {
      heading: "WEDDING CEREMONY",
    },
    page3: {
      // Built from the provided venue & event details; update here when additional details are provided
      heading: "VENUE & LOCATION",
      subLabel: "Join us at",
      scheduleNote: "Wednesday, 23 December 2026 · 11:00 AM",
    },
  },

  /**
   * Floral Corner Assets
   * --------------------
   * Exact cropped corners from the supplied transparent floral PNG for crisp,
   * lightweight GPU rendering without stretching or re-decoding oversized textures.
   */
  florals: {
    asset: "assets/media/florals/top-left.webp",
    cornerAssets: {
      "top-left": "assets/media/florals/top-left.webp",
      "top-right": "assets/media/florals/top-right.webp",
      "bottom-left": "assets/media/florals/bottom-left.webp",
      "bottom-right": "assets/media/florals/bottom-right.webp",
    },
    corners: ["top-left", "top-right", "bottom-left", "bottom-right"],
  },

  /**
   * Couple Photos
   * -------------
   * To replace a placeholder with a real photo:
   * 1. Place the image file in assets/photos/ (e.g., couple-page1.png)
   * 2. Set the path string below (e.g., "assets/photos/couple-page1.png")
   * 3. Set mode to "cutout" for transparent PNGs or "framed" for rectangular/portrait photos
   */
  photos: {
    mode: "cutout", // "cutout" | "framed"
    page1: {
      src: "assets/media/couple-cutout.webp",
      alt: "Wedding couple illustration",
      placeholderLabel: "Couple Photo 1",
      placeholderHint: "Add image in config.js",
    },
    page2: {
      src: "assets/media/couple-cutout.webp",
      alt: "Wedding couple illustration",
      placeholderLabel: "Couple Photo 2",
      placeholderHint: "Add image in config.js",
    },
    page3: {
      src: "assets/media/couple-cutout.webp",
      alt: "Wedding couple illustration",
      placeholderLabel: "Couple Photo 3",
      placeholderHint: "Add image in config.js",
    },
  },

  /**
   * Page 4 Onward — Scrolling Editorial Cards
   * -----------------------------------------
   * Reuses the couple, event, and venue data above without inventing missing details.
   */
  cards: {
    cordial: {
      bismillah: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
      heading: "CORDIAL INVITATION",
      intro: "WE CORDIALLY INVITE YOUR ESTEEMED PRESENCE & BLESSINGS WITH FAMILY",
      occasion: "ON THE AUSPICIOUS OCCASION OF THE MARRIAGE OF",
    },
    scratch: {
      heading: "A SECRET FOR YOU",
      buttonLabel: "SCRATCH TO REVEAL",
      caption: "✦ SCRATCH TO REVEAL OUR WEDDING DATE ✦",
    },
    countdown: {
      heading: "COUNTING DOWN",
      caption: "...until the celebration begins",
    },
    note: {
      heading: "A NOTE FOR YOU",
      body: "With hearts full of love and joy, we invite you to share in the celebration of our marriage and the beginning of our forever.",
    },
    blessing: {
      heading: "A BLESSING",
      arabic: "وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً",
      translation: "And of His signs is that He created for you from yourselves mates that you may find tranquillity in them; and He placed between you affection and mercy.",
      reference: "SURAH AR-RUM · 30:21",
    },
    findUs: {
      heading: "FIND US · WEDDING",
      openMapLabel: "Open in Maps",
      directionsLabel: "DIRECTIONS →",
      calendarLabel: "ADD TO CALENDAR",
    },
    contact: {
      heading: "CONTACT",
      phones: [
        {
          display: "+91 96864 84511",
          tel: "+919686484511",
          subtitle: "FOR ANY ENQUIRIES",
        },
        {
          display: "+91 70222 60437",
          tel: "+917022260437",
          subtitle: "FOR ANY ENQUIRIES",
        },
      ],
      whatsapp: {
        title: "WhatsApp",
        subtitle: "SEND YOUR WISHES & DUAS",
        number: "919686484511",
        buttonLabel: "MESSAGE →",
      },
    },
    closing: {
      duaHeading: "A DUA FOR THE NEWLYWEDS",
      arabicDua: "بَارَكَ اللَّهُ لَكُمَا وَبَارَكَ عَلَيْكُمَا وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ",
      translation: "“May Allah bless you both, shower His blessings upon you, and unite you in goodness.”",
      closingNote: "Kindly remember us in your duas",
      shareLabel: "SHARE THE INVITATION",
      footer: "CREATED WITH LOVE",
    },
  },
};
