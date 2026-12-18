// All site content lives here. Edit this file to update the site.

export const profile = {
  name: 'Zulfiqar Ali',
  role: 'Senior Full Stack Developer',
  tagline: 'I build reliable web platforms, APIs and the teams that ship them.',
  location: 'Islamabad, Pakistan',
  photo: '/images/zulfiqar.webp',
  photoFallback: '/images/zulfiqar.jpg',
  yearsStarted: 2013,
  summary:
    'I have been building web applications since 2013, from LAMP/LEMP back-ends and REST APIs to modern JavaScript front-ends and cross-platform mobile apps. Today I lead engineers at Jin Technologies, turning complex business problems into products that are fast, maintainable and a pleasure to use.',
  interests: ['Reading books', 'Games', 'Food', 'The mountains', 'Living in the now'],
  socials: [
    { label: 'GitHub', handle: 'zulfiqarpk92', url: 'https://github.com/zulfiqarpk92' },
    { label: 'LinkedIn', handle: 'zulfiqarpk92', url: 'https://www.linkedin.com/in/zulfiqarpk92' },
    { label: 'X', handle: '@zulfiqar_pk92', url: 'https://x.com/zulfiqar_pk92' },
  ],
};

export type Camp = {
  year: string;
  camp: string;
  altitude: string;
  role: string;
  company: string;
  url?: string;
  summary: string;
};

// Ordered from the base of the mountain to the summit.
export const climb: Camp[] = [
  {
    year: '2013',
    camp: 'Base Camp',
    altitude: '1,200 m',
    role: 'Lab Engineer',
    company: 'COMSATS University, Abbottabad',
    url: 'https://cuiatd.edu.pk/',
    summary:
      'My first real work experience: running lab sessions and helping my project supervisor deliver course practicals.',
  },
  {
    year: '2013',
    camp: 'Camp I',
    altitude: '2,400 m',
    role: 'Software Engineer',
    company: 'Jin Technologies',
    url: 'https://jintech.com',
    summary: 'Started my professional career building custom web applications on the LAMP stack.',
  },
  {
    year: '2014',
    camp: 'Camp II',
    altitude: '3,600 m',
    role: 'Senior Software Engineer',
    company: 'Jin Technologies',
    url: 'https://jintech.com',
    summary:
      'Promoted within 11 months. Owned REST APIs, payment gateway and third-party integrations end to end.',
  },
  {
    year: '2019',
    camp: 'Camp III',
    altitude: '4,800 m',
    role: 'Project Manager',
    company: 'Jin Technologies',
    url: 'https://jintech.com',
    summary: 'Leading and mentoring a team of engineers while staying hands-on with architecture and code.',
  },
  {
    // TODO(Zulfiqar): replace with your current role and highlights.
    year: 'Today',
    camp: 'Summit push',
    altitude: '6,000 m',
    role: 'Senior Full Stack Developer & Team Lead',
    company: 'Jin Technologies',
    url: 'https://jintech.com',
    summary: 'Placeholder: add what you are working on now and your proudest recent wins.',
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

export type Route = { name: string; summary: string; tags: string[]; url?: string; placeholder?: boolean };

// TODO(Zulfiqar): replace these with the projects you want to show off.
export const routes: Route[] = [
  {
    name: 'TS Logix',
    summary: 'Logistics platform with a React front-end and an API back-end. Placeholder description.',
    tags: ['React', 'Node.js', 'API'],
    placeholder: true,
  },
  {
    name: 'Time Tracker',
    summary: 'Time tracking app for teams. Placeholder description.',
    tags: ['Laravel', 'Vue'],
    url: 'https://github.com/zulfiqarpk92/timetracker',
    placeholder: true,
  },
  {
    name: 'Dukandar',
    summary: 'Point-of-sale and shop management. Placeholder description.',
    tags: ['PHP', 'MySQL'],
    url: 'https://github.com/zulfiqarpk92/dukandar',
    placeholder: true,
  },
  {
    name: 'News Aggregator',
    summary: 'Pulls and organises news from many sources. Placeholder description.',
    tags: ['Laravel', 'React'],
    url: 'https://github.com/zulfiqarpk92/news-aggregator',
    placeholder: true,
  },
];
