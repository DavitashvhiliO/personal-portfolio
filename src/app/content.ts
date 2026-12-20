import nsdiImg from '@/assets/img/project-nsdi.webp';
import naprImg from '@/assets/img/project-napr.webp';
import reblazeImg from '@/assets/img/project-reblaze.webp';
import sabadoImg from '@/assets/img/project-sabado.webp';
import dbefImg from '@/assets/img/project-dbef.webp';

export type Lang = 'ka' | 'en';
export type SectionId = 'work' | 'services' | 'contact';

export const EMAIL = 'davitashviliotari@gmail.com';
export const LINKEDIN = 'https://www.linkedin.com/in/davitashvilio/';

export interface Project {
  id: string;
  title: string;
  category: string;
  period: string;
  description: string;
  image: string;
  status: 'live' | 'private';
  action: { label: string; href: string; kind: 'external' | 'mail' };
}

export interface Job {
  title: string;
  company: string;
  period: string;
  intro?: string;
  points?: string[];
  text?: string;
}

export interface Content {
  meta: { title: string; description: string };
  nav: Record<SectionId, string>;
  header: { cv: string; switchLang: string; themeToDark: string; themeToLight: string };
  hero: {
    role: string;
    firstName: string;
    lastName: string;
    intro: string;
    primary: string;
    secondary: string;
    scroll: string;
    marquee: string[];
  };
  work: { title: string; description: string; projects: Project[]; live: string; private: string };
  services: {
    title: string;
    description: string;
    stats: { value: number; suffix: string; label: string }[];
    items: { title: string; body: string }[];
  };
  contact: {
    title: string;
    availability: string;
    message: string;
    copy: string;
    copied: string;
  };
  footer: { wordmark: string; copyright: string };
  sheet: {
    title: string;
    name: string;
    close: string;
    downloadEn: string;
    downloadKa: string;
    tabs: { experience: string; skills: string; education: string };
    skillsTitle: string;
    toolsTitle: string;
    educationTitle: string;
    languagesTitle: string;
    jobs: Job[];
    skills: { group: string; tags: string[] }[];
    tools: { group: string; tags: string[] }[];
    education: { degree: string; school: string }[];
    languages: { name: string; level: string }[];
  };
}

const projectLinks = {
  nsdi: 'https://nsdi.gov.ge/',
  napr: 'https://napr.gov.ge/',
  sabado: 'https://sabado.edu.ge/',
  dbef: 'https://dbef.ge/',
};

const requestAccess = (subject: string) => `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}`;

const tools = (labels: [string, string, string, string, string]) => [
  { group: labels[0], tags: ['Figma', 'Adobe Creative Cloud', 'Miro', 'Framer', 'ProtoPie'] },
  { group: labels[1], tags: ['HTML5', 'CSS3', 'Tailwind CSS', 'Bootstrap', 'JavaScript'] },
  { group: labels[2], tags: ['Claude', 'Gemini', 'Google AI Studio', 'Antigravity', 'Stitch', 'Lovable', 'Bolt.new'] },
  { group: labels[3], tags: ['Meta Business Suite', 'Google Ads', 'Google Analytics'] },
  { group: labels[4], tags: ['Jira', 'Trello', 'Microsoft Office', 'Google Workspace'] },
];

