// All site content lives here. Edit this file to update the site.

export const profile = {
  name: 'Zulfiqar Ali',
  role: 'Senior Project Manager at Jin Technologies',
  tagline:
    "I've been building for the web since 2013, first as a PHP developer and now running the teams that ship enterprise web and mobile products.",
  location: 'Islamabad, Pakistan',
  photo: '/images/zulfiqar.webp',
  photoFallback: '/images/zulfiqar.jpg',
  yearsStarted: 2013,
  about: [
    "I'm a software engineer who moved into project management without leaving the code behind. I joined Jin Technologies in November 2013, straight after a short stint as a lab engineer at COMSATS Abbottabad, and I've grown with the company since: developer, senior engineer, project manager and, since October 2021, Senior Project Manager.",
    'My roots are on the back end. I spent years writing PHP (CodeIgniter first, then Laravel), designing REST APIs for web and mobile clients, and wiring up payment gateways and third-party services. Along the way I picked up Vue, React and Node, which is how I ended up working across the whole stack.',
    "Today I look after several teams and projects at the same time, and they rarely look alike. In one week I might be scoping a feature with an auction company, checking a release of a Qur'an memorization app, and working through a problem with the developers on an apparel platform. Having built this kind of software myself helps me plan realistically and catch problems early.",
  ],
  interests: ['Reading', 'Games', 'Good food', 'Trips up north to the mountains'],
  stats: [
    { value: `${new Date().getFullYear() - 2013}+`, label: 'years building for the web' },
    { value: '3', label: 'promotions at Jin Technologies' },
    { value: 'Since 2019', label: 'leading engineering teams' },
    { value: '3', label: 'industries in my current portfolio' },
  ],
  services: [
    {
      title: 'Project delivery',
      body: 'Scoping, planning and running projects from the first client call to release, often across several teams at once.',
    },
    {
      title: 'Full stack engineering',
      body: 'Laravel and Node back-ends, REST APIs, payment and third-party integrations, and React or Vue front-ends.',
    },
    {
      title: 'Leading developers',
      body: "Mentoring, code review and keeping a team unblocked. I've managed engineers since 2019.",
    },
  ],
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
    summary:
      'A short first job before industry. I ran lab sessions and helped my project supervisor deliver course practicals in C# and C++.',
  },
  {
    period: 'Nov 2013 – Sep 2014',
    camp: 'Camp I',
    role: 'Software Developer',
    company: 'Jin Technologies',
    url: 'https://jintech.com',
    summary:
      'My first full-time role. I built custom web applications and web services in PHP on the LAMP stack and learned how client projects actually run, from requirements to deployment.',
  },
  {
    period: 'Oct 2014 – Dec 2018',
    camp: 'Camp II',
    role: 'Senior Software Engineer',
    company: 'Jin Technologies',
    url: 'https://jintech.com',
    summary:
      'Promoted after 11 months. For the next four years I designed REST APIs for web and cross-platform mobile apps, integrated payment gateways and third-party services, and handled deployments, debugging and testing in production.',
  },
  {
    period: 'Jan 2019 – Sep 2021',
    camp: 'Camp III',
    role: 'Project Manager',
    company: 'Jin Technologies',
    url: 'https://jintech.com',
    summary:
      'My first management role. I planned and ran client projects and started managing and mentoring junior engineers, while still doing a good share of the development myself.',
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
    also: ['Node.js / Express', 'MongoDB', 'Redis', 'OOP & MVC'],
  },
  {
    group: 'Front-end',
    core: ['JavaScript', 'React', 'Vue / Vuex / Quasar', 'HTML & CSS'],
    also: ['Angular', 'Ionic', 'Bootstrap', 'Material UI'],
  },
  {
    group: 'Craft',
    core: ['Git', 'Debugging & troubleshooting', 'Deployments', 'Team leadership'],
    also: ['Code review', 'Mentoring', 'Estimation & planning'],
  },
];

export type Route = {
  name: string;
  summary: string;
  role: string;
  points: string[];
  tags: string[];
  url?: string;
};

export const routes: Route[] = [
  {
    name: 'Auction SaaS platform',
    summary:
      'A SaaS platform for an enterprise auction business, covering how new clients are brought on board and how incoming leads are handled.',
    role: 'Senior Project Manager',
    points: [
      'Made client onboarding faster and less manual.',
      'Shortened the turnaround time on new leads.',
    ],
    tags: ['SaaS', 'Enterprise', 'Auctions'],
  },
  {
    name: "Qur'an Hifdh app",
    summary: "A mobile app for students memorizing the Qur'an (Hifdh), built to support their daily memorization and revision.",
    role: 'Senior Project Manager',
    points: ['Took it from idea to a working mobile app.'],
    tags: ['Mobile', 'Education'],
  },
  {
    name: 'Apparel web platform',
    summary: 'A web platform for an apparel business, one of the projects my teams run alongside the auction and education work.',
    role: 'Senior Project Manager',
    points: ['Ongoing development and delivery.'],
    tags: ['Web platform', 'Retail'],
  },
];
