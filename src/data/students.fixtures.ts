import type { Student } from './students'

// Development-only fixtures. Portraits are intentionally omitted so the UI uses its neutral fallback.
export const studentFixtures: Student[] = [
  {
    id: 'demo-alpha',
    fullName: 'Demo Student Alpha',
    nickname: 'Alpha',
    interests: ['Reading', 'Music'],
    bio: 'Temporary demonstration profile for directory testing.',
    funFact: 'Enjoys exploring new books.',
    quote: 'Temporary test quote.',
  },
  {
    id: 'demo-beta',
    fullName: 'Demo Student Beta',
    nickname: 'Beta',
    interests: ['Gaming', 'Technology'],
    bio: 'Temporary demonstration profile for directory testing.',
    funFact: 'Enjoys learning about technology.',
    quote: 'Temporary test quote.',
  },
  {
    id: 'demo-gamma',
    fullName: 'Demo Student Gamma',
    nickname: 'Gamma',
    interests: ['Reading', 'Design', 'Music'],
    bio: 'Temporary demonstration profile for directory testing.',
    funFact: 'Enjoys creative activities.',
    quote: 'Temporary test quote.',
  },
]
