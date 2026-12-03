import { Link } from 'react-router-dom'
import { href, type Locale, type PageId, type T } from '../i18n'
import { chefs, sommeliers, type Person } from '../content/site'
import { Seo } from '../components/Seo'
import { PageHead } from '../components/PageHead'
import { Pic } from '../components/Pic'
import { Doodle, type DoodleName } from '../components/Doodle'

const portrait: T = { pl: 'Portret po sesji zdjęciowej', en: 'Portrait coming after the photo shoot' }

function People({ locale: l, id, no, title, lead, desc, people, doodle, frame, next, strip }: { strip: { name: string; alt: T; focus?: string }; locale: Locale; id: PageId; no: string; title: T; lead: T; desc: T; people: Person[]; doodle: DoodleName; frame: DoodleName[]; next: { id: PageId; label: T } }) {
  return (
    <>
      <Seo locale={l} id={id} title={title[l]} description={desc[l]} />
      <PageHead no={no} title={title[l]} lead={lead[l]} doodle={doodle} />
      <Pic name={strip.name} alt={strip.alt[l]} className="strip-pic" sizes="100vw" focus={strip.focus} tag={l === 'pl' ? 'Zdjęcie poglądowe' : 'Sample photo'} />
      <section className="band band-light">
        <div className="wrap people">
          {people.map((p, i) => (
            <article key={p.id} className="person">
              {p.photo ? (
                <Pic name={p.photo} alt={p.name} className="person-pic" />
              ) : (
                <div className="person-ph" role="img" aria-label={portrait[l]}>
                  <Doodle name={frame[i % frame.length]} />
                  <span>{portrait[l]}</span>
                </div>
              )}
              <div>
                <p className="no">{p.role[l]}</p>
                {p.name !== '—' && <h2 className="h-xl">{p.name}</h2>}
                <p className="lead">{p.bio[l]}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="band band-gold next">
        <div className="wrap">
          <Link to={href(l, next.id)}>
            <span>{l === 'pl' ? 'Dalej' : 'Next'}</span>
            <strong>{next.label[l]}</strong>
          </Link>
        </div>
      </section>
    </>
  )
}

export function Sommeliers({ locale }: { locale: Locale }) {
  return (
    <People
      locale={locale}
      id="sommeliers"
      no="03"
      title={{ pl: 'Sommelierzy', en: 'Sommeliers' }}
      lead={{ pl: 'Zapytaj o cokolwiek. Najlepsze butelki rzadko są na pierwszej stronie karty.', en: 'Ask anything. The best bottles are rarely on the first page of the list.' }}
      desc={{ pl: 'Sommelierzy restauracji Dyletanci w Warszawie. Poznaj ludzi, którzy opiekują się kartą ponad 1100 win.', en: 'The sommeliers of Dyletanci in Warsaw. Meet the people who look after a list of more than 1,100 wines.' }}
      people={sommeliers}
      doodle="tasting"
      strip={{ name: 'toast-glasses', alt: { pl: 'Goście wznoszą toast kieliszkami wina', en: 'Guests raising a toast with wine glasses' }, focus: '50% 45%' }}
      frame={['corkscrew', 'bottle']}
      next={{ id: 'chefs', label: { pl: 'Szefowie kuchni', en: 'Chefs' } }}
    />
  )
}

export function Chefs({ locale }: { locale: Locale }) {
  return (
    <People
      locale={locale}
      id="chefs"
      no="04"
      title={{ pl: 'Szefowie kuchni', en: 'Chefs' }}
      lead={{ pl: 'Krótka karta, własne warzywa i dużo cierpliwości do produktu.', en: 'A short menu, home-grown vegetables and a lot of patience with the product.' }}
      desc={{ pl: 'Szefowie kuchni restauracji Dyletanci: Rafał Hreczaniuk i Artur Ogrodziński. Sezonowa kuchnia z własnych warzyw.', en: 'The chefs of Dyletanci: Rafał Hreczaniuk and Artur Ogrodziński. Seasonal cooking with home-grown vegetables.' }}
      people={chefs}
      doodle="serving"
      strip={{ name: 'kitchen-bowls', alt: { pl: 'Kucharz wykańcza dania w miseczkach ze szparagami', en: 'A cook finishing bowls of asparagus' }, focus: '50% 60%' }}
      frame={['serving', 'order']}
      next={{ id: 'menu', label: { pl: 'Menu', en: 'Menu' } }}
    />
  )
}
