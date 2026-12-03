import { useEffect, useState } from 'react'
import { DAYS, DAYS_SHORT, ui, type Locale } from '../i18n'
import { settings } from '../content/site'

/** Sąsiednie dni z tymi samymi godzinami łączymy w jeden wiersz (wt.–pt.). */
function groups() {
  const out: { from: number; to: number; ranges: string[][] }[] = []
  settings.hours.forEach((r, i) => {
    const last = out[out.length - 1]
    if (last && JSON.stringify(last.ranges) === JSON.stringify(r)) last.to = i
    else out.push({ from: i, to: i, ranges: r })
  })
  return out
}

export function Hours({ locale, compact }: { locale: Locale; compact?: boolean }) {
  // dzień tygodnia znamy dopiero w przeglądarce (strona jest generowana wcześniej)
  const [today, setToday] = useState(-1)
  useEffect(() => setToday((new Date().getDay() + 6) % 7), [])
  const rows = compact ? groups() : settings.hours.map((r, i) => ({ from: i, to: i, ranges: r }))
  const short = (i: number) => DAYS_SHORT[i][locale]
  return (
    <dl className={`hours${compact ? ' hours-compact' : ''}`}>
      {rows.map((g) => {
        const isToday = today >= g.from && today <= g.to
        return (
          <div key={g.from} className={isToday ? 'is-today' : undefined}>
            <dt>
              {compact ? (g.from === g.to ? short(g.from) : `${short(g.from)}–${short(g.to)}`) : DAYS[g.from][locale]}
              {isToday && !compact && <span className="hours-today">{ui.today[locale]}</span>}
            </dt>
            <dd>
              {/* każdy przedział to osobny, nierozrywalny kawałek — gdy brakuje miejsca, drugi schodzi do nowej linii */}
              {g.ranges.length
                ? g.ranges.map((r, i) => (
                    <span key={i}>
                      {r[0]}–{r[1]}
                      {i < g.ranges.length - 1 && ' /'}
                    </span>
                  ))
                : ui.closed[locale]}
            </dd>
          </div>
        )
      })}
    </dl>
  )
}
