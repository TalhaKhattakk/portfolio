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
    slug: 'konvert',
    name: 'Konvert',
    kind: 'Windows app',
    status: 'Released, version 0.2',
    line: 'Change a file to another format with one shortcut.',
    summary:
      'A Windows app that turns files into other formats. Select a file, press a shortcut and pick what it should become. Everything happens on your own PC.',
    problem:
      'Changing a photo or document to another format often means uploading it to a website you know nothing about. For private files, that is a bad trade.',
    approach:
      'Keep the work on the computer and make it quicker than opening a browser. Konvert waits quietly by the clock, and one shortcut opens it with the files you have selected.',
    features: [
      { title: 'Three ways in', text: 'Press Ctrl+Alt+K on selected files, drop them on the window, or right-click and choose Konvert.' },
      { title: 'One step for repeats', text: 'Add Shift to the shortcut, and files convert straight away to the format you chose last time for that kind of file.' },
      { title: 'Photos and PDFs', text: 'Changes images such as HEIC, PNG, WEBP and JPG into each other or into PDF, joins several into one PDF, and turns PDF pages into images or text. A setting adds PDF to Word, for anyone with Word 2013 or later.' },
      { title: 'Office files', text: 'Turns Word, Excel and PowerPoint files into PDF, images or text, using the Microsoft Office or LibreOffice already on the PC.' },
    ],
    details: [
      'The engine finds its own route between formats. A Word file becomes an image by going through PDF, without the user having to know.',
      'Conversions run in a temporary folder, so a failed or cancelled one never leaves half a file behind, and existing files are never overwritten.',
      'Office runs hidden with macros switched off. Konvert keeps it open for a whole batch, so many files go faster, and never closes a copy someone is working in.',
      'The only thing it ever does online is look for a new version, and only after you say yes.',
    ],
    note: 'Version 0.2 is out, with an installer for 64-bit Windows 10 and 11. It is not code-signed yet, so Windows may show a warning before it opens. Every release on GitHub lists a checksum, so you can check your download.',
    next: 'Sign the installer so the warning goes away, and read the text in scanned PDFs.',
    stack: ['Python', 'PySide6', 'Pillow', 'PDFium'],
    download: 'https://github.com/TalhaKhattakk/konvert/releases/latest/download/Konvert-Setup.exe',
    source: 'https://github.com/TalhaKhattakk/konvert',
  },
  {
    slug: 'lahorehawa',
    name: 'LahoreHawa',
    kind: 'Forecasting system',
    status: 'Live',
    line: "Tomorrow's air quality and weather for Lahore.",
    summary:
      'A 24-hour forecast of air quality and weather for Lahore, built as an internship project at 10Pearls. It collects new data every hour, retrains daily, and writes plain-language warnings.',
    problem:
      'Knowing the air is bad right now is not much help. Knowing it will be bad tomorrow lets people plan around it. The name joins Lahore with hawa, Urdu for air and wind.',
    features: [
      { title: 'Forecast', text: 'AQI, temperature, humidity, rain, UV and wind for the next 24 hours.' },
      { title: 'Warnings', text: 'Alerts worded for the public, sensitive groups and outdoor workers, plus a short weather report every morning.' },
      { title: 'Open results', text: 'The Accuracy page compares the last week of forecasts with what really happened, so anyone can see how good they were.' },
      { title: 'Self-checking', text: 'Live data is compared with the training data, and extra training can start when they drift apart.' },
    ],
    details: [
      'On past data, the AQI error is 17% lower than simply repeating the value from 24 hours earlier. Over the first 122 live hours it was off by 77 points on average, against 109.',
      'A new model replaces the old one only if it scores better on the same validation data.',
      'SHAP explanations show which inputs each forecast relies on most.',
      'The dashboard keeps its data in memory and refreshes it in the background, instead of loading it all again for every visitor.',
    ],
    note: 'It is live. Temperature, humidity and UV are forecast well, AQI and wind moderately, and rain amounts poorly. Extreme smog is still forecast far too low. It runs on free hosting that goes to sleep after 12 hours without visitors, so you may have to wake it up and wait a little.',
    stack: ['Python', 'PyTorch', 'scikit-learn', 'LangGraph', 'Hopsworks', 'Streamlit'],
    live: 'https://lahorehawa.streamlit.app/',
    source: 'https://github.com/TalhaKhattakk/AQIPredictor',
  },
  {
    slug: 'bricks',
    name: 'BRICKS',
    kind: 'Business management system',
    status: 'Live demo',
    line: 'A website and back office for a brick maker.',
    summary:
      'A website and management system for a fictional brick maker. Customers ask for bulk quotes online, and staff run production, sales and deliveries from one place. Try it as either one, without an account.',
    problem:
      'A brick business has a lot moving at once: kiln batches, workers, trucks, suppliers and bulk orders. When those records are kept apart, it is hard to see how the business is really doing.',
    approach:
      'One system with two sides, and records that stay connected. Accepting an order creates the sale. Delivering it takes the bricks out of stock and adds the payment to the accounts, so nothing has to be entered twice.',
    features: [
      { title: 'For customers', text: 'A product catalogue, bulk quote requests, and an account that shows the price and status of every order.' },
      { title: 'For staff', text: 'A dashboard with live figures, backed by production, stock, orders, sales, workers, trucks, suppliers and finance. Reports download as PDF or CSV, and it works on a phone too.' },
      { title: 'For visitors', text: 'A demo that opens as an admin or a customer, without an account. Everyone gets a private copy of the sample data to change as they like, and it is deleted after two hours.' },
    ],
    details: [
      'Each demo visitor works in their own copy, in a separate database from real accounts, so nobody sees what someone else changes.',
      'The server checks the account and its role on every admin request. Signing out ends the session there too, so a copied login stops working.',
      'Limits on sign-ins, forms and new demos are kept in the database, so they still hold when the host runs several copies of the app at once.',
      'Security, hosting, request limits and the demo are covered by 38 automated tests, which run on GitHub with every update.',
    ],
    note: 'It is online. Open the live site, choose Try the Live Demo, and pick admin or customer. For a quick tour, order some bricks as the customer, switch to the admin, set a price and mark the order as delivered. The sale, the income and the stock all follow.',
    stack: ['React', 'Tailwind CSS', 'Node.js', 'Express', 'MongoDB'],
    live: 'https://bricks-talha.vercel.app/',
    source: 'https://github.com/TalhaKhattakk/BRICKS',
  },
  {
    slug: 'freshcart',
    name: 'FreshCart',
    kind: 'Mobile shopping app',
    status: 'Built, not in the app stores',
    line: 'A shopping app with its own admin side.',
    summary:
      'A mobile shopping app built with Flutter. Customers browse, fill a cart and track their orders, and the shop owner runs everything from an admin side in the same app.',
    problem:
      'A shopping app is only half the job. Someone also has to add products, watch the stock and move orders along, and they should not need a second system for it.',
    approach:
      'I put both sides in one app. Your account decides which one you see, and both work from the same live data, so a change the owner makes reaches customers without a refresh.',
    features: [
      { title: 'Shopping', text: 'Browse products, manage a cart, check out and follow each order from pending to completed.' },
      { title: 'Running the shop', text: 'Add products with photos, change stock, update orders and see total sales.' },
      { title: 'Accounts', text: 'Sign up, email verification, password reset and a separate cart for every customer.' },
    ],
    details: [
      'Stock is checked when an item goes in the cart, when its quantity changes and again when the order is placed.',
      'Firestore streams keep products, orders and the admin numbers up to date while the app is open.',
      'GetX handles the screens and state, and data access sits in its own layer, away from the interface.',
    ],
    note: 'The shopping and admin sides are built. Online payment can be chosen at checkout, but no payment service is connected yet, so cash on delivery is the working option. The picture is drawn from the app’s code, with sample products.',
    next: 'Connect a payment service and move the admin checks onto the server.',
    stack: ['Flutter', 'Dart', 'Firebase', 'Firestore', 'GetX', 'Cloudinary'],
    source: 'https://github.com/TalhaKhattakk/FreshCart',
  },
  {
    slug: 'notenest',
    name: 'NoteNest',
    kind: 'Notes web app',
    status: 'Finished, runs locally',
    line: 'Private notes with a proper text editor.',
    summary:
      'A notes app where every note is private to the person who wrote it. You sign up, write with a rich text editor, and find things again by searching titles and text.',
    problem:
      'Notes apps tend to grow until writing a note is the hard part. I wanted one that does the basics well: write, format, find, and keep it private.',
    approach:
      'I kept everything on one screen, with the notes on the left and the writing on the right. Then I put the effort into the parts people do not see, such as sign-in, error handling and tests.',
    features: [
      { title: 'Writing', text: 'Bold, italic, headings and lists, with buttons that show what is active under the cursor.' },
      { title: 'Finding', text: 'Search looks through the titles and the text of every note.' },
      { title: 'Safety', text: 'Deleting asks first, and an expired session signs you out cleanly.' },
    ],
    details: [
      'The server checks who owns a note on every read, change and delete.',
      '17 backend tests and 20 frontend tests cover sign-in, notes, search and page protection.',
      'Requests are logged with passwords and sign-in tokens left out.',
    ],
    note: 'The app is complete and was built as a training project. It is not online, so the source code is the way to try it. The notes in the picture are samples.',
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'TipTap', 'Jest', 'Mocha'],
    source: 'https://github.com/TalhaKhattakk/NoteNest',
  },
  {
    slug: 'book-recommender',
    name: 'Book Recommender',
    kind: 'Recommendation web app',
    status: 'Works locally',
    line: 'Name a book you loved and get five more like it.',
    summary:
      'A web app that suggests books. Type one you enjoyed, and it finds five others that the same kind of readers rated in a similar way.',
    problem:
      'Bestseller lists show everyone the same books. What readers with your taste enjoyed is a better clue to what you should read next.',
    approach:
      'It uses collaborative filtering, a well-known method that compares how people rated books instead of what the books are about. The heavy work is done once in advance, so the app only has to look up the answer.',
    features: [
      { title: 'Recommendations', text: 'Five similar books for the title you enter, with covers and authors.' },
      { title: 'Quick search', text: 'Titles are suggested as you type, from a catalogue of about 270,000 books.' },
      { title: 'Popular books', text: 'A home page with the 50 best-rated books that have at least 250 ratings.' },
    ],
    details: [
      'Only readers with more than 200 ratings and books with at least 50 of their ratings are compared, which keeps out weak matches.',
      'That leaves 706 books, each scored against all the others with cosine similarity.',
      'If a book has too few ratings to compare, the app says so and shows popular books instead.',
    ],
    note: 'It works on a computer that has the prepared data files. They are not in the repository, and the app is not online yet.',
    stack: ['Python', 'Flask', 'pandas', 'NumPy', 'scikit-learn'],
    source: 'https://github.com/TalhaKhattakk/book-recommender-system',
  },
];
