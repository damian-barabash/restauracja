import { ui, type Locale, type T } from '../i18n'
import { settings } from '../content/site'
import { Seo } from '../components/Seo'
import { PageHead } from '../components/PageHead'
import { Pic } from '../components/Pic'
import { Doodle } from '../components/Doodle'
import { Hours } from '../components/Hours'
import { ReserveLink } from '../components/Layout'

const c = {
  title: { pl: 'Kontakt', en: 'Contact' },
  desc: {
    pl: 'Dyletanci, ul. Koszykowa 47, Warszawa. Godziny otwarcia, telefon, e-mail, dojazd oraz rezerwacje grupowe i sala prywatna.',
    en: 'Dyletanci, Koszykowa 47, Warsaw. Opening hours, phone, e-mail, directions, group bookings and the private room.',
  },
  lead: { pl: 'Najszybciej zadzwonić. Na e-maile odpisujemy tego samego dnia.', en: 'Calling is quickest. We answer e-mails the same day.' },
  phone: { pl: 'Telefon', en: 'Phone' },
  getH: { pl: 'Dojazd', en: 'Getting here' },
  get: {
    pl: 'Jesteśmy w Śródmieściu, kilka minut pieszo od stacji metra Politechnika i przystanków przy placu Konstytucji. Samochód najlepiej zostawić w strefie płatnego parkowania przy Koszykowej.',
    en: 'We are in central Warsaw, a few minutes’ walk from Politechnika metro station and the stops at Plac Konstytucji. If you drive, use the paid street parking along Koszykowa.',
  },
  groupH: { pl: 'Grupy i sala prywatna', en: 'Groups & private room' },
  group: {
    pl: 'Kolacje firmowe, urodziny i degustacje ustalamy indywidualnie: menu, wina i godzinę. Napisz, ile osób i jaki termin, a odezwiemy się z propozycją.',
    en: 'Company dinners, birthdays and tastings are arranged individually: menu, wines and timing. Tell us the date and the number of guests and we will come back with a proposal.',
  },
  groupWho: { pl: 'Rezerwacje grupowe prowadzi', en: 'Group bookings are handled by' },
  write: { pl: 'Napisz w sprawie grupy', en: 'Write about a group booking' },
  subject: { pl: 'Rezerwacja grupowa', en: 'Group booking' },
  alt: { pl: 'Zielony szyld z napisem Dyletanci przy wejściu do restauracji', en: 'The green Dyletanci sign by the restaurant entrance' },
} satisfies Record<string, T>

export default function Contact({ locale: l }: { locale: Locale }) {
  return (
    <>
      <Seo locale={l} id="contact" title={c.title[l]} description={c.desc[l]} />
      <PageHead no="05" title={c.title[l]} lead={c.lead[l]} doodle="welcome" />

      <section className="band band-light">
        <div className="wrap contact">
          <div className="contact-main">
            <div>
              <h2>{ui.address[l]}</h2>
              <p className="big">
                {settings.street}
                <br />
                {settings.city}
              </p>
              <a className="btn btn-green" href={settings.mapsUrl} target="_blank" rel="noopener">
                {ui.directions[l]}
              </a>
            </div>
            <div>
              <h2>{c.phone[l]}</h2>
              <p className="big">
                <a href={`tel:${settings.phoneHref}`}>{settings.phone}</a>
              </p>
              <p>{settings.phoneBooking[l]}</p>
              <h2>E-mail</h2>
              <p className="big">
                <a href={`mailto:${settings.email}`}>{settings.email}</a>
              </p>
            </div>
            <div>
              <h2>{ui.hours[l]}</h2>
              <Hours locale={l} />
            </div>
          </div>
          <Pic name="brand-sign" alt={c.alt[l]} className="wide-pic" sizes="(min-width: 1200px) 1200px, 100vw" focus="50% 50%" />
          <div className="split">
            <h2 className="h-xl">{c.getH[l]}</h2>
            <p className="lead">{c.get[l]}</p>
          </div>
        </div>
      </section>

      <section className="band band-gold" id="grupy">
        <div className="wrap split">
          <div>
            <p className="no">{settings.groups.hours[l]}</p>
            <h2 className="h-xl">{c.groupH[l]}</h2>
          </div>
          <div className="split-text">
            <p className="lead">{c.group[l]}</p>
            <p>
              {c.groupWho[l]} <strong>{settings.groups.contact}</strong>.
            </p>
            <div className="row">
              <a className="btn btn-green" href={`mailto:${settings.email}?subject=${encodeURIComponent(c.subject[l])}`}>
                {c.write[l]}
              </a>
              <ReserveLink locale={l} className="btn btn-line-green" />
            </div>
            <Doodle name="bell" className="group-doodle" />
          </div>
        </div>
      </section>
    </>
  )
}
