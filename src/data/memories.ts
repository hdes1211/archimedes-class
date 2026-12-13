export type Memory = {
  id: string
  title: string
  date: string // YYYY-MM-DD
  category: 'class' | 'school' | 'outing' | 'candid' | 'milestone'
  image: string
  caption: string
}

// Keep this list curated. Do not add private or unapproved photos to a public repository.
export const memories: Memory[] = []
