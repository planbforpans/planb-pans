import SymptomPage, { symptomMetadata } from '../SymptomPage'

export const metadata = symptomMetadata('arfid')

export default function Page() {
  return <SymptomPage slug="arfid" />
}