const ka: Content = {
  meta: {
    title: 'ოთარ დავითაშვილი — პორტფოლიო',
    description:
      'ვქმნი ვიზუალურად დახვეწილ, ფუნქციურად გამართულ ციფრულ პროდუქტებს, სადაც კომპლექსური ინფორმაცია მარტივ, ინტუიციურ ინტერფეისად და ვიზუალურ ენად გარდაიქმნება',
  },
  nav: { work: 'ნამუშევრები', services: 'სერვისები', contact: 'კონტაქტი' },
  header: { cv: 'CV', switchLang: 'EN', themeToDark: 'მუქ თემაზე გადართვა', themeToLight: 'ღია თემაზე გადართვა' },
  hero: {
    role: 'პროდუქტისა და UI დიზაინერი',
    firstName: 'ოთარ',
    lastName: 'დავითაშვილი',
    intro:
      'ვქმნი ვიზუალურად დახვეწილ, ფუნქციურად გამართულ ციფრულ პროდუქტებს, სადაც კომპლექსური ინფორმაცია მარტივ, ინტუიციურ ინტერფეისად და ვიზუალურ ენად გარდაიქმნება',
    primary: 'დამიკავშირდი',
    secondary: 'ნახე ნამუშევრები',
    scroll: 'ჩამოსქროლე',
    marquee: [
      'პროდუქტის დიზაინი',
      'დიზაინ სისტემები',
      'ინტერაქციის დიზაინი',
      'ინფორმაციული არქიტექტურა',
      'პროტოტიპირება',
      'მომხმარებელთა კვლევა',
      'გამოყენებადობის ტესტირება',
    ],
  },
  work: {
    title: 'ნამუშევრები',
    description: 'რეალური მომხმარებლებისთვის შექმნილი პროდუქტები',
    live: 'ონლაინ',
    private: 'ჯერ არ არის საჯარო',
    projects: [
      {
        id: 'nsdi',
        title: 'სივრცითი მონაცემების ეროვნული ინფრასტრუქტურა (NSDI)',
        category: 'UI/UX დიზაინი',
        period: '2024 - დღემდე',
        description:
          'საქართველოს ეროვნული სივრცითი მონაცემების ინფრასტრუქტურის პლატფორმისა და მისი სრული ეკოსისტემის დიზაინი',
        image: nsdiImg,
        status: 'live',
        action: { label: 'გახსენი nsdi.gov.ge', href: projectLinks.nsdi, kind: 'external' },
      },
      {
        id: 'napr',
        title: 'საჯარო რეესტრის ეროვნული სააგენტო',
        category: 'რედიზაინი',
        period: '2024 - დღემდე',
        description: 'საჯარო რეესტრის ეროვნული სააგენტოს მთავარი საჯარო ვებგვერდის პირველადი რედიზაინი',
        image: naprImg,
        status: 'live',
        action: { label: 'გახსენი napr.gov.ge', href: projectLinks.napr, kind: 'external' },
      },
      {
        id: 'reblaze',
        title: 'Reblaze მობილური აპლიკაცია',
        category: 'UX კვლევა, UI დიზაინი',
        period: '2025 - 2026',
        description: 'სრული მობილური აპლიკაციის UI დიზაინი ყველა ეკრანითა და მდგომარეობით',
        image: reblazeImg,
        status: 'private',
        action: { label: 'მოითხოვე წვდომა', href: requestAccess('Reblaze — წვდომის მოთხოვნა'), kind: 'mail' },
      },
      {
        id: 'sabado',
        title: 'საბადოს ლიდერობის აკადემია',
        category: 'UI/UX დიზაინი',
        period: '2025',
        description:
          'მანგლისის ლიდერობის აკადემიის ვებ-პლატფორმა. შექმნილია სრული დიზაინი: ვიზიტორებისთვის კურსების ჯავშნის პორტალი და ადმინისტრატორებისთვის განაცხადების სამართავი დეშბორდი.',
        image: sabadoImg,
        status: 'live',
        action: { label: 'გახსენი sabado.edu.ge', href: projectLinks.sabado, kind: 'external' },
      },
      {
        id: 'dbef',
        title: 'დავით ბეჟუაშვილის განათლების ფონდი',
        category: 'UI/UX და ინტერაქციის დიზაინი',
        period: '2023, განახლდა 2026',
        description:
          'ფონდის ვებგვერდის სრული რედიზაინი და ინტერაქციის დიზაინი. აქცენტი გაკეთდა კულტურულ-საგანმანათლებლო პროექტებისა და 10-წლიანი ისტორიის მარტივად აღქმაზე, ნავიგაციის გაუმჯობესებასა და ვიზუალურ თანმიმდევრულობაზე.',
        image: dbefImg,
        status: 'live',
        action: { label: 'გახსენი dbef.ge', href: projectLinks.dbef, kind: 'external' },
      },
    ],
  },
  services: {
    title: 'რას ვაკეთებ',
    description: 'რთულ ბიზნეს და ტექნიკურ ამოცანებს მარტივ, მასშტაბირებად ციფრულ პროდუქტებად ვაქცევ',
    stats: [
      { value: 4, suffix: '+ წელი', label: 'პროდუქტისა და UI/UX დიზაინში' },
      { value: 10, suffix: '+', label: 'დასრულებული პროექტი' },
    ],
    items: [
      {
        title: 'პროდუქტისა და UI/UX დიზაინი',
        body: 'ვქმნი მომხმარებელზე ორიენტირებულ ციფრულ პროდუქტებს და გამართულ არქიტექტურას. პროცესი მოიცავს მომხმარებლის კვლევას, UX სტრატეგიას, სრული მომხმარებლის გზის (User Flow) დაგეგმვას, ინტერაქტიულ პროტოტიპირებას და დეველოპერებისთვის ზუსტად გამზადებული ფაილების გადაცემას (Handoff)',
      },
      {
        title: 'დიზაინ სისტემები',
        body: 'ვაწყობ გრძელვადიან განვითარებაზე და მასშტაბირებაზე გათვლილ დიზაინ სისტემებს: პრიმიტიული და სემანტიკური ტოკენების არქიტექტურა, ცვლადები და მრავალჯერადი გამოყენების კომპონენტების ბიბლიოთეკები. ეს აჩქარებს პროდუქტის გამოშვებას და უზრუნველყოფს, რომ დიზაინისა და დეველოპმენტის გუნდებმა ერთიან ენაზე იმუშაონ',
      },
      {
        title: 'ვებ-პორტალები და პლატფორმები',
        body: 'მაქვს გამოცდილება მსხვილი სახელმწიფო და კორპორაციული პლატფორმების დიზაინში, სადაც ბევრი მონაცემი და რთული სტრუქტურაა თავმოყრილი. მთავარი ამოცანაა, ეს ინფორმაცია ნებისმიერი მომხმარებლისთვის მარტივი, სწრაფად მოძებნადი და გასაგები გახდეს - იქნება ეს ინტერაქტიული რუკები, კატალოგები, თუ დეშბორდები',
      },
      {
        title: 'საინფორმაციო ვებგვერდები (AI-Powered)',
        body: 'თანამედროვე AI ინსტრუმენტების გამოყენებით სწრაფად და ეფექტურად ვაწყობ საინფორმაციო ვებ-გვერდებს, ლენდინგებსა და MVP პლატფორმებს. ეს საშუალებას გაძლევთ დიზაინიდან პირდაპირ მომუშავე, სწრაფ და ყველა მოწყობილობაზე მორგებულ საიტზე გადახვიდეთ ზედმეტი დროისა და რესურსის ხარჯვის გარეშე',
      },
      {
        title: 'ციფრული მარკეტინგი და ზრდა',
        body: 'მონაცემებზე დაფუძნებული სტრატეგიები მომხმარებლების მოსაზიდად, ჩასართავად და ზრდისთვის: სარეკლამო კრეატივები, Meta Ads-ის მართვა, შედეგების ანგარიშები და ვებ-ანალიტიკა, რომ ინვესტიციამ მაქსიმალური უკუგება მოგიტანოს',
      },
      {
        title: 'გრაფიკული და ბეჭდური დიზაინი',
        body: 'ვიზუალური კომუნიკაცია, სოციალური მედიის გრაფიკა და ბეჭდური მასალები. მაქვს პრაქტიკული გამოცდილება ტიპოგრაფიაში, ბადის სისტემებში (Grids), ფერთა თეორიასა და დიდი მოცულობის ფაილების საბეჭდად მომზადებაში (Pre-press)',
      },
    ],
  },
  contact: {
    title: 'გაქვს პროექტი?',
    availability: 'მზად ვარ ახალი გამოწვევებისთვის',
    message:
      'მოკლედ მომწერე, რა გჭირდება - ახალი ვებგვერდი, რედიზაინი, რეკლამა თუ ბეჭდური მასალა. 24 საათში გიპასუხებ.',
    copy: 'მისამართის კოპირება',
    copied: 'დაკოპირდა!',
  },
  footer: { wordmark: 'ოთარ დავითაშვილი', copyright: '© 2026 ოთარ დავითაშვილი' },
  sheet: {
    title: 'რეზიუმე',
    name: 'ოთარ დავითაშვილი',
    close: 'დახურვა',
    downloadEn: 'ინგლისური PDF',
    downloadKa: 'ქართული PDF',
    tabs: { experience: 'გამოცდილება', skills: 'უნარები', education: 'განათლება' },
    skillsTitle: 'უნარები',
    toolsTitle: 'ინსტრუმენტები',
    educationTitle: 'განათლება',
    languagesTitle: 'ენები',
    jobs: [
      {
        title: 'UI/UX კონსულტანტი',
        company: 'მსოფლიო ბანკის GRAIL პროექტი (საჯარო რეესტრის ეროვნული სააგენტო)',
        period: 'თებერვალი 2024 - დღემდე',
        intro:
          'სააგენტოს შიდა სისტემებისა და ახალი ციფრული პროდუქტების სრული UI/UX დიზაინი სტეიკჰოლდერებთან და დეველოპმენტ გუნდებთან მჭიდრო თანამშრომლობით:',
        points: [
          'საქართველოს ეროვნული სივრცითი მონაცემების ინფრასტრუქტურისა და მისი სრული ეკოსისტემის დიზაინის შექმნა; პორტალისთვის საჭირო გრაფიკული ასეტების შექმნა',
          'გონიერი კონტრაქტის (უძრავი ქონებისა და ინდ. მეწარმის დისტანციური რეგისტრაცია) დაჯავშნისა და სამართავი პანელის UI/UX დიზაინი',
          'სააგენტოს მთავარი ვებგვერდის პირველადი რედიზაინი და აქტიური მუშაობა ვიზუალისა და სამომხმარებლო გამოცდილების დახვეწისთვის',
          'ამ პროდუქტებისთვის მასშტაბირებადი დიზაინ სისტემების, დიზაინ ტოკენების არქიტექტურისა და კომპონენტ სეტების შექმნა',
        ],
      },
      {
        title: 'Meta Ads ედვერთაიზერი',
        company: 'სტომატოლოგიური კლინიკა Dento-Art',
        period: 'ნოემბერი 2024 - დღემდე',
        text: '$30K+ სარეკლამო ბიუჯეტის მართვა — 27,000+ ლიდი ($1.06 CPA) და 15.9M+ ჩვენება ($1.82 CPM)',
      },
      {
        title: 'UI/UX დიზაინერი & კონტენტ მენეჯერი',
        company: 'დავით ბეჟუაშვილის განათლების ფონდი (DBEF)',
        period: 'ნოემბერი 2023 - დღემდე',
        text: 'ვებგვერდის სრული რედიზაინი, კონტენტის მართვა და გამოქვეყნება როგორც პლატფორმაზე, ისე სოციალურ მედიაში',
      },
      {
        title: 'UI/UX დიზაინერი',
        company: 'Hypercubic Innovation Center',
        period: 'მაისი 2022 - აგვისტო 2023',
        text: 'CMCX (Catena) Web3 ეკოსისტემის პლატფორმების ადაპტიური ინტერფეისებისა და მოდულური UI კომპონენტების დიზაინი, დიზაინ-გუნდთან მჭიდრო კოლაბორაციით',
      },
      {
        title: 'ვიზუალური დიზაინის სპეციალისტი',
        company: 'Digital Print Center',
        period: 'იანვარი 2015 - თებერვალი 2020',
        text: 'სხვადასხვა მიმართულების ვიზუალური მასალების დიზაინი და Pre-press პროცესების მართვა',
      },
    ],
    skills: [
      {
        group: 'პროდუქტი და UI/UX დიზაინი',
        tags: [
          'პროდუქტის დიზაინი',
          'UI დიზაინი',
          'ინტერაქციის დიზაინი',
          'ადაპტიური დიზაინი',
          'დიზაინ-სისტემები',
          'პროტოტიპირება',
          'Wireframing',
          'გრაფიკული დიზაინი',
          'ხელმისაწვდომობის სტანდარტები (WCAG)',
        ],
      },
      {
        group: 'კვლევა და სტრატეგია',
        tags: ['მომხმარებელთა კვლევა', 'გამოყენებადობის ტესტირება', 'UX აუდიტი', 'ინფორმაციული არქიტექტურა'],
      },
      { group: 'ზრდა და მარკეტინგი', tags: ['ციფრული მარკეტინგი', 'რეკლამა', 'სოციალური მედია', 'A/B ტესტირება'] },
    ],
    tools: tools([
      'დიზაინი და პროტოტიპირება',
      'ფრონტ-ენდი',
      'AI ინსტრუმენტები',
      'მარკეტინგი და ანალიტიკა',
      'მენეჯმენტი და ოფისი',
    ]),
    education: [
      { degree: 'მაგისტრანტი, პოლიტიკური მეცნიერებები', school: 'ილიას სახელმწიფო უნივერსიტეტი' },
      { degree: 'Google UX Design - პროფესიული სერტიფიკატი', school: 'Coursera' },
      { degree: 'UI/UX დიზაინის სხვადასხვა მიმართულების კურსები', school: 'Interaction Design Foundation (IxDF)' },
      { degree: 'Complete Web & Mobile Designer: UI/UX, Figma', school: 'Zero To Mastery Academy' },
      { degree: 'Front-End დეველოპმენტის საფუძვლები (Angular)', school: 'IT Academy Step' },
    ],
    languages: [
      { name: 'ქართული', level: 'მშობლიური' },
      { name: 'ინგლისური', level: 'B2 - საშუალოზე მაღალი' },
      { name: 'რუსული', level: 'A2 - საბაზისო' },
    ],
  },
};

