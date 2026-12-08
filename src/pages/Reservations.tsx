import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { href, type Locale, type T } from '../i18n'
import { settings } from '../content/site'
import { Seo } from '../components/Seo'
import { PageHead } from '../components/PageHead'
import { Doodle } from '../components/Doodle'
import { Pic } from '../components/Pic'

const c = {
  title: { pl: 'Rezerwacje', en: 'Reservations' },
  desc: {
    pl: 'Zarezerwuj stolik w restauracji Dyletanci w Warszawie: online, telefonicznie lub e-mailem. Osobne informacje dla większych grup.',
    en: 'Book a table at Dyletanci in Warsaw: online, by phone or by e-mail. Separate information for larger groups.',
  },
  onlineH: { pl: 'Rezerwacje indywidualne:', en: 'Book online' },
  open: { pl: 'Przejdź do rezerwacji', en: 'Go to booking' },
  pending: {
    pl: 'Tu pojawi się moduł rezerwacji restauracji. Do tego czasu zapraszamy telefonicznie lub e-mailem.',
    en: 'The restaurant’s booking module will appear here. Until then, please call or e-mail us.',
  },
  otherH: { pl: 'Rezerwacje grupowe (ponad 8 osób):', en: 'Prefer to call?' },
  groupH: { pl: 'Przestrzeń na wyłączność:', en: 'More than 8 guests' },
  group: {
    pl: 'Na życzenie możemy wydzielić część restauracji i zaaranżować ją na wyłączność dla Państwa i Państwa gości.',
    en: 'For larger parties, we arrange the menu and wines individually. On request, we can set aside part of the restaurant for the exclusive use of you and your guests.',
  },
  groupCta: { pl: 'Rezerwacje grupowe', en: 'Group bookings' },
} satisfies Record<string, T>

/** Moduł OpenTable ładuje się tylko na tej podstronie — reszta strony nie czeka na obcy skrypt. */
function Widget({ locale }: { locale: Locale }) {
  const box = useRef<HTMLDivElement>(null)
  const rid = settings.reservation.widgetRid
  useEffect(() => {
    if (!rid || !box.current || box.current.childElementCount) return
    const s = document.createElement('script')
    s.src = `https://www.opentable.com/widget/reservation/loader?rid=${rid}&type=standard&theme=standard&color=1&dark=false&iframe=true&domain=com&lang=${locale === 'pl' ? 'pl-PL' : 'en-US'}&newtab=false`
    s.async = true
    box.current.appendChild(s)
  }, [rid, locale])
  return <div ref={box} className="widget" />
}

export default function Reservations({ locale: l }: { locale: Locale }) {
  const r = settings.reservation
  return (
    <>
      <Seo locale={l} id="reservations" title={c.title[l]} description={c.desc[l]} />
      <PageHead title={c.title[l]} doodle="bell" />
      <section className="band band-light">
        <div className="wrap resv">
          <div className="resv-main">
            <h2 className="h-xl">{c.onlineH[l]}</h2>
            {r.widgetRid ? (
              <Widget locale={l} />
            ) : r.url ? (
              <a className="btn btn-green" href={r.url} target="_blank" rel="noopener">
                {c.open[l]} ({r.provider})
              </a>
            ) : (
              <div className="widget widget-empty">
                <Doodle name="order" />
                <p>{c.pending[l]}</p>
              </div>
            )}
          </div>
          <aside className="resv-side">
            <div>
              <h2>{c.otherH[l]}</h2>
              <p className="big">
                <a href={`tel:${settings.phoneHref}`}>{settings.phone}</a>
              </p>
              <p>{settings.phoneBooking[l]}</p>
              <p className="big">
                <a href={`mailto:${settings.email}`}>{settings.email}</a>
              </p>
            </div>
            <div className="resv-group">
              <h2>{c.groupH[l]}</h2>
              <p>{c.group[l]}</p>
              {/* w wersji PL (poprawki klienta 2026-12-08) bez godzin i przycisku — EN zostaje wg angielskiej części dokumentu */}
              {l === 'en' && (
                <>
                  <p>{settings.groups.hours[l]}</p>
                  <Link className="btn btn-line-green" to={`${href(l, 'contact')}#grupy`}>
                    {c.groupCta[l]}
                  </Link>
                </>
              )}
            </div>
          </aside>
        </div>
      </section>
      <Pic name="bar-dark" alt={l === 'pl' ? 'Bar restauracji wieczorem' : 'The restaurant bar in the evening'} className="strip-pic" sizes="100vw" tag={l === 'pl' ? 'Zdjęcie poglądowe' : 'Sample photo'} />
    </>
  )
}
