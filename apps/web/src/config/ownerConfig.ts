/**
 * ==============================================================================
 * OWNER CONFIGURATION FILE - SHIVA'S ELECTRONICS & HOME APPLIANCES
 * ==============================================================================
 * 
 * NOTE FOR THE OWNER / DEVELOPER:
 * You can easily update your shop details, placeholders, phone numbers, and
 * links right here. Look for the `/* === OWNER_CONFIG: ... === * /` tags below.
 * All changes here will instantly reflect across the entire website.
 * ==============================================================================
 */

export interface OwnerConfig {
  shop: {
    name: string;
    tagline: string;
    kannadaName: string;
    kannadaTagline: string;
    address: {
      line1: string;
      landmark: string;
      area: string;
      city: string;
      district: string;
      state: string;
      pincode: string;
      fullAddress: string;
    };
    timings: {
      weekdays: string;
      sunday: string;
    };
    gstin: string; // Statutory GST number
    establishedYear: number;
  };
  contact: {
    primaryPhone: string;
    secondaryPhone: string;
    whatsappPhone: string;
    email: string;
    whatsappPrefillMessageEn: string;
    whatsappPrefillMessageKn: string;
  };
  social: {
    instagram: string;
    linktree: string;
    googleMapsEmbedUrl: string;
    googleMapsDirectionsUrl: string;
  };
  securityAndFraud: {
    officialUpiId: string; // VPA displayed on Beware-of-Fraud page
    fraudAdvisoryNote: string;
  };
  grievance: {
    officerName: string;
    officerTitle: string;
    officerEmail: string;
    officerPhone: string;
    resolutionTimelineDays: number;
  };
  compliance: {
    eWasteRecyclingPartner: string;
    eWasteContactNumber: string;
  };
  // E-commerce psychological anchors & local consumer conversion hooks
  conversionHooks: {
    trustBadges: Array<{
      id: string;
      icon: string;
      titleEn: string;
      titleKn: string;
      descEn: string;
      descKn: string;
    }>;
    financePartners: string[];
    localAdvantages: Array<{
      titleEn: string;
      titleKn: string;
      descEn: string;
      descKn: string;
    }>;
  };
}

