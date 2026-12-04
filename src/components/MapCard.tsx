import { useEffect, useRef, useState } from 'react'
import type { Locale, T } from '../i18n'
import { settings } from '../content/site'
import { SYGNET } from './Logo'

/*
 * Mapa dojazdu w kolorach marki.
 * Kafelki wektorowe OpenFreeMap (bez klucza, dozwolone użycie komercyjne, wymagany podpis OSM).
 * Biblioteka i styl ładują się dopiero, gdy mapa zbliża się do ekranu — reszta strony nic nie traci.
 */

const RESTAURANT: [number, number] = [21.01472, 52.22208] // ul. Koszykowa 47 (Nominatim)
const METRO: [number, number] = [21.0161, 52.2187] // stacja M1 Politechnika
const STYLE_URL = 'https://tiles.openfreemap.org/styles/positron'

const C = {
  land: '#E8E4D9',
  block: '#E1DCCE',
  building: '#D8D1C0',
  park: '#D3D5BE',
  water: '#B8C5BC',
  road: '#F7F4EC',
  major: '#FFFFFF',
  casing: '#CBC3AF',
  rail: '#B9B19D',
  text: '#24402F',
}

const t = {
  label: { pl: 'Dojazd', en: 'Getting here' },
  metroH: { pl: 'Metro M1 Politechnika', en: 'Metro M1 Politechnika' },
  metro: { pl: 'kilka minut pieszo', en: 'a few minutes on foot' },
  tramH: { pl: 'Tramwaje i autobusy', en: 'Trams and buses' },
  tram: { pl: 'przystanki przy placu Konstytucji', en: 'stops at Plac Konstytucji' },
  carH: { pl: 'Samochód', en: 'By car' },
  car: { pl: 'strefa płatnego parkowania przy Koszykowej', en: 'paid street parking along Koszykowa' },
  route: { pl: 'Wyznacz trasę', en: 'Get directions' },
  apple: { pl: 'Apple Maps', en: 'Apple Maps' },
  mapLabel: { pl: 'Mapa: Dyletanci, ul. Koszykowa 47, Warszawa', en: 'Map: Dyletanci, Koszykowa 47, Warsaw' },
} satisfies Record<string, T>

const destination = encodeURIComponent('Dyletanci, Koszykowa 47, 00-659 Warszawa')
const googleRoute = `https://www.google.com/maps/dir/?api=1&destination=${destination}`
const appleRoute = `https://maps.apple.com/?daddr=${destination}`

type Layer = { id: string; type: string; paint?: Record<string, unknown>; layout?: Record<string, unknown> }

/** Przemalowuje styl Positron na paletę marki i chowa to, co na mapie dojazdu zbędne. */
function brandStyle<S extends { layers: Layer[] }>(style: S): S {
  const hide = /boundary|shield|airport|label_country|label_state|aeroway|ice_shelf|glacier/
  style.layers = style.layers.filter((l) => !hide.test(l.id))
  for (const l of style.layers) {
    const p = (l.paint ??= {})
    const id = l.id
    if (l.type === 'background') p['background-color'] = C.land
    else if (l.type === 'fill') {
      p['fill-color'] = /water/.test(id) ? C.water : /park|wood/.test(id) ? C.park : /building/.test(id) ? C.building : C.block
      if (/building/.test(id)) p['fill-outline-color'] = C.casing
    } else if (l.type === 'line') {
      p['line-color'] = /water/.test(id) ? C.water : /rail/.test(id) ? C.rail : /casing/.test(id) ? C.casing : /major|motorway/.test(id) ? C.major : C.road
    } else if (l.type === 'symbol') {
      p['text-color'] = C.text
      p['text-halo-color'] = C.land
      p['text-halo-width'] = 1.4
      if (p['icon-opacity'] !== undefined) p['icon-opacity'] = 0
    }
  }
  return style
}

function pin(className: string, html: string) {
  const el = document.createElement('div')
  el.className = className
  el.innerHTML = html
  return el
}

