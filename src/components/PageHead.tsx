import { Doodle, type DoodleName } from './Doodle'

/**
 * Nagłówek podstrony: duży tytuł z małym rysunkiem obok, pod nim lead na całą szerokość (jedna linia na komputerze).
 * Bez numeru sekcji i bez pustych pól — poprawki klienta 2026-12-10.
 */
export function PageHead({ title, lead, doodle }: { title: string; lead?: string; doodle?: DoodleName }) {
  return (
    <header className="phead">
      <div className="wrap phead-in">
        <div className="phead-title">
          <h1>{title}</h1>
        </div>
        {doodle && <Doodle name={doodle} className="phead-doodle" />}
        {lead && <p className="lead">{lead}</p>}
      </div>
    </header>
  )
}
