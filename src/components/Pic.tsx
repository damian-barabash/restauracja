import type { ReactNode } from 'react'
import { useLocation } from 'react-router-dom'
import { imgSet, imgSrc, isReal } from '../lib/img'

const PH = { pl: 'Zdjęcie po sesji zdjęciowej', en: 'Photo coming after the photo shoot' }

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
  const { pathname } = useLocation()
  // kadr poglądowy ze stocku → zielone pole z podpisem, jak zaślepki portretów
  if (!isReal(name)) {
    const l = /^\/en(\/|$)/.test(pathname.replace(import.meta.env.BASE_URL.replace(/\/$/, ''), '')) ? 'en' : 'pl'
    return (
      <figure className={`pic pic-ph ${className}`} role="img" aria-label={PH[l]}>
        {children}
        <span className="pic-ph-label">{PH[l]}</span>
      </figure>
    )
  }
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
