import { ui, type Locale, type T } from '../i18n'
import { menu } from '../content/site'
import { Seo } from '../components/Seo'
import { PageHead } from '../components/PageHead'
import { Pic } from '../components/Pic'
import { Gallery } from '../components/Gallery'
import { Doodle } from '../components/Doodle'
import { ReserveLink } from '../components/Layout'

const c = {
  title: { pl: 'Menu', en: 'Menu' },
  desc: {
    pl: 'Aktualne menu restauracji Dyletanci: karta à la carte z cenami, menu degustacyjne i lunch.',
    en: 'The current Dyletanci menu: à la carte with prices, the tasting menu and lunch.',
  },
  lead: { pl: 'Karta zmienia się razem z sezonem i dostawami, czasem dwa razy dziennie. To, co widzisz, jest aktualne.', en: 'The menu follows the season and the deliveries, sometimes twice a day. What you see here is current.' },
  jump: { pl: 'Przejdź do karty', en: 'Jump to' },
  allergens: { pl: 'O alergeny i diety zapytaj obsługę. Chętnie dopasujemy dania.', en: 'Ask our team about allergens and diets. We are happy to adapt the dishes.' },
  a1: { pl: 'Łosoś z warzywami na ciemnym talerzu', en: 'Salmon with vegetables on a dark plate' },
  a2: { pl: 'Krojony stek na desce', en: 'Sliced steak on a board' },
  a3: { pl: 'Deser polewany karmelem', en: 'A dessert with caramel being poured over it' },
  d1: { pl: 'Plastry wołowiny w ciepłym świetle', en: 'Slices of beef in warm light' },
  l1: { pl: 'Ser pleśniowy z figami i orzechami', en: 'Blue cheese with figs and walnuts' },
  l2: { pl: 'Stoliki nakryte białymi obrusami przy oknie', en: 'Tables with white cloths by the window' },
  picAlt: { pl: 'Deser z malinami na ciemnym talerzu', en: 'A raspberry dessert on a dark plate' },
} satisfies Record<string, T>

export default function Menu({ locale: l }: { locale: Locale }) {
  return (
    <>
      <Seo locale={l} id="menu" title={c.title[l]} description={c.desc[l]} />
      <PageHead no="01" title={c.title[l]} lead={c.lead[l]} doodle="wineList" />

      <nav className="tabs" aria-label={c.jump[l]}>
        <div className="wrap">
          {menu.map((m) => (
            <a key={m.id} href={`#${m.id}`}>
              {m.name[l]}
            </a>
          ))}
        </div>
      </nav>

      <div className="band band-light menu-body">
        <div className="wrap">
          {menu.map((m, i) => (
            <section key={m.id} id={m.id} className="mcard">
              <header className="mcard-head">
                <h2 className="h-xl">{m.name[l]}</h2>
                {(m.when || m.price) && (
                  <p className="mcard-meta">
                    {m.when && <span>{m.when[l]}</span>}
                    {m.price && <strong>{m.price[l]}</strong>}
                  </p>
                )}
              </header>
              <div className={`mcard-cols${m.sections.length === 1 ? ' mcard-solo' : ''}`}>
                {m.sections.length === 1 && <Pic name="steak-dark" alt={c.d1[l]} className="solo-pic" tag={ui.sample[l]} />}
                {m.sections.map((s) => (
                  <div key={s.name.pl} className="msec">
                    <h3>{s.name[l]}</h3>
                    <ul>
                      {s.items.map((it) => (
                        <li key={it.name.pl} className={it.available === false ? 'is-off' : undefined}>
                          <span className="dish">
                            {it.name[l]}
                            {it.available === false && <em>{ui.unavailable[l]}</em>}
                          </span>
                          {it.price && (
                            <span className="price">
                              {it.price} zł{it.unit && <small> {it.unit[l]}</small>}
                            </span>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              {i === 0 && (
                <>
                  <Gallery
                    layout="b"
                    shots={[
                      { name: 'dish-salmon', alt: c.a1[l] },
                      { name: 'dish-steak', alt: c.a2[l] },
                      { name: 'dessert-caramel', alt: c.a3[l] },
                    ]}
                  />
                  <Pic name="dish-dessert" alt={c.picAlt[l]} className="menu-pic" tag={ui.sample[l]} focus="50% 55%" sizes="(min-width: 1200px) 1200px, 100vw">
                    <Doodle name="flower" className="on-pic menu-doodle cut" />
                  </Pic>
                </>
              )}
              {i === 2 && (
                <Gallery
                  layout="c"
                  tag={ui.sample[l]}
                  shots={[
                    { name: 'cheese-blue', alt: c.l1[l] },
                    { name: 'room-white', alt: c.l2[l] },
                  ]}
                />
              )}
            </section>
          ))}
          <p className="menu-note">{ui.service[l]}</p>
          <p className="menu-note">{c.allergens[l]}</p>
          <ReserveLink locale={l} className="btn btn-green" />
        </div>
      </div>
    </>
  )
}
