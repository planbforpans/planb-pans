import English, { metadata } from '../../get-app/page'
import { localized } from '../localized'

const page = localized('/get-app', English, metadata)
export default page.Page
export const generateMetadata = page.generateMetadata
