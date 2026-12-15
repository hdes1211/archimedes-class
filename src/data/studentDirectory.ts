import { students } from './students'
import { studentFixtures } from './students.fixtures'

const useStudentFixtures = import.meta.env.DEV
  && import.meta.env.VITE_ENABLE_STUDENT_FIXTURES === 'true'

export const directoryStudents = useStudentFixtures ? studentFixtures : students
