import { createContext, useContext, useState, useEffect, useMemo, type ReactNode } from 'react';
import type { Language, PortfolioData } from '../types';
import { translations } from '../translations/translations';
import nsdiImg from '@/assets/Projects/NSDI.webp';
import naprImg from '@/assets/Projects/NAPR.webp';
import reblazeImg from '@/assets/Projects/Reblaze.webp';
import sabadoImg from '@/assets/Projects/Sabado.webp';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  data: PortfolioData;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

function buildPortfolioData(lang: Language): PortfolioData {
  const t = translations[lang];
  return {
    profile: {
      name: t.name,
      position: t.position,
      bio: t.bio,
    },
    workExperience: [
      {
        id: 'job1',
        title: t.jobTitle1,
        date: t.jobDate1,
        company: t.jobCompany1,
        jobInLinkText: t.jobInLink1,
        type: t.jobType1,
        desc: t.jobDesc1,
        links: [
          { label: 'nsdi.gov.ge', url: 'https://nsdi.gov.ge/ka' },
          { label: 'napr.gov.ge', url: 'https://www.napr.gov.ge/' },
        ],
      },
      {
        id: 'job2',
        title: t.jobTitle2,
        date: t.jobDate2,
        company: t.jobCompany2,
        type: t.jobType2,
        desc: t.jobDesc2,
        links: [
          { label: 'Dento-Art', url: 'https://www.facebook.com/profile.php?id=61576642025771' },
        ],
      },
      {
        id: 'job3',
        title: t.jobTitle3,
        date: t.jobDate3,
        company: t.jobCompany3,
        type: t.jobType3,
        desc: t.jobDesc3,
        links: [
          { label: 'DBEF', url: 'https://www.facebook.com/profile.php?id=61589685841374' },
        ],
      },
      {
        id: 'job4',
        title: t.jobTitle4,
        date: t.jobDate4,
        company: t.jobCompany4,
        type: t.jobType4,
        desc: t.jobDesc4,
      },
      {
        id: 'job5',
        title: t.jobTitle5,
        date: t.jobDate5,
        company: t.jobCompany5,
        type: t.jobType5,
        desc: t.jobDesc5,
      },
    ],
    featuredProjects: [
      {
        id: 'proj1',
        company:
          lang === 'en'
            ? 'Georgian National Spatial Data Infrastructure Portal'
            : 'საქართველოს სივრცითი მონაცემების ეროვნული ინფრასტრუქტურის პორტალი',
        companyLink: 'https://nsdi.gov.ge/',
        desc: [
          lang === 'en'
            ? 'National Spatial Data Infrastructure & Web GIS Platform of Georgia. Features a metadata catalog, data editor, and interactive map interface. Currently undergoing continuous layout and functional iterations.'
            : 'საქართველოს ეროვნული სივრცითი მონაცემებისა და Web GIS პლატფორმა. მოიცავს მეტამონაცემების კატალოგს, რედაქტორს და ინტერაქტიულ რუკას. ამჟამად მიმდინარეობს ინტერფეისისა და ფუნქციონალის იტერაციები.',
        ],
        status: lang === 'en' ? 'In Active Development' : 'აქტიური განვითარების პროცესში',
        domain: 'nsdi.gov.ge',
        image: nsdiImg,
      },
      {
        id: 'proj2',
        company:
          lang === 'en'
            ? 'National Agency of Public Registry of Georgia Website'
            : 'საჯარო რეესტრის ეროვნული სააგენტოს ვებგვერდი',
        companyLink: 'https://napr.gov.ge/',
        desc: [t.jobDesc1[1]],
        status: lang === 'en' ? 'In Active Development' : 'აქტიური განვითარების პროცესში',
        domain: 'napr.gov.ge',
        image: naprImg,
      },
      {
        id: 'proj3',
        company: t.projectCompany1,
        companyLink: 'https://www.reblaze.com',
        desc: t.projectDesc1,
        status: lang === 'en' ? 'In Development Process' : 'მიმდინარეობს დეველოპმენტი',
        domain: 'reblaze.com',
        isDisabled: true,
        image: reblazeImg,
      },
      {
        id: 'proj4',
        company: t.projectCompany2,
        companyLink: 'https://sabado.edu.ge',
        desc: t.projectDesc2,
        status: lang === 'en' ? 'Periodic Updates' : 'პერიოდული განახლებები',
        domain: 'sabado.edu.ge',
        image: sabadoImg,
      },
    ],
    skills: [
      { category: t.skillsCategory1, text: t.skillsCategory1Text },
      { category: t.skillsCategory2, text: t.skillsCategory2Text },
      { category: t.skillsCategory3, text: t.skillsCategory3Text },
    ],
    education: {
      title: t.education,
      items: [
        { institution: t.edu1Institution, degree: t.edu1Degree },
        { institution: t.edu2Institution, degree: t.edu2Degree },
        { institution: t.edu3Institution, degree: t.edu3Degree },
        { institution: t.edu4Institution, degree: t.edu4Degree },
        { institution: t.edu5Institution, degree: t.edu5Degree },
      ],
    },
    languages: [
      { name: t.lang1, level: t.lang1Level, proficiency: '100%' },
      { name: t.lang2, level: t.lang2Level, proficiency: '75%' },
      { name: t.lang3, level: t.lang3Level, proficiency: '35%' },
    ],
  };
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(() => {
    if (typeof window !== 'undefined') {
      const path = window.location.pathname;
      if (path.startsWith('/ka')) return 'ka';
      if (path.startsWith('/en')) return 'en';

      const stored = localStorage.getItem('lang') as Language;
      if (stored === 'ka' || stored === 'en') return stored;
    }
    return 'en';
  });

  useEffect(() => {
    if (typeof window === 'undefined') return;

    document.documentElement.lang = language;
    localStorage.setItem('lang', language);
    const newPath = `/${language}`;
    if (window.location.pathname !== newPath) {
      window.history.replaceState(null, '', newPath);
    }

    const t = translations[language];
    const titleStr = `${t.name} — ${language === 'ka' ? 'პორტფოლიო' : 'Portfolio'}`;
    const descStr = t.tagline || t.bio;
    const absoluteUrl = `https://otardavitashvili.com${newPath}`;

    document.title = titleStr;

    const updateMeta = (selector: string, content: string) => {
      const el = document.querySelector(selector);
      if (el) el.setAttribute('content', content);
    };

    updateMeta('meta[name="title"]', titleStr);
    updateMeta('meta[name="description"]', descStr);
    updateMeta('meta[property="og:title"]', titleStr);
    updateMeta('meta[property="og:description"]', descStr);
    updateMeta('meta[property="og:url"]', absoluteUrl);
    updateMeta('meta[property="og:locale"]', language === 'ka' ? 'ka_GE' : 'en_US');
    updateMeta('meta[property="twitter:title"]', titleStr);
    updateMeta('meta[property="twitter:description"]', descStr);
    updateMeta('meta[property="twitter:url"]', absoluteUrl);

    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) {
      canonical.setAttribute('href', absoluteUrl);
    }
  }, [language]);

  const data = useMemo(() => buildPortfolioData(language), [language]);

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === 'en' ? 'ka' : 'en'));
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, toggleLanguage, data }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
