export interface Product {
  id: string;
  name: string;
  nameKn: string;
  category: 'tvs' | 'refrigerators' | 'washers' | 'acs' | 'kitchen';
  brand: string;
  modelNumber: string;
  mrp: number; // Maximum Retail Price inclusive of all taxes (Legal Metrology)
  showroomAdvantageNote: string;
  showroomAdvantageNoteKn: string;
  beeRating?: number; // Bureau of Energy Efficiency Stars (1-5)
  bisNumber?: string; // BIS Compulsory Registration Scheme R-number
  warranty: string;
  warrantyKn: string;
  features: string[];
  featuresKn: string[];
  badge?: string;
  badgeKn?: string;
  inStock?: boolean;
}

export const PRODUCTS_CATALOG: Product[] = [
  // ==========================================
  // SMART TVs
  // ==========================================
  {
    id: "sony-bravia-55-4k",
    name: "Sony Bravia 55\" 4K Ultra HD Smart LED Google TV",
    nameKn: "ಸೋನಿ ಬ್ರಾವಿಯಾ 55 ಇಂಚಿನ 4K ಅಲ್ಟ್ರಾ ಎಚ್‌ಡಿ ಗೂಗಲ್ ಸ್ಮಾರ್ಟ್ ಟಿವಿ",
    category: "tvs",
    brand: "Sony",
    modelNumber: "KD-55X74L",
    mrp: 57990,
    showroomAdvantageNote: "Free showroom visual comparison & genuine brand wall-mount installation support.",
    showroomAdvantageNoteKn: "ಶೋರೂಂನಲ್ಲಿ ಪ್ರತ್ಯಕ್ಷ ಪರೀಕ್ಷೆ ಮತ್ತು ಉಚಿತ ಕಂಪನಿ ವಾಲ್‌ಮೌಂಟ್ ಅಳವಡಿಕೆ ನೆರವು.",
    bisNumber: "R-41000123",
    warranty: "1 Year Comprehensive + 1 Year Additional on Panel",
    warrantyKn: "1 ವರ್ಷ ಸಮಗ್ರ + 1 ವರ್ಷ ಹೆಚ್ಚುವರಿ ಪ್ಯಾನೆಲ್ ವಾರಂಟಿ",
    features: [
      "4K Processor X1 with Live Colour technology",
      "Google TV with Voice Search Remote",
      "Dolby Audio 20W Open Baffle Speaker",
      "Motionflow XR 100 for blur-free sports",
    ],
    featuresKn: [
      "ಲೈವ್ ಕಲರ್ ತಂತ್ರಜ್ಞಾನದ 4K ಪ್ರೊಸೆಸರ್ X1",
      "ವಾಯ್ಸ್ ಸರ್ಚ್ ಸಹಿತ ಗೂಗಲ್ ಟಿವಿ",
      "ಡಾಲ್ಬಿ ಆಡಿಯೋ 20W ಸ್ಪೀಕರ್",
      "ಸ್ಪೋರ್ಟ್ಸ್‌ಗಾಗಿ ಮೋಷನ್‌ಫ್ಲೋ XR 100",
    ],
    badge: "Cinema Experience",
    badgeKn: "ಸಿನಿಮಾ ಅನುಭವ",
  },
  {
    id: "lg-43-4k-uhd",
    name: "LG 43\" 4K Smart UHD AI ThinQ TV",
    nameKn: "ಎಲ್‌ಜಿ 43 ಇಂಚಿನ 4K ಸ್ಮಾರ್ಟ್ ಯುಎಚ್‌ಡಿ ಎಐ ಟಿವಿ",
    category: "tvs",
    brand: "LG",
    modelNumber: "43UR7500PSC",
    mrp: 32990,
    showroomAdvantageNote: "Hands-on Magic Remote demo in store on B.H. Road.",
    showroomAdvantageNoteKn: "ಬಿ.ಎಚ್. ರಸ್ತೆ ಶೋರೂಂನಲ್ಲಿ ಮ್ಯಾಜಿಕ್ ರಿಮೋಟ್ ಲೈವ್ ಡೆಮೋ.",
    bisNumber: "R-41000456",
    warranty: "1 Year Comprehensive Manufacturer Warranty",
    warrantyKn: "1 ವರ್ಷ ಅಧಿಕೃತ ಕಂಪನಿ ಸಮಗ್ರ ವಾರಂಟಿ",
    features: [
      "α5 AI Processor 4K Gen6",
      "webOS with Personalized Profiles",
      "AI Sound (Virtual 5.1 Up-mix)",
      "Game Optimizer & ALLM support",
    ],
    featuresKn: [
      "α5 AI ಪ್ರೊಸೆಸರ್ 4K Gen6",
      "ವೆಬ್ ಓಎಸ್ ಸ್ಮಾರ್ಟ್ ಫೀಚರ್ಸ್",
      "ವರ್ಚುವಲ್ 5.1 ಸರೌಂಡ್ ಸೌಂಡ್",
      "ಗೇಮಿಂಗ್ ಆಪ್ಟಿಮೈಜರ್",
    ],
    badge: "Bestseller",
    badgeKn: "ಹೆಚ್ಚು ಮಾರಾಟವಾದದ್ದು",
  },
  {
    id: "samsung-crystal-55",
    name: "Samsung 55\" Crystal 4K Vivid Pro Smart TV",
    nameKn: "ಸ್ಯಾಮ್‌ಸಂಗ್ 55 ಇಂಚಿನ ಕ್ರಿಸ್ಟಲ್ 4K ವಿವಿಡ್ ಪ್ರೊ ಸ್ಮಾರ್ಟ್ ಟಿವಿ",
    category: "tvs",
    brand: "Samsung",
    modelNumber: "55DUE77AKLXL",
    mrp: 46990,
    showroomAdvantageNote: "Test Samsung Q-Symphony sound live at our showroom.",
    showroomAdvantageNoteKn: "ಶೋರೂಂನಲ್ಲಿ ಕ್ಯೂ-ಸಿಂಫನಿ ಧ್ವನಿ ಪ್ರತ್ಯಕ್ಷವಾಗಿ ಕೇಳಿ ಪರಿಶೀಲಿಸಿ.",
    bisNumber: "R-41000789",
    warranty: "1 Year Comprehensive + 1 Year on Panel",
    warrantyKn: "1 ವರ್ಷ ಸಮಗ್ರ + 1 ವರ್ಷ ಪ್ಯಾನೆಲ್ ವಾರಂಟಿ",
    features: [
      "PurColor with Crystal Processor 4K",
      "Q-Symphony TV & Soundbar sync",
      "Boundless 3-Side Bezel-less Design",
      "Knox Security built-in",
    ],
    featuresKn: [
      "ಪ್ಯೂರ್‌ಕಲರ್ ಕ್ರಿಸ್ಟಲ್ 4K ಪ್ರೊಸೆಸರ್",
      "ಕ್ಯೂ-ಸಿಂಫನಿ ಸೌಂಡ್‌ಬಾರ್ ಸಿಂಕ್",
      "ಬೆಜೆಲ್-ಲೆಸ್ ಅಲ್ಟ್ರಾ ಸ್ಲಿಮ್ ವಿನ್ಯಾಸ",
      "ನಾಕ್ಸ್ ಭದ್ರತಾ ತಂತ್ರಜ್ಞಾನ",
    ],
  },

  // ==========================================
  // REFRIGERATORS
  // ==========================================
  {
    id: "lg-242l-double-door",
    name: "LG 242 L 3-Star Smart Inverter Frost Free Double Door Refrigerator",
    nameKn: "ಎಲ್‌ಜಿ 242 ಲೀಟರ್ 3-ಸ್ಟಾರ್ ಸ್ಮಾರ್ಟ್ ಇನ್‌ವರ್ಟರ್ ಡಬಲ್ ಡೋರ್ ಫ್ರಿಡ್ಜ್",
    category: "refrigerators",
    brand: "LG",
    modelNumber: "GL-I292RPZX",
    mrp: 27490,
    showroomAdvantageNote: "Free local Bhadravathi delivery & careful in-home unboxing.",
    showroomAdvantageNoteKn: "ಭದ್ರಾವತಿ ವ್ಯಾಪ್ತಿಯಲ್ಲಿ ಉಚಿತ ಮನೆ ವಿತರಣೆ ಮತ್ತು ಜಾಗರೂಕ ಅನ್‌ಬಾಕ್ಸಿಂಗ್.",
    beeRating: 3,
    bisNumber: "R-41001122",
    warranty: "1 Year on Product + 10 Years on Smart Inverter Compressor",
    warrantyKn: "ಉತ್ಪನ್ನದ ಮೇಲೆ 1 ವರ್ಷ + ಕಂಪ್ರೆಸರ್ ಮೇಲೆ 10 ವರ್ಷಗಳ ವಾರಂಟಿ",
    features: [
      "Smart Inverter Compressor for 36% energy saving",
      "Door Cooling+ & Multi Air Flow",
      "Smart Connect (Runs on Home Inverter)",
      "Toughened Glass Shelves (Holds up to 175 kg)",
    ],
    featuresKn: [
      "36% ಶಕ್ತಿ ಉಳಿಸುವ ಸ್ಮಾರ್ಟ್ ಇನ್‌ವರ್ಟರ್ ಕಂಪ್ರೆಸರ್",
      "ಡೋರ್ ಕೂಲಿಂಗ್+ ತಂತ್ರಜ್ಞಾನ",
      "ಮನೆಯ ಇನ್‌ವರ್ಟರ್‌ನಲ್ಲೂ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತದೆ",
      "175 ಕೆಜಿ ತೂಕ ತಡೆಯುವ ಟಫನ್ಡ್ ಗ್ಲಾಸ್ ಶೆಲ್ಫ್‌ಗಳು",
    ],
    badge: "5-Star Durability",
    badgeKn: "ದೀರ್ಘಕಾಲ ಬಾಳಿಕೆ",
  },
  {
    id: "samsung-236l-double-door",
    name: "Samsung 236 L 3-Star Digital Inverter Frost Free Refrigerator",
    nameKn: "ಸ್ಯಾಮ್‌ಸಂಗ್ 236 ಲೀಟರ್ 3-ಸ್ಟಾರ್ ಡಿಜಿಟಲ್ ಇನ್‌ವರ್ಟರ್ ಫ್ರಿಡ್ಜ್",
    category: "refrigerators",
    brand: "Samsung",
    modelNumber: "RT28C3053S8/HL",
    mrp: 26990,
    showroomAdvantageNote: "Inspect internal storage and veg box capacity in person.",
    showroomAdvantageNoteKn: "ತರಕಾರಿ ಬಾಕ್ಸ್ ಮತ್ತು ಶೇಖರಣಾ ಸಾಮರ್ಥ್ಯವನ್ನು ಖುದ್ದು ಪರೀಕ್ಷಿಸಿ.",
    beeRating: 3,
    bisNumber: "R-41001334",
    warranty: "1 Year Comprehensive + 20 Years on Digital Inverter Compressor",
    warrantyKn: "1 ವರ್ಷ ಸಮಗ್ರ + ಕಂಪ್ರೆಸರ್ ಮೇಲೆ 20 ವರ್ಷಗಳ ವಾರಂಟಿ",
    features: [
      "Digital Inverter with 20-Year Compressor Warranty",
      "All-Around Cooling system maintains even temp",
      "Easy Slide Shelf & Big Bottle Guard",
      "Stabilizer Free Operation (100V - 300V)",
    ],
    featuresKn: [
      "20 ವರ್ಷಗಳ ವಾರಂಟಿಯ ಡಿಜಿಟಲ್ ಇನ್‌ವರ್ಟರ್",
      "ಎಲ್ಲಾ ಮೂಲೆಗಳಿಗೂ ಸಮಾನ ಕೂಲಿಂಗ್",
      "ದೊಡ್ಡ ಬಾಟಲ್ ಹೋಲ್ಡರ್ & ಈಸಿ ಸ್ಲೈಡ್ ಶೆಲ್ಫ್",
      "ಸ್ಟೆಬಿಲೈಸರ್ ರಹಿತ ಕಾರ್ಯಾಚರಣೆ",
    ],
  },
  {
    id: "whirlpool-184l-single-door",
    name: "Whirlpool 184 L 2-Star Direct-Cool Single Door Refrigerator",
    nameKn: "ವರ್ಲ್‌ಪೂಲ್ 184 ಲೀಟರ್ 2-ಸ್ಟಾರ್ ಸಿಂಗಲ್ ಡೋರ್ ಫ್ರಿಡ್ಜ್",
    category: "refrigerators",
    brand: "Whirlpool",
    modelNumber: "205 WDE CLS 2S",
    mrp: 14490,
    showroomAdvantageNote: "Ideal compact cooling for small families; instant showroom pickup available.",
    showroomAdvantageNoteKn: "ಚಿಕ್ಕ ಕುಟುಂಬಗಳಿಗೆ ಸೂಕ್ತ; ಶೋರೂಂನಿಂದ ತಕ್ಷಣವೇ ಕೊಂಡೊಯ್ಯಬಹುದು.",
    beeRating: 2,
    bisNumber: "R-41001556",
    warranty: "1 Year on Product + 9 Years on Compressor",
    warrantyKn: "ಉತ್ಪನ್ನದ ಮೇಲೆ 1 ವರ್ಷ + ಕಂಪ್ರೆಸರ್ ಮೇಲೆ 9 ವರ್ಷ ವಾರಂಟಿ",
    features: [
      "Insulated Capillary Technology for 9-hour cooling retention",
      "Jumbo Vegetable Crisper with moisture lock",
      "Laminar Airflow for uniform cooling",
      "Removable anti-bacterial gasket",
    ],
    featuresKn: [
      "9 ಗಂಟೆಗಳ ಕಾಲ ಕೂಲಿಂಗ್ ಹಿಡಿದಿಡುವ ತಂತ್ರಜ್ಞಾನ",
      "ತೇವಾಂಶ ಕಾಪಾಡುವ ಜಂಬೋ ತರಕಾರಿ ಬಾಕ್ಸ್",
      "ಏಕರೂಪದ ಗಾಳಿಯ ಪ್ರಸರಣ",
      "ಆ್ಯಂಟಿ-ಬ್ಯಾಕ್ಟೀರಿಯಲ್ ಸುಲಭವಾಗಿ ತೊಳೆಯಬಹುದಾದ ಗ್ಯಾಸ್ಕೆಟ್",
    ],
    badge: "Budget Friendly",
    badgeKn: "ಮಿತವ್ಯಯದ ಆಯ್ಕೆ",
  },

  // ==========================================
  // WASHING MACHINES
  // ==========================================
  {
    id: "lg-7kg-top-load",
    name: "LG 7.0 Kg 5-Star Smart Inverter Top Load Washing Machine",
    nameKn: "ಎಲ್‌ಜಿ 7.0 ಕೆಜಿ 5-ಸ್ಟಾರ್ ಸ್ಮಾರ್ಟ್ ಇನ್‌ವರ್ಟರ್ ಟಾಪ್ ಲೋಡ್ ವಾಷಿಂಗ್ ಮೆಷಿನ್",
    category: "washers",
    brand: "LG",
    modelNumber: "T70SPSF2Z",
    mrp: 18990,
    showroomAdvantageNote: "Free demo & manufacturer-trained technician installation support.",
    showroomAdvantageNoteKn: "ಉಚಿತ ಡೆಮೋ ಮತ್ತು ಅಧಿಕೃತ ಕಂಪನಿ ತಂತ್ರಜ್ಞರಿಂದ ಇನ್‌ಸ್ಟಾಲೇಶನ್ ಸಹಾಯ.",
    beeRating: 5,
    bisNumber: "R-41002001",
    warranty: "2 Years Comprehensive + 10 Years on Motor",
    warrantyKn: "2 ವರ್ಷ ಸಮಗ್ರ + ಮೋಟಾರ್ ಮೇಲೆ 10 ವರ್ಷಗಳ ವಾರಂಟಿ",
    features: [
      "Smart Inverter Technology saves up to 36% electricity",
      "TurboDrum with powerful dual water stream",
      "Stainless Steel Inner Tub (Corrosion-free)",
      "Smart Diagnosis via smartphone app",
    ],
    featuresKn: [
      "36% ವರೆಗೆ ವಿದ್ಯುತ್ ಉಳಿಸುವ ಸ್ಮಾರ್ಟ್ ಇನ್‌ವರ್ಟರ್",
      "ಶಕ್ತಿಯುತ ಟರ್ಬೋಡ್ರಮ್ ವಾಶ್",
      "ತುಕ್ಕು ಹಿಡಿಯದ ಸ್ಟೇನ್‌ಲೆಸ್ ಸ್ಟೀಲ್ ಟಬ್",
      "ಸ್ಮಾರ್ಟ್ ಡಯಾಗ್ನೋಸಿಸ್ ತಂತ್ರಜ್ಞಾನ",
    ],
    badge: "Energy Saver",
    badgeKn: "5-ಸ್ಟಾರ್ ಶಕ್ತಿ ಉಳಿತಾಯ",
  },
  {
    id: "samsung-8kg-front-load",
    name: "Samsung 8.0 Kg 5-Star Ecobubble Front Load Washing Machine",
    nameKn: "ಸ್ಯಾಮ್‌ಸಂಗ್ 8.0 ಕೆಜಿ 5-ಸ್ಟಾರ್ ಇಕೋಬಬಲ್ ಫ್ರಂಟ್ ಲೋಡ್ ವಾಷಿಂಗ್ ಮೆಷಿನ್",
    category: "washers",
    brand: "Samsung",
    modelNumber: "WW80T4040CE1TL",
    mrp: 33990,
    showroomAdvantageNote: "Spot EMI financing available with 0% interest schemes.",
    showroomAdvantageNoteKn: "0% ಬಡ್ಡಿ ರಹಿತ ಸುಲಭ ಶೋರೂಂ ಇಎಂಐ ಸೌಲಭ್ಯ ಲಭ್ಯವಿದೆ.",
    beeRating: 5,
    bisNumber: "R-41002233",
    warranty: "2 Years Comprehensive + 20 Years on Digital Inverter Motor",
    warrantyKn: "2 ವರ್ಷ ಸಮಗ್ರ + ಮೋಟಾರ್ ಮೇಲೆ 20 ವರ್ಷಗಳ ವಾರಂಟಿ",
    features: [
      "Ecobubble Technology cleans deeply at low temperatures",
      "Hygiene Steam removes 99.9% of bacteria and allergens",
      "Digital Inverter Motor with 20-Year warranty",
      "Drum Clean cycle without harsh chemicals",
    ],
    featuresKn: [
      "ಇಕೋಬಬಲ್ ತಂತ್ರಜ್ಞಾನದಿಂದ ಬಟ್ಟೆಗಳ ಆಳವಾದ ಸ್ವಚ್ಛತೆ",
      "ಹೈಜೀನ್ ಸ್ಟೀಮ್ 99.9% ಬ್ಯಾಕ್ಟೀರಿಯಾಗಳನ್ನು ನಿವಾರಿಸುತ್ತದೆ",
      "20 ವರ್ಷಗಳ ವಾರಂಟಿಯ ಡಿಜಿಟಲ್ ಇನ್‌ವರ್ಟರ್ ಮೋಟಾರ್",
      "ಡ್ರಮ್ ಕ್ಲೀನ್ ಸೌಲಭ್ಯ",
    ],
    badge: "Premium Fabric Care",
    badgeKn: "ಪ್ರೀಮಿಯಂ ಬಟ್ಟೆ ಕಾಳಜಿ",
  },

  // ==========================================
  // AIR CONDITIONERS
  // ==========================================
  {
    id: "daikin-1-5-ton-5star",
    name: "Daikin 1.5 Ton 5-Star Inverter Split AC (100% Copper)",
    nameKn: "ಡೈಕಿನ್ 1.5 ಟನ್ 5-ಸ್ಟಾರ್ ಇನ್‌ವರ್ಟರ್ ಸ್ಪ್ಲಿಟ್ ಎಸಿ (ತಾಮ್ರದ ಕಂಡೆನ್ಸರ್)",
    category: "acs",
    brand: "Daikin",
    modelNumber: "MTKM50U",
    mrp: 45990,
    showroomAdvantageNote: "Professional showroom-coordinated technician installation in Bhadravathi.",
    showroomAdvantageNoteKn: "ಭದ್ರಾವತಿಯಲ್ಲಿ ಶೋರೂಂ ವತಿಯಿಂದ ನೇರ ಅನುಭವಿ ತಂತ್ರಜ್ಞರ ಇನ್‌ಸ್ಟಾಲೇಶನ್.",
    beeRating: 5,
    bisNumber: "R-41003011",
    warranty: "1 Year Comprehensive + 5 Years on PCB + 10 Years on Compressor",
    warrantyKn: "1 ವರ್ಷ ಸಮಗ್ರ + 5 ವರ್ಷ ಪಿಸಿಬಿ + 10 ವರ್ಷ ಕಂಪ್ರೆಸರ್ ವಾರಂಟಿ",
    features: [
      "Patented Swing Inverter Compressor for high reliability",
      "Dew Clean Technology auto-cleans indoor heat exchanger",
      "PM 2.5 Air Filter traps micro dust particles",
      "Cools reliably even at extreme 54°C ambient temp",
    ],
    featuresKn: [
      "ಪೇಟೆಂಟ್ ಪಡೆದ ಸ್ವಿಂಗ್ ಇನ್‌ವರ್ಟರ್ ಕಂಪ್ರೆಸರ್",
      "ಡ್ಯೂ ಕ್ಲೀನ್ ತಂತ್ರಜ್ಞಾನದಿಂದ ಸ್ವಯಂ ಶುಚಿಗೊಳಿಸುವಿಕೆ",
      "ಧೂಳು ತಡೆಯುವ PM 2.5 ಏರ್ ಫಿಲ್ಟರ್",
      "54°C ಬಿಸಿಲಿನಲ್ಲೂ ಅತ್ಯುತ್ತಮ ತಂಪಾಗಿಸುವಿಕೆ",
    ],
    badge: "High Efficiency",
    badgeKn: "ಅತ್ಯುನ್ನತ ಕಾರ್ಯಕ್ಷಮತೆ",
  },
  {
    id: "voltas-1-5-ton-3star",
    name: "Voltas 1.5 Ton 3-Star Adjustable Inverter Split AC",
    nameKn: "ವೋಲ್ಟಾಸ್ 1.5 ಟನ್ 3-ಸ್ಟಾರ್ ಅಡ್ಜಸ್ಟೇಬಲ್ ಇನ್‌ವರ್ಟರ್ ಸ್ಪ್ಲಿಟ್ ಎಸಿ",
    category: "acs",
    brand: "Voltas Beko",
    modelNumber: "183V Vectra Prism",
    mrp: 34990,
    showroomAdvantageNote: "4-in-1 adjustable cooling mode demo in store on B.H. Road.",
    showroomAdvantageNoteKn: "ಬಿ.ಎಚ್. ರಸ್ತೆ ಶೋರೂಂನಲ್ಲಿ 4-ಇನ್-1 ಅಡ್ಜಸ್ಟೇಬಲ್ ಮೋಡ್ ವಿವರಣೆ.",
    beeRating: 3,
    bisNumber: "R-41003222",
    warranty: "1 Year Comprehensive + 10 Years on Inverter Compressor",
    warrantyKn: "1 ವರ್ಷ ಸಮಗ್ರ + ಕಂಪ್ರೆಸರ್ ಮೇಲೆ 10 ವರ್ಷಗಳ ವಾರಂಟಿ",
    features: [
      "Multi-Adjustable Mode operates in 4 cooling capacities",
      "100% Copper Condenser with anti-corrosive coating",
      "Anti-Dust and Antimicrobial air filtration",
      "Low Gas Diagnosis for timely servicing alerts",
    ],
    featuresKn: [
      "4 ವಿಧದ ಕೂಲಿಂಗ್ ಸಾಮರ್ಥ್ಯಗಳ ಅಡ್ಜಸ್ಟೇಬಲ್ ಮೋಡ್",
      "100% ತುಕ್ಕು ನಿರೋಧಕ ತಾಮ್ರದ ಕಂಡೆನ್ಸರ್",
      "ಆ್ಯಂಟಿ ಡಸ್ಟ್ ಮತ್ತು ಮೈಕ್ರೋಬಿಯಲ್ ಫಿಲ್ಟರ್",
      "ಗ್ಯಾಸ್ ಕೊರತೆ ತಿಳಿಸುವ ಸ್ಮಾರ್ಟ್ ಅಲರ್ಟ್",
    ],
  },

  // ==========================================
  // KITCHEN APPLIANCES
  // ==========================================
  {
    id: "philips-750w-mixer-grinder",
    name: "Philips 750W Heavy-Duty Mixer Grinder with 3 Jars",
    nameKn: "ಫಿಲಿಪ್ಸ್ 750 ವ್ಯಾಟ್ ಹೆವಿ-ಡ್ಯೂಟಿ ಮಿಕ್ಸರ್ ಗ್ರೈಂಡರ್ (3 ಜಾರ್)",
    category: "kitchen",
    brand: "Philips",
    modelNumber: "HL7756/00",
    mrp: 3995,
    showroomAdvantageNote: "Ready stock available for instant counter pickup on B.H. Road.",
    showroomAdvantageNoteKn: "ಬಿ.ಎಚ್. ರಸ್ತೆ ಶೋರೂಂ ಕೌಂಟರ್‌ನಲ್ಲಿ ತಕ್ಷಣವೇ ಖರೀದಿಸಿ ಒಯ್ಯಬಹುದು.",
    bisNumber: "R-41004111",
    warranty: "2 Years Complete Manufacturer Warranty",
    warrantyKn: "2 ವರ್ಷಗಳ ಅಧಿಕೃತ ಕಂಪನಿ ವಾರಂಟಿ",
    features: [
      "750W Turbo Motor designed for tough South Indian spices",
      "Advanced Air Ventilation keeps motor cool during heavy use",
      "Food-grade 304 Stainless Steel Jars with leak-proof lids",
      "Triangular body shape for easy wiping & cleaning",
    ],
    featuresKn: [
      "ದಕ್ಷಿಣ ಭಾರತದ ಗಟ್ಟಿ ಮಸಾಲೆಗಳಿಗಾಗಿ 750W ಶಕ್ತಿಶಾಲಿ ಮೋಟಾರ್",
      "ಮೋಟಾರ್ ಬಿಸಿಯಾಗದಂತೆ ತಡೆಯುವ ಏರ್ ವೆಂಟಿಲೇಶನ್",
      "ಲೀಕ್-ಪ್ರೂಫ್ 304 ಸ್ಟೇನ್‌ಲೆಸ್ ಸ್ಟೀಲ್ ಜಾರ್‌ಗಳು",
      "ಸುಲಭವಾಗಿ ಸ್ವಚ್ಛಗೊಳಿಸಬಹುದಾದ ತ್ರಿಕೋನಾಕಾರದ ಬಾಡಿ",
    ],
    badge: "Kitchen Favorite",
    badgeKn: "ಮನೆಮನದ ಮೆಚ್ಚುಗೆ",
  },
  {
    id: "prestige-induction-cooktop",
    name: "Prestige Induction Cooktop with Indian Menu Presets",
    nameKn: "ಪ್ರೆಸ್ಟೀಜ್ ಇಂಡಕ್ಷನ್ ಕುಕ್‌ಟಾಪ್ (ಭಾರತೀಯ ಅಡುಗೆ ಪ್ರೋಗ್ರಾಂಗಳು)",
    category: "kitchen",
    brand: "Prestige",
    modelNumber: "PIC 20.0",
    mrp: 2695,
    showroomAdvantageNote: "Live heating demo and vessel compatibility guide in showroom.",
    showroomAdvantageNoteKn: "ಶೋರೂಂನಲ್ಲಿ ಪ್ರತ್ಯಕ್ಷ ಡೆಮೋ ಮತ್ತು ಸೂಕ್ತ ಪಾತ್ರೆಗಳ ಮಾಹಿತಿ ಮಾರ್ಗದರ್ಶನ.",
    bisNumber: "R-41004333",
    warranty: "1 Year Official Manufacturer Warranty",
    warrantyKn: "1 ವರ್ಷ ಅಧಿಕೃತ ಕಂಪನಿ ವಾರಂಟಿ",
    features: [
      "1600W Fast Heating with Indian Menu Options (Dosa, Chapati, Milk)",
      "Automatic Voltage Regulator for sudden power surges",
      "Dual Heat Sensor prevents overheating & burning",
      "Anti-Magnetic Wall blocks radiation outside cooking zone",
    ],
    featuresKn: [
      "ದೋಸೆ, ಚಪಾತಿ, ಹಾಲು ಕಾಯಿಸಲು 1600W ವೇಗದ ಹೀಟಿಂಗ್",
      "ವೋಲ್ಟೇಜ್ ಏರಿಳಿತ ತಡೆಯುವ ಆಟೋಮ್ಯಾಟಿಕ್ ರೆಗ್ಯುಲೇಟರ್",
      "ಅತಿಯಾದ ಬಿಸಿ ತಡೆಯುವ ಡ್ಯುಯಲ್ ಹೀಟ್ ಸೆನ್ಸರ್",
      "ಸುರಕ್ಷಿತ ಆ್ಯಂಟಿ ಮ್ಯಾಗ್ನೆಟಿಕ್ ವಿನ್ಯಾಸ",
    ],
  },
];
