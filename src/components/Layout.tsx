import { useEffect, useState, type CSSProperties } from 'react'
import { Link, NavLink, Outlet, ScrollRestoration, useLocation, useMatches } from 'react-router-dom'
import { NAV, href, ui, type Locale, type PageId } from '../i18n'
import { awards, settings } from '../content/site'
import { Logo } from './Logo'
import { Doodle } from './Doodle'
import { Hours } from './Hours'
import Motion from './Motion'
import { Lightbox } from './Lightbox'
import Transitions from './Transitions'

export type Handle = { id: PageId | '404'; alt: Record<Locale, string> }

/** Przycisk rezerwacji: bezpośredni link do systemu, a gdy go nie ma — podstrona /rezerwacje. */
export function ReserveLink({ locale, className, short }: { locale: Locale; className?: string; short?: boolean }) {
  const label = short ? ui.reserveShort[locale] : ui.reserve[locale]
  const url = settings.reservation.url
  return url ? (
    <a className={className} href={url} target="_blank" rel="noopener">
      {label}
    </a>
  ) : (
    <Link className={className} to={href(locale, 'reservations')}>
      {label}
    </Link>
  )
}

export function Awards({ className = '' }: { className?: string }) {
  return (
    <ul className={`awards ${className}`}>
      {awards.map((a) => (
        <li key={a.name}>{a.url ? <a href={a.url} target="_blank" rel="noopener">{a.name}</a> : a.name}</li>
      ))}
    </ul>
  )
}

/** logotypy wyróżnień: pod logo w lewej kolumnie (komputer) i w pasku pod nagłówkiem (telefon, tablet) */
export function AwardBadges() {
  return (
    <ul className="badges">
      {awards
        .filter((a) => a.logo)
        .map((a) => {
          const img = <img src={`${import.meta.env.BASE_URL}img/awards/${a.logo!.src}.webp`} width={a.logo!.w} height={a.logo!.h} alt={a.name} loading="eager" decoding="async" />
          return (
            <li key={a.name} className={a.logo!.w > a.logo!.h * 2 ? 'is-wide' : undefined}>
              {a.url ? (
                <a href={a.url} target="_blank" rel="noopener" title={a.name}>
                  {img}
                </a>
              ) : (
                img
              )}
            </li>
          )
        })}
    </ul>
  )
}

