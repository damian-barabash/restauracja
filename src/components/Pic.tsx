import type { ReactNode } from 'react'
import { imgSet, imgSrc } from '../lib/img'

/** Zdjęcie WebP w trzech szerokościach. Kadr ustawia klasa (aspect-ratio) i punkt `focus`. */
export function Pic({
  name,
  alt,
  className = '',
  sizes = '(min-width: 900px) 50vw, 100vw',
  eager,
  focus,
  tag,
  children,
}: {
  name: string
  alt: string
  className?: string
  sizes?: string
  eager?: boolean
  focus?: string
  /** podpis w rogu, np. „Zdjęcie poglądowe” */
  tag?: string
  /** rysunki nakładane na zdjęcie */
  children?: ReactNode
}) {
  return (
    <figure className={`pic ${className}`}>
      <img
        src={imgSrc(name)}
        srcSet={imgSet(name)}
        sizes={sizes}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        fetchPriority={eager ? 'high' : undefined}
        decoding="async"
        style={focus ? { objectPosition: focus } : undefined}
      />
      {children}
      {tag && <figcaption className="pic-tag">{tag}</figcaption>}
    </figure>
  )
}
