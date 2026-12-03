import { Pic } from './Pic'

export type Shot = { name: string; alt: string; focus?: string }

/** Mozaika zdjęć: układ „a” (1 duże + 2 małe), „b” (3 równe), „c” (2 szerokie). */
export function Gallery({ shots, layout = 'a', tag }: { shots: Shot[]; layout?: 'a' | 'b' | 'c'; tag?: string }) {
  return (
    <div className={`gal gal-${layout}`}>
      {shots.map((s, i) => (
        <Pic key={s.name} name={s.name} alt={s.alt} focus={s.focus} tag={i === shots.length - 1 ? tag : undefined} sizes="(min-width: 700px) 50vw, 100vw" />
      ))}
    </div>
  )
}
