import type { Language, ServiceItem } from '../types';

export interface Translation {
  // Profile & SEO
  name: string;
  position: string;
  bio: string;
  tagline: string;
  sections: Record<'about' | 'projects' | 'experience' | 'skills' | 'education' | 'expertise' | 'contact', string>;

  // Section titles
  workExperience: string;
  featuredProjects: string;
  skills: string;
  education: string;
  tools: string;
  languages: string;

  // Work Experience - UI/UX Consultant
  jobTitle1: string;
  jobDate1: string;
  jobCompany1: string;
  jobInLink1: string;
  jobType1: string;
  jobDesc1: string[];

  // Work Experience - Content Manager & Advertiser (Dento-Art)
  jobTitle2: string;
  jobDate2: string;
  jobCompany2: string;
  jobType2: string;
  jobDesc2: string[];

  // Work Experience - Content Manager & Advertiser (DBEF)
  jobTitle3: string;
  jobDate3: string;
  jobCompany3: string;
  jobType3: string;
  jobDesc3: string[];

  // Work Experience - UI/UX Designer (Hypercubic)
  jobTitle4: string;
  jobDate4: string;
  jobCompany4: string;
  jobType4: string;
  jobDesc4: string[];

  // Work Experience - Graphic Designer
  jobTitle5: string;
  jobDate5: string;
  jobCompany5: string;
  jobType5: string;
  jobDesc5: string[];

  // Featured Projects - Reblaze
  projectCompany1: string;
  projectDesc1: string[];

  // Featured Projects - Sabado
  projectCompany2: string;
  projectDesc2: string[];

  // Skills
  skillsCategory1: string;
  skillsCategory1Text: string;
  skillsCategory2: string;
  skillsCategory2Text: string;
  skillsCategory3: string;
  skillsCategory3Text: string;

  // Education
  edu1Institution: string;
  edu1Degree: string;
  edu2Institution: string;
  edu2Degree: string;
  edu3Institution: string;
  edu3Degree: string;
  edu4Institution: string;
  edu4Degree: string;
  edu5Institution: string;
  edu5Degree: string;

  // Languages
  lang1: string;
  lang1Level: string;
  lang2: string;
  lang2Level: string;
  lang3: string;
  lang3Level: string;

  // Expertise & Contact
  creativeExpertiseTitle: string;
  creativeExpertiseQuote: string;
  servicesList: ServiceItem[];
  haveProject: string;
  availableFromLabel: string;
  emailCopied: string;
}

