import SymptomPage, { symptomMetadata } from '../SymptomPage'

export const metadata = symptomMetadata('head-banging')

export default function Page() {
  return <SymptomPage slug="head-banging" />
}
