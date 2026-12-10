import type { T } from '../i18n'

/**
 * Treść strony. Kształt danych = przyszłe tabele panelu (Supabase):
 * settings, awards, menu_cards → menu_sections → menu_items, people.
 * Do czasu podłączenia panelu to jedyne miejsce, w którym zmienia się treści.
 */

export type MenuItem = { name: T; price?: string; unit?: T; available?: boolean }
export type MenuSection = { name: T; items: MenuItem[] }
export type MenuCard = {
  id: string
  name: T
  /** kiedy karta obowiązuje, np. godziny */
  when?: T
  /** cena całej karty (degustacja, lunch) */
  price?: T
  note?: T
  sections: MenuSection[]
}
export type Person = { id: string; name: string; role: T; bio: T; photo?: string }
/** logo: plik w public/img/awards (WebP z przezroczystym tłem), w, h — proporcje do rezerwacji miejsca */
export type Award = { name: string; detail?: T; url?: string; logo?: { src: string; w: number; h: number } }

export const settings = {
  name: 'Dyletanci',
  tagline: { pl: 'Restauracja · Warszawa', en: 'Restaurant · Warsaw' } as T,
  street: 'ul. Koszykowa 47',
  city: '00-659 Warszawa',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Dyletanci+Koszykowa+47+Warszawa',
  phone: '692 887 234',
  phoneHref: '+48692887234',
  email: 'biuro@dyletanci.pl',
  instagram: 'https://www.instagram.com/dyletanci/',
  facebook: 'https://pl-pl.facebook.com/dyletanci/',
  starWineList: 'https://starwinelist.com/',
  /**
   * System rezerwacji — zmienia się w jednym miejscu.
   * url: bezpośredni link (przycisk na każdej podstronie). Pusty = przycisk prowadzi na /rezerwacje.
   * widgetRid: identyfikator restauracji w OpenTable — moduł ładuje się tylko na /rezerwacje.
   */
  reservation: { provider: 'OpenTable', url: '', widgetRid: '' },
  /** 0 = poniedziałek. Puste = nieczynne. */
  hours: [
    [['17:00', '23:00']],
    [['17:00', '23:00']],
    [['17:00', '23:00']],
    [['12:00', '15:00'], ['17:00', '23:00']],
    [['12:00', '15:00'], ['17:00', '23:00']],
    [['17:00', '23:00']],
    [],
  ] as string[][][],
  phoneBooking: { pl: 'Rezerwacje telefoniczne: 10:00–21:00', en: 'Phone bookings: 10:00–21:00' } as T,
  groups: {
    contact: 'Agnieszka Cieśla-Długołęcka',
    hours: { pl: 'Rezerwacje grupowe: 10:00–17:00', en: 'Group bookings: 10:00–17:00' } as T,
  },
}

/** Wyróżnienia wg grafiki od klienta (2026-12-07), nazwy i kolejność wg poprawek tekstów (2026-12-08). Logotypy: assets/awards (skrypt clean.py) → public/img/awards. Link do Star Wine List — do uzupełnienia. */
export const awards: Award[] = [
  {
    name: 'MICHELIN Guide 2026 – Restaurant Selection',
    url: 'https://guide.michelin.com/pl/en/masovia/warszawa/restaurant/dyletanci',
    logo: { src: 'michelin-guide-2026', w: 170, h: 169 },
  },
  {
    name: 'MICHELIN Guide Poland 2025 – Sommelier Award',
    url: 'https://guide.michelin.com/pl/en/masovia/warszawa/restaurant/dyletanci',
    logo: { src: 'michelin-sommelier-2025', w: 162, h: 162 },
  },
  { name: 'Star Wine List 2026', logo: { src: 'star-wine-list-2026', w: 107, h: 186 } },
  {
    name: '50 Best Discovery',
    url: 'https://www.theworlds50best.com/discovery/Establishments/Poland/Warsaw/Dyletanci.html',
    logo: { src: '50best-discovery', w: 222, h: 71 },
  },
]

const it = (pl: string, en: string, price?: string, unit?: T): MenuItem => ({ name: { pl, en }, price, unit, available: true })
const per100: T = { pl: '/ 100 g', en: '/ 100 g' }

