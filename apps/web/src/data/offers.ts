export interface ShowroomOffer {
  id: string;
  titleEn: string;
  titleKn: string;
  category: string;
  badgeEn: string;
  badgeKn: string;
  descriptionEn: string;
  descriptionKn: string;
  startDate: string; // ISO format
  endDate: string; // ISO format
  termsEn: string[];
  termsKn: string[];
  whatsappInquiryKeyword: string;
}

export const SHOWROOM_OFFERS: ShowroomOffer[] = [
  {
    id: "tv-exchange-bonus",
    titleEn: "Smart TV Old-for-New Exchange Bonus",
    titleKn: "ಹಳೆಯ ಟಿವಿ ಬದಲಿಗೆ ಹೊಸ 4K ಸ್ಮಾರ್ಟ್ ಟಿವಿ ಎಕ್ಸ್‌ಚೇಂಜ್ ಆಫರ್",
    category: "Smart TVs",
    badgeEn: "Showroom Exchange",
    badgeKn: "ಶೋರೂಂ ಎಕ್ಸ್‌ಚೇಂಜ್",
    descriptionEn: "Bring your old working or non-working CRT/LCD/LED TV and get up to ₹5,000 instant value deduction on new 43\" and 55\" Sony, LG, or Samsung 4K TVs.",
    descriptionKn: "ನಿಮ್ಮ ಹಳೆಯ ಟಿವಿಯನ್ನು ನೀಡಿ, ಸೋನಿ, ಎಲ್‌ಜಿ ಅಥವಾ ಸ್ಯಾಮ್‌ಸಂಗ್ 43 ಮತ್ತು 55 ಇಂಚಿನ ಹೊಸ 4K ಟಿವಿಗಳ ಮೇಲೆ ₹5,000 ವರೆಗೆ ತಕ್ಷಣದ ರಿಯಾಯಿತಿ ಪಡೆಯಿರಿ.",
    startDate: "2026-11-01",
    endDate: "2026-12-31",
    termsEn: [
      "Physical TV inspection required at showroom counter on B.H. Road.",
      "Exchange valuation depends on brand, screen size, and physical condition.",
      "Applicable strictly on select 4K UHD smart models in stock.",
      "Cannot be clubbed with unapproved external online vouchers.",
    ],
    termsKn: [
      "ಬಿ.ಎಚ್. ರಸ್ತೆ ಶೋರೂಂನಲ್ಲಿ ಟಿವಿ ಪರಿಶೀಲನೆ ಕಡ್ಡಾಯ.",
      "ಸ್ಕ್ರೀನ್ ಗಾತ್ರ ಮತ್ತು ಸ್ಥಿತಿಯ ಮೇಲೆ ನಿಖರ ಮೌಲ್ಯ ನಿರ್ಧಾರ.",
      "ಆಯ್ದ 4K ಸ್ಮಾರ್ಟ್ ಮಾದರಿಗಳಿಗೆ ಮಾತ್ರ ಅನ್ವಯ.",
    ],
    whatsappInquiryKeyword: "TV Exchange Scheme",
  },
  {
    id: "ac-installation-combo",
    titleEn: "Inverter AC Complete Summer Comfort Package",
    titleKn: "ಇನ್‌ವರ್ಟರ್ ಎಸಿ ಕಂಪ್ಲೀಟ್ ಸಮ್ಮರ್ ಪ್ಯಾಕೇಜ್ (ಉಚಿತ ಫಿಟ್ಟಿಂಗ್ ನೆರವು)",
    category: "Air Conditioners",
    badgeEn: "Installation Support",
    badgeKn: "ಇನ್‌ಸ್ಟಾಲೇಶನ್ ಆಫರ್",
    descriptionEn: "Purchase Daikin or Voltas 1.5 Ton Split AC and receive manufacturer standard installation coordination plus 100% pure copper interconnecting piping.",
    descriptionKn: "ಡೈಕಿನ್ ಅಥವಾ ವೋಲ್ಟಾಸ್ 1.5 ಟನ್ ಸ್ಪ್ಲಿಟ್ ಎಸಿ ಖರೀದಿಯೊಂದಿಗೆ ಅಧಿಕೃತ ತಂತ್ರಜ್ಞರ ಇನ್‌ಸ್ಟಾಲೇಶನ್ ನೆರವು ಮತ್ತು ತಾಮ್ರದ ಪೈಪಿಂಗ್ ಬೆಂಬಲ.",
    startDate: "2026-11-01",
    endDate: "2026-12-31",
    termsEn: [
      "Standard indoor-to-outdoor pipe length covered up to manufacturer kit limit (3m).",
      "Civil masonry or electrical cabling beyond standard kit charged as per brand rate card.",
      "Installation by certified brand service center technicians.",
    ],
    termsKn: [
      "ಸ್ಟ್ಯಾಂಡರ್ಡ್ ಕಿಟ್ ಒಳಗೊಂಡ ಪೈಪಿಂಗ್ ವ್ಯಾಪ್ತಿಗೆ ಅನ್ವಯ (3 ಮೀಟರ್).",
      "ಹೆಚ್ಚುವರಿ ವೈರಿಂಗ್ ಕೆಲಸಗಳಿಗೆ ಕಂಪನಿ ದರ ಅನ್ವಯಿಸುತ್ತದೆ.",
    ],
    whatsappInquiryKeyword: "AC Summer Installation Package",
  },
  {
    id: "fridge-emi-scheme",
    titleEn: "Zero Down Payment 0% Easy EMI on Double Door Refrigerators",
    titleKn: "ಡಬಲ್ ಡೋರ್ ಫ್ರಿಡ್ಜ್‌ಗಳ ಮೇಲೆ 0% ಬಡ್ಡಿ ರಹಿತ ಸುಲಭ ಇಎಂಐ ಸೌಲಭ್ಯ",
    category: "Refrigerators",
    badgeEn: "Spot Finance Approval",
    badgeKn: "ಸ್ಥಳದಲ್ಲೇ ಇಎಂಐ",
    descriptionEn: "Upgrade to frost-free cooling with zero advance down payment. Walk in with your Aadhaar and bank details for 5-minute spot approval via Bajaj Finserv or HDB.",
    descriptionKn: "ಯಾವುದೇ ಮುಂಗಡ ಹಣವಿಲ್ಲದೆ ಹೊಸ ಫ್ರಿಡ್ಜ್ ಮನೆಗೆ ತನ್ನಿ. ಬಜಾಜ್ ಫಿನ್‌ಸರ್ವ್ ಅಥವಾ ಎಚ್‌ಡಿಬಿ ಮೂಲಕ ಕೇವಲ 5 ನಿಮಿಷಗಳಲ್ಲಿ ಸ್ಥಳದಲ್ಲೇ ಇಎಂಐ ಅನುಮೋದನೆ.",
    startDate: "2026-11-01",
    endDate: "2026-12-31",
    termsEn: [
      "Finance approval is at the sole discretion of the NBFC / finance partner.",
      "Processing fees and nominal documentation charges as per NBFC policy.",
      "Customer must be 21+ with a valid Indian bank account and PAN.",
    ],
    termsKn: [
      "ಫೈನಾನ್ಸ್ ಅನುಮೋದನೆ ಫೈನಾನ್ಸ್ ಕಂಪನಿಯ ನಿಯಮಗಳಿಗೆ ಒಳಪಟ್ಟಿರುತ್ತದೆ.",
      "21 ವರ್ಷ ಮೇಲ್ಪಟ್ಟ ಮಾನ್ಯ ಬ್ಯಾಂಕ್ ಖಾತೆ ಹೊಂದಿರುವ ಗ್ರಾಹಕರಿಗೆ ಅನ್ವಯ.",
    ],
    whatsappInquiryKeyword: "0% EMI Refrigerator Scheme",
  },
  {
    id: "kitchen-combo-bonus",
    titleEn: "Home Appliance Festival Kitchen Combo",
    titleKn: "ಗೃಹೋಪಯೋಗಿ ವಸ್ತುಗಳ ಹಬ್ಬದ ಕಿಚನ್ ಕಾಂಬೋ ರಿಯಾಯಿತಿ",
    category: "Kitchen & Washers",
    badgeEn: "Special Bundle",
    badgeKn: "ವಿಶೇಷ ಕಾಂಬೋ",
    descriptionEn: "Buy any Washing Machine or Refrigerator above ₹20,000 and get a Philips or Bajaj 3-Jar Mixer Grinder at an exclusive 30% showroom bundle discount.",
    descriptionKn: "₹20,000 ಕ್ಕಿಂತ ಹೆಚ್ಚಿನ ವಾಷಿಂಗ್ ಮೆಷಿನ್ ಅಥವಾ ಫ್ರಿಡ್ಜ್ ಖರೀದಿಸಿದರೆ, ಫಿಲಿಪ್ಸ್ ಅಥವಾ ಬಜಾಜ್ ಮಿಕ್ಸರ್ ಗ್ರೈಂಡರ್ ಮೇಲೆ ನೇರ 30% ರಿಯಾಯಿತಿ.",
    startDate: "2026-11-01",
    endDate: "2026-12-31",
    termsEn: [
      "Offer valid on single-invoice showroom purchases.",
      "Subject to mixer grinder stock availability at the showroom.",
    ],
    termsKn: [
      "ಒಂದೇ ಬಿಲ್‌ನಲ್ಲಿ ಖರೀದಿಸುವ ಗ್ರಾಹಕರಿಗೆ ಅನ್ವಯ.",
      "ಸ್ಟಾಕ್ ಲಭ್ಯತೆಗೆ ಒಳಪಟ್ಟಿರುತ್ತದೆ.",
    ],
    whatsappInquiryKeyword: "Festival Kitchen Combo",
  },
];
