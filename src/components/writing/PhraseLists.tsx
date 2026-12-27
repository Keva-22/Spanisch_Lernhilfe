import type { TextType } from '../../content/types.ts'
import Phrases from './Phrases.tsx'

/** weitere Redemittel der Textsorte (Konnektoren, Subjuntivo-Auslöser …) */
export default function PhraseLists({ t }: { t: TextType }) {
  if (t.phrases.length === 0) return null
  return (
    <div className="sec">
      <h2>Redemittel</h2>
      <p className="lead">Antippen kopiert den spanischen Text.</p>
      <div className="cols">
        {t.phrases.map((g) => (
          <div key={g.title} className="tcard">
            <h3>{g.title}</h3>
            <Phrases items={g.items} />
          </div>
        ))}
      </div>
    </div>
  )
}