export const menu: MenuCard[] = [
  {
    id: 'a-la-carte',
    name: { pl: 'À la carte', en: 'À la carte' },
    sections: [
      {
        name: { pl: 'Przystawki', en: 'Starters' },
        items: [
          it('Shiitake, dynia, berberys', 'Shiitake, pumpkin, barberry', '110'),
          it('Ośmiornica, sepia, szafran', 'Octopus, sepia, saffron', '120'),
          it('Jesiotr wędzony, foie gras, pigwa', 'Smoked sturgeon, foie gras, quince', '120'),
          it('Kozi ser, burak, czarna porzeczka', 'Goat’s cheese, beetroot, blackcurrant', '90'),
        ],
      },
      {
        name: { pl: 'Dania główne', en: 'Main courses' },
        items: [
          it('Sandacz, kalafior gałązkowy, ikra pstrąga', 'Pikeperch, sprouting cauliflower, trout roe', '210'),
          it('Jeleń, seler, czarny bez', 'Venison, celeriac, elderberry', '190'),
          it('Risotto, czarna trufla', 'Risotto, black truffle', '120'),
          it('Homar, cukinia, bisque', 'Lobster, courgette, bisque', '260'),
          it('Wagyu (Hida, A5), dziki brokuł, zielony pieprz', 'Wagyu (Hida, A5), wild broccoli, green peppercorn', '440', per100),
        ],
      },
      {
        name: { pl: 'Desery', en: 'Desserts' },
        items: [
          it('Czarna porzeczka, gorzka czekolada, chałwa', 'Blackcurrant, dark chocolate, halva', '40'),
          it('Maliny, brioche, wanilia', 'Raspberries, brioche, vanilla', '40'),
        ],
      },
      {
        name: { pl: 'Po lub zamiast deseru', en: 'After or instead of dessert' },
        items: [it('Selekcja serów', 'Cheese selection', '90', per100)],
      },
    ],
  },
  {
    id: 'degustacja',
    name: { pl: 'Menu degustacyjne', en: 'Tasting menu' },
    when: { pl: 'Dostępne w godzinach 17:30–20:30', en: 'Served 5:30–8:30 pm' },
    price: { pl: '400 zł z jeleniem · 520 zł z Wagyu', en: 'PLN 400 with venison · PLN 520 with Wagyu' },
    sections: [
      {
        name: { pl: 'Siedem odsłon', en: 'Seven courses' },
        items: [
          it('Wędzony jesiotr, foie gras, pigwa', 'Smoked sturgeon, foie gras, quince'),
          it('Kozi ser, burak, chrzan', 'Goat’s cheese, beetroot, horseradish'),
          it('Sandacz, kalafior gałązkowy, ikra pstrąga', 'Pikeperch, sprouting cauliflower, trout roe'),
          it('Shiitake, dynia, berberys', 'Shiitake, pumpkin, barberry'),
          it('Jeleń, seler, czarny bez', 'Venison, celeriac, elderberry'),
          it('lub Wagyu (Hida, A5), dziki brokuł, czarny pieprz', 'or Wagyu (Hida, A5), wild broccoli, black pepper'),
          it('Czarna porzeczka, gorzka czekolada, chałwa', 'Blackcurrant, dark chocolate, halva'),
        ],
      },
    ],
  },
  {
    id: 'lunch',
    name: { pl: 'Lunch', en: 'Lunch' },
    when: { pl: 'Czwartek i piątek, 12:00–15:00', en: 'Thursday and Friday, 12–3 pm' },
    price: { pl: '130–165 zł', en: 'PLN 130–165' },
    sections: [
      {
        name: { pl: 'Przystawki', en: 'Starters' },
        items: [
          it('Zupa z wędzonego jesiotra', 'Smoked sturgeon soup'),
          it('Ravioli dyniowe, żółte curry, pomarańcze', 'Pumpkin ravioli, yellow curry, orange'),
          it('Żołądki gęsie, słodki burak, topinambur', 'Goose gizzards, sweet beetroot, Jerusalem artichoke'),
        ],
      },
      {
        name: { pl: 'Dania główne', en: 'Main courses' },
        items: [
          it('Fish & Chips', 'Fish & Chips'),
          it('Grzyby, malloreddus, czosnek niedźwiedzi', 'Mushrooms, malloreddus, wild garlic'),
          it('Policzek wołowy, czarna soczewica, czerwone wino', 'Beef cheek, black lentils, red wine'),
        ],
      },
      {
        name: { pl: 'Deser', en: 'Dessert' },
        items: [it('Tarta cytrynowa, beza włoska, maliny', 'Lemon tart, Italian meringue, raspberries'), it('Selekcja serów', 'Cheese selection')],
      },
    ],
  },
]

