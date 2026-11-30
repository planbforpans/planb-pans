import SymptomPage, { symptomMetadata } from '../SymptomPage'

export const metadata = symptomMetadata('stimming')

export default function Page() {
  return <SymptomPage slug="stimming" />
}