export function MapCard({ locale: l }: { locale: Locale }) {
  const box = useRef<HTMLDivElement>(null)
  const [state, setState] = useState<'idle' | 'ready' | 'failed'>('idle')

  useEffect(() => {
    const node = box.current
    if (!node) return
    let map: { remove(): void } | undefined
    let cancelled = false

    const start = async () => {
      try {
        const [{ default: maplibregl }, style] = await Promise.all([
          import('maplibre-gl'),
          fetch(STYLE_URL).then((r) => r.json()),
          import('maplibre-gl/dist/maplibre-gl.css'),
        ])
        if (cancelled) return
        const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
        const wide = matchMedia('(min-width: 1000px)').matches
        const m = new maplibregl.Map({
          container: node,
          style: brandStyle(style),
          // na szerokim ekranie widać i restaurację, i metro; na wąskim — restaurację z zapasem na etykietę
          center: wide ? [21.0154, 52.2205] : [21.0151, 52.2212],
          zoom: wide ? 15.6 : 15.2,
          minZoom: 12,
          maxZoom: 18,
          scrollZoom: false, // kółko przewija stronę, nie mapę
          cooperativeGestures: false,
          dragRotate: false,
          pitchWithRotate: false,
          attributionControl: { compact: true },
          fadeDuration: reduce ? 0 : 300,
        })
        m.touchZoomRotate.disableRotation()
        m.addControl(new maplibregl.NavigationControl({ showCompass: false }), 'bottom-right')
        new maplibregl.Marker({
          element: pin('map-pin', `<span class="map-pin-badge"><svg viewBox="0 0 241 315" aria-hidden="true"><path d="${SYGNET}"/></svg></span><span class="map-pin-name">Dyletanci</span>`),
          anchor: 'bottom',
        })
          .setLngLat(RESTAURANT)
          .addTo(m)
        new maplibregl.Marker({ element: pin('map-metro', '<span>M</span>'), anchor: 'center' }).setLngLat(METRO).addTo(m)
        m.on('load', () => {
          if (cancelled) return
          // podpis OSM zostaje, ale zwinięty do ikonki „i”
          node.querySelector('.maplibregl-ctrl-attrib')?.classList.remove('maplibregl-compact-show')
          setState('ready')
        })
        map = m
      } catch {
        if (!cancelled) setState('failed')
      }
    }

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          io.disconnect()
          start()
        }
      },
      { rootMargin: '400px' },
    )
    io.observe(node)
    return () => {
      cancelled = true
      io.disconnect()
      map?.remove()
    }
  }, [])

  return (
    <div className={`mapcard is-${state}`}>
      <div ref={box} className="mapcard-map" role="region" aria-label={t.mapLabel[l]} />
      <div className="mapcard-info">
        <p className="no">{t.label[l]}</p>
        <p className="mapcard-addr">
          {settings.street}
          <br />
          {settings.city}
        </p>
        <ul className="mapcard-ways">
          <li>
            <span className="mapcard-ico mapcard-ico-m" aria-hidden="true">
              M
            </span>
            <span>
              <strong>{t.metroH[l]}</strong>
              {t.metro[l]}
            </span>
          </li>
          <li>
            <span className="mapcard-ico" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M7 3h10a3 3 0 0 1 3 3v9a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3Zm-3 8h16M8 21l2-3m6 3-2-3M8 15h.01M16 15h.01" />
              </svg>
            </span>
            <span>
              <strong>{t.tramH[l]}</strong>
              {t.tram[l]}
            </span>
          </li>
          <li>
            <span className="mapcard-ico" aria-hidden="true">
              P
            </span>
            <span>
              <strong>{t.carH[l]}</strong>
              {t.car[l]}
            </span>
          </li>
        </ul>
        <div className="row">
          <a className="btn btn-gold" href={googleRoute} target="_blank" rel="noopener">
            {t.route[l]}
          </a>
          <a className="btn btn-line" href={appleRoute} target="_blank" rel="noopener">
            {t.apple[l]}
          </a>
        </div>
      </div>
    </div>
  )
}
