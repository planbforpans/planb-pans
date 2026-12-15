// /packages and /pricing used to serve the same content (Google Ad Grants flagged the duplicate, 2026-10-29), so
// /packages redirects. Since 2026-12-14 the one price page is /pricing: tests sheet and tracker free, Minta free to start;
// a written Synthesis $20; a Case Review with Rachel $600.
import { permanentRedirect } from 'next/navigation'

export default function Page(): never {
  permanentRedirect('/pricing')
}