export default function Layout({ locale }: { locale: Locale }) {
  const matches = useMatches()
  const handle = (matches[matches.length - 1]?.handle ?? { id: 'home', alt: { pl: '/', en: '/en' } }) as Handle
  const other: Locale = locale === 'pl' ? 'en' : 'pl'
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    document.documentElement.lang = locale
  }, [locale])
  useEffect(() => {
    document.body.classList.toggle('nav-open', open)
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const lang = (
    <Link className="lang" to={handle.alt[other]} hrefLang={other} aria-label={ui.langSwitch[locale]}>
      <span aria-current="true">{locale.toUpperCase()}</span>
      <span>{other.toUpperCase()}</span>
    </Link>
  )

  return (
    <>
      <a className="skip" href="#main">
        {ui.skip[locale]}
      </a>
      <header className="top">
        <div className="top-bar wrap">
          <Link className="top-logo" to={href(locale, 'home')} aria-label="Dyletanci">
            <Logo />
          </Link>
          <nav className="top-nav" aria-label={ui.nav[locale]}>
            {NAV.map((n) => (
              <NavLink key={n.id} to={href(locale, n.id)}>
                {n.label[locale]}
              </NavLink>
            ))}
          </nav>
          <div className="top-side">
            {lang}
            <ReserveLink locale={locale} className="btn btn-gold top-reserve" />
            <button className="burger" type="button" aria-expanded={open} aria-controls="drawer" aria-label={open ? ui.close[locale] : ui.open[locale]} onClick={() => setOpen(!open)}>
              <span />
              <span />
            </button>
          </div>
        </div>
        <div className="awards-bar">
          <div className="wrap">
            <span className="awards-label">{ui.awards[locale]}</span>
            <AwardBadges />
          </div>
        </div>
      </header>

      {/* komputer: stała lewa kolumna — logo, nawigacja i wszystko, czego gość szuka; treść przewija się obok */}
      <aside className="side">
        {/* logo na szerokość rzędu wyróżnień (poprawka klienta 2026-12-10) */}
        <div className="side-brand">
          <Link className="side-logo" to={href(locale, 'home')} aria-label="Dyletanci">
            <Logo />
          </Link>
          <AwardBadges />
        </div>
        <nav className="side-nav" aria-label={ui.nav[locale]}>
          {NAV.map((n) => (
            <NavLink key={n.id} to={href(locale, n.id)}>
              {n.label[locale]}
            </NavLink>
          ))}
        </nav>
        <ReserveLink locale={locale} className="btn btn-gold side-reserve" />
        <div className="side-info">
          <Hours locale={locale} compact />
          <p>
            {settings.street}
            <br />
            {settings.city}
            <br />
            <a href={settings.mapsUrl} target="_blank" rel="noopener">
              {ui.directions[locale]}
            </a>
          </p>
          <p>
            <a href={`tel:${settings.phoneHref}`}>{settings.phone}</a>
            <br />
            <a href={`mailto:${settings.email}`}>{settings.email}</a>
          </p>
        </div>
        <div className="side-base">
          <p className="side-links">
            {lang}
            <a href={settings.instagram} target="_blank" rel="noopener">
              Instagram
            </a>
            <a href={settings.facebook} target="_blank" rel="noopener">
              Facebook
            </a>
          </p>
        </div>
      </aside>

      <div id="drawer" className={`drawer${open ? ' is-open' : ''}`} inert={!open} data-lenis-prevent>
        {/* klik w link od razu zwija menu — pod nim wjeżdża kurtyna przejścia */}
        <nav aria-label={ui.nav[locale]} onClick={(e) => (e.target as Element).closest('a') && setOpen(false)}>
          {NAV.map((n, i) => (
            <NavLink key={n.id} to={href(locale, n.id)} style={{ '--i': i } as CSSProperties}>
              {n.label[locale]}
            </NavLink>
          ))}
          <NavLink to={href(locale, 'reservations')} style={{ '--i': NAV.length } as CSSProperties}>
            {ui.reserve[locale]}
          </NavLink>
        </nav>
        <div className="drawer-info">
          <Hours locale={locale} compact />
          <p>
            {settings.street}, {settings.city}
            <br />
            <a href={`tel:${settings.phoneHref}`}>{settings.phone}</a> · <a href={`mailto:${settings.email}`}>{settings.email}</a>
          </p>
        </div>
        <Doodle name="baguette" className="drawer-doodle" />
      </div>

      <div className="shell">
      <main id="main" className={`page page-${handle.id}`}>
        <Outlet />
      </main>

      <footer className="foot">
        <Doodle name="grapes" className="foot-peek" />
        <div className="wrap foot-grid">
          <div className="foot-brand">
            <Logo className="foot-logo" />
            <p>{settings.tagline[locale]}</p>
          </div>
          <div>
            <h2>{ui.address[locale]}</h2>
            <p>
              {settings.street}
              <br />
              {settings.city}
              <br />
              <a href={settings.mapsUrl} target="_blank" rel="noopener">
                {ui.directions[locale]}
              </a>
            </p>
            <p>
              <a href={`tel:${settings.phoneHref}`}>{settings.phone}</a>
              <br />
              <a href={`mailto:${settings.email}`}>{settings.email}</a>
            </p>
          </div>
          <div>
            <h2>{ui.hours[locale]}</h2>
            <Hours locale={locale} compact />
          </div>
          <div>
            <h2>{ui.menu[locale]}</h2>
            <ul className="foot-nav">
              {NAV.map((n) => (
                <li key={n.id}>
                  <Link to={href(locale, n.id)}>{n.label[locale]}</Link>
                </li>
              ))}
              <li>
                <Link to={href(locale, 'reservations')}>{ui.reserve[locale]}</Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="wrap foot-base">
          <Awards />
          <p>
            <a href={settings.instagram} target="_blank" rel="noopener">
              Instagram
            </a>
            <a href={settings.facebook} target="_blank" rel="noopener">
              Facebook
            </a>
            <Link to={handle.alt[other]} hrefLang={other}>
              {other === 'en' ? 'English' : 'Polski'}
            </Link>
          </p>
        </div>
      </footer>
      </div>

      {/* telefon: trzy najważniejsze akcje zawsze pod kciukiem */}
      <nav className="dock" aria-label={ui.reserve[locale]}>
        <ReserveLink locale={locale} className="dock-main" short />
        <Link to={href(locale, 'menu')}>{ui.menu[locale]}</Link>
        <a href={`tel:${settings.phoneHref}`}>{ui.call[locale]}</a>
      </nav>
      <ScrollRestoration />
      <Motion />
      <Transitions />
      <Lightbox />
    </>
  )
}
