import { getMenuCategories, getMenuItems, getChefsPicks, getLocations, getReviews } from '@/lib/cosmic'
import {
  RESTAURANT_NAME,
  getMetafieldValue,
  toStringArray,
  toNumber,
  formatPrice,
  stripHtml,
  getCategoryId,
  getRelatedTitle,
} from '@/lib/utils'

function meta(obj: unknown): Record<string, unknown> {
  if (obj && typeof obj === 'object' && 'metadata' in obj) {
    const m = (obj as { metadata?: unknown }).metadata
    if (m && typeof m === 'object') return m as Record<string, unknown>
  }
  return {}
}

function pick(m: Record<string, unknown>, keys: string[]): string {
  for (const key of keys) {
    const value = getMetafieldValue(m[key])
    if (value && value.trim().length > 0) return value
  }
  return ''
}

function pickRaw(m: Record<string, unknown>, keys: string[]): unknown {
  for (const key of keys) {
    const value = m[key]
    if (value !== undefined && value !== null && value !== '') return value
  }
  return undefined
}

function imageSrc(field: unknown, w: number, h: number): string {
  if (field && typeof field === 'object') {
    const f = field as { imgix_url?: unknown; url?: unknown }
    const base =
      typeof f.imgix_url === 'string' ? f.imgix_url : typeof f.url === 'string' ? f.url : ''
    if (base) return `${base}?w=${w}&h=${h}&fit=crop&auto=format,compress`
  }
  return ''
}

function titleOf(obj: unknown): string {
  if (obj && typeof obj === 'object' && 'title' in obj) {
    const t = (obj as { title?: unknown }).title
    if (typeof t === 'string') return t
  }
  return ''
}

function idOf(obj: unknown): string {
  if (obj && typeof obj === 'object' && 'id' in obj) {
    const t = (obj as { id?: unknown }).id
    if (typeof t === 'string') return t
  }
  return ''
}

function Stars({ rating }: { rating: number }) {
  const full = Math.max(0, Math.min(5, Math.round(rating)))
  return (
    <span className="text-amber-500" aria-label={`${full} out of 5 stars`}>
      {'★'.repeat(full)}
      <span className="text-stone-300">{'★'.repeat(5 - full)}</span>
    </span>
  )
}

function DishCard({ item }: { item: unknown }) {
  const m = meta(item)
  const title = titleOf(item)
  const img = imageSrc(pickRaw(m, ['image', 'photo', 'featured_image']), 600, 450)
  const description = stripHtml(pick(m, ['description', 'summary']))
  const price = formatPrice(pickRaw(m, ['price']))
  const dietary = toStringArray(pickRaw(m, ['dietary_info', 'dietary', 'dietary_tags']))

  return (
    <article className="flex flex-col overflow-hidden rounded-xl border border-stone-200 bg-white shadow-sm">
      {img ? (
        <img src={img} alt={title} width={300} height={225} className="h-48 w-full object-cover" />
      ) : null}
      <div className="flex flex-1 flex-col gap-2 p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-lg font-semibold text-stone-900">{title}</h3>
          {price ? <span className="font-semibold text-amber-700">{price}</span> : null}
        </div>
        {description ? <p className="text-sm text-stone-600">{description}</p> : null}
        {dietary.length > 0 ? (
          <div className="mt-auto flex flex-wrap gap-2 pt-2">
            {dietary.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-medium text-green-800"
              >
                {tag}
              </span>
            ))}
          </div>
        ) : null}
      </div>
    </article>
  )
}

