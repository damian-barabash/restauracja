import { Link } from 'react-router-dom'
import { Head } from 'vite-react-ssg'
import { href, ui, type Locale } from '../i18n'
import { Doodle } from '../components/Doodle'

export default function NotFound({ locale: l }: { locale: Locale }) {
  return (
    <section className="nf">
      <Head>
        <title>404 · Dyletanci</title>
        <meta name="robots" content="noindex" />
      </Head>
      <Doodle name="barrel" className="nf-doodle" />
      <p className="no">404</p>
      <h1>{ui.notFound[l]}</h1>
      <Link className="btn btn-gold" to={href(l, 'home')}>
        {ui.backHome[l]}
      </Link>
    </section>
  )
}
