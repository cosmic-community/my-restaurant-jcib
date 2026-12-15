export interface CosmicFile {
  url: string
  imgix_url: string
  name?: string
}

export interface CosmicObject {
  id: string
  slug: string
  title: string
  type: string
  created_at: string
  modified_at: string
}

export interface MenuCategory extends CosmicObject {
  type: 'menu-categories'
  metadata: {
    name?: string
    description?: string
    display_order?: number | string
  }
}

export interface MenuItem extends CosmicObject {
  type: 'menu-items'
  metadata: {
    name?: string
    description?: string
    price?: number | string
    image?: CosmicFile
    category?: MenuCategory | string
    dietary_info?: unknown
    chefs_pick?: unknown
  }
}

export interface Location extends CosmicObject {
  type: 'locations'
  metadata: {
    name?: string
    address?: string
    phone?: string
    opening_hours?: string
    photo?: CosmicFile
    accepts_reservations?: unknown
    reservation_url?: string
    reservation_notes?: string
  }
}

export interface Review extends CosmicObject {
  type: 'reviews'
  metadata: {
    reviewer_name?: string
    rating?: number | string
    review_text?: string
    review_date?: string
    location?: Location | string
  }
}

export interface ReserveTarget {
  href: string
  external: boolean
}