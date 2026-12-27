import type { TextType } from '../../content/types.ts'
import { copyText } from '../../lib/toast.ts'

/** Redemittel zum Antippen: kopiert den spanischen Text */
export default function Phrases({ items }: { items: TextType['phrases'][number]['items'] }) {
  return (
    <ul className="phrases">
      {items.map((ph) => (
        <li key={ph.es}>
          <button type="button" onClick={() => copyText(ph.es)}>
            <span>
              <span className="es" lang="es">
                {ph.es}
              </span>
              <span className="de">{ph.de}</span>
            </span>
            <i className="icon copy" aria-hidden="true" />
            <span className="sr-only">kopieren</span>
          </button>
        </li>
      ))}
    </ul>
  )
}
