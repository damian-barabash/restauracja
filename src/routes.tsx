import type { ReactElement } from 'react'
import type { RouteRecord } from 'vite-react-ssg'
import Layout from './components/Layout'
import { LOCALES, href, type Locale, type PageId } from './i18n'
import Home from './pages/Home'
import Menu from './pages/Menu'
import Wine from './pages/Wine'
import { Chefs, Sommeliers } from './pages/People'
import Contact from './pages/Contact'
import Reservations from './pages/Reservations'
import NotFound from './pages/NotFound'

const pages: { id: PageId; el: (l: Locale) => ReactElement }[] = [
  { id: 'home', el: (l) => <Home locale={l} /> },
  { id: 'menu', el: (l) => <Menu locale={l} /> },
  { id: 'wine', el: (l) => <Wine locale={l} /> },
  { id: 'sommeliers', el: (l) => <Sommeliers locale={l} /> },
  { id: 'chefs', el: (l) => <Chefs locale={l} /> },
  { id: 'contact', el: (l) => <Contact locale={l} /> },
  { id: 'reservations', el: (l) => <Reservations locale={l} /> },
]

const home = { pl: '/', en: '/en' }

/** Każda podstrona to osobny, gotowy plik HTML (SSG) w obu językach. */
export const routes: RouteRecord[] = LOCALES.map((l) => {
  const root = l === 'pl' ? '/' : '/en'
  return {
    path: root,
    element: <Layout locale={l} />,
    children: [
      ...pages.map((p) => {
        const handle = { id: p.id, alt: { pl: href('pl', p.id), en: href('en', p.id) } }
        const rel = href(l, p.id).slice(root.length).replace(/^\//, '')
        return rel ? { path: rel, element: p.el(l), handle } : { index: true as const, element: p.el(l), handle }
      }),
      ...(l === 'pl' ? [{ path: '404', element: <NotFound locale={l} />, handle: { id: '404', alt: home } }] : []),
      { path: '*', element: <NotFound locale={l} />, handle: { id: '404', alt: home } },
    ],
  }
})
