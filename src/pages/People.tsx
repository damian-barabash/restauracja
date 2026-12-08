import { Link } from 'react-router-dom'
import { href, type Locale, type PageId, type T } from '../i18n'
import { chefs, sommeliers, type Person } from '../content/site'
import { Seo } from '../components/Seo'
import { PageHead } from '../components/PageHead'
import { Pic } from '../components/Pic'
import { Doodle, type DoodleName } from '../components/Doodle'

const portrait: T = { pl: 'Portret po sesji zdjęciowej', en: 'Portrait coming after the photo shoot' }

function People({ locale: l, id, no, title, lead, desc, people, doodle, frame, next }: { locale: Locale; id: PageId; no?: string; title: T; lead: T; desc: T; people: Person[]; doodle: DoodleName; frame: DoodleName[]; next: { id: PageId; label: T } }) {
  return (
    <>
      <Seo locale={l} id={id} title={title[l]} description={desc[l]} />
      <PageHead no={no} title={title[l]} lead={lead[l]} doodle={doodle} />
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
                <h2 className="h-xl">{p.name}</h2>
                {p.bio[l].split('\n\n').map((t, k) => (
                  <p key={k} className="lead">
                    {t}
                  </p>
                ))}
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
      title={{ pl: 'Szefowie kuchni', en: 'Chefs' }}
      lead={{ pl: 'Krótka karta, własne warzywa i dużo cierpliwości do produktu.', en: 'A short menu, home-grown vegetables and a lot of patience with the product.' }}
      desc={{ pl: 'Szefowie kuchni restauracji Dyletanci: Rafał Hreczaniuk i Artur Ogrodziński. Sezonowa kuchnia z własnych warzyw.', en: 'The chefs of Dyletanci: Rafał Hreczaniuk and Artur Ogrodziński. Seasonal cooking with home-grown vegetables.' }}
      people={chefs}
      doodle="serving"
      frame={['serving', 'order']}
      next={{ id: 'menu', label: { pl: 'Menu', en: 'Menu' } }}
    />
  )
}
