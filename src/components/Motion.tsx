import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'

/** Co się odsłania przy przewijaniu. Rodzeństwo (kafle, wiersze) wchodzi kolejno. */
const REVEAL = '.band .no, .band .h-xl, .band .lead, .card, .pic, .facts, .names li, .msec, .mcard-head, .person, .hours, .btn:not(.top-reserve), .doodle:not(.on-pic):not(.drawer-doodle):not(.foot-peek), .contact-main > div, .resv-side > div, .widget, .phead .no, .phead h1, .phead .lead, .hero-info > *, .foot-grid > div, .next a'
/** Zdjęcia przesuwają się wolniej niż strona, rysunki na zdjęciach — szybciej. */
const PARALLAX = '.pic > img, .on-pic'

/**
 * Ruch: płynne przewijanie (Lenis), odsłanianie sekcji i paralaksa.
 * Na ekranach dotykowych przewijanie zostaje natywne (jest już płynne), a paralaksa jest wyłączona.
 * Przy „ogranicz ruch” w systemie nie działa nic z tego — treść jest po prostu widoczna.
 */
export default function Motion() {
  const { pathname, hash } = useLocation()

  // jedna instancja Lenis na całą wizytę
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    if (reduce) return
    document.documentElement.classList.add('js-motion')
    if (!fine) return

    const lenis = new Lenis({ duration: 1.15, anchors: { offset: -120 }, autoRaf: false })
    ;(window as unknown as { __lenis?: Lenis }).__lenis = lenis
    let items: HTMLElement[] = []
    const collect = () => (items = Array.from(document.querySelectorAll<HTMLElement>(PARALLAX)))
    const move = () => {
      const vh = window.innerHeight
      for (const el of items) {
        const box = (el.parentElement as HTMLElement).getBoundingClientRect()
        if (box.bottom < -80 || box.top > vh + 80) continue
        // -1 (kadr tuż pod ekranem) … 1 (tuż nad ekranem)
        const p = (box.top + box.height / 2 - vh / 2) / (vh / 2 + box.height / 2)
        if (el.tagName === 'IMG') el.style.transform = `translate3d(0, ${(p * box.height * 0.07).toFixed(1)}px, 0) scale(1.16)`
        else el.style.translate = `0 ${(p * 26).toFixed(1)}px`
      }
    }
    let raf = 0
    const loop = (t: number) => {
      lenis.raf(t)
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    lenis.on('scroll', move)
    const onCollect = () => {
      collect()
      move()
    }
    window.addEventListener('dyl:page', onCollect)
    window.addEventListener('resize', move)
    onCollect()
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('dyl:page', onCollect)
      window.removeEventListener('resize', move)
      lenis.destroy()
      delete (window as unknown as { __lenis?: Lenis }).__lenis
    }
  }, [])

  // po każdej zmianie podstrony: góra strony, nowe elementy do odsłonięcia
  useEffect(() => {
    const lenis = (window as unknown as { __lenis?: Lenis }).__lenis
    if (lenis && !hash) lenis.scrollTo(0, { immediate: true, force: true })
    window.dispatchEvent(new Event('dyl:page'))
    if (!document.documentElement.classList.contains('js-motion')) return

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue
          e.target.classList.add('is-in')
          io.unobserve(e.target)
        }
      },
      { rootMargin: '0px 0px -8% 0px' },
    )
    const vh = window.innerHeight
    document.querySelectorAll<HTMLElement>(REVEAL).forEach((el) => {
      if (el.classList.contains('rv')) return
      // kolejność wśród rodzeństwa → małe opóźnienie (maks. 4 kroki)
      const i = el.parentElement ? Array.prototype.indexOf.call(el.parentElement.children, el) : 0
      el.style.setProperty('--rv-d', `${Math.min(i, 4) * 70}ms`)
      el.classList.add('rv')
      if (el.getBoundingClientRect().top < vh * 0.92) requestAnimationFrame(() => el.classList.add('is-in'))
      else io.observe(el)
    })
    return () => io.disconnect()
  }, [pathname, hash])

  return null
}
