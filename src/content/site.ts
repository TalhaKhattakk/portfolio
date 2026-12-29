/** Everything personal lives here. Leave email, whatsapp or linkedin empty to hide it. */
export const site = {
  name: 'Talha Khattak',
  role: 'Software Developer',
  description:
    'Talha Khattak is a Software Developer who builds websites, online stores and apps from start to finish. See Konvert, AQIPredictor, BRICKS, FreshCart and more.',
  email: 'khattaktalhaa@gmail.com',
  whatsapp: '', // digits only with country code, e.g. '923001234567'
  github: 'https://github.com/TalhaKhattakk',
  linkedin: 'https://www.linkedin.com/in/TalhaKhattakk',
  // The live address. Vercel provides its own; anywhere else, set NEXT_PUBLIC_SITE_URL.
  url:
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : 'http://localhost:3000'),
};

export const nav = [
  { label: 'Projects', href: '/projects' },
  { label: 'Services', href: '/#services' },
  { label: 'About', href: '/#about' },
];

export const services = [
  {
    title: 'Websites and web apps',
    text: 'Custom sites and tools with accounts, dashboards and an admin side, built with React and Node.js.',
  },
  {
    title: 'WordPress and stores',
    text: 'Business sites and WooCommerce shops you can update yourself, without calling a developer for every change.',
  },
  {
    title: 'WordPress migration',
    text: 'Moving your site to a new host or domain with its pages, products and media, then checking that everything still works.',
  },
  {
    title: 'Mobile apps with Flutter',
    text: 'One app for both Android and iPhone, built from a single codebase.',
  },
];

export const about = {
  lead: "I'm Talha. I plan it, build it and test it myself, so nothing gets lost between the person you talk to and the person writing the code.",
  note: 'I also tell you plainly what works today and what is still to come.',
};

export const skills = [
  { group: 'Languages', tools: ['JavaScript', 'Python', 'C#', 'HTML', 'CSS'] },
  { group: 'Web and product', tools: ['React', 'Next.js', 'Node.js', 'Flutter', 'Tailwind CSS', 'WordPress', 'WooCommerce', 'Elementor'] },
  { group: 'Backend and data', tools: ['Express', 'FastAPI', 'MongoDB', 'PyTorch', 'scikit-learn', 'LangGraph'] },
];
