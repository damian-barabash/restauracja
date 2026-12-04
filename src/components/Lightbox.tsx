import { useCallback, useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { imgSrc } from '../lib/img'
import { Sygnet } from './Logo'

type Shot = { name: string; alt: string; tag?: string }
type Lenisish = { stop(): void; start(): void }

const L = {
  close: { pl: 'Zamknij', en: 'Close' },
  prev: { pl: 'Poprzednie zdjęcie', en: 'Previous photo' },
  next: { pl: 'Następne zdjęcie', en: 'Next photo' },
  dialog: { pl: 'Galeria zdjęć', en: 'Photo gallery' },
}

/**
 * Podgląd zdjęć z galerii w oknie w barwach marki.
 * Każde zdjęcie galerii to link `a[data-lb]` do pełnej wersji (działa też bez JS);
 * okno zbiera wszystkie takie linki na stronie, więc przewija się przez wszystkie mozaiki naraz.
 */
export function Lightbox() {
  const { pathname } = useLocation()
  const lang = pathname.startsWith('/en') ? 'en' : 'pl'
  const [shots, setShots] = useState<Shot[]>([])
  const [i, setI] = useState(-1)
  const trigger = useRef<HTMLElement | null>(null)
  const closeBtn = useRef<HTMLButtonElement>(null)
  const swipe = useRef<number | null>(null)
  const open = i >= 0

  // klik w zdjęcie galerii
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      const a = (e.target as Element).closest?.<HTMLAnchorElement>('a[data-lb]')
      if (!a) return
      e.preventDefault()
      e.stopPropagation()
      const all = Array.from(document.querySelectorAll<HTMLAnchorElement>('a[data-lb]'))
      setShots(all.map((x) => ({ name: x.dataset.lb!, alt: x.dataset.alt ?? '', tag: x.dataset.tag })))
      trigger.current = a
      setI(all.indexOf(a))
    }
    document.addEventListener('click', onClick, true)
    return () => document.removeEventListener('click', onClick, true)
  }, [])

  const close = useCallback(() => setI(-1), [])
  const go = useCallback((d: number) => setI((n) => (n < 0 ? n : (n + d + shots.length) % shots.length)), [shots.length])

  // blokada przewijania, klawiatura, fokus
  useEffect(() => {
    if (!open) return
    const lenis = (window as unknown as { __lenis?: Lenisish }).__lenis
    lenis?.stop()
    const root = document.documentElement
    root.classList.add('lb-lock')
    closeBtn.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
      else if (e.key === 'ArrowRight') go(1)
      else if (e.key === 'ArrowLeft') go(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      root.classList.remove('lb-lock')
      lenis?.start()
      trigger.current?.focus()
    }
  }, [open, close, go])

  // zmiana podstrony zamyka okno
  useEffect(() => close(), [pathname, close])

  // wstępne wczytanie sąsiadów
  useEffect(() => {
    if (!open || shots.length < 2) return
    for (const d of [1, -1]) new Image().src = imgSrc(shots[(i + d + shots.length) % shots.length].name, 2000)
  }, [open, i, shots])

  if (!open) return null
  const s = shots[i]
  const pad = (n: number) => String(n).padStart(2, '0')

  return (
    <div
      className="lb"
      role="dialog"
      aria-modal="true"
      aria-label={L.dialog[lang]}
      onClick={(e) => e.target === e.currentTarget && close()}
      onPointerDown={(e) => (swipe.current = e.clientX)}
      onPointerUp={(e) => {
        if (swipe.current === null) return
        const dx = e.clientX - swipe.current
        swipe.current = null
        if (Math.abs(dx) > 60) go(dx < 0 ? 1 : -1)
      }}
    >
      <header className="lb-top">
        <Sygnet className="lb-sygnet" />
        <p className="lb-count">
          <strong>{pad(i + 1)}</strong> / {pad(shots.length)}
        </p>
        <button ref={closeBtn} type="button" className="lb-btn lb-close" onClick={close} aria-label={L.close[lang]}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M5 5l14 14M19 5L5 19" />
          </svg>
        </button>
      </header>

      <figure className="lb-stage" onClick={(e) => e.target === e.currentTarget && close()}>
        <img key={s.name} src={imgSrc(s.name, 2000)} alt={s.alt} className="lb-img" draggable={false} />
        <figcaption className="lb-cap">
          <span>{s.alt}</span>
          {s.tag && <em>{s.tag}</em>}
        </figcaption>
      </figure>

      {shots.length > 1 && (
        <>
          <button type="button" className="lb-btn lb-nav lb-prev" onClick={() => go(-1)} aria-label={L.prev[lang]}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M15 4l-8 8 8 8" />
            </svg>
          </button>
          <button type="button" className="lb-btn lb-nav lb-next" onClick={() => go(1)} aria-label={L.next[lang]}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M9 4l8 8-8 8" />
            </svg>
          </button>
          <div className="lb-thumbs">
            {shots.map((t, n) => (
              <button key={t.name} type="button" className={n === i ? 'is-on' : undefined} onClick={() => setI(n)} aria-label={t.alt} aria-current={n === i}>
                <img src={imgSrc(t.name, 640)} alt="" loading="lazy" />
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  )
}