const en: Content = {
  meta: {
    title: 'Otar Davitashvili — Portfolio',
    description:
      'I craft visually refined, functionally robust digital products where complex information transforms into a simple, intuitive interface and visual language.',
  },
  nav: { work: 'Work', services: 'Services', contact: 'Contact' },
  header: { cv: 'CV', switchLang: 'KA', themeToDark: 'Switch to dark theme', themeToLight: 'Switch to light theme' },
  hero: {
    role: 'Product & UI Designer',
    firstName: 'Otar',
    lastName: 'Davitashvili',
    intro:
      'I craft visually refined, functionally robust digital products where complex information transforms into a simple, intuitive interface and visual language.',
    primary: 'Get in touch',
    secondary: 'See my work',
    scroll: 'Scroll down',
    marquee: [
      'Product Design',
      'Design Systems',
      'Interaction Design',
      'Information Architecture',
      'Prototyping',
      'User Research',
      'Usability Testing',
    ],
  },
  work: {
    title: 'Selected Work',
    description: 'Products built for real users',
    live: 'Live',
    private: 'Not public yet',
    projects: [
      {
        id: 'nsdi',
        title: 'National Spatial Data Infrastructure (NSDI)',
        category: 'UI/UX Design',
        period: '2024 – Present',
        description: "Design of Georgia's National Spatial Data Infrastructure platform and its entire ecosystem.",
        image: nsdiImg,
        status: 'live',
        action: { label: 'Visit nsdi.gov.ge', href: projectLinks.nsdi, kind: 'external' },
      },
      {
        id: 'napr',
        title: 'National Agency of Public Registry',
        category: 'Redesign',
        period: '2024 – Present',
        description: "First-phase redesign of the National Agency of Public Registry's main public website.",
        image: naprImg,
        status: 'live',
        action: { label: 'Visit napr.gov.ge', href: projectLinks.napr, kind: 'external' },
      },
      {
        id: 'reblaze',
        title: 'Reblaze Mobile App',
        category: 'UX Research, UI Design',
        period: '2025 – 2026',
        description: 'Complete UI design of the mobile app, covering every screen and state.',
        image: reblazeImg,
        status: 'private',
        action: { label: 'Request access', href: requestAccess('Reblaze — access request'), kind: 'mail' },
      },
      {
        id: 'sabado',
        title: 'Sabado Leadership Academy',
        category: 'UI/UX Design',
        period: '2025',
        description:
          'Web platform for Sabado Leadership Academy in Manglisi, Georgia. End-to-end design of a course booking portal for visitors and an application management dashboard for admins.',
        image: sabadoImg,
        status: 'live',
        action: { label: 'Visit sabado.edu.ge', href: projectLinks.sabado, kind: 'external' },
      },
      {
        id: 'dbef',
        title: 'David Bezhuashvili Education Foundation',
        category: 'UI/UX & Interaction Design',
        period: '2023, updated 2026',
        description:
          "Full redesign and interaction design of the foundation's website, focused on making its cultural and educational projects and 10-year history easy to grasp, with clearer navigation and visual consistency.",
        image: dbefImg,
        status: 'live',
        action: { label: 'Visit dbef.ge', href: projectLinks.dbef, kind: 'external' },
      },
    ],
  },
  services: {
    title: 'What I Do',
    description: 'I turn complex business and technical challenges into simple, scalable digital products',
    stats: [
      { value: 4, suffix: '+ years', label: 'Product & UI/UX Design' },
      { value: 10, suffix: '+', label: 'Completed Projects' },
    ],
    items: [
      {
        title: 'Product & UI/UX Design',
        body: 'I create user-centered digital products with a solid architecture. The process covers user research, UX strategy, planning the full user flow, interactive prototyping, and a precise, developer-ready handoff.',
      },
      {
        title: 'Design Systems',
        body: 'I build design systems made for long-term growth and scale: primitive and semantic token architecture, variables, and reusable component libraries. This speeds up product releases and keeps design and development teams working in one shared language.',
      },
      {
        title: 'Web Portals & Platforms',
        body: 'I design large-scale government and enterprise platforms built around dense data and complex structures — making information clear, searchable, and intuitive for every user, from interactive maps and catalogs to dashboards.',
      },
      {
        title: 'AI-Powered Websites & MVPs',
        body: 'Using modern AI workflows, I build marketing websites, landing pages, and functional MVPs rapidly and efficiently — taking you straight from design to a fast, responsive, production-ready site without unnecessary overhead.',
      },
      {
        title: 'Digital Marketing & Growth',
        body: 'Data-driven strategies to attract, engage, and grow your audience: ad creatives, Meta Ads management, performance reporting, and web analytics, focused on maximizing ROI.',
      },
      {
        title: 'Graphic & Print Design',
        body: 'Visual communication, social media graphics, and print materials. I have hands-on experience in typography, grid systems, color theory, and high-volume pre-press production.',
      },
    ],
  },
  contact: {
    title: 'Have a project?',
    availability: 'Open to new challenges',
    message:
      "Tell me briefly what you need: a new website, a redesign, ads, or print materials. I'll get back to you within 24 hours.",
    copy: 'Copy address',
    copied: 'Copied!',
  },
  footer: { wordmark: 'Otar Davitashvili', copyright: '© 2026 Otar Davitashvili' },
  sheet: {
    title: 'Resume',
    name: 'Otar Davitashvili',
    close: 'Close',
    downloadEn: 'English PDF',
    downloadKa: 'Georgian PDF',
    tabs: { experience: 'Experience', skills: 'Skills', education: 'Education' },
    skillsTitle: 'Skills',
    toolsTitle: 'Tools',
    educationTitle: 'Education',
    languagesTitle: 'Languages',
    jobs: [
      {
        title: 'UI/UX Consultant',
        company: "The World Bank's GRAIL Project (National Agency of Public Registry)",
        period: 'February 2024 – Present',
        intro:
          "End-to-end UI/UX design of the Agency's internal systems and new digital products, in close collaboration with stakeholders and development teams:",
        points: [
          "Designed Georgia's National Spatial Data Infrastructure and its entire ecosystem, along with custom graphic assets for the portal",
          'Designed the booking flow and admin panel for the Smart Contract service (remote real estate transactions and sole proprietor registration)',
          "Led the first-phase redesign of the Agency's main website, with ongoing improvements to its visuals and user experience",
          'Built scalable design systems, design token architecture, and component libraries for these products',
        ],
      },
      {
        title: 'Meta Ads Specialist',
        company: 'Dento-Art Dental Clinic',
        period: 'November 2024 – Present',
        text: 'Managed $30K+ in ad spend — 27,000+ leads ($1.06 CPA) and 15.9M+ impressions ($1.82 CPM)',
      },
      {
        title: 'UI/UX Designer & Content Manager',
        company: 'David Bezhuashvili Education Foundation (DBEF)',
        period: 'November 2023 – Present',
        text: 'Full website redesign, plus content management and publishing on the platform and across social media',
      },
      {
        title: 'UI/UX Designer',
        company: 'Hypercubic Innovation Center',
        period: 'May 2022 – August 2023',
        text: 'Designed responsive interfaces and modular UI components for platforms in the CMCX (Catena) Web3 ecosystem, in close collaboration with the design team',
      },
      {
        title: 'Visual Design Specialist',
        company: 'Digital Print Center',
        period: 'January 2015 – February 2020',
        text: 'Designed diverse print and brand visuals and managed end-to-end pre-press workflows',
      },
    ],
    skills: [
      {
        group: 'Product & UI/UX Design',
        tags: [
          'Product Design',
          'UI Design',
          'Interaction Design',
          'Responsive Design',
          'Design Systems',
          'Prototyping',
          'Wireframing',
          'Graphic Design',
          'Accessibility Standards (WCAG)',
        ],
      },
      {
        group: 'Research & Strategy',
        tags: ['User Research', 'Usability Testing', 'UX Audit', 'Information Architecture'],
      },
      { group: 'Growth & Marketing', tags: ['Digital Marketing', 'Paid Advertising', 'Social Media', 'A/B Testing'] },
    ],
    tools: tools(['Design & Prototyping', 'Front-End', 'AI Tools', 'Marketing & Analytics', 'Management & Office']),
    education: [
      { degree: "Master's Student, Political Science", school: 'Ilia State University' },
      { degree: 'Google UX Design Professional Certificate', school: 'Coursera' },
      { degree: 'Specialized UI/UX Design Courses', school: 'Interaction Design Foundation (IxDF)' },
      { degree: 'Complete Web & Mobile Designer: UI/UX, Figma', school: 'Zero To Mastery Academy' },
      { degree: 'Front-End Development Fundamentals (Angular)', school: 'IT Academy Step' },
    ],
    languages: [
      { name: 'Georgian', level: 'Native' },
      { name: 'English', level: 'B2 — Upper Intermediate' },
      { name: 'Russian', level: 'A2 — Elementary' },
    ],
  },
};

export const content: Record<Lang, Content> = { ka, en };
