import SymptomPage, { symptomMetadata } from '../SymptomPage'

export const metadata = symptomMetadata('nonverbal')

export default function Page() {
  return <SymptomPage slug="nonverbal" />
}
