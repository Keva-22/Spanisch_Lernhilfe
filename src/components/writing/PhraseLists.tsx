import type { TextType } from '../../content/types.ts'
import { copyText } from '../../lib/toast.ts'

/** weitere Redemittel der Textsorte (Konnektoren, Subjuntivo-Auslöser …) */
export default function PhraseLists({ t }: { t: TextType }) {
  if (t.phrases.length === 0) return null
  return (
    <div className="sec">
      <h2>Redemittel</h2>
      <div className="cols">
        {t.phrases.map((g) => (
          <div key={g.title} className="tcard">
            <h4>{g.title}</h4>
            <div className="rm">
              {g.items.map((ph) => (
                <button key={ph.es} type="button" onClick={() => copyText(ph.es)}>
                  <span className="pair">
                    <span lang="es">{ph.es}</span>
                    <span className="de">{ph.de}</span>
                  </span>
                  <small>kopieren</small>
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
