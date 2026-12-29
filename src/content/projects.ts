export type Project = {
  slug: string;
  name: string;
  kind: string;
  status: string;
  line: string; // one short sentence for the home page
  summary: string;
  problem: string;
  approach?: string;
  features: { title: string; text: string }[];
  details: string[];
  note: string;
  next?: string;
  stack: string[];
  live?: string;
  download?: string; // a Windows installer
  source?: string;
};

export const projects: Project[] = [
  {
    slug: 'bricks',
    name: 'BRICKS',
    kind: 'Business management system',
    status: 'Website live, server offline',
    line: 'A website and back office for a brick maker.',
    summary:
      'A website and management system for a brick manufacturing business. Customers ask for bulk quotes online, and staff run production, sales and deliveries from one place.',
    problem:
      'A brick business has a lot moving at once: kiln batches, workers, trucks, suppliers and bulk orders. When those records are kept apart, it is hard to see how the business is really doing.',
    approach:
      'One system with two sides. The public website turns visitors into quote requests, and the admin side takes each request from first review to price to delivery, next to the records that make it possible.',
    features: [
      { title: 'For customers', text: 'A product catalogue, a bulk quote form, and an account that shows the status of every request.' },
      { title: 'For the factory', text: 'Batches followed from mixing to ready, with raw material used, bricks fired and rejection rates, plus workers, trucks and drivers.' },
      { title: 'For the office', text: 'Quotes, sales, suppliers, income and expenses, with totals on a dashboard.' },
    ],
    details: [
      'Sales, finance, production and staff records are only sent to admin accounts. The server checks this itself and does not rely on the browser.',
      'Passwords are stored as bcrypt hashes, and new customers confirm their email before they can sign in.',
      'The server refuses impossible records, such as a rejection rate above 100% or a sale with no quantity.',
    ],
    note: 'The public website is live. The server behind sign-in, the catalogue and quote requests is offline at the moment, so those parts only work when the project is run from its source code.',
    next: 'Bring the server back online, draw the dashboard charts from real records instead of sample figures, and finish the PDF and CSV report downloads.',
    stack: ['React', 'Tailwind CSS', 'Node.js', 'Express', 'MongoDB'],
    live: 'https://brick-lime.vercel.app/',
    source: 'https://github.com/TalhaKhattakk/BRICKS',
  },
  {
    slug: 'konvert',
    name: 'Konvert',
    kind: 'Windows app',
    status: 'Released, version 0.1',
    line: 'Change a file to another format with one shortcut.',
    summary:
      'A Windows app that turns files into other formats. Select a file, press a shortcut and pick what it should become. Everything happens on your own PC.',
    problem:
      'Changing a photo or document to another format often means uploading it to a website you know nothing about. For private files, that is a bad trade.',
    approach:
      'Keep the work on the computer and make it quicker than opening a browser. Konvert waits quietly by the clock, and one shortcut opens it with the files you have selected.',
    features: [
      { title: 'Three ways in', text: 'Press Ctrl+Alt+K on selected files, drop them on the window, or right-click and choose Konvert.' },
      { title: 'Photos and PDFs', text: 'Changes images such as HEIC, PNG, WEBP and JPG into each other or into PDF, joins several into one PDF, and turns PDF pages into images or text.' },
      { title: 'Office files', text: 'Turns Word, Excel and PowerPoint files into PDF, images or text, using the Microsoft Office or LibreOffice already on the PC.' },
    ],
    details: [
      'The engine finds its own route between formats. A Word file becomes an image by going through PDF, without the user having to know.',
      'Conversions run in a temporary folder, so a failed one never leaves half a file behind, and existing files are never overwritten.',
      'Office runs hidden with macros switched off, and Konvert stops it if it gets stuck.',
    ],
    note: 'The first version is out, with an installer for 64-bit Windows 10 and 11. It is not code-signed yet, so Windows may show a warning before it opens. Every release on GitHub lists a checksum, so you can check your download.',
    next: 'Sign the installer so the warning goes away, and read the text in scanned PDFs.',
    stack: ['Python', 'PySide6', 'Pillow', 'PDFium'],
    download: 'https://github.com/TalhaKhattakk/konvert/releases/latest/download/Konvert-Setup.exe',
    source: 'https://github.com/TalhaKhattakk/konvert',
  },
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