export const translations: Record<Language, Translation> = {
  en: {
    name: 'Otar Davitashvili',
    position: 'Product Designer',
    bio: 'I create visually refined, functionally robust digital products where complex information translates into simple, intuitive interfaces or a cohesive visual language. Driven by business vision and needs, my workflow relies on defining the product lifecycle correctly, maintaining consistent visual architecture, applying best user practices, and actively participating in bringing the final product to its end user.',
    tagline: 'I create visually refined, functionally robust digital products where complex information translates into simple, intuitive interfaces or a cohesive visual language.',
    sections: {
      about: 'About',
      projects: 'Selected Work',
      experience: 'Experience',
      skills: 'Skills & Tools',
      education: 'Education & Languages',
      expertise: 'What I Do',
      contact: 'Contact',
    },

    workExperience: 'Work Experience',
    featuredProjects: 'Featured Projects',
    skills: 'Skills',
    education: 'Education & Courses',
    tools: 'Tools',
    languages: 'Languages',

    jobTitle1: 'UI/UX Consultant',
    jobDate1: 'Feb 2024 — Present',
    jobCompany1: "The World Bank's GRAIL Project",
    jobInLink1: 'National Agency of Public Registry',
    jobType1: 'Full-time',
    jobDesc1: [
      'Designed the National Spatial Data Infrastructure portal (nsdi.gov.ge) and GovTech remote registration platforms (Smart Contracts).',
      "Led the comprehensive UI/UX overhaul for the Agency's main public portal (napr.gov.ge), currently in active development.",
      'Spearheading the creation of the unified Design System using design tokens, primitive variables, and structured UI components in close coordination with engineering teams.',
    ],

    jobTitle2: 'Content Manager & Growth Advertiser',
    jobDate2: 'Nov 2024 — Present',
    jobCompany2: 'Dento-Art Clinic',
    jobType2: 'Retainer',
    jobDesc2: [
      'Managed $21.8K+ in ad spend over 21 months, generating 23,000+ qualified leads at <$0.95 CPA and achieving 12.5M+ impressions ($1.75 CPM).',
    ],

    jobTitle3: 'UI/UX Designer & Content Manager',
    jobDate3: 'Nov 2023 — Present',
    jobCompany3: 'David Bezhuashvili Education Foundation (DBEF)',
    jobType3: 'Retainer',
    jobDesc3: [
      'Executed the complete platform redesign and currently manage ongoing digital media content to drive audience engagement.',
    ],

    jobTitle4: 'UI/UX Designer',
    jobDate4: 'May 2022 — Aug 2023',
    jobCompany4: 'Hypercubic Innovation Center',
    jobType4: 'Full-time',
    jobDesc4: [
      'Designed responsive web interfaces and core UI components for platforms within the CMCX (Catena) token Web3 ecosystem.',
    ],

    jobTitle5: 'Visual Design Specialist',
    jobDate5: 'Jan 2015 — Feb 2020',
    jobCompany5: 'Digital Print Center',
    jobType5: 'Full-time',
    jobDesc5: [
      'Produced diverse visual assets and managed complex pre-press workflows for large-scale physical print collateral.',
    ],

    projectCompany1: 'Reblaze',
    projectDesc1: [
      'Ran UX research to map user behavior and define core requirements.',
      'Translated research into high-fidelity, user-centered interfaces.',
      'Validated design decisions through usability testing.',
    ],

    projectCompany2: 'Sabado Leadership Academy',
    projectDesc2: [
      "Set the visual direction in line with the academy's brand and goals.",
      'Designed high-fidelity UI components focused on clarity and easy navigation.',
      'Owned the design-to-development handoff for accurate implementation.',
    ],

    skillsCategory1: 'Product & UI/UX Design',
    skillsCategory1Text: 'Product Design, UI Design, Interaction Design, UX Laws, Design Systems, Prototyping, Wireframing, Graphic Design',
    skillsCategory2: 'Research & Strategy',
    skillsCategory2Text: "User Research, Usability Testing, Nielsen's Heuristics, Information Architecture",
    skillsCategory3: 'Growth & Marketing',
    skillsCategory3Text: 'Digital Marketing, Paid Advertising, Social Media, A/B Testing',

    edu1Institution: 'Ilia State University',
    edu1Degree: "Master's student, Political Science",
    edu2Institution: 'Coursera',
    edu2Degree: 'Google UX Design Professional Certificate',
    edu3Institution: 'Zero To Mastery Academy',
    edu3Degree: 'Complete Web & Mobile Designer: UI/UX, Figma',
    edu4Institution: 'IT Academy Step',
    edu4Degree: 'Front-End with Angular — Module 1',
    edu5Institution: 'Interaction Design Foundation (IxDF)',
    edu5Degree: 'Various UI/UX design courses',

    lang1: 'Georgian',
    lang1Level: 'Native',
    lang2: 'English',
    lang2Level: 'B2 — Upper Intermediate',
    lang3: 'Russian',
    lang3Level: 'A2 — Elementary',

    creativeExpertiseTitle: 'What I Do',
    creativeExpertiseQuote: '"Translating complex functional requirements into simple, scalable digital experiences."',
    servicesList: [
      {
        id: '01',
        title: 'UI/UX & Product Design',
        description: 'Creating user-centered digital products and establishing robust design architecture. Core focus on user research, UX best practices, end-to-end flows, interactive prototyping, and seamless developer handoff.',
      },
      {
        id: '02',
        title: 'Scalable Design Systems',
        description: 'Building robust, enterprise-grade design systems. Architecture using primitive variables, design tokens, and reusable component libraries to align design with engineering and speed up delivery.',
      },
      {
        id: '03',
        title: 'GovTech & Enterprise Solutions',
        description: 'Architecting national portals, public digital services, e-governance platforms, and administrative dashboards. Translating heavy institutional data into simple, functional user experiences.',
      },
      {
        id: '04',
        title: 'Digital Marketing & Growth',
        description: 'Data-driven strategies for user acquisition, engagement, and growth. Ad creative generation, Meta Ads management, performance reporting, and web analytics to maximize ROI.',
      },
      {
        id: '05',
        title: 'Graphic & Print Design',
        description: 'Designing visual assets, social media graphics, and print media. Deep expertise in typography, grid layout systems, color theory, and high-volume pre-press production.',
      },
    ],
    haveProject: 'Have a project?',
    availableFromLabel: "I'm available for new projects",
    emailCopied: 'Email copied!',
  },
  ka: {
    name: 'ოთარ დავითაშვილი',
    position: 'პროდუქტის დიზაინერი',
    bio: 'ვქმნი ვიზუალურად დახვეწილ, ფუნქციურად გამართულ ციფრულ პროდუქტებს, სადაც კომპლექსური ინფორმაცია მარტივ, ინტუიციურ ინტერფეისად თუ ვიზუალურ ენად გარდაიქმნება. ბიზნესის ხედვისა და საჭიროებების გათვალისწინებით, ჩემი სამუშაო მიდგომა ემყარება პროდუქტის სასიცოცხლო ციკლის სწორად განსაზღვრას, თანმიმდევრულ ვიზუალურ არქიტექტურას, საუკეთესო სამომხმარებლო პრაქტიკებსა და პროდუქტის საბოლოო მომხმარებლამდე მიტანაში აქტიურ მონაწილეობას.',
    tagline: 'ვქმნი ვიზუალურად დახვეწილ, ფუნქციურად გამართულ ციფრულ პროდუქტებს, სადაც კომპლექსური ინფორმაცია მარტივ, ინტუიციურ ინტერფეისად თუ ვიზუალურ ენად გარდაიქმნება.',
    sections: {
      about: 'ჩემ შესახებ',
      projects: 'ნამუშევრები',
      experience: 'გამოცდილება',
      skills: 'უნარები და ინსტრუმენტები',
      education: 'განათლება და ენები',
      expertise: 'რას ვაკეთებ',
      contact: 'კონტაქტი',
    },

    workExperience: 'სამუშაო გამოცდილება',
    featuredProjects: 'გამორჩეული პროექტები',
    skills: 'უნარები',
    education: 'განათლება და კურსები',
    tools: 'ინსტრუმენტები',
    languages: 'ენები',

    jobTitle1: 'UI/UX კონსულტანტი',
    jobDate1: 'თებერვალი 2024 — დღემდე',
    jobCompany1: 'მსოფლიო ბანკის GRAIL პროექტი',
    jobInLink1: 'საჯარო რეესტრის ეროვნული სააგენტო',
    jobType1: 'სრული განაკვეთი',
    jobDesc1: [
      'შევქმენი ეროვნული სივრცითი მონაცემების ინფრასტრუქტურის პორტალისა (nsdi.gov.ge) და დისტანციური რეგისტრაციის GovTech (გონიერი კონტრაქტი) პლატფორმების დიზაინი.',
      'ვიმუშავე სააგენტოს მთავარი პორტალის სრულ UI/UX რედიზაინზე (napr.gov.ge), პროცესი ახლაც მიმდინარეობს.',
      'ვმუშაობ სააგენტოს ერთიანი დიზაინ სისტემის შექმნაზე დიზაინ ტოკენების, პრიმიტიული ცვლადებისა და დიზაინ კომპონენტების გამოყენებით, დეველოპერებთან აქტიური კოორდინაციით.',
    ],

    jobTitle2: 'კონტენტ მენეჯერი & Growth ედვერთაიზერი',
    jobDate2: 'ნოემბერი 2024 — დღემდე',
    jobCompany2: 'სტომატოლოგიური კლინიკა Dento-Art',
    jobType2: 'ყოველთვიური კონტრაქტი',
    jobDesc2: [
      '$22K+ სარეკლამო ბიუჯეტით დაგენერირებული 23,000 ლიდი ($0.95-ზე ნაკლები CPA-ით) და 12.5M+ Impression-ით ($1.75 CPM).',
    ],

    jobTitle3: 'UI/UX დიზაინერი & კონტენტ მენეჯერი',
    jobDate3: 'ნოემბერი 2023 — დღემდე',
    jobCompany3: 'დავით ბეჟუაშვილის განათლების ფონდი (DBEF)',
    jobType3: 'ყოველთვიური კონტრაქტი',
    jobDesc3: [
      'ვიმუშავე პლატფორმის რედიზაინზე, ამჟამად ვმუშაობ სოციალური მედიის არხების კონტენტზე.',
    ],

    jobTitle4: 'UI/UX დიზაინერი',
    jobDate4: 'მაისი 2022 — აგვისტო 2023',
    jobCompany4: 'Hypercubic Innovation Center',
    jobType4: 'სრული განაკვეთი',
    jobDesc4: [
      'ვმუშაობდი CMCX (Catena) ტოკენის ეკოსისტემაში შემავალი პლატფორმების ადაპტიურ ვერსიებსა და დიზაინ კომპონენტებზე.',
    ],

    jobTitle5: 'ვიზუალური დიზაინის სპეციალისტი',
    jobDate5: 'იანვარი 2015 — თებერვალი 2020',
    jobCompany5: 'Digital Print Center',
    jobType5: 'სრული გრაფიკი',
    jobDesc5: [
      'ვმუშაობდი სხვადასხვა მიმართულების ვიზუალურ მასალებსა და Pre-press პროცესებზე.',
    ],

    projectCompany1: 'Reblaze',
    projectDesc1: [
      'ჩავატარე UX კვლევა მომხმარებლის ქცევის ანალიზისთვის და ძირითადი მოთხოვნების განსასაზღვრად.',
      'კვლევის შედეგები გადავიყვანე მაღალი სიზუსტის, მომხმარებელზე ორიენტირებულ ინტერფეისებად.',
      'დიზაინის გადაწყვეტებს ვადასტურებდი usability ტესტირებით.',
    ],

    projectCompany2: 'Sabado Leadership Academy',
    projectDesc2: [
      'განვსაზღვრე ვიზუალური მიმართულება აკადემიის ბრენდისა და მიზნების შესაბამისად.',
      'დავაპროექტე მაღალი სიზუსტის UI კომპონენტები სიცხადესა და მარტივ ნავიგაციაზე ფოკუსით.',
      'ვმართავდი დიზაინიდან დეველოპმენტში გადასვლას ზუსტი იმპლემენტაციისთვის.',
    ],

    skillsCategory1: 'პროდუქტი და UI/UX დიზაინი',
    skillsCategory1Text: 'პროდუქტის დიზაინი, UI დიზაინი, ინტერაქციის დიზაინი, UX Laws, დიზაინ-სისტემები, პროტოტიპირება, Wireframing, გრაფიკული დიზაინი',
    skillsCategory2: 'კვლევა და სტრატეგია',
    skillsCategory2Text: "მომხმარებლის კვლევა, გამოყენებადობის ტესტირება, Nielsen's Heuristics, ინფორმაციის არქიტექტურა",
    skillsCategory3: 'ზრდა და მარკეტინგი',
    skillsCategory3Text: 'ციფრული მარკეტინგი, ფასიანი რეკლამა, სოციალური მედია, A/B ტესტირება',

    edu1Institution: 'ილიას სახელმწიფო უნივერსიტეტი',
    edu1Degree: 'მაგისტრანტი, პოლიტიკური მეცნიერებები',
    edu2Institution: 'Coursera',
    edu2Degree: 'Google UX Design — პროფესიული სერტიფიკატი',
    edu3Institution: 'Zero To Mastery Academy',
    edu3Degree: 'Complete Web & Mobile Designer: UI/UX, Figma',
    edu4Institution: 'IT Academy Step',
    edu4Degree: 'Front-End Angular — პირველი მოდული',
    edu5Institution: 'Interaction Design Foundation (IxDF)',
    edu5Degree: 'UI/UX დიზაინის სხვადასხვა მიმართულების კურსები',

    lang1: 'ქართული',
    lang1Level: 'მშობლიური',
    lang2: 'ინგლისური',
    lang2Level: 'B2 — საშუალოზე მაღალი',
    lang3: 'რუსული',
    lang3Level: 'A2 — საბაზისო',

    creativeExpertiseTitle: 'რას ვაკეთებ',
    creativeExpertiseQuote: '„კომპლექსური ამოცანების გარდაქმნა მარტივ, ფუნქციურ და მასშტაბირებად ციფრულ გამოცდილებად.“',
    servicesList: [
      {
        id: '01',
        title: 'UI/UX და პროდუქტის დიზაინი',
        description: 'მომხმარებელზე ორიენტირებული ციფრული პროდუქტების შექმნა და სწორი დიზაინერული არქიტექტურის განსაზღვრა. ძირითადი ფოკუსი სამომხმარებლო კვლევაზე, საუკეთესო სამომხმარებლო პრაქტიკებზე, სრულ ნაკადებზე (End-to-End flows), ინტერაქტიულ პროტოტიპებსა და დეველოპერებთან Handoff პროცესზე.',
      },
      {
        id: '02',
        title: 'მასშტაბირებადი დიზაინ სისტემები',
        description: 'მასშტაბირებადი, Enterprise-დონის დიზაინ სისტემების არქიტექტურა. პრიმიტიული ცვლადების, დიზაინ ტოკენებისა და კომპონენტების ბიბლიოთეკების აწყობა დიზაინისა და დეველოპმენტის უნიფიცირებისთვის.',
      },
      {
        id: '03',
        title: 'GovTech და კომპლექსური სისტემები',
        description: 'სახელმწიფო პორტალების, საჯარო სერვისების, E-Governance პლატფორმებისა და შიდა ადმინისტრაციული დეშბორდების დიზაინი. კომპლექსური ინსტიტუციური მონაცემების მარტივ, ფუნქციურ ინტერფეისად გარდაქმნა.',
      },
      {
        id: '04',
        title: 'ციფრული მარკეტინგი და ზრდა',
        description: 'რიცხვით მონაცემებზე დაყრდნობით მომხმარებელთა დაინტერესებისა და ზრდის სტრატეგიები. სარეკლამო ვიზუალების შექმნა, Meta Ads-ის მართვა, რეპორტინგი და ვებ-ანალიტიკა მაღალი ROI-ის მისაღწევად.',
      },
      {
        id: '05',
        title: 'გრაფიკული და პრინტ დიზაინი',
        description: 'ვიზუალური მასალების, სოციალური მედიის ვიზუალებისა და ბეჭდური გრაფიკის შექმნა. ტიპოგრაფიის, ბადის (Grid) სისტემების, ფერთა თეორიისა და პრეპრეს (Pre-press) პროცესების სიღრმისეული ცოდნა.',
      },
    ],
    haveProject: 'გაქვს პროექტი?',
    availableFromLabel: 'თავისუფალი ვარ ახალი პროექტებისთვის',
    emailCopied: 'ელ-ფოსტა კოპირებულია!',
  },
};
