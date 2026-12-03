import { ViteReactSSG } from 'vite-react-ssg'
// Zastępczy krój do czasu wgrania licencjonowanego Founders Grotesk Condensed (patrz src/styles/font.css)
import '@fontsource-variable/archivo/wdth.css'
import './styles/font.css'
import './styles/global.css'
import { routes } from './routes'

export const createRoot = ViteReactSSG({
  routes,
  basename: import.meta.env.BASE_URL,
})
