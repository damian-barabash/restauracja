import type { ReactNode } from 'react'
import { Doodle, type DoodleName } from './Doodle'

/** Nagłówek podstrony: numer sekcji jak w księdze znaku, duży tytuł, krótki lead i rysunek. */
export function PageHead({ no, title, lead, doodle, children }: { no?: string; title: string; lead?: string; doodle?: DoodleName; children?: ReactNode }) {
  return (
    <header className="phead">
      <div className="wrap phead-in">
        <div>
          {no && <p className="no">{no}</p>}
          <h1>{title}</h1>
          {lead && <p className="lead">{lead}</p>}
          {children}
        </div>
        {doodle && <Doodle name={doodle} className="phead-doodle" />}
      </div>
    </header>
  )
}
