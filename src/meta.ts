// Page title and description per locale. Shared by the app (content.ts) and the
// build (vite.config.ts), which writes /ka and /en HTML with these tags baked in
// so link previews (Facebook, LinkedIn, Slack...) see the right language without JS.
export const SITE = 'https://otardavitashvili.com';

export const META = {
  ka: {
    title: 'ოთარ დავითაშვილი - პორტფოლიო',
    description:
      'ვქმნი ვიზუალურად დახვეწილ, ფუნქციურად გამართულ ციფრულ პროდუქტებს, სადაც კომპლექსური ინფორმაცია მარტივ, ინტუიციურ ინტერფეისად და ვიზუალურ ენად გარდაიქმნება',
    locale: 'ka_GE',
    image: `${SITE}/og-ka.jpg`,
    imageAlt: 'ოთარ დავითაშვილი, პროდუქტისა და UI/UX დიზაინერი',
  },
  en: {
    title: 'Otar Davitashvili - Portfolio',
    description:
      'I craft visually refined, functionally robust digital products where complex information transforms into a simple, intuitive interface and visual language.',
    locale: 'en_US',
    image: `${SITE}/og-en.jpg`,
    imageAlt: 'Otar Davitashvili, Product & UI/UX Designer',
  },
} as const;
