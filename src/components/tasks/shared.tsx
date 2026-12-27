import type { Task } from '../../content/types.ts'
import { Rich } from '../Rich.tsx'
import type { Status } from './useTaskStatus.ts'

export interface TaskProps<T extends Task> {
  task: T
  /** wird genau einmal aufgerufen, sobald die Aufgabe beantwortet oder aufgelöst ist */
  onDone: (correct: boolean) => void
}

export function TaskActions({
  onCheck,
  canCheck = true,
  onReveal,
}: {
  onCheck?: () => void
  canCheck?: boolean
  onReveal?: () => void
}) {
  return (
    <div className="task-actions no-print">
      {onCheck && (
        <button type="button" className="btn btn-primary" onClick={onCheck} disabled={!canCheck}>
          Prüfen
        </button>
      )}
      {onReveal && (
        <button type="button" className="btn" onClick={onReveal}>
          Lösung zeigen
        </button>
      )}
    </div>
  )
}

/** Aussehen (dieselben Kästen wie im Vokabeltrainer) und Text; das große Zeichen im Rand hängt an diesen Klassen */
const LOOK: Record<Exclude<Status, 'open'>, [className: string, title: string]> = {
  correct: ['fb ok', 'Richtig!'],
  accent: ['fb mid', 'Fast – Akzent!'],
  wrong: ['fb bad', 'Leider falsch.'],
  revealed: ['fb', 'Lösung'],
}

export function Feedback({
  status,
  reason,
  solution,
  title,
}: {
  status: Status
  reason: string
  solution?: string
  title?: string
}) {
  // role="status" steht schon vorher da, sonst lesen Bildschirmleser die Rückmeldung nicht vor
  return (
    <div role="status">
      {status !== 'open' && (
        <div className={LOOK[status][0]}>
          <p>
            {title ?? LOOK[status][1]}
            {status !== 'correct' && solution && (
              <>
                {status === 'revealed' ? ': ' : ' Richtig: '}
                <span lang="es">{solution}</span>
              </>
            )}
          </p>
          <p className="reason">
            <Rich text={reason} />
          </p>
        </div>
      )}
    </div>
  )
}

/** Zeigt „___" im Text als Lücke */
export function WithBlank({ text }: { text: string }) {
  const parts = text.split('___')
  return (
    <>
      {parts.map((part, i) => (
        <span key={i}>
          {i > 0 && <span className="blank">_____</span>}
          <Rich text={part} />
        </span>
      ))}
    </>
  )
}
