import { useEffect } from 'react'
import { Link, useNavigationType, useSearchParams } from 'react-router-dom'
import ConjugationTrainer from '../components/grammar/ConjugationTrainer.tsx'
import Topic from '../components/grammar/Topic.tsx'
import { ThemeGroups, UnitGroups } from '../components/grammar/TopicGroups.tsx'
import VerbTable from '../components/grammar/VerbTable.tsx'
import { getBookUnit } from '../content/index.ts'
import { topicIndex } from '../lib/grammar.ts'
import { currentUnit, setSettings, useSettings, type GrammarView } from '../lib/settings.ts'
import { applyUnitParam, shelfUnits } from '../lib/shelf.ts'

const VIEWS: { id: GrammarView; label: string }[] = [
  { id: 'units', label: 'Unidades' },
  { id: 'themes', label: 'Themen' },
  { id: 'verbs', label: 'Verben' },
]

/** Grammatik-Tab: Übersicht (nach Unidad, nach Thema, Verben) oder – über ?u=<Unidad>&t=<Thema> – ein einzelnes Thema */
export default function GrammarPage() {
  const settings = useSettings()
  const [params, setParams] = useSearchParams()
  const bu = getBookUnit(params.get('u') ?? '')
  const index = bu ? topicIndex(bu, params.get('t') ?? '') : -1
  const back = useNavigationType() === 'POP'

  // Link übernehmen: Band, Unidad und Bereich merken. Nur ein Thema bleibt in der Adresse (Zurück, Neuladen).
  useEffect(() => {
    const view = VIEWS.find((v) => v.id === params.get('v'))
    if (applyUnitParam(params)) setSettings({ grammar: 'units' })
    else if (view) setSettings({ grammar: view.id })
    if (params.toString() && index < 0) setParams({}, { replace: true })
  }, [params, setParams, index])

  // Thema öffnen oder verlassen: oben anfangen. Bei „Zurück“ stellt der Browser die alte Stelle selbst her.
  useEffect(() => {
    if (!back) window.scrollTo(0, 0)
  }, [bu, index, back])

  if (bu && index >= 0)
    return (
      <section className="grammar-tab">
        <Topic key={`${bu.id}-${index}`} bu={bu} index={index} />
      </section>
    )

  // Bei den Wortfeldern gibt es keine Unidades
  const list = shelfUnits(settings.shelf)
  const views = VIEWS.filter((v) => v.id !== 'units' || list.length > 0)
  const view = views.find((v) => v.id === settings.grammar) ?? views[0]
  return (
    <section className="grammar-tab">
      <h2 className="sr-only">Grammatik</h2>
      <div className="segmented modes" role="group" aria-label="Grammatik ordnen">
        {views.map((v) => (
          <button key={v.id} type="button" aria-pressed={v === view} onClick={() => setSettings({ grammar: v.id })}>
            {v.label}
          </button>
        ))}
      </div>
      {view.id === 'units' && <UnitGroups list={list} current={currentUnit(settings)} />}
      {view.id === 'themes' && <ThemeGroups />}
      {view.id === 'verbs' && (
        <>
          <div className="gtop">
            <ConjugationTrainer />
            <VerbTable />
          </div>
          <p className="links">
            <Link to="/tenses">Zeitenübersicht</Link>
            <Link to="/verbs">Alle Verben</Link>
          </p>
        </>
      )}
    </section>
  )
}
