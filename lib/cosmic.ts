import { cache } from 'react'
import { createBucketClient } from '@cosmicjs/sdk'
import { getCosmic } from '@/lib/cosmic-preview'
import { toBool, toNumber } from '@/lib/utils'
import type {
  CosmicObject,
  Location,
  MenuCategory,
  MenuItem,
  Review,
} from '@/types'

export { getMetafieldValue } from '@/lib/utils'

// Write-capable client (server-side only). Page reads use getCosmic() for draft preview support.
export const cosmic = createBucketClient({
  bucketSlug: process.env.COSMIC_BUCKET_SLUG as string,
  readKey: process.env.COSMIC_READ_KEY as string,
  writeKey: process.env.COSMIC_WRITE_KEY as string,
  apiEnvironment: 'staging',
})

function hasStatus(error: unknown): error is { status: number } {
  return typeof error === 'object' && error !== null && 'status' in error
}

const fetchObjects = cache(async (type: string): Promise<CosmicObject[]> => {
  const { cosmic: client, previewToken } = await getCosmic()
  try {
    const query = client.objects
      .find({ type })
      .props(['id', 'slug', 'title', 'type', 'metadata', 'created_at', 'modified_at'])
      .depth(1)
    const response = previewToken ? await query.status('any') : await query
    return (response.objects ?? []) as CosmicObject[]
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return []
    }
    throw new Error(`Failed to fetch ${type}`)
  }
})

export async function getMenuCategories(): Promise<MenuCategory[]> {
  const objects = (await fetchObjects('menu-categories')) as MenuCategory[]
  return [...objects].sort(
    (a, b) =>
      toNumber(a.metadata?.display_order, 999) -
      toNumber(b.metadata?.display_order, 999)
  )
}

export async function getMenuItems(): Promise<MenuItem[]> {
  return (await fetchObjects('menu-items')) as MenuItem[]
}

export async function getChefsPicks(): Promise<MenuItem[]> {
  const items = await getMenuItems()
  return items.filter((item) => toBool(item.metadata?.chefs_pick))
}

export async function getLocations(): Promise<Location[]> {
  return (await fetchObjects('locations')) as Location[]
}

export async function getReviews(): Promise<Review[]> {
  const reviews = (await fetchObjects('reviews')) as Review[]
  return [...reviews].sort((a, b) => {
    const dateA = Date.parse(String(a.metadata?.review_date ?? '')) || 0
    const dateB = Date.parse(String(b.metadata?.review_date ?? '')) || 0
    return dateB - dateA
  })
}