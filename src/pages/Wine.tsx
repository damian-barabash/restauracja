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
  intro: {
    pl: 'Każde wielkie wino rodzi się z miejsca, lecz to ludzie, ich wizja i upływ czasu nadają mu wyjątkowy charakter. Nasza karta win odzwierciedla tę filozofię - łączy ciekawość, szacunek do rzemiosła i fascynację terroir. Jej sercem jest Burgundia - od skromnych apelacji po legendarne Grand Cru. Odkrywamy niuanse poszczególnych parceli, kunszt wybitnych winiarzy i piękno win dojrzewających z każdym rocznikiem. Szczególne miejsce zajmuje również Szampania, której różnorodność ukazujemy poprzez kultowe domy szampańskie, wizjonerskich producentów, rzadkie wina z pojedynczych parceli oraz fascynujący wpływ dojrzewania i momentu degorżowania. Nasza pasja odkrywania nie zna jednak granic. Od spokojnych wzgórz Jury i stromych winnic Austrii oraz Niemiec, po wschodzących producentów z RPA i Nowego Świata. Poszukujemy win autentycznych, wyrazistych i niosących historię wartą opowiedzenia. Francja i Włochy pozostają naszymi przewodnikami - miejscami, gdzie wielowiekowa tradycja spotyka się z odważnym duchem nowego pokolenia. Nasza karta win to coś więcej niż zbiór wyjątkowych butelek. To żywa opowieść o miejscach, które podziwiamy, winiarzach, którzy nas inspirują i odkryciach, którymi chcemy dzielić się z naszymi Gośćmi.',
    en: 'Every great wine is born of a place, but it is people, their vision and the passage of time that give it its unique character. Our wine list reflects this philosophy, combining curiosity, respect for craftsmanship and a fascination with terroir. Burgundy lies at its heart, from modest appellations to legendary Grands Crus. We explore the nuances of individual plots, the skill of outstanding winemakers and the beauty of wines evolving with each vintage. Champagne also holds a special place, with iconic houses, visionary producers, rare single-vineyard wines and the fascinating influence of ageing and disgorgement dates. Our passion for discovery knows no borders. From the quiet hills of the Jura and the steep vineyards of Austria and Germany to emerging producers in South Africa and the New World, we seek authentic, expressive wines with stories worth telling. France and Italy remain our guides, places where centuries of tradition meet the bold spirit of a new generation. Our wine list is more than a collection of exceptional bottles. It is a living story of places we admire, winemakers who inspire us and discoveries we wish to share with our guests.',
  },
  fullH: { pl: 'Cała karta:', en: 'The full list, always up to date' },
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
            <p className="lead wine-intro">{c.intro[l]}</p>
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
