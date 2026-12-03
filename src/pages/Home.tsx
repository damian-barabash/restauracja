import { Link } from 'react-router-dom'
import { href, ui, type Locale, type T } from '../i18n'
import { chefs, menu, settings, sommeliers, wine } from '../content/site'
import { Seo } from '../components/Seo'
import { Pic } from '../components/Pic'
import { Gallery } from '../components/Gallery'
import { Doodle } from '../components/Doodle'
import { Hours } from '../components/Hours'
import { ReserveLink } from '../components/Layout'

const c = {
  title: { pl: 'Dyletanci · restauracja i wine bar w Warszawie', en: 'Dyletanci · restaurant & wine bar in Warsaw' },
  desc: {
    pl: 'Restauracja Dyletanci, ul. Koszykowa 47 w Warszawie. Sezonowa kuchnia, ponad 1100 win, menu degustacyjne i lunch. Sprawdź godziny, menu i zarezerwuj stolik.',
    en: 'Dyletanci restaurant, Koszykowa 47, Warsaw. Seasonal cooking, more than 1,100 wines, a tasting menu and lunch. Check opening hours, see the menu and book a table.',
  },
  h1: { pl: 'Prosta kuchnia. Bardzo długa karta win.', en: 'Simple cooking. A very long wine list.' },
  heroAlt: { pl: 'Sala restauracji wieczorem, ciepłe światło lamp nad stolikami', en: 'The dining room in the evening, warm lamplight over the tables' },
  ideaNo: { pl: 'Idea', en: 'The idea' },
  ideaH: { pl: 'Produkt mówi pierwszy. My mu nie przerywamy.', en: 'The product speaks first. We don’t interrupt.' },
  ideaP: {
    pl: 'Gotujemy z tego, co akurat jest najlepsze: warzyw z własnego gospodarstwa w Magnuszewie, ryb, dziczyzny. Karta jest krótka i zmienia się razem z sezonem, czasem dwa razy w ciągu dnia.',
    en: 'We cook with whatever is at its best: vegetables from our own farm in Magnuszew, fish, game. The menu is short and moves with the season, sometimes twice in one day.',
  },
  menuNo: { pl: 'Menu', en: 'Menu' },
  menuH: { pl: 'Trzy sposoby na wieczór', en: 'Three ways to spend an evening' },
  cardAlc: { pl: 'Przystawki od 90 zł, dania główne od 120 zł', en: 'Starters from PLN 90, mains from PLN 120' },
  dishAlt: { pl: 'Talerz z daniem na nakrytym stole', en: 'A plated dish on a laid table' },
  wineNo: { pl: 'Karta win', en: 'Wine list' },
  wineH: { pl: 'Ponad 1100 butelek i ktoś, kto pomoże wybrać', en: 'More than 1,100 bottles and someone to help you choose' },
  wineP: {
    pl: 'Większość win pochodzi z upraw biodynamicznych i ekologicznych. Ponad 50 nalewamy na kieliszki, więc można próbować bez zobowiązań.',
    en: 'Most of the wines come from biodynamic and organic growers. More than 50 are poured by the glass, so you can explore freely.',
  },
  wineCta: { pl: 'Zobacz kartę win', en: 'See the wine list' },
  wineAlt: { pl: 'Czerwone wino nalewane do kieliszka', en: 'Red wine being poured into a glass' },
  teamNo: { pl: 'Ludzie', en: 'People' },
  teamH: { pl: 'Dyletanci z zawodu', en: 'Dilettantes by profession' },
  teamP: {
    pl: 'Za kuchnią i piwnicą stoją ludzie, którzy robią to od lat. Nazwa jest przekorna.',
    en: 'The kitchen and the cellar are run by people who have done this for years. The name is tongue-in-cheek.',
  },
  chefsCta: { pl: 'Szefowie kuchni', en: 'Chefs' },
  sommCta: { pl: 'Sommelierzy', en: 'Sommeliers' },
  teamAlt: { pl: 'Kucharz wykańcza danie pod miedzianymi lampami', en: 'A cook finishing a dish under copper lamps' },
  groupNo: { pl: 'Grupy i sala prywatna', en: 'Groups & private room' },
  groupH: { pl: 'Kolacja firmowa, urodziny, degustacja', en: 'Company dinners, birthdays, tastings' },
  groupP: {
    pl: 'Dla większych grup układamy menu i dobieramy wina z wyprzedzeniem. Mamy też salę, w której można zamknąć drzwi.',
    en: 'For larger parties we plan the menu and pair the wines in advance. There is also a room where you can close the door.',
  },
  groupCta: { pl: 'Zapytaj o termin', en: 'Ask about a date' },
  visitNo: { pl: 'Wizyta', en: 'Visit' },
  visitH: { pl: 'Do zobaczenia przy Koszykowej', en: 'See you on Koszykowa' },
  galNo: { pl: 'Atmosfera', en: 'Atmosphere' },
  galH: { pl: 'Wieczór, który nigdzie się nie spieszy', en: 'An evening that is in no hurry' },
  g1: { pl: 'Sala z zielenią i stolikami nakrytymi do kolacji', en: 'A dining room with greenery and tables laid for dinner' },
  g2: { pl: 'Goście wznoszą toast kieliszkami wina', en: 'Guests raising a toast with wine glasses' },
  g3: { pl: 'Bar oświetlony ciepłymi żarówkami', en: 'A bar lit by warm bulbs' },
  g4: { pl: 'Łosoś na ciemnym talerzu', en: 'Salmon on a dark plate' },
  g5: { pl: 'Deska serów i wędlin', en: 'A board of cheese and charcuterie' },
  g6: { pl: 'Kucharz przy pracy w półmroku kuchni', en: 'A cook at work in the dim kitchen' },
  roomAlt: { pl: 'Złoty napis Dyletanci na szybie restauracji, w głębi stoliki i półki z winem', en: 'Gold Dyletanci lettering on the restaurant window, tables and wine shelves behind' },
} satisfies Record<string, T>

