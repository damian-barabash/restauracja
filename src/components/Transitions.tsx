import { useEffect, useRef } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { SYGNET } from './Logo'

const BASE = import.meta.env.BASE_URL.replace(/\/$/, '')
const IN = 620 // ms — kurtyna wjeżdża
const FADE = 320 // ms — zmiana języka

/**
 * Przejścia między podstronami.
 * - Zwykły link: zielona kurtyna wysuwa się spod lewej kolumny na treść, pod nią podmienia się podstrona, kurtyna wraca.
 * - Zmiana języka (link z hreflang): treść rozmywa się i gaśnie, wraca już w drugim języku.
 * Przy „ogranicz ruch” w systemie linki działają zwyczajnie.
 */
export default function Transitions() {
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const busy = useRef(false)
  const nav = useRef(navigate)
  nav.current = navigate

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const root = document.documentElement
    if (!document.querySelector('.curtain')) {
      const c = document.createElement('div')
      c.className = 'curtain'
      c.setAttribute('aria-hidden', 'true')
      c.innerHTML = `<svg viewBox="0 0 240.47 315" fill="currentColor"><path d="${SYGNET}"/></svg>`
      document.body.appendChild(c)
    }
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      const a = (e.target as Element).closest?.('a')
      if (!a || a.target || a.hasAttribute('download') || a.hasAttribute('data-lb')) return
      const url = new URL(a.href, location.href)
      if (url.origin !== location.origin) return
      const clean = (p: string) => p.replace(/\/$/, '') || '/'
      if (clean(url.pathname) === clean(location.pathname)) return // ta sama podstrona (np. kotwica) — bez przejścia
      e.preventDefault()
      if (busy.current) return
      busy.current = true
      const to = (url.pathname.startsWith(BASE) ? url.pathname.slice(BASE.length) : url.pathname) + url.search + url.hash
      const lang = a.hasAttribute('hreflang')
      const cls = lang ? 'lt-out' : 'pt-in'
      root.classList.add(cls)
      window.setTimeout(
        () => {
          nav.current(to)
          // dwie klatki na wyrenderowanie nowej podstrony, potem odsłaniamy
          requestAnimationFrame(() =>
            requestAnimationFrame(() => {
              window.setTimeout(() => {
                root.classList.remove(cls)
                busy.current = false
              }, 90)
            }),
          )
        },
        lang ? FADE : IN,
      )
    }
    document.addEventListener('click', onClick, true)
    return () => document.removeEventListener('click', onClick, true)
  }, [])

  // awaryjnie: po każdej zmianie adresu (np. przycisk „wstecz”) nic nie może zostać zasłonięte
  useEffect(() => {
    if (!busy.current) document.documentElement.classList.remove('pt-in', 'lt-out')
  }, [pathname])

  return null
}
