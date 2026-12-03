export type Locale = 'pl' | 'en'
export const LOCALES: Locale[] = ['pl', 'en']

/** Tekst w dwóch językach. */
export type T = { pl: string; en: string }

export type PageId = 'home' | 'menu' | 'wine' | 'sommeliers' | 'chefs' | 'contact' | 'reservations'

/** Adresy podstron w obu językach. */
export const SLUGS: Record<PageId, T> = {
  home: { pl: '', en: '' },
  menu: { pl: 'menu', en: 'menu' },
  wine: { pl: 'karta-win', en: 'wine-list' },
  sommeliers: { pl: 'sommelierzy', en: 'sommeliers' },
  chefs: { pl: 'szefowie-kuchni', en: 'chefs' },
  contact: { pl: 'kontakt', en: 'contact' },
  reservations: { pl: 'rezerwacje', en: 'reservations' },
}

export const href = (l: Locale, id: PageId) => {
  const root = l === 'pl' ? '' : '/en'
  const s = SLUGS[id][l]
  return s ? `${root}/${s}` : root || '/'
}

export const NAV: { id: PageId; label: T }[] = [
  { id: 'menu', label: { pl: 'Menu', en: 'Menu' } },
  { id: 'wine', label: { pl: 'Karta win', en: 'Wine list' } },
  { id: 'sommeliers', label: { pl: 'Sommelierzy', en: 'Sommeliers' } },
  { id: 'chefs', label: { pl: 'Szefowie kuchni', en: 'Chefs' } },
  { id: 'contact', label: { pl: 'Kontakt', en: 'Contact' } },
]

export const ui = {
  reserve: { pl: 'Rezerwuj stolik', en: 'Book a table' },
  reserveShort: { pl: 'Rezerwuj', en: 'Book' },
  call: { pl: 'Zadzwoń', en: 'Call' },
  menu: { pl: 'Menu', en: 'Menu' },
  seeMenu: { pl: 'Zobacz menu', en: 'See the menu' },
  open: { pl: 'Otwórz menu', en: 'Open menu' },
  close: { pl: 'Zamknij menu', en: 'Close menu' },
  nav: { pl: 'Nawigacja główna', en: 'Main navigation' },
  skip: { pl: 'Przejdź do treści', en: 'Skip to content' },
  hours: { pl: 'Godziny otwarcia', en: 'Opening hours' },
  closed: { pl: 'nieczynne', en: 'closed' },
  today: { pl: 'dziś', en: 'today' },
  address: { pl: 'Adres', en: 'Address' },
  contact: { pl: 'Kontakt', en: 'Contact' },
  directions: { pl: 'Jak dojechać', en: 'Get directions' },
  awards: { pl: 'Wyróżnienia', en: 'Distinctions' },
  langSwitch: { pl: 'Zmień język', en: 'Change language' },
  sample: { pl: 'Zdjęcie poglądowe', en: 'Sample photo' },
  unavailable: { pl: 'dziś niedostępne', en: 'not available today' },
  service: { pl: 'Serwis w wysokości 12,5% doliczany jest do rachunku.', en: 'A 12.5% service charge is added to the bill.' },
  more: { pl: 'Więcej', en: 'More' },
  notFound: { pl: 'Tej strony nie ma w karcie', en: 'This page is not on the menu' },
  backHome: { pl: 'Wróć na stronę główną', en: 'Back to the home page' },
} satisfies Record<string, T>

export const DAYS: T[] = [
  { pl: 'Poniedziałek', en: 'Monday' },
  { pl: 'Wtorek', en: 'Tuesday' },
  { pl: 'Środa', en: 'Wednesday' },
  { pl: 'Czwartek', en: 'Thursday' },
  { pl: 'Piątek', en: 'Friday' },
  { pl: 'Sobota', en: 'Saturday' },
  { pl: 'Niedziela', en: 'Sunday' },
]

export const DAYS_SHORT: T[] = [
  { pl: 'pon.', en: 'Mon' },
  { pl: 'wt.', en: 'Tue' },
  { pl: 'śr.', en: 'Wed' },
  { pl: 'czw.', en: 'Thu' },
  { pl: 'pt.', en: 'Fri' },
  { pl: 'sob.', en: 'Sat' },
  { pl: 'niedz.', en: 'Sun' },
]
