// Projects shown on the homepage.
// To add real screenshots: put images in public/images/ and list their paths in `screenshots`,
// for example ['/images/simply-sip-home.png', '/images/simply-sip-filters.png'].
import sipHome from '../assets/simply-sip/simply-sip-home.png'
import sipSearch from '../assets/simply-sip/simply-sip-search.png'
import lumeviaIntro from '../assets/lumevia/lumevia-intro.png'
import lumeviaTasks from '../assets/lumevia/lumevia-tasks.png'
import sipIcon from '../assets/icons/simply-sip-icon.png'
import lumeviaIcon from '../assets/icons/lumevia-icon.png'
export type Panel = 'blue' | 'butter' | 'sage'

export interface Project {
  slug: string
  title: string
  icon?: string
  tags: string[]
  summary: string
  role: string
  panel: Panel
  /** Set to true once the case study page exists and is cleared to publish. */
  caseStudy: boolean
  screenshots: string[]
}

export interface SmallProject {
  title: string
  summary: string
  tag: string
  color: Panel
  href?: string
}

export const featured: Project[] = [
  {
    slug: 'simply-sip',
    title: 'Simply Sip',
    tags: ['React Native', 'Spring Boot', 'MySQL'],
    summary:
      'A mobile app that puts drink menus, nutrition info, and locations in one place for CSUN students. Filter by calories, sugar, or allergens and find non-alcoholic drinks within 2 miles of campus.',
    role: 'My role: team lead and frontend lead for a team of six',
    panel: 'blue',
    caseStudy: true,
    screenshots: [sipHome, sipSearch],
    icon: sipIcon,
  },
  {
    slug: 'lumevia',
    title: 'Lumevia',
    tags: ['Swift', 'ResearchKit', 'HealthKit', 'SensorKit'],
    summary:
      'An iOS and Apple Watch research app studying how light exposure affects sleep and cognition in older adults. Uses SensorKit to collect everyday light and health data, plus short PVT and N-back tasks.',
    role: 'My role: iOS developer on the research team',
    panel: 'butter',
    // Keep false until Professor Golshany approves what you can share publicly.
    caseStudy: false,
    screenshots: [lumeviaIntro, lumeviaTasks],
    icon: lumeviaIcon
  },
]

export const others: SmallProject[] = [
  {
    title: 'CareView Patient Portal',
    summary: 'A FHIR-based patient records app tested against Epic\u2019s sandbox.',
    tag: 'Coming soon',
    color: 'sage',
  },
  {
    title: 'RoomieReport',
    summary: 'A roommate review site for CSUN students. I led the frontend.',
    tag: 'React + Firebase',
    color: 'butter',
    href: 'https://github.com/nicolebonillaa/RoomieReport',
  },
]