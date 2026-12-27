import { Link } from 'react-router-dom'
import { daysUntil, examLabel, longDate } from '../lib/plan.ts'
import { useProgress } from '../lib/progress.ts'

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