export const chefs: Person[] = [
  {
    id: 'rafal-hreczaniuk',
    name: 'Rafał Hreczaniuk',
    role: { pl: 'Szef kuchni', en: 'Head chef' },
    bio: {
      pl: 'Rafał Hreczaniuk jest związany z Dyletantami od początku istnienia restauracji. Doświadczenie zdobywał w renomowanych restauracjach w Polsce i za granicą, w tym w wyróżnionych gwiazdkami Michelin Chapter One i L’Ecrivain w Dublinie oraz La Fermata w Mediolanie. W Polsce współpracował z Wojciechem Modestem Amaro w Le Palais du Jardin, a także współtworzył kuchnię warszawskiej Tamki 43. W 2015 roku otrzymał nominację do tytułu „Szef Jutra” przewodnika Gault & Millau.\n\nW Dyletantach tworzy krótkie, sezonowe menu, w którym szczególne miejsce zajmują ryby i warzywa. Inspiruje się między innymi kuchnią japońską, stawiając na równowagę smaków, jakość składników i świadome wykorzystanie technik kulinarnych. Wspólnie z Arturem Ogrodzińskim rozwija kuchnię opartą na szacunku do produktu i jego pochodzenia.',
      en: 'Rafał Hreczaniuk has been with Dyletanci since its opening. He gained experience at renowned restaurants in Poland and abroad, including Michelin-starred Chapter One and L’Ecrivain in Dublin and La Fermata in Milan. In Poland, he worked with Wojciech Modest Amaro at Le Palais du Jardin and helped shape the kitchen at Warsaw’s Tamka 43. In 2015, he was nominated for Gault & Millau’s Chef of Tomorrow award.\n\nAt Dyletanci, he creates a short, seasonal menu with a particular focus on fish and vegetables. Drawing inspiration from Japanese cuisine, among others, he emphasises balance, ingredient quality and thoughtful culinary techniques. Together with Artur Ogrodziński, he develops a cuisine rooted in respect for ingredients and their origins.',
    },
  },
  {
    id: 'artur-ogrodzinski',
    name: 'Artur Ogrodziński',
    role: { pl: 'Sous chef', en: 'Sous chef' },
    bio: {
      pl: 'Artur Ogrodziński jest związany z Dyletantami od początku istnienia restauracji. Od lat współpracuje z Rafałem Hreczaniukiem, z którym wspólnie rozwija kuchnię opartą na sezonowości, jakości produktów i szacunku do ich pochodzenia.\n\nWychował się w Woli Magnuszewskiej, gdzie do dziś prowadzi uprawy warzyw wykorzystywanych w restauracyjnym menu. Bliska jest mu praca z produktem na każdym etapie, od jego uprawy, przez przygotowanie i przetwarzanie, aż po ostateczną formę na talerzu. To podejście znajduje odzwierciedlenie również w jego zainteresowaniu tradycyjnymi technikami kulinarnymi, w tym charcuterie i rzemieślniczym piekarnictwem.',
      en: 'Artur Ogrodziński has been with Dyletanci since its opening. For years, he has worked alongside Rafał Hreczaniuk, developing a cuisine rooted in seasonality, ingredient quality and respect for their origins.\n\nHe grew up in Wola Magnuszewska, where he continues to grow vegetables used in the restaurant’s menu. He values working with ingredients at every stage, from cultivation through preparation and processing to their final presentation on the plate. This approach is also reflected in his interest in traditional culinary techniques, including charcuterie and artisan baking.',
    },
  },
]

