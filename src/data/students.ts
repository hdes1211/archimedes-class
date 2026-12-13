export type Student = {
  id: string
  fullName: string
  nickname?: string
  portrait?: string
  bio?: string
  interests?: string[]
  funFact?: string
  quote?: string
}

// Add entries only after each student (and, where required, their guardian) has approved publication.
export const students: Student[] = []
