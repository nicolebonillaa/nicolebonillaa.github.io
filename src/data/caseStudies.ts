import sipDrinks from '../assets/simply-sip/simply-sip-drink-details.png'
import sipFilters from '../assets/simply-sip/simply-sip-filters.png'  
import sipMap from '../assets/simply-sip/simply-sip-map.png'

export interface CaseStudy {
  slug: string
  title: string
  summary: string
  sticker: string
  meta: { label: string; value: string }[]
  screens: string[] // labels shown on the phone mockups until you add real screenshots
  images: string[] // optional real screenshot paths in public/images
  problem: string
  built: {
    intro: string
    cards: { title: string; text: string; color: 'blue' | 'butter' | 'sage' }[]
    note: string
  }
  decisions: { title: string; text: string }[]
  process: string
  learned: string[]
  links: { label: string; href: string; primary?: boolean }[]
}

export const caseStudies: CaseStudy[] = [
  {
    slug: 'simply-sip',
    title: 'Simply Sip',
    summary:
      'A mobile app that helps CSUN students find drinks around campus that fit their diet, allergies, and nutrition goals.',
    sticker: 'iOS + Android',
    meta: [
      { label: 'My role', value: 'Team lead, Scrum Master, and frontend lead' },
      { label: 'Team', value: '6 CSUN students' },
      { label: 'Timeline', value: 'Phase 1: Fall 2026\nPhase 2: Spring 2027'},
      { label: 'Stack', value: 'React Native (Expo), Spring Boot, MySQL' },
    ],
    screens: ['Filters', 'Drink Details', 'Map'],
    images: [sipFilters, sipDrinks, sipMap],
    problem:
      'Menu details, nutrition info, and locations live on different sites, and most drink apps focus on alcohol. Students who watch sugar, calories, or allergens had nowhere to check it all in one place.',
    built: {
      intro:
        'Simply Sip lets students search and filter drinks, see nearby spots on a map, and save favorites. Here are the parts I worked on most.',
      cards: [
        {
          title: 'Smart filters',
          text: 'Filter by diet, allergies, calories, and sugar. I built the filter screen and its backend queries.', color: 'blue',
        },
        {
          title: 'Map and directions',
          text: 'See nearby spots within 2 miles of CSUN, with a map and directions. I built the map and caf\u00e9 details screens.', color: 'butter',
        },
        {
          title: 'Favorites and accounts',
          text: 'Save favorites and sign in with Google. I built the account screens and APIs behind them.', color: 'sage',
        },
      ],
      note: 'Teammates built most of the review system and the caf\u00e9 menu scraper. I wrote the sign-in, favorites, and saved-preferences backend, plus part of the drink data import.',    },
    decisions: [
      {
        title: 'Keeping accounts secure',
        text: 'Accounts use JWT tokens with refresh sessions and Google sign-in, and tests check that you can only change your own favorites.',
      },
      {
        title: 'Scraping pages that load with JavaScript',
        text: 'Our first scraper couldn\u2019t read menus that load with JavaScript, so the team added Playwright alongside Jsoup and imported the results as curated CSVs.',
      },
      {
        title: 'Keeping the data accurate',
        text: 'Nutrition details vary by caf\u00e9, so missing allergen info shows as \u201Cnot provided\u201D instead of looking allergen-free. Caf\u00e9 locations are still entered by hand.',
      },
    ],
    process:
      'I led the team as Scrum Master, assigning weekly tasks in Jira and reviewing pull requests. We merged 29 pull requests and 137 commits across 13 branches.',    learned: [
      'This project taught me how to design and build a full mobile app, from the screens people tap to the backend behind them. I started on the frontend but ended up writing sign-in, Google login, and favorites APIs too. Leading a team of six was new for me, and I learned how to split up work, ask for help, and keep everyone moving together.',
      'Result: 29 caf\u00e9s and chains near CSUN, filterable by sugar, calories, and allergens.',    ],
    links: [
      { label: 'View on GitHub', href: 'https://github.com/nicolebonillaa/Simply-Sip', primary: true },
      // Add a demo link here, for example { label: 'Watch the demo', href: 'https://...' }
    ],
  },
]
