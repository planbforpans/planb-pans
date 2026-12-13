// Rachel, 2026-12-12: "take out all pricing and leave case reviews paid by
// application only." Everything at Plan B is free; the only paid service is the
// Case Review, by application. This old price page now goes to the Case Review.
import { permanentRedirect } from 'next/navigation'

export default function Page(): never {
  permanentRedirect('/case-review')
}