export default function Home({ locale: l }: { locale: Locale }) {
  return (
    <>
      <Seo locale={l} id="home" title={c.title[l]} description={c.desc[l]} />

      {/* Pierwszy ekran: wszystko, czego gość szuka, bez przewijania */}
      <section className="hero">
        <div className="hero-info">
          <p className="no">{settings.tagline[l]}</p>
          <h1>{c.h1[l]}</h1>
          <div className="hero-facts">
            <div>
              <h2>{ui.hours[l]}</h2>
              <Hours locale={l} compact />
            </div>
            <div>
              <h2>{ui.address[l]}</h2>
              <p>
                {settings.street}
                <br />
                {settings.city}
                <br />
                <a href={settings.mapsUrl} target="_blank" rel="noopener">
                  {ui.directions[l]}
                </a>
              </p>
              <p>
                <a href={`tel:${settings.phoneHref}`}>{settings.phone}</a>
                <br />
                <a href={`mailto:${settings.email}`}>{settings.email}</a>
              </p>
            </div>
          </div>
          <div className="hero-cta">
            <ReserveLink locale={l} className="btn btn-gold" />
            <Link className="btn btn-line" to={href(l, 'menu')}>
              {ui.seeMenu[l]}
            </Link>
          </div>
        </div>
        <Pic name="interior-3" alt={c.heroAlt[l]} className="hero-pic" sizes="(min-width: 1000px) 60vw, 100vw" eager focus="50% 60%" tag={ui.sample[l]}>
          <Doodle name="hand" className="on-pic hero-doodle" />
        </Pic>
      </section>

      <section className="band band-light">
        <div className="wrap split">
          <div>
            <p className="no">{c.ideaNo[l]}</p>
            <h2 className="h-xl">{c.ideaH[l]}</h2>
          </div>
          <div className="split-text">
            <p className="lead">{c.ideaP[l]}</p>
            <Doodle name="cheese" className="idea-doodle" />
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <p className="no">{c.menuNo[l]}</p>
          <h2 className="h-xl">{c.menuH[l]}</h2>
          <div className="cards">
            {menu.map((m) => (
              <Link key={m.id} className="card" to={`${href(l, 'menu')}#${m.id}`}>
                <h3>{m.name[l]}</h3>
                <p>{m.when ? m.when[l] : c.cardAlc[l]}</p>
                {m.price && <p className="card-price">{m.price[l]}</p>}
                <span className="card-more">{ui.seeMenu[l]}</span>
              </Link>
            ))}
          </div>
          <Pic name="dish-table" alt={c.dishAlt[l]} className="wide-pic" sizes="(min-width: 1200px) 1200px, 100vw" tag={ui.sample[l]} focus="50% 60%">
            <Doodle name="serving" className="on-pic dish-doodle cut" />
          </Pic>
        </div>
      </section>

      <section className="band band-light">
        <div className="wrap media">
          <Pic name="wine-pour" alt={c.wineAlt[l]} className="tall-pic" tag={ui.sample[l]}>
            <Doodle name="pouring" className="on-pic wine-doodle cut" />
          </Pic>
          <div>
            <p className="no">{c.wineNo[l]}</p>
            <h2 className="h-xl">{c.wineH[l]}</h2>
            <p className="lead">{c.wineP[l]}</p>
            <dl className="facts">
              {wine.facts.map((f) => (
                <div key={f.n}>
                  <dt>{f.n}</dt>
                  <dd>{f.label[l]}</dd>
                </div>
              ))}
            </dl>
            <Link className="btn btn-green" to={href(l, 'wine')}>
              {c.wineCta[l]}
            </Link>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap media media-flip">
          <div>
            <p className="no">{c.teamNo[l]}</p>
            <h2 className="h-xl">{c.teamH[l]}</h2>
            <p className="lead">{c.teamP[l]}</p>
            <ul className="names">
              {[...chefs, ...sommeliers].filter((p) => p.name !== '—').map((p) => (
                <li key={p.id}>
                  <strong>{p.name}</strong>
                  <span>{p.role[l]}</span>
                </li>
              ))}
            </ul>
            <div className="row">
              <Link className="btn btn-line" to={href(l, 'chefs')}>
                {c.chefsCta[l]}
              </Link>
              <Link className="btn btn-line" to={href(l, 'sommeliers')}>
                {c.sommCta[l]}
              </Link>
            </div>
          </div>
          <Pic name="kitchen-plating" alt={c.teamAlt[l]} className="tall-pic" tag={ui.sample[l]} focus="50% 30%">
            <Doodle name="order" className="on-pic team-doodle cut" />
          </Pic>
        </div>
      </section>

      <section className="band band-light gal-band">
        <div className="wrap">
          <p className="no">{c.galNo[l]}</p>
          <h2 className="h-xl">{c.galH[l]}</h2>
          <Gallery
            layout="a"
            shots={[
              { name: 'room-green', alt: c.g1[l], focus: '50% 60%' },
              { name: 'toast-glasses', alt: c.g2[l] },
              { name: 'bar-lights', alt: c.g3[l] },
            ]}
          />
          <Gallery
            layout="b"
            tag={ui.sample[l]}
            shots={[
              { name: 'dish-salmon', alt: c.g4[l] },
              { name: 'chef-dark', alt: c.g6[l], focus: '50% 30%' },
              { name: 'board', alt: c.g5[l] },
            ]}
          />
        </div>
      </section>

      <section className="band band-gold">
        <div className="wrap split">
          <div>
            <p className="no">{c.groupNo[l]}</p>
            <h2 className="h-xl">{c.groupH[l]}</h2>
          </div>
          <div className="split-text">
            <p className="lead">{c.groupP[l]}</p>
            <Link className="btn btn-green" to={`${href(l, 'contact')}#grupy`}>
              {c.groupCta[l]}
            </Link>
            <Doodle name="welcome" className="group-doodle" />
          </div>
        </div>
      </section>

      <section className="band band-light">
        <div className="wrap media">
          <Pic name="brand-window" alt={c.roomAlt[l]} className="wide-pic visit-pic" focus="50% 50%" />
          <div>
            <p className="no">{c.visitNo[l]}</p>
            <h2 className="h-xl">{c.visitH[l]}</h2>
            <Hours locale={l} />
            <p className="visit-addr">
              {settings.street}, {settings.city} · <a href={settings.mapsUrl} target="_blank" rel="noopener">{ui.directions[l]}</a>
            </p>
            <ReserveLink locale={l} className="btn btn-green" />
          </div>
        </div>
      </section>
    </>
  )
}
