import { Link } from 'react-router-dom'
import { getBookUnit } from '../content/index.ts'
import { getBook } from '../content/meta.ts'
import { daysUntil, longDate } from '../lib/plan.ts'
import { useProgress } from '../lib/progress.ts'

/** Stoff der Schularbeit kurz: „B1 U1–U3" */
function examLabel(units: string[]) {
  const list = units.map((id) => getBookUnit(id)).filter((u) => !!u)
  if (list.length === 0) return ''
  const byBook = new Map<string, string[]>()
  for (const u of list) byBook.set(u.book, [...(byBook.get(u.book) ?? []), u.short])
  return [...byBook].map(([book, shorts]) => `${getBook(book)?.short} ${shorts.join(', ')}`).join(' · ')
}

/** Tage bis zur Schularbeit (Datum im Plan-Tab) */
export default function Countdown() {
  const { exam } = useProgress()
  if (!exam) {
    return (
      <Link to="/plan" className="count count-empty no-print">
        Schularbeit eintragen
      </Link>
    )
  }
  const n = daysUntil(exam.date)
  const label =
    n > 1
      ? 'Tage bis zur Schularbeit'
      : n === 1
        ? 'Tag bis zur Schularbeit'
        : n === 0
          ? 'ist die Schularbeit – ¡suerte!'
          : 'Schularbeit geschafft'
  const units = examLabel(exam.units)
  return (
    <Link to="/plan" className="count" aria-live="polite">
      <b className={n > 0 ? undefined : 'said'}>{n > 0 ? n : n === 0 ? 'Heute' : '✓'}</b>
      <span>
        {label}
        <small>{units ? `${longDate(exam.date)}: ${units}` : longDate(exam.date)}</small>
      </span>
    </Link>
  )
}
