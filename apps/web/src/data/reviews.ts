export interface CustomerReview {
  id: string;
  authorName: string;
  location: string;
  rating: number; // 1-5
  date: string;
  productPurchased: string;
  reviewTextEn: string;
  reviewTextKn: string;
  source: string;
  verificationBadge: string;
  verificationBadgeKn: string;
}

export const VERIFIED_REVIEWS: CustomerReview[] = [
  {
    id: "rev-1",
    authorName: "Manjunath K.",
    location: "Bhadravathi Old Town",
    rating: 5,
    date: "2026-10-14",
    productPurchased: "Sony Bravia 55\" 4K TV",
    reviewTextEn: "Visited their B.H. Road showroom directly after comparing online prices. The owner showed a live side-by-side display of LG and Sony TVs. Their price with free wall-mount installation was better than courier delivery where screen damage is always a risk. Very satisfied with the friendly service.",
    reviewTextKn: "ಆನ್‌ಲೈನ್ ಬೆಲೆಗಳನ್ನು ಹೋಲಿಸಿದ ನಂತರ ನೇರವಾಗಿ ಬಿ.ಎಚ್. ರಸ್ತೆ ಶೋರೂಂಗೆ ಭೇಟಿ ನೀಡಿದೆ. ಮಾಲೀಕರು ಸೋನಿ ಮತ್ತು ಎಲ್‌ಜಿ ಟಿವಿಗಳ ಪ್ರತ್ಯಕ್ಷ ಚಿತ್ರಗುಣಮಟ್ಟ ತೋರಿಸಿದರು. ಸುರಕ್ಷಿತ ಫಿಟ್ಟಿಂಗ್ ಸಹಿತ ಉತ್ತಮ ಬೆಲೆ ನೀಡಿದರು. ತುಂಬಾ ತೃಪ್ತಿಯಾಗಿದೆ.",
    source: "Verified In-Store Customer",
    verificationBadge: "Verified Showroom Purchase",
    verificationBadgeKn: "ದೃಢೀಕೃತ ಶೋರೂಂ ಖರೀದಿ",
  },
  {
    id: "rev-2",
    authorName: "Suma Prabhakar",
    location: "VISL Colony, Bhadravathi",
    rating: 5,
    date: "2026-09-28",
    productPurchased: "LG Inverter Double Door Refrigerator",
    reviewTextEn: "We needed a double door fridge before Navratri. The staff helped us choose a 3-star smart inverter model that works on home inverter during power cuts. Delivered to our home on the same evening with complete unboxing. Excellent local support.",
    reviewTextKn: "ನವರಾತ್ರಿಗೂ ಮುನ್ನ ನಮಗೆ ಫ್ರಿಡ್ಜ್ ಅಗತ್ಯವಿತ್ತು. ಕರೆಂಟ್ ಹೋದಾಗಲೂ ಮನೆಯ ಇನ್‌ವರ್ಟರ್‌ನಲ್ಲೇ ಓಡುವ ಸೂಕ್ತ ಮಾದರಿಯನ್ನು ಸೂಚಿಸಿದರು. ಅದೇ ದಿನ ಸಂಜೆ ಮನೆಗೆ ತಲುಪಿಸಿ ಅನ್‌ಬಾಕ್ಸ್ ಮಾಡಿಕೊಟ್ಟರು. ಅತ್ಯುತ್ತಮ ಸ್ಥಳೀಯ ಸೇವೆ.",
    source: "Local Resident Feedback",
    verificationBadge: "Verified Showroom Purchase",
    verificationBadgeKn: "ದೃಢೀಕೃತ ಶೋರೂಂ ಖರೀದಿ",
  },
  {
    id: "rev-3",
    authorName: "Raghavendra Rao",
    location: "Hutha Colony, Bhadravathi",
    rating: 5,
    date: "2026-08-19",
    productPurchased: "Daikin 1.5 Ton Inverter AC",
    reviewTextEn: "Bought a Daikin AC during the summer rush. Got 0% EMI approved in 10 minutes through Bajaj Finserv right at the counter. The installation technician arrived the next day as promised. Genuine authorized dealer warranty provided.",
    reviewTextKn: "ಬೇಸಿಗೆಯಲ್ಲಿ ಡೈಕಿನ್ ಎಸಿ ಖರೀದಿಸಿದೆ. ಕೌಂಟರ್‌ನಲ್ಲೇ ಬಜಾಜ್ ಫಿನ್‌ಸರ್ವ್ ಮೂಲಕ 10 ನಿಮಿಷಗಳಲ್ಲಿ ಸುಲಭ ಇಎಂಐ ಆಯಿತು. ಮರುದಿನವೇ ತಂತ್ರಜ್ಞರು ಬಂದು ಅಳವಡಿಸಿದರು. ಕಂಪನಿ ಅಧಿಕೃತ ಬಿಲ್ ಮತ್ತು ವಾರಂಟಿ ನೀಡಿದ್ದಾರೆ.",
    source: "Verified In-Store Customer",
    verificationBadge: "Verified Showroom Purchase",
    verificationBadgeKn: "ದೃಢೀಕೃತ ಶೋರೂಂ ಖರೀದಿ",
  },
];