export default async function HomePage() {
  const [categories, items, picks, locations, reviews] = await Promise.all([
    getMenuCategories(),
    getMenuItems(),
    getChefsPicks(),
    getLocations(),
    getReviews(),
  ])

  const categoryIds = new Set<string>(categories.map((c) => idOf(c)))
  const uncategorized = items.filter((item) => !categoryIds.has(getCategoryId(meta(item).category)))

  return (
    <div>
      {/* Hero */}
      <section className="bg-stone-900 px-4 py-20 text-center text-white sm:py-28">
        <div className="mx-auto max-w-3xl">
          <p className="mb-3 text-sm uppercase tracking-widest text-amber-400">Welcome to</p>
          <h1 className="text-4xl font-bold sm:text-6xl">{RESTAURANT_NAME}</h1>
          <p className="mx-auto mt-5 max-w-xl text-lg text-stone-300">
            Seasonal ingredients, honest cooking, and a table waiting for you.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a
              href="#menu"
              className="rounded-full bg-amber-500 px-6 py-3 font-semibold text-stone-900 hover:bg-amber-400"
            >
              View Menu
            </a>
            <a
              href="#reservations"
              className="rounded-full border border-stone-500 px-6 py-3 font-semibold text-white hover:bg-stone-800"
            >
              Reservations &amp; Hours
            </a>
          </div>
        </div>
      </section>

      {/* Chef's picks */}
      {picks.length > 0 ? (
        <section className="mx-auto max-w-6xl px-4 py-16">
          <h2 className="text-3xl font-bold text-stone-900">Chef&apos;s Picks</h2>
          <p className="mt-2 text-stone-600">Our favorites right now.</p>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {picks.map((item) => (
              <DishCard key={idOf(item)} item={item} />
            ))}
          </div>
        </section>
      ) : null}

      {/* Menu */}
      <section id="menu" className="scroll-mt-20 bg-stone-50 px-4 py-16">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold text-stone-900">Our Menu</h2>
          {items.length === 0 ? (
            <p className="mt-6 text-stone-600">Our menu is coming soon.</p>
          ) : null}

          {categories.map((category) => {
            const catId = idOf(category)
            const catItems = items.filter((item) => getCategoryId(meta(item).category) === catId)
            if (catItems.length === 0) return null
            const catDescription = stripHtml(pick(meta(category), ['description']))
            return (
              <div key={catId} className="mt-12">
                <h3 className="border-b border-amber-300 pb-2 text-2xl font-semibold text-stone-900">
                  {titleOf(category)}
                </h3>
                {catDescription ? <p className="mt-2 text-stone-600">{catDescription}</p> : null}
                <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {catItems.map((item) => (
                    <DishCard key={idOf(item)} item={item} />
                  ))}
                </div>
              </div>
            )
          })}

          {uncategorized.length > 0 ? (
            <div className="mt-12">
              <h3 className="border-b border-amber-300 pb-2 text-2xl font-semibold text-stone-900">
                More to Enjoy
              </h3>
              <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {uncategorized.map((item) => (
                  <DishCard key={idOf(item)} item={item} />
                ))}
              </div>
            </div>
          ) : null}
        </div>
      </section>

      {/* Locations, hours, reservations */}
      <section id="locations" className="scroll-mt-20 mx-auto max-w-6xl px-4 py-16">
        <h2 id="reservations" className="scroll-mt-20 text-3xl font-bold text-stone-900">
          Locations, Hours &amp; Reservations
        </h2>
        {locations.length === 0 ? (
          <p className="mt-6 text-stone-600">Location details coming soon.</p>
        ) : null}
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {locations.map((location) => {
            const m = meta(location)
            const img = imageSrc(pickRaw(m, ['image', 'photo']), 800, 400)
            const address = stripHtml(pick(m, ['address', 'street_address']))
            const phone = pick(m, ['phone', 'phone_number'])
            const email = pick(m, ['email'])
            const hours = stripHtml(pick(m, ['hours', 'opening_hours', 'business_hours']))
            const reservation = stripHtml(
              pick(m, ['reservation_info', 'reservations', 'reservation_details'])
            )
            const reserveUrl = pick(m, ['reservation_url', 'reservation_link', 'booking_url'])
            return (
              <article
                key={idOf(location)}
                className="overflow-hidden rounded-xl border border-stone-200 bg-white shadow-sm"
              >
                {img ? (
                  <img
                    src={img}
                    alt={titleOf(location)}
                    width={400}
                    height={200}
                    className="h-40 w-full object-cover"
                  />
                ) : null}
                <div className="space-y-3 p-6">
                  <h3 className="text-xl font-semibold text-stone-900">{titleOf(location)}</h3>
                  {address ? <p className="whitespace-pre-line text-stone-700">{address}</p> : null}
                  {phone ? (
                    <p>
                      <a
                        href={`tel:${phone.replace(/[^\d+]/g, '')}`}
                        className="text-amber-700 hover:underline"
                      >
                        {phone}
                      </a>
                    </p>
                  ) : null}
                  {email ? (
                    <p>
                      <a href={`mailto:${email}`} className="text-amber-700 hover:underline">
                        {email}
                      </a>
                    </p>
                  ) : null}
                  {hours ? (
                    <div>
                      <h4 className="text-sm font-semibold uppercase tracking-wide text-stone-500">
                        Hours
                      </h4>
                      <p className="whitespace-pre-line text-stone-700">{hours}</p>
                    </div>
                  ) : null}
                  {reservation ? (
                    <div>
                      <h4 className="text-sm font-semibold uppercase tracking-wide text-stone-500">
                        Reservations
                      </h4>
                      <p className="whitespace-pre-line text-stone-700">{reservation}</p>
                    </div>
                  ) : null}
                  {reserveUrl ? (
                    <a
                      href={reserveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block rounded-full bg-amber-500 px-5 py-2 text-sm font-semibold text-stone-900 hover:bg-amber-400"
                    >
                      Reserve a Table
                    </a>
                  ) : null}
                </div>
              </article>
            )
          })}
        </div>
      </section>

      {/* Reviews */}
      <section id="reviews" className="scroll-mt-20 bg-stone-900 px-4 py-16">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold text-white">What Guests Are Saying</h2>
          {reviews.length === 0 ? (
            <p className="mt-6 text-stone-400">No reviews yet.</p>
          ) : null}
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {reviews.map((review) => {
              const m = meta(review)
              const rating = toNumber(pickRaw(m, ['rating']), 0)
              const text = stripHtml(pick(m, ['review_text', 'comment', 'review', 'content', 'text']))
              const author = pick(m, ['reviewer_name', 'customer_name', 'author', 'name']) || titleOf(review)
              const itemName = getRelatedTitle(pickRaw(m, ['menu_item', 'location']))
              return (
                <figure key={idOf(review)} className="rounded-xl bg-stone-800 p-6">
                  <Stars rating={rating} />
                  {text ? <blockquote className="mt-3 text-stone-200">&ldquo;{text}&rdquo;</blockquote> : null}
                  <figcaption className="mt-4 text-sm text-stone-400">
                    — {author}
                    {itemName ? <span> · {itemName}</span> : null}
                  </figcaption>
                </figure>
              )
            })}
          </div>
        </div>
      </section>
    </div>
  )
}