export const OWNER_CONFIG: OwnerConfig = {
  shop: {
    name: "Shiva's Electronics & Home Appliances",
    tagline: "Bhadravathi's Most Trusted Electronics & Appliance Showroom",
    kannadaName: "ಶಿವ'ಸ್ ಎಲೆಕ್ಟ್ರಾನಿಕ್ಸ್ & ಹೋಮ್ ಅಪ್ಲೈಯನ್ಸಸ್",
    kannadaTagline: "ಭದ್ರಾವತಿಯ ವಿಶ್ವಾಸಾರ್ಹ ಎಲೆಕ್ಟ್ರಾನಿಕ್ಸ್ ಮತ್ತು ಗೃಹೋಪಯೋಗಿ ವಸ್ತುಗಳ ಮಳಿಗೆ",
    address: {
      line1: "Bengaluru - Honnavar Road (B.H. Road)",
      landmark: "Opposite Kanchana Hotel, Near Railway Station",
      area: "Vishweshvaraiah Iron and Steel Plant (VISL) Area",
      city: "Bhadravathi",
      district: "Shivamogga",
      state: "Karnataka",
      pincode: "577301",
      fullAddress:
        "B.H. Road, Opposite Kanchana Hotel, Near Railway Station, VISL Area, Bhadravathi, Karnataka – 577301",
    },
    timings: {
      weekdays: "9:30 AM – 9:00 PM (Monday to Saturday)",
      sunday: "10:00 AM – 8:00 PM (Sunday)",
    },
    /* === OWNER_CONFIG: GSTIN (Replace placeholder with your 15-digit GST Number) === */
    gstin: "{{SHOP_GSTIN}}",
    
    /* === OWNER_CONFIG: Year Established (Replace with your actual launch year) === */
    establishedYear: 2010,
  },

  contact: {
    /* === OWNER_CONFIG: Primary Customer Calling Number === */
    primaryPhone: "+91 90357 15455",

    /* === OWNER_CONFIG: Secondary / Landline Number === */
    secondaryPhone: "+91 80438 06132",

    /* === OWNER_CONFIG: WhatsApp Business Number (Digits only for wa.me link) === */
    whatsappPhone: "919035715455",

    /* === OWNER_CONFIG: Official Shop Email === */
    email: "contact@shivaselectronics.in",

    /* === Conversion-Optimized Pre-filled WhatsApp Templates (Zepto / Amazon speed style) === */
    whatsappPrefillMessageEn:
      "Hello Shiva's Electronics! I am interested in checking current in-store showroom offers and product availability for: ",
    whatsappPrefillMessageKn:
      "ನಮಸ್ಕಾರ ಶಿವ'ಸ್ ಎಲೆಕ್ಟ್ರಾನಿಕ್ಸ್! ನಾನು ಶೋರೂಂ ಕೊಡುಗೆಗಳು ಮತ್ತು ಲಭ್ಯತೆಯ ವಿವರಗಳನ್ನು ತಿಳಿಯಲು ಬಯಸುತ್ತೇನೆ: ",
  },

  social: {
    /* === Confirmed Official Instagram Handle === */
    instagram: "https://www.instagram.com/shivaselectonics/",

    /* === Confirmed Linktree Page === */
    linktree: "https://linktr.ee/shivaselectronics",

    /* Google Maps Directions URL (Opens native Google Maps for walk-in directions) */
    googleMapsDirectionsUrl:
      "https://maps.google.com/?q=Shiva's+Electronics+and+Home+Appliances+BH+Road+Bhadravathi+Karnataka+577301",
    googleMapsEmbedUrl: "",
  },

  securityAndFraud: {
    /* === OWNER_CONFIG: Official UPI ID / VPA (To prevent customer advance fraud) === */
    officialUpiId: "{{SHOP_UPI_ID}}",
    fraudAdvisoryNote:
      "CRITICAL SECURITY ADVISORY: Shiva's Electronics NEVER requests advance payments via random QR codes, OTPs, or debit/credit card CVVs through WhatsApp or SMS. Always pay directly at our physical showroom billing counter or verify our official UPI ID.",
  },

  grievance: {
    /* === OWNER_CONFIG: Grievance Redressal Officer (DPDP Act 2023 Statutory Requirement) === */
    officerName: "{{GRIEVANCE_OFFICER_NAME}}",
    officerTitle: "Grievance Redressal Officer & Manager",
    officerEmail: "{{GRIEVANCE_OFFICER_EMAIL}}",
    officerPhone: "+91 90357 15455",
    resolutionTimelineDays: 30,
  },

  compliance: {
    /* === OWNER_CONFIG: E-Waste Collection & Recycling Partner === */
    eWasteRecyclingPartner: "{{E_WASTE_PARTNER_INFO}}",
    eWasteContactNumber: "+91 90357 15455",
  },

  /*
   * ============================================================================
   * CONSUMER PSYCHOLOGY & CONVERSION STRATEGY (Amazon, Flipkart, Reliance Digital)
   * Designed to attract, instill rock-solid trust, and drive showroom walk-ins:
   * ============================================================================
   */
  conversionHooks: {
    trustBadges: [
      {
        id: "brand-warranty",
        icon: "ShieldCheck",
        titleEn: "100% Genuine Brand Warranty",
        titleKn: "100% ಅಧಿಕೃತ ಕಂಪನಿ ವಾರಂಟಿ",
        descEn: "Full manufacturer warranty directly honoured by official brand service centers.",
        descKn: "ಅಧಿಕೃತ ಬ್ರ್ಯಾಂಡ್ ಸೇವಾ ಕೇಂದ್ರಗಳಿಂದ ನೇರ ಕಂಪನಿ ವಾರಂಟಿ.",
      },
      {
        id: "live-demo",
        icon: "Tv",
        titleEn: "Hands-on In-Store Demo",
        titleKn: "ಖುದ್ದು ಪರೀಕ್ಷಿಸಿ, ನೋಡಿ ಖರೀದಿಸಿ",
        descEn: "Experience 4K TVs, soundbars, and refrigerators in person before you spend a single rupee.",
        descKn: "ಖರೀದಿಸುವ ಮುನ್ನ ಶೋರೂಂನಲ್ಲಿ ಪ್ರತ್ಯಕ್ಷ ಅನುಭವ ಪಡೆಯಿರಿ.",
      },
      {
        id: "speed-delivery",
        icon: "Truck",
        titleEn: "Express Bhadravathi Delivery",
        titleKn: "ತ್ವರಿತ ಉಚಿತ ಮನೆ ವಿತರಣೆ",
        descEn: "Safe, transit-insured doorstep delivery and professional unboxing across Bhadravathi.",
        descKn: "ಭದ್ರಾವತಿಯಾದ್ಯಂತ ಸುರಕ್ಷಿತ ಮತ್ತು ತ್ವರಿತ ಡೆಲಿವರಿ.",
      },
      {
        id: "easy-emi",
        icon: "CreditCard",
        titleEn: "Instant 0% Easy EMI Schemes",
        titleKn: "ಸುಲಭ ಕಂತುಗಳ ಸೌಲಭ್ಯ (0% EMI)",
        descEn: "Instant spot approvals with Bajaj Finserv, HDB Financial, and TVS Credit.",
        descKn: "ಬಜಾಜ್ ಫಿನ್‌ಸರ್ವ್ ಮತ್ತು ಇತರೆ ಪ್ರಮುಖ ಫೈನಾನ್ಸ್ ಮೂಲಕ ಸುಲಭ ಇಎಂಐ.",
      },
      {
        id: "after-sales",
        icon: "Wrench",
        titleEn: "Dedicated After-Sales Care",
        titleKn: "ವಿಶ್ವಾಸಾರ್ಹ ಮಾರಾಟೋತ್ತರ ಸೇವೆ",
        descEn: "Direct local showroom coordination for AC installation, TV mounting, and servicing.",
        descKn: "ಅನುಸ್ಥಾಪನೆ ಮತ್ತು ಸರ್ವೀಸ್‌ಗೆ ನೇರ ಶೋರೂಂ ಬೆಂಬಲ.",
      },
    ],

    financePartners: [
      "Bajaj Finserv",
      "HDB Financial Services",
      "TVS Credit",
      "IDFC FIRST Bank",
      "Major Credit/Debit Card EMIs",
    ],

    // Why buy local showroom vs online transit risk (Flipkart/Amazon risk mitigation)
    localAdvantages: [
      {
        titleEn: "Zero Transit Damage Risk",
        titleKn: "ಸಾಗಾಣಿಕಾ ಹಾನಿಯ ಚಿಂತೆಯಿಲ್ಲ",
        descEn:
          "Unlike courier shipments that can arrive with cracked screens or dented bodies, every appliance is opened, tested, and verified right in front of your eyes.",
        descKn:
          "ಆನ್‌ಲೈನ್ ಪಾರ್ಸೆಲ್‌ಗಳಂತೆ ಮುರಿದ ಅಥವಾ ಹಾನಿಗೊಳಗಾದ ವಸ್ತುಗಳ ಭಯವಿಲ್ಲದೆ, ಕಣ್ಣೆದುರೇ ಪರಿಶೀಲಿಸಿ ಪಡೆಯಿರಿ.",
      },
      {
        titleEn: "Showroom In-Store Festival Pricing",
        titleKn: "ಹಬ್ಬದ ವಿಶೇಷ ಶೋರೂಂ ರಿಯಾಯಿತಿಗಳು",
        descEn:
          "Get bundle offers, free accessories, and exchange bonuses that online algorithms cannot match.",
        descKn:
          "ಆನ್‌ಲೈನ್‌ಗಿಂತಲೂ ಉತ್ತಮ ಹಬ್ಬದ ಆಫರ್‌ಗಳು, ಎಕ್ಸ್‌ಚೇಂಜ್ ಬೋನಸ್ ಮತ್ತು ಉಚಿತ ಪರಿಕರಗಳು.",
      },
      {
        titleEn: "Personal Local Relationship",
        titleKn: "ಸ್ಥಳೀಯ ಸ್ನೇಹಪರ ಸೇವೆ",
        descEn:
          "You are not dealing with an anonymous bot. Walk into our B.H. Road showroom anytime for friendly assistance.",
        descKn:
          "ರೋಬೋಟ್‌ಗಳ ಜೊತೆ ಮಾತನಾಡುವ ಅಗತ್ಯವಿಲ್ಲ. ನಮ್ಮ ಸ್ಥಳೀಯ ಶೋರೂಂಗೆ ಯಾವುದೇ ಸಮಯದಲ್ಲಿ ಭೇಟಿ ನೀಡಿ.",
      },
    ],
  },
};
