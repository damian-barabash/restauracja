const BASE = import.meta.env.BASE_URL
const WIDTHS = [640, 1200, 2000]
export const imgSrc = (name: string, w = 1200) => `${BASE}img/${name}-${w}.webp`
export const imgSet = (name: string) => WIDTHS.map((w) => `${imgSrc(name, w)} ${w}w`).join(', ')

/**
 * Zdjęcia prawdziwe (od klienta i z księgi znaku). Wszystkie inne to kadry poglądowe ze stocku —
 * na prośbę klienta (2026-12-10) zamiast nich stoją zielone pola do czasu sesji zdjęciowej.
 */
export const REAL_PHOTOS = new Set(['dyletanci-sala', 'brand-sign', 'brand-window', 'brand-table'])
export const isReal = (name: string) => REAL_PHOTOS.has(name)
