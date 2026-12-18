// All site content lives here. Edit this file to update the site.

export const profile = {
  name: 'Zulfiqar Ali',
  role: 'Senior Project Manager & Full Stack Engineer',
  tagline: 'I run teams and projects at Jin Technologies, and I still write a fair bit of the code.',
  location: 'Islamabad, Pakistan',
  photo: '/images/zulfiqar.webp',
  photoFallback: '/images/zulfiqar.jpg',
  yearsStarted: 2013,
  summary:
    "I joined Jin Technologies in 2013 as a developer and I'm still there, now as Senior Project Manager. Most of my work is enterprise web applications on LAMP/LEMP and MERN: Laravel and Node back-ends, REST APIs, payment and third-party integrations, and React or Vue on the front. These days I spend most of my time planning work, running teams and talking to clients, but I stay close to the code.",
  interests: ['Reading books', 'Games', 'Food', 'The mountains', 'Living in the now'],
  socials: [
    { label: 'GitHub', handle: 'zulfiqarpk92', url: 'https://github.com/zulfiqarpk92' },
    { label: 'LinkedIn', handle: 'zulfiqarpk92', url: 'https://www.linkedin.com/in/zulfiqarpk92' },
    { label: 'X', handle: '@zulfiqar_pk92', url: 'https://x.com/zulfiqar_pk92' },
  ],
};

export type Camp = {
  period: string;
  camp: string;
  role: string;
  company: string;
  url?: string;
  summary: string;
  highlights?: string[];
};

// Ordered from the base of the mountain to the summit. Dates match LinkedIn.
export const climb: Camp[] = [
  {
    period: 'Sep 2013 – Oct 2013',
    camp: 'Base camp',
    role: 'Lab Engineer',
    company: 'COMSATS Institute of Information Technology, Abbottabad',
    url: 'https://cuiatd.edu.pk/',
    summary: 'Ran lab sessions and helped my project supervisor with course practicals in C# and C++.',
  },
  {
    period: 'Nov 2013 – Sep 2014',
    camp: 'Camp I',
    role: 'Software Developer',
    company: 'Jin Technologies',
    url: 'https://jintech.com',
    summary: 'My first full-time job. Built custom PHP web applications and web services on the LAMP stack.',
  },
  {
    period: 'Oct 2014 – Dec 2018',
    camp: 'Camp II',
    role: 'Senior Software Engineer',
    company: 'Jin Technologies',
    url: 'https://jintech.com',
    summary:
      'Promoted after 11 months. Owned REST APIs, payment gateway work and third-party integrations, and started reviewing code for newer developers.',
  },
  {
    period: 'Jan 2019 – Sep 2021',
    camp: 'Camp III',
    role: 'Project Manager',
    company: 'Jin Technologies',
    url: 'https://jintech.com',
    summary: 'Took on planning and delivery for client projects and managed a group of junior engineers.',
  },
  {
    period: 'Oct 2021 – present',
    camp: 'Summit push',
    role: 'Senior Project Manager',
    company: 'Jin Technologies',
    url: 'https://jintech.com',
    summary:
      "I manage several teams and projects at once, and they rarely look alike: an enterprise auction platform, a Qur'an memorization app and a web platform for an apparel business, all running in parallel.",
    highlights: [
      'Built a SaaS platform for an auction business that sped up client onboarding and shortened the turnaround on leads.',
      "Built a mobile app that helps students memorize the Qur'an (Hifdh).",
    ],
  },
];

export const gear = [
  {
    group: 'Back-end',
    core: ['PHP', 'Laravel / Lumen', 'CodeIgniter', 'REST APIs', 'MySQL', 'Payment gateways', 'Integrations'],
    also: ['Node.js', 'Redis', 'Document DBs', 'OOP & MVC'],
  },
  {
    group: 'Front-end',
    core: ['JavaScript', 'React', 'Vue / Vuex / Quasar', 'CSS & responsive UI'],
    also: ['Angular', 'Ionic', 'Bootstrap', 'Material UI'],
  },
  {
    group: 'Craft',
    core: ['Git', 'Debugging & troubleshooting', 'Deployments', 'Team leadership'],
    also: ['Code review', 'Mentoring', 'Estimation & planning'],
  },
];

export type Route = { name: string; summary: string; tags: string[]; url?: string };

export const routes: Route[] = [
  {
    name: 'Auction SaaS platform',
    summary:
      'Enterprise SaaS for an auction business. It made onboarding new clients faster and cut the time it takes to turn leads around.',
    tags: ['SaaS', 'Enterprise', 'Auctions'],
  },
  {
    name: "Qur'an Hifdh app",
    summary: "Mobile app that helps students memorize the Qur'an (Hifdh).",
    tags: ['Mobile', 'Education'],
  },
  {
    name: 'Apparel web platform',
    summary: 'Web platform for an apparel business.',
    tags: ['Web platform', 'Retail'],
  },
];
