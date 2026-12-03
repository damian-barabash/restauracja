import { ViteReactSSG } from 'vite-react-ssg'
// Zastępczy krój do czasu wgrania licencjonowanego Founders Grotesk Condensed (patrz src/styles/font.css)
import '@fontsource-variable/archivo/wdth.css'
import './styles/font.css'
import './styles/global.css'
import { routes } from './routes'

// Strona nie ma żadnych loaderów danych, więc podajemy pusty manifest od razu.
// Bez tego biblioteka pobiera go przy każdym wejściu, a gdy pobranie się nie uda — pokazuje ekran błędu zamiast strony.
if (typeof window !== 'undefined') {
  const w = window as unknown as { __VITE_REACT_SSG_STATIC_LOADER_MANIFEST__?: Record<string, string> }
  w.__VITE_REACT_SSG_STATIC_LOADER_MANIFEST__ ??= {}
}

export const createRoot = ViteReactSSG({
  routes,
  basename: import.meta.env.BASE_URL,
})
