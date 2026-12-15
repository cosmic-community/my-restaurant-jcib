import type { CosmicFile, Location, ReserveTarget } from '@/types'

export const RESTAURANT_NAME = 'My Restaurant'

export function getMetafieldValue(field: unknown): string {
  if (field === null || field === undefined) return ''
  if (typeof field === 'string') return field
  if (typeof field === 'number' || typeof field === 'boolean') return String(field)
  if (typeof field === 'object' && field !== null && 'value' in field) {
    return String((field as { value: unknown }).value)
  }
  if (typeof field === 'object' && field !== null && 'key' in field) {
    return String((field as { key: unknown }).key)
  }
  return ''
}

export function toStringArray(field: unknown): string[] {
  if (Array.isArray(field)) {
    return field.map((item) => getMetafieldValue(item).trim()).filter(Boolean)
  }
  const value = getMetafieldValue(field)
  if (!value) return []
  return value
    .split(/[,\n]/)
    .map((part) => part.trim())
    .filter(Boolean)
}

export function toBool(field: unknown): boolean {
  if (typeof field === 'boolean') return field
  const value = getMetafieldValue(field).trim().toLowerCase()
  return value === 'true' || value === 'yes' || value === '1'
}

export function toNumber(field: unknown, fallback = 0): number {
  const raw = getMetafieldValue(field).trim()
  if (!raw) return fallback
  const parsed = Number(raw)
  return Number.isFinite(parsed) ? parsed : fallback
}

export function formatPrice(field: unknown): string {
  const raw = getMetafieldValue(field).trim()
  if (!raw) return ''
  if (raw.startsWith('$')) return raw
  const parsed = Number(raw)
  if (!Number.isFinite(parsed)) return raw
  return `$${parsed.toFixed(2)}`
}

export function formatDate(field: unknown): string {
  const raw = getMetafieldValue(field)
  if (!raw) return ''
  const date = new Date(raw)
  if (Number.isNaN(date.getTime())) return ''
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

export function stripHtml(input: string): string {
  return input
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/(p|div|li|h[1-6])>/gi, '\n')
    .replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/\n{3,}/g, '\n\n')
    .trim()
}

export function getImageUrl(
  file: CosmicFile | undefined,
  params: string
): string | null {
  if (!file || !file.imgix_url) return null
  return `${file.imgix_url}?${params}`
}

export function getCategoryId(field: unknown): string {
  if (typeof field === 'string') return field
  if (typeof field === 'object' && field !== null && 'id' in field) {
    const id = (field as { id: unknown }).id
    return typeof id === 'string' ? id : ''
  }
  return ''
}

export function getRelatedTitle(field: unknown): string {
  if (typeof field === 'object' && field !== null) {
    const record = field as { title?: unknown; metadata?: { name?: unknown } }
    const name = getMetafieldValue(record.metadata?.name)
    if (name) return name
    if (typeof record.title === 'string') return record.title
  }
  return ''
}

export function getReserveTarget(locations: Location[]): ReserveTarget {
  for (const location of locations) {
    const url = getMetafieldValue(location.metadata?.reservation_url).trim()
    if (toBool(location.metadata?.accepts_reservations) && url) {
      return { href: url, external: true }
    }
  }
  return { href: '/locations', external: false }
}