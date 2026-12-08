import { Link } from 'react-router-dom'
import { href, ui, type Locale, type T } from '../i18n'
import { menu } from '../content/site'
import { Seo } from '../components/Seo'
import { Pic } from '../components/Pic'
import { Gallery } from '../components/Gallery'
import { Doodle } from '../components/Doodle'
import { ReserveLink } from '../components/Layout'

const c = {
  title: { pl: 'Dyletanci · Precyzja w kuchni. Charakter wina. Swoboda przy stole.', en: 'Dyletanci · restaurant in Warsaw' },
  desc: {
    pl: 'Restauracja Dyletanci, ul. Koszykowa 47 w Warszawie. Sezonowa kuchnia, ponad 1100 win, menu degustacyjne i lunch. Sprawdź godziny, menu i zarezerwuj stolik.',
    en: 'Dyletanci restaurant, Koszykowa 47, Warsaw. Seasonal cooking, more than 1,100 wines, a tasting menu and lunch. Check opening hours, see the menu and book a table.',
  },
  h1: { pl: 'Prosta kuchnia. Bardzo długa karta win.', en: 'Simple cooking. A very long wine list.' },
  heroAlt: { pl: 'Sala restauracji wieczorem, ciepłe światło lamp nad stolikami', en: 'The dining room in the evening, warm lamplight over the tables' },
  ideaH: { pl: 'Precyzja w kuchni. Charakter wina. Swoboda przy stole.', en: 'Precision in the kitchen. Character in the wine. Ease at the table.' },
  ideaP: {
    pl: 'Dyletanci przy Koszykowej 47 w Warszawie to miejsce dla nowych odkryć, ale i powrotów do ulubionych smaków. Rafał Hreczaniuk i Artur Ogrodziński tworzą menu, w którym sezon, pochodzenie składników i świadomy dobór technik nadają ton każdemu daniu. Nagradzani sommelierzy - Jan Winiarski i Ola Harabasz - pomagają gościom odkrywać jedną z największych kart win w Polsce zgodnie z ich własnym gustem.',
    en: 'Dyletanci at Koszykowa 47 in Warsaw is a place for new discoveries and for returning to favourite flavours. Rafał Hreczaniuk and Artur Ogrodziński create a menu in which seasonality, the origin of ingredients and a thoughtful choice of techniques shape every dish. Award-winning sommeliers Jan Winiarski and Ola Harabasz help guests explore one of Poland’s largest wine lists according to their own tastes.',
  },
  ideaP2: {
    pl: 'Kuchnia i wino Dyletantów uzupełniają się, ale każde z nich zasługuje również na osobną uwagę. Tu wiedza i dbałość o detale pozostawiają przestrzeń na to, co spontaniczne: rozmowę, kolejny kieliszek, a nawet zmianę planów.',
    en: 'The food and wine at Dyletanci complement each other, yet each deserves attention in its own right. Here, expertise and attention to detail leave room for spontaneity: conversation, another glass of wine or even a change of plans.',
  },
  menuNo: { pl: 'Menu', en: 'Menu' },
  alcNote: { pl: 'Karta sezonowa', en: 'A seasonal menu that changes with the deliveries' },
  galNo: { pl: 'Atmosfera', en: 'Atmosphere' },
  g1: { pl: 'Sala z zielenią i stolikami nakrytymi do kolacji', en: 'A dining room with greenery and tables laid for dinner' },
  g2: { pl: 'Goście wznoszą toast kieliszkami wina', en: 'Guests raising a toast with wine glasses' },
  g3: { pl: 'Bar oświetlony ciepłymi żarówkami', en: 'A bar lit by warm bulbs' },
  g4: { pl: 'Łosoś na ciemnym talerzu', en: 'Salmon on a dark plate' },
  g5: { pl: 'Deska serów i wędlin', en: 'A board of cheese and charcuterie' },
  g6: { pl: 'Kucharz przy pracy w półmroku kuchni', en: 'A cook at work in the dim kitchen' },
} satisfies Record<string, T>

export default function Home({ locale: l }: { locale: Locale }) {
  return (
    <>
      <Seo locale={l} id="home" title={c.title[l]} description={c.desc[l]} />

      {/* Pierwszy ekran: samo zdjęcie, przyciski na nim. Hasło zostaje dla czytników i wyszukiwarek. */}
      <section className="hero">
        <h1 className="sr-only">{c.h1[l]}</h1>
        <Pic name="interior-3" alt={c.heroAlt[l]} className="hero-pic" sizes="100vw" eager focus="50% 60%" tag={ui.sample[l]}>
          <Doodle name="hand" className="on-pic hero-doodle" />
          <div className="hero-cta">
            <ReserveLink locale={l} className="btn btn-gold" />
            <Link className="btn btn-line" to={href(l, 'menu')}>
              {ui.seeMenu[l]}
            </Link>
          </div>
        </Pic>
      </section>

      <section className="band band-light">
        <div className="wrap split">
          <div>
            <h2 className="h-xl">{c.ideaH[l]}</h2>
          </div>
          <div className="split-text">
            <p className="lead">{c.ideaP[l]}</p>
            <p className="lead">{c.ideaP2[l]}</p>
            <Doodle name="cheese" className="idea-doodle" />
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <h2 className="sr-only">{c.menuNo[l]}</h2>
          <div className="cards cards-home">
            {menu.map((m) => (
              <Link key={m.id} className="card" to={`${href(l, 'menu')}#${m.id}`}>
                <h3>{m.name[l]}</h3>
                <p>{m.when ? m.when[l] : c.alcNote[l]}</p>
                <span className="card-more">{ui.seeMenu[l]}</span>
              </Link>
            ))}
          </div>
          <Doodle name="serving" className="cards-doodle" />
        </div>
      </section>

      <section className="band band-light gal-band">
        <div className="wrap">
          <h2 className="sr-only">{c.galNo[l]}</h2>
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

    </>
  )
}