export const sommeliers: Person[] = [
  {
    id: 'jan-winiarski',
    name: 'Jan Winiarski',
    role: { pl: 'General Manager i Head Sommelier', en: 'General Manager & Head Sommelier' },
    bio: {
      pl: 'W Dyletantach od 2019 roku. Wcześniej Head Sommelier w Amber Room i w Hotelu Bristol. Ma certyfikaty Court of Master Sommeliers i WSET. Opiekuje się kartą, w której jest ponad 1100 pozycji.',
      en: 'With Dyletanci since 2019. Previously Head Sommelier at Amber Room and Hotel Bristol. Certified by the Court of Master Sommeliers and WSET. He looks after a list of more than 1,100 wines.',
    },
  },
  {
    id: 'aleksandra-harabasz',
    name: 'Aleksandra Harabasz',
    role: { pl: 'Sommelier', en: 'Sommelier' },
    bio: {
      pl: 'Aleksandra Harabasz zdobywała doświadczenie m.in. w krakowskiej Bottiglierii 1881 i kopenhaskim Geranium, restauracjach wyróżnionych odpowiednio dwiema i trzema gwiazdkami Michelin. Jest certyfikowaną sommelierką Court of Master Sommeliers na poziomie Advanced oraz posiada kwalifikacje WSET Level 3 Award in Wines i WSET Level 3 in Spirits z wyróżnieniem. W 2022 roku zajęła drugie miejsce w Mistrzostwach Polski Młodych Sommelierów.\n\nPoza pracą w restauracji zajmuje się edukacją winiarską, prowadząc degustacje i szkolenia oraz współtworząc projekt Nowofalowi. Łączy wiedzę o klasycznych regionach winiarskich z otwartością na mniej oczywiste kierunki i nowych producentów, szczególnie tych pracujących w sposób organiczny, biodynamiczny i niskointerwencyjny. W Dyletantach wspólnie z Janem Winiarskim rozwija kartę win, przywiązując dużą wagę do bezpośredniego kontaktu z gośćmi i dzielenia się wiedzą. W 2025 roku duet został wyróżniony nagrodą Michelin Sommelier Award.',
      en: 'Aleksandra Harabasz gained her experience at, among others, Bottiglieria 1881 in Kraków and Geranium in Copenhagen, restaurants holding two and three Michelin stars respectively. She is a Court of Master Sommeliers Certified Sommelier at Advanced level and holds the WSET Level 3 Award in Wines and WSET Level 3 in Spirits with distinction. In 2022, she took second place in the Polish Young Sommelier Championship.\n\nBeyond the restaurant, she works in wine education, leading tastings and training sessions and co-creating the Nowofalowi project. She combines knowledge of the classic wine regions with an openness to less obvious directions and new producers, especially those working organically, biodynamically and with minimal intervention. At Dyletanci, she develops the wine list together with Jan Winiarski, placing great importance on direct contact with guests and sharing knowledge. In 2025, the duo received the Michelin Sommelier Award.',
    },
  },
]

export const wine = {
  facts: [
    { n: '1100+', label: { pl: 'pozycji w karcie', en: 'wines on the list' } as T },
    { n: '50+', label: { pl: 'win na kieliszki', en: 'wines by the glass' } as T },
    { n: '70', label: { pl: 'etykiet szampana', en: 'champagne labels' } as T },
  ],
  highlights: [
    {
      name: 'Sommelier Selection',
      text: {
        pl: 'Butelki, które nasi sommelierzy otwierają najchętniej. Krótka lista na dziś, zmieniana razem z kartą dań.',
        en: 'The bottles our sommeliers reach for first. A short list for today that changes along with the food menu.',
      } as T,
    },
    {
      name: 'Cellar Treasures',
      text: {
        pl: 'Dojrzałe roczniki i rzadkie etykiety z głębi piwnicy. Dla tych, którzy lubią poszukać.',
        en: 'Mature vintages and rare labels from the back of the cellar. For those who like to dig.',
      } as T,
    },
  ],
}
