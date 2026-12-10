import { Pic } from './Pic'
import { imgSrc, isReal } from '../lib/img'

export type Shot = { name: string; alt: string; focus?: string }

/** Mozaika zdjęć: układ „a” (1 duże + 2 małe), „b” (3 równe), „c” (2 szerokie). */
export function Gallery({ shots, layout = 'a', tag }: { shots: Shot[]; layout?: 'a' | 'b' | 'c'; tag?: string }) {
  return (
    <div className={`gal gal-${layout}`}>
      {shots.map((s, i) =>
        // zielone pole zamiast kadru poglądowego — nie ma czego powiększać
        !isReal(s.name) ? (
          <Pic key={s.name} name={s.name} alt={s.alt} />
        ) : (
        // link do pełnej wersji: bez JS otwiera samo zdjęcie, z JS — okno podglądu (Lightbox)
        <a key={s.name} className="gal-open" href={imgSrc(s.name, 2000)} data-lb={s.name} data-alt={s.alt} data-tag={tag}>
          <Pic name={s.name} alt={s.alt} focus={s.focus} tag={i === shots.length - 1 ? tag : undefined} sizes="(min-width: 700px) 50vw, 100vw" />
        </a>
        ),
      )}
    </div>
  )
}
