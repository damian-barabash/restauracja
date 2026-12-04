import { ui, type Locale, type T } from '../i18n'
import { settings, wine } from '../content/site'
import { Seo } from '../components/Seo'
import { Pic } from '../components/Pic'
import { Doodle } from '../components/Doodle'

const c = {
  title: { pl: 'Karta win', en: 'Wine list' },
  desc: {
    pl: 'Karta win restauracji Dyletanci: ponad 1100 pozycji, ponad 50 win na kieliszki, Sommelier Selection i Cellar Treasures. Pełna karta w Star Wine List.',
    en: 'The Dyletanci wine list: more than 1,100 wines, over 50 by the glass, Sommelier Selection and Cellar Treasures. Full list on Star Wine List.',
  },
  introH: { pl: 'Skąd są te butelki', en: 'Where the bottles come from' },
  intro: {
    pl: 'Najwięcej miejsca zajmują winiarze biodynamiczni i ekologiczni z Burgundii, Roussillon, Włoch, Niemiec, Austrii i Polski. Szampania ma w karcie około 70 etykiet. Obok win są destylaty, piwo, cydr, kawa z przelewu i herbata.',
    en: 'Most of the list belongs to biodynamic and organic growers from Burgundy, Roussillon, Italy, Germany, Austria and Poland. Champagne alone has around 70 labels. Next to the wines you will find spirits, beer, cider, filter coffee and tea.',
  },
  fullH: { pl: 'Cała karta, zawsze aktualna', en: 'The full list, always up to date' },
  full: { pl: 'Pełną kartę z rocznikami i cenami prowadzimy w Star Wine List.', en: 'We keep the full list with vintages and prices on Star Wine List.' },
  fullCta: { pl: 'Otwórz kartę w Star Wine List', en: 'Open the list on Star Wine List' },
  w4: { pl: 'Winnica o wschodzie słońca', en: 'A vineyard at sunrise' },
  alt1: { pl: 'Kieliszek różowego wina na ciemnym tle', en: 'A glass of rosé against a dark background' },
} satisfies Record<string, T>

export default function Wine({ locale: l }: { locale: Locale }) {
  return (
    <>
      <Seo locale={l} id="wine" title={c.title[l]} description={c.desc[l]} />

      <section className="band">
        <div className="wrap media">
          <Pic name="wine-rose" alt={c.alt1[l]} className="tall-pic" tag={ui.sample[l]}>
            <Doodle name="tasting" className="on-pic wine2-doodle cut" />
          </Pic>
          <div>
            <h1 className="no">{c.title[l]}</h1>
            <h2 className="h-xl">{c.introH[l]}</h2>
            <p className="lead">{c.intro[l]}</p>
            <dl className="facts">
              {wine.facts.map((f) => (
                <div key={f.n}>
                  <dt>{f.n}</dt>
                  <dd>{f.label[l]}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="band band-gold">
        <div className="wrap split">
          <div>
            <h2 className="h-xl">{c.fullH[l]}</h2>
          </div>
          <div className="split-text">
            <p className="lead">{c.full[l]}</p>
            <a className="btn btn-green" href={settings.starWineList} target="_blank" rel="noopener">
              {c.fullCta[l]}
            </a>
          </div>
        </div>
      </section>

      <Pic name="vineyard" alt={c.w4[l]} className="strip-pic" tag={ui.sample[l]} sizes="100vw" focus="50% 55%" />
    </>
  )
}
