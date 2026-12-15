# My Restaurant
![App Preview](https://imgix.cosmicjs.com/652fc1a0-f840-11f1-93c1-f9cea9690340-autopilot-photo-1551024601-bec78aea704b-1797309088356.jpeg?w=1200&h=630&fit=crop&auto=format,compress)

A warm, modern, mobile-friendly restaurant website for a grand opening, built with Next.js 16 and powered by [Cosmic](https://www.cosmicjs.com). Its main goal is to turn local visitors into reservations.

## Features

- 🏠 Home page with an opening-soon hero, a prominent **Reserve a Table** CTA, chef's pick dishes and customer reviews
- 📖 Menu page grouped by category (ordered by `display_order`) with prices, images and dietary badges
- 📍 Locations page with address, phone, opening hours, photo, reservation notes and a reservation button
- 📌 Sticky header with a reserve button and a mobile menu
- ⭐ Star-rated reviews with an average rating summary
- 🔒 Server-side Cosmic data fetching, with draft preview support
- ♿ Responsive and accessible markup

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](http://localhost:3040/projects/new?clone_bucket=6b20c25b7179582f5b074b47&clone_repository=6b20c3617179582f5b074b94)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create content models for a restaurant website with menu items (including images, pricing, and dietary info), menu categories, locations, and customer reviews.
>
> User instructions: A restaurant site with menu items grouped by category, hours, locations, and reservation info"

### Code Generation Prompt

> Build a Next.js application for an online business called "My Restaurant". The content is managed in Cosmic CMS with the following object types: menu-categories, menu-items, locations, reviews. Create a beautiful, modern, responsive design with a homepage and pages for each content type.
>
> User instructions: A restaurant website for a local restaurant that is opening soon. Primary goal: drive reservations from local diners. Pages: a home page with a hero announcing the opening, a prominent "Reserve a Table" call to action, signature dishes (chef's picks), and customer reviews; a menu page grouped by menu categories (ordered by display order) with prices, images, and dietary badges; a locations/contact page showing address, phone, opening hours, photo, and reservation info/notes with a reservation button linking to the location's reservation URL. Include a sticky header with a reserve button, a warm inviting design, and mobile-friendly layout. Uses the existing content types: menu-categories, menu-items, locations, reviews.

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies

- [Next.js 16](https://nextjs.org) (App Router, Server Components)
- [React 19](https://react.dev)
- [TypeScript](https://www.typescriptlang.org) (strict)
- [Tailwind CSS](https://tailwindcss.com)
- [Cosmic](https://www.cosmicjs.com/docs) headless CMS and `@cosmicjs/sdk`

## Getting Started

### Prerequisites

- [Bun](https://bun.sh) installed
- A Cosmic bucket with the `menu-categories`, `menu-items`, `locations` and `reviews` object types

### Installation

```bash
bun install
```

Set these environment variables:

```
COSMIC_BUCKET_SLUG=your-bucket-slug
COSMIC_READ_KEY=your-read-key
COSMIC_WRITE_KEY=your-write-key
```

Then start the dev server:

```bash
bun run dev
```

## Cosmic SDK Examples

```typescript
import { getCosmic } from '@/lib/cosmic-preview'

const { cosmic } = await getCosmic()
const { objects } = await cosmic.objects
  .find({ type: 'menu-items' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)
```

## Cosmic CMS Integration

| Object type | Used for |
| --- | --- |
| `menu-categories` | Menu sections and their display order |
| `menu-items` | Dishes, prices, images, dietary info and chef's picks |
| `locations` | Address, phone, hours, photo and reservation links |
| `reviews` | Customer testimonials and ratings |

Learn more in the [Cosmic docs](https://www.cosmicjs.com/docs).

## Deployment Options

- **Vercel**: import the repository and add `COSMIC_BUCKET_SLUG`, `COSMIC_READ_KEY` and `COSMIC_WRITE_KEY` in the project's environment variables.
- **Netlify**: use the Next.js runtime and set the same environment variables in the site settings.
<!-- README_END -->