export interface Category {
  id: string
  name: string
  description: string
  count: number
}

export const categories: Category[] = [
  {
    id: 'navigation',
    name: 'Navigation',
    description: 'Navbars, sidebars, breadcrumbs, tabs, pagination, and wayfinding elements.',
    count: 12,
  },
  {
    id: 'heroes',
    name: 'Hero Sections',
    description: 'Above-the-fold statements — marquee, split, stat-led, quote-led, and more.',
    count: 12,
  },
  {
    id: 'layouts',
    name: 'Layout / Sections',
    description: 'Page-level composition patterns — bento grids, feature stacks, pricing tables.',
    count: 12,
  },
  {
    id: 'cards',
    name: 'Cards',
    description: 'Contained content units — feature cards, pricing cards, testimonials, profiles.',
    count: 12,
  },
  {
    id: 'forms',
    name: 'Forms / Inputs',
    description: 'Interactive input elements — text fields, selects, toggles, sliders, dropzones.',
    count: 12,
  },
  {
    id: 'data-display',
    name: 'Data Display',
    description: 'Tables, stats, progress indicators, badges, heatmaps, and metric tiles.',
    count: 12,
  },
  {
    id: 'feedback',
    name: 'Feedback',
    description: 'Toasts, alerts, skeletons, spinners, empty states, and status indicators.',
    count: 12,
  },
  {
    id: 'overlays',
    name: 'Overlays',
    description: 'Modals, drawers, dropdowns, popovers, lightboxes, and command palettes.',
    count: 12,
  },
  {
    id: 'typography',
    name: 'Typography',
    description: 'Heading sets, pull quotes, drop caps, footnotes, and text treatments.',
    count: 8,
  },
  {
    id: 'media',
    name: 'Media / Misc',
    description: 'Image galleries, video embeds, audio players, and marquee banners.',
    count: 4,
  },
]

export function getCategoryById(id: string): Category | undefined {
  return categories.find((c) => c.id === id)
}
