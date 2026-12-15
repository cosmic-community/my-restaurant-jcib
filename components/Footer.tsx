import { RESTAURANT_NAME } from '@/lib/utils'

type FooterProps = { [key: string]: unknown }

function findLink(props: FooterProps): string {
  for (const value of Object.values(props)) {
    if (value && typeof value === 'object') {
      const v = value as Record<string, unknown>
      for (const key of ['href', 'url', 'link']) {
        const candidate = v[key]
        if (typeof candidate === 'string' && candidate.length > 0) return candidate
      }
    }
  }
  return '/#reservations'
}

export default function Footer(props: FooterProps) {
  const reserveHref = findLink(props)
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-stone-200 bg-stone-100">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 text-sm text-stone-600 sm:flex-row">
        <p>
          © {year} {RESTAURANT_NAME}. All rights reserved.
        </p>
        <nav className="flex flex-wrap justify-center gap-5" aria-label="Footer navigation">
          <a href="/#menu" className="hover:text-amber-700">
            Menu
          </a>
          <a href="/#locations" className="hover:text-amber-700">
            Locations &amp; Hours
          </a>
          <a href="/#reviews" className="hover:text-amber-700">
            Reviews
          </a>
          <a href={reserveHref} className="font-medium text-amber-700 hover:underline">
            Reserve a Table
          </a>
        </nav>
      </div>
    </footer>
  )
}