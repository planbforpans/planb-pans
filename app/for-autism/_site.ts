import { headers } from 'next/headers'
import { isAutismHost } from '@/lib/autism-site'

export const APP = 'https://app.planbforpans.com'
export const FROM = 'autism'
export const SIGNUP = `${APP}/signup?from=${FROM}`

// Links stay on the address the parent is on: /stimming on planbforautism.com,
// /for-autism/stimming on planbforpans.com (where Google Ads points).
export async function autismBase(): Promise<string> {
  const h = await headers()
  return isAutismHost(h.get('x-forwarded-host') || h.get('host')) ? '' : '/for-autism'
}

export function hrefFor(base: string, slug = ''): string {
  if (!slug) return base || '/'
  return `${base}/${slug}`
}

export const NAV: [string, string][] = [
  ['', 'Home'],
  ['non-speakers', 'Non-speakers'],
  ['research', 'New research'],
  ['pans-and-autism', 'PANS & PANDAS and autism'],
  ['free-tracker', 'Free tracker & app'],
  ['labs', 'Labs & synthesis'],
  ['case-review', 'Case Review'],
  ['about', 'About Rachel'],
]
export const TOPICS: [string, string][] = [
  ['stimming', 'Stimming'],
  ['head-banging', 'Head-banging'],
  ['nonverbal', 'Nonverbal'],
  ['arfid', 'ARFID and picky eating'],
]
