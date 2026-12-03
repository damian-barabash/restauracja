const BASE = import.meta.env.BASE_URL
const WIDTHS = [640, 1200, 2000]
export const imgSrc = (name: string, w = 1200) => `${BASE}img/${name}-${w}.webp`
export const imgSet = (name: string) => WIDTHS.map((w) => `${imgSrc(name, w)} ${w}w`).join(', ')
