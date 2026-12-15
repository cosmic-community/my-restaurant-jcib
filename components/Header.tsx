import { RESTAURANT_NAME } from '@/lib/utils'

type HeaderProps = { [key: string]: unknown }

function findLink(props: HeaderProps): string {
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

const NAV_LINKS: { href: string; label: string }[] = [
  { href: '/#menu', label: 'Menu' },
  { href: '/#locations', label: 'Locations & Hours' },
  { href: '/#reviews', label: 'Reviews' },
]

export default function Header(props: HeaderProps) {
  const reserveHref = findLink(props)
  const external = /^https?:\/\//.test(reserveHref)

  return (
    <header className="sticky top-0 z-40 border-b border-stone-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <a href="/" className="text-xl font-bold text-stone-900">
          🍽️ {RESTAURANT_NAME}
        </a>
        <nav className="hidden items-center gap-6 md:flex" aria-label="Main navigation">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} className="text-sm font-medium text-stone-700 hover:text-amber-700">
              {link.label}
            </a>
          ))}
          <a
            href={reserveHref}
            {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            className="rounded-full bg-amber-500 px-4 py-2 text-sm font-semibold text-stone-900 hover:bg-amber-400"
          >
            Reserve
          </a>
        </nav>
        <details className="relative md:hidden">
          <summary className="cursor-pointer list-none rounded-md border border-stone-300 px-3 py-2 text-sm font-medium text-stone-800">
            Menu ☰
          </summary>
          <div className="absolute right-0 mt-2 w-56 rounded-lg border border-stone-200 bg-white p-3 shadow-lg">
            <nav className="flex flex-col gap-2" aria-label="Mobile navigation">
              {NAV_LINKS.map((link) => (
                <a key={link.href} href={link.href} className="rounded px-2 py-1.5 text-sm text-stone-700 hover:bg-stone-100">
                  {link.label}
                </a>
              ))}
              <a
                href={reserveHref}
                {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="rounded bg-amber-500 px-2 py-1.5 text-center text-sm font-semibold text-stone-900"
              >
                Reserve
              </a>
            </nav>
          </div>
        </details>
      </div>
    </header>
  )
}