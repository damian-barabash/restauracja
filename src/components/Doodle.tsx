// PLIK GENEROWANY przez tools/build-doodles.mjs — nie edytować ręcznie.
// Rysunek jest maską nałożoną na kolor tekstu (currentColor), więc przyjmuje kolor miejsca, w którym stoi.
import type { CSSProperties } from 'react'
import { SHOW_DOODLES } from '../lib/flags'

export type DoodleName = 'tasting' | 'cheese' | 'grapes' | 'welcome' | 'hand' | 'pouring' | 'wineList' | 'bottle' | 'barrel' | 'baguette' | 'flower' | 'bell' | 'serving' | 'corkscrew' | 'order'

/** Proporcje rysunków (szer. × wys.). */
export const DOODLE_SIZE: Record<DoodleName, [number, number]> = {
  tasting: [417, 577],
  cheese: [1570, 928],
  grapes: [1015, 1360],
  welcome: [954, 1192],
  hand: [1701, 815],
  pouring: [515, 576],
  wineList: [436, 571],
  bottle: [523, 570],
  barrel: [533, 535],
  baguette: [327, 594],
  flower: [527, 567],
  bell: [517, 569],
  serving: [1120, 1113],
  corkscrew: [432, 556],
  order: [376, 557],
}

export function Doodle({ name, className }: { name: DoodleName; className?: string }) {
  if (!SHOW_DOODLES) return null
  const [w, h] = DOODLE_SIZE[name]
  const style = { '--d': `url(${import.meta.env.BASE_URL}doodles/${name}.svg)`, aspectRatio: `${w} / ${h}` } as CSSProperties
  return (
    <span className={`doodle ${className ?? ''}`} style={style} aria-hidden="true">
      <i />
    </span>
  )
}
