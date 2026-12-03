import { Head } from 'vite-react-ssg'
import { href, type Locale, type PageId } from '../i18n'

const SITE = (import.meta.env.VITE_SITE_URL || 'https://www.dyletanci.pl').replace(/\/$/, '')
const abs = (p: string) => `${SITE}${p === '/' ? '/' : `${p}/`}`

export function Seo({ locale, id, title, description }: { locale: Locale; id: PageId; title: string; description: string }) {
  const full = id === 'home' ? title : `${title} · Dyletanci`
  return (
    <Head>
      <html lang={locale} />
      <title>{full}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={abs(href(locale, id))} />
      <link rel="alternate" hrefLang="pl" href={abs(href('pl', id))} />
      <link rel="alternate" hrefLang="en" href={abs(href('en', id))} />
      <link rel="alternate" hrefLang="x-default" href={abs(href('pl', id))} />
      <meta property="og:title" content={full} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={abs(href(locale, id))} />
      <meta property="og:image" content={`${SITE}/img/brand-window-1200.webp`} />
    </Head>
  )
}
