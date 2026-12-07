// Portfolio data. Add, edit or remove projects here; the gallery updates automatically.
//
// category: must match one of the `value`s in `projectFilters`.
// mockup:   which original concept visual to draw (see components/ProjectMockup.jsx):
//           'store' | 'jewels' | 'saree' | 'fashion' | 'cafe' | 'fitness'
//           | 'dashboard' | 'billing' | 'studio' | 'vintage'
// theme:    'dark' | 'light' | 'orange' | 'cream'  (card background for the mockup)
// image:    optional path to a real, approved screenshot. When set, it replaces the mockup.

export const projectFilters = [
  { value: 'all', label: 'All Projects' },
  { value: 'ecommerce', label: 'E-Commerce' },
  { value: 'digital', label: 'Digital Products' },
  { value: 'consumer', label: 'Consumer Applications' },
  { value: 'enterprise', label: 'Enterprise Software' },
  { value: 'internal', label: 'Internal Tooling' },
]

export const categoryLabels = {
  ecommerce: 'E-Commerce Platforms',
  digital: 'Digital Products',
  consumer: 'Consumer Applications',
  enterprise: 'Enterprise Software',
  internal: 'Internal Tooling',
}

export const projects = [
  { id: 'vault26', name: 'Vault26', category: 'ecommerce', year: 2026, mockup: 'store', theme: 'dark' },
  { id: 'studio-deny', name: 'Studio Deny', category: 'digital', year: 2026, mockup: 'studio', theme: 'cream' },
  { id: 'studio-deny-billing', name: 'Studio Deny Billing', category: 'internal', year: 2026, mockup: 'billing', theme: 'light' },
  { id: 'hole-in-the-wall', name: 'The Hole in the Wall Cafe', category: 'consumer', year: 2025, mockup: 'cafe', theme: 'orange' },
  { id: 'shookets', name: 'Shookets Cafe', category: 'consumer', year: 2025, mockup: 'cafe', theme: 'cream' },
  { id: 'studio-luxe', name: 'Studio Luxe', category: 'digital', year: 2025, mockup: 'studio', theme: 'dark' },
  { id: 'vateros', name: 'Vateros Innovators', category: 'enterprise', year: 2025, mockup: 'dashboard', theme: 'light' },
  { id: 'vajr-jewels', name: 'Vajr Jewels', category: 'ecommerce', year: 2025, mockup: 'jewels', theme: 'dark' },
  { id: 'twintech', name: 'TwinTech', category: 'enterprise', year: 2025, mockup: 'dashboard', theme: 'cream' },
  { id: 'bull-rocks', name: 'Bull Rocks Fitness', category: 'consumer', year: 2025, mockup: 'fitness', theme: 'dark' },
  { id: 'house-of-kanchipuram', name: 'House of Kanchipuram', category: 'ecommerce', year: 2025, mockup: 'saree', theme: 'cream' },
  { id: 'oversize-culture', name: 'Oversize Culture', category: 'ecommerce', year: 2025, mockup: 'fashion', theme: 'orange' },
  { id: 'time-of-vintage', name: 'Time of Vintage Studios', category: 'digital', year: 2025, mockup: 'vintage', theme: 'dark' },
  { id: 'anveshan', name: 'Anveshan Studio', category: 'digital', year: 2025, mockup: 'studio', theme: 'light' },
]
