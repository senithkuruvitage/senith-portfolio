export const palettes = [
  { id: 'blue', label: 'Ocean Blue', color: '#548aff' },
  { id: 'red', label: 'Crimson Red', color: '#ef656f' },
  { id: 'green', label: 'Emerald Green', color: '#31b986' },
  { id: 'purple', label: 'Royal Purple', color: '#a58bfa' },
  { id: 'amber', label: 'Sunset Amber', color: '#eaaa46' },
  { id: 'mono', label: 'Monochrome', color: '#9098a5' },
] as const
export type Palette = typeof palettes[number]['id']
export type Mode = 'light' | 'dark' | 'system'
export type Theme = { mode: Mode; palette: Palette }
export const defaultTheme: Theme = { mode: 'dark', palette: 'blue' }
