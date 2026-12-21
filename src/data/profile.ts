// All site content lives here. Edit this file to update the site.

export const profile = {
  name: 'Zulfiqar Ali',
  role: 'Senior Project Manager & Software Engineer',
  tagline: 'I lead engineering teams at Jin Technologies, building web and mobile products for auctions, education, and retail.',
  location: 'Islamabad, Pakistan',
  photo: '/images/zulfiqar.webp',
  photoFallback: '/images/zulfiqar.jpg',
  about: [
    "I joined Jin Technologies in 2013 as a PHP developer. These days, I lead several engineering teams and still spend time in the code.",
    "In a typical week, I might plan a feature with an auction company, review a release of a Qur’an memorization app, and help a developer work through a payment issue.",
    "Away from the screen, I enjoy books, games, good food, and trips north to the mountains.",
  ],
  socials: [
    { label: 'GitHub', handle: 'zulfiqarpk92', url: 'https://github.com/zulfiqarpk92' },
    { label: 'LinkedIn', handle: 'zulfiqarpk92', url: 'https://www.linkedin.com/in/zulfiqarpk92' },
    { label: 'X', handle: '@zulfiqar_pk92', url: 'https://x.com/zulfiqar_pk92' },
  ],
};

type Position = {
  period: string;
  role: string;
  company: string;
  url?: string;
  summary: string;
};

export const experience: Position[] = [
  {
    period: 'Sep 2013 – Oct 2013',
    role: 'Lab Engineer',
    company: 'COMSATS Institute of Information Technology, Abbottabad',
    url: 'https://cuiatd.edu.pk/',
    summary:
      'A short first job before industry. I ran lab sessions and helped my project supervisor deliver course practicals in C# and C++.',
  },
  {
    period: 'Nov 2013 – Sep 2014',
    role: 'Software Developer',
    company: 'Jin Technologies',
    url: 'https://jintech.com',
    summary:
      'My first full-time role. I built custom web applications and web services in PHP on the LAMP stack and learned how client projects actually run, from requirements to deployment.',
  },
  {
    period: 'Oct 2014 – Dec 2018',
    role: 'Senior Software Engineer',
    company: 'Jin Technologies',
    url: 'https://jintech.com',
    summary:
      'Promoted after 11 months. For the next four years I designed REST APIs for web and cross-platform mobile apps, integrated payment gateways and third-party services, and handled deployments, debugging and testing in production.',
  },
  {
    period: 'Jan 2019 – Sep 2021',
    role: 'Project Manager',
    company: 'Jin Technologies',
    url: 'https://jintech.com',
    summary:
      'My first management role. I planned and ran client projects and started managing and mentoring junior engineers, while still doing a good share of the development myself.',
  },
  {
    period: 'Oct 2021 – present',
    role: 'Senior Project Manager',
    company: 'Jin Technologies',
    url: 'https://jintech.com',
    summary:
      "I manage multiple teams across enterprise software, mobile education, and retail. I work with clients on scope, plan releases, and help engineers resolve technical issues.",
  },
];

export const skills = [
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
    group: 'Delivery & leadership',
    core: ['Git', 'Debugging & troubleshooting', 'Deployments', 'Team leadership'],
    also: ['Code review', 'Mentoring', 'Estimation & planning'],
  },
];

export const projects = [
  {
    name: 'Auction SaaS platform',
    category: 'Enterprise software',
    summary: 'We made onboarding less manual for an auction business so the team could get clients set up faster and respond to leads sooner.',
    illustration: 'auction',
  },
  {
    name: 'Qur’an Hifdh app',
    category: 'Mobile education',
    summary: 'I took this app from an idea to a working mobile product. It helps students memorize the Qur’an and review what they’ve learned each day.',
    illustration: 'book',
  },
  {
    name: 'Apparel web platform',
    category: 'Retail',
    summary: 'I manage ongoing development for an apparel business, working with the team to plan, build, and release updates to its web platform.',
    illustration: 'apparel',
  },
] as const;
