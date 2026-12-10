// Rysunki sommeliera: assets/doodles/NN-nazwa.svg → public/doodles/nazwa.svg (odchudzone, jednokolorowe)
// + src/components/Doodle.tsx (lista nazw i proporcji). Uruchom: npm run doodles
import fs from 'node:fs'
const src = new URL('../assets/doodles/', import.meta.url), out = new URL('../public/doodles/', import.meta.url)
const camel = (s) => s.replace(/-(\w)/g, (_, c) => c.toUpperCase())
const sizes = {}
for (const f of fs.readdirSync(src).filter((f) => f.endsWith('.svg')).sort()) {
  const svg = fs.readFileSync(new URL(f, src), 'utf8')
  const [, , , w, h] = svg.match(/viewBox="([\d.]+) ([\d.]+) ([\d.]+) ([\d.]+)"/)
  const body = svg.slice(svg.indexOf('<g'), svg.lastIndexOf('</svg>')).replace(/fill="#[0-9a-fA-F]+"/g, 'fill="#000"').replace(/\s*\n\s*/g, ' ').replace(/> </g, '><')
  const name = camel(f.replace(/^\d+-/, '').replace('.svg', ''))
  fs.writeFileSync(new URL(name + '.svg', out), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${body}</svg>`)
  sizes[name] = [Math.round(+w), Math.round(+h)]
}
const names = Object.keys(sizes)
fs.writeFileSync(new URL('../src/components/Doodle.tsx', import.meta.url), `// PLIK GENEROWANY przez tools/build-doodles.mjs — nie edytować ręcznie.
// Rysunek jest maską nałożoną na kolor tekstu (currentColor), więc przyjmuje kolor miejsca, w którym stoi.
import type { CSSProperties } from 'react'
import { SHOW_DOODLES } from '../lib/flags'

export type DoodleName = ${names.map((n) => `'${n}'`).join(' | ')}

/** Proporcje rysunków (szer. × wys.). */
export const DOODLE_SIZE: Record<DoodleName, [number, number]> = {
${names.map((n) => `  ${n}: [${sizes[n].join(', ')}],`).join('\n')}
}

export function Doodle({ name, className }: { name: DoodleName; className?: string }) {
  if (!SHOW_DOODLES) return null
  const [w, h] = DOODLE_SIZE[name]
  const style = { '--d': \`url(\${import.meta.env.BASE_URL}doodles/\${name}.svg)\`, aspectRatio: \`\${w} / \${h}\` } as CSSProperties
  return (
    <span className={\`doodle \${className ?? ''}\`} style={style} aria-hidden="true">
      <i />
    </span>
  )
}
`)
console.log('doodles:', names.join(', '))
