import type { StudentSocials } from './students'

export type Teacher = {
  fullName: string
  portrait?: string
  role: string
  bio: string
  quote?: string
  socials?: StudentSocials
}

// Keep empty until the homeroom teacher's publication details are approved.
export const teacher: Teacher | null = null
