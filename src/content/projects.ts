export type Project = {
  slug: string;
  name: string;
  kind: string;
  status: string;
  line: string; // one short sentence for the home page
  summary: string;
  problem: string;
  features: { title: string; text: string }[];
  details: string[];
  note: string;
  stack: string[];
};

export const projects: Project[] = [
  {
    slug: 'smartautos',
    name: 'SmartAutos',
    kind: 'Online marketplace',
    status: 'Working build, not yet deployed',
    line: 'Buy and sell car parts, with checks for fit and fraud.',
    summary:
      'A marketplace for new, used and refurbished car parts in Pakistan. Buyers find parts for their own car, sellers manage orders, and admins keep listings honest.',
    problem:
      'Buying a car part online is risky: it may not fit, or the listing may not be genuine. SmartAutos puts checks for both into the marketplace itself.',
    features: [
      { title: 'For buyers', text: 'Search by vehicle, save cars in My Garage, compare up to four parts, and track orders from checkout to delivery.' },
      { title: 'For sellers', text: 'A six-step listing form, order handling, and requests from buyers looking for a part that is not listed.' },
      { title: 'For admins', text: 'Listing approval, user management, reports with date filters, and a log of every admin action.' },
    ],
    details: [
      'A compatibility check compares part numbers, make, model, year and variant, and says "Uncertain" when the catalogue has no record.',
      'A fraud check flags copied photos, requests to pay outside the platform, and prices far from similar listings.',
      'Orders run inside database transactions, so two buyers cannot buy the same last item.',
    ],
    note: 'Both checks use fixed rules, not trained models, and online payment is simulated for now. Price estimates and photo-based condition checks are planned.',
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'Python', 'FastAPI'],
  },
  {
    slug: 'destiny',
    name: 'Destiny',
    kind: 'Online clothing store',
    status: 'Opening soon',
    line: 'An online shop for a Lahore clothing brand.',
    summary:
      'A WooCommerce store for a Lahore clothing brand, selling womenswear, menswear, t-shirts, shoes and accessories in Pakistani rupees.',
    problem:
      'A new clothing brand needs a shop that feels established from day one, and that its owner can run without a developer.',
    features: [
      { title: 'Five collections', text: 'Women, men, t-shirts, shoes and accessories, all priced in PKR.' },
      { title: 'Simple ordering', text: 'Pick a piece, add it to the cart, and pay cash on delivery.' },
      { title: 'Launch kit', text: 'Social media covers, profile images and first posts that match the store.' },
    ],
    details: [
      'Wishlist, product comparison and colour and size swatches are part of the shopping flow.',
      'Pages are built in Elementor, so text and images can be changed visually.',
      'Backups cover the database, theme, plugins and uploads.',
    ],
    note: 'The store is built on the ready-made Ecomus theme, set up and adapted for the brand.',
    stack: ['WordPress', 'WooCommerce', 'Elementor'],
  },
  {
    slug: 'aqipredictor',
    name: 'AQIPredictor',
    kind: 'Forecasting system',
    status: 'In progress',
    line: "Tomorrow's air quality and weather for Lahore.",
    summary:
      'A 24-hour forecast of air quality and weather for Lahore. It collects new data every hour, retrains daily, and writes plain-language warnings.',
    problem:
      'Knowing the air is bad right now is not much help. Knowing it will be bad tomorrow lets people plan around it.',
    features: [
      { title: 'Forecast', text: 'AQI, temperature, humidity, rain, UV and wind for the next 24 hours.' },
      { title: 'Warnings', text: 'Alerts worded for the public, sensitive groups and outdoor workers.' },
      { title: 'Self-checking', text: 'Live data is compared with the training data, and extra training can start when they drift apart.' },
    ],
    details: [
      'For AQI, the best model has an 11% lower error than simply repeating the value from 24 hours earlier.',
      'A new model replaces the old one only if it scores better on the same validation data.',
      'SHAP explanations show which inputs each forecast relies on most.',
    ],
    note: 'Temperature, humidity and UV are forecast well and AQI moderately. Rain and wind are still weak, and the dashboard is not deployed yet.',
    stack: ['Python', 'PyTorch', 'scikit-learn', 'LangGraph', 'Hopsworks', 'Streamlit'],
  },
];
