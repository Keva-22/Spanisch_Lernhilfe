import { useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import UnitChips from '../components/UnitChips.tsx'
import VocabList from '../components/vocab/VocabList.tsx'
import VocabSide from '../components/vocab/VocabSide.tsx'
import VocabTrainer from '../components/vocab/VocabTrainer.tsx'
import { partLabels } from '../content/meta.ts'
import type { WordPart } from '../content/types.ts'
import { useProgress } from '../lib/progress.ts'
import { currentUnit, selectUnit, setSettings, useSettings, type VocabMode } from '../lib/settings.ts'
import { applyUnitParam, selectedItems, shelfItems, unitOptions } from '../lib/shelf.ts'
import { ownItems } from '../lib/vocab.ts'

const MODES: { id: VocabMode; label: string; short: string }[] = [
  { id: 'card', label: 'Karteikarten', short: 'Karten' },
  { id: 'mc', label: 'Quiz', short: 'Quiz' },
  { id: 'type', label: 'Tippen', short: 'Tippen' },
  { id: 'list', label: 'Liste zum Abdecken', short: 'Liste' },
]

export default function VocabPage() {
  const settings = useSettings()
  const progress = useProgress()
  const [params, setParams] = useSearchParams()

  useEffect(() => {
    if (applyUnitParam(params)) setParams({}, { replace: true })
  }, [params, setParams])

  const exam = progress.exam?.units ?? []
  const options = unitOptions(settings.shelf, true, exam)
  const chosen = currentUnit(settings)
  const unit = options.some((o) => o.id === chosen) ? chosen : 'all'
  const items = selectedItems(settings.shelf, unit, progress.own, exam)
  const parts = (Object.keys(partLabels) as WordPart[]).filter((p) => items.some((w) => w.part === p))
  const pool = items.filter(
    (w) => (!settings.part || !w.part || w.part === settings.part) && (!settings.noPassive || !w.passive),
  )
  const sideItems = [...shelfItems(settings.shelf), ...ownItems(progress.own)]
  const key = [settings.shelf, unit, settings.part, settings.noPassive, settings.open, pool.length].join('|')

  return (
    <section className="vocab-tab">
      <h2 className="sr-only">Vokabeln</h2>
      <div className="filters no-print">
        <UnitChips
          label="Unidad wählen"
          options={options}
          value={unit}
          onChange={(id) => selectUnit(settings.shelf, id)}
        />
        {parts.length > 1 && (
          <select
            value={settings.part}
            onChange={(e) => setSettings({ part: e.target.value as '' | WordPart })}
            aria-label="Teil der Vokabelliste"
          >
            <option value="">Alle Teile</option>
            {parts.map((p) => (
              <option key={p} value={p}>
                {partLabels[p]}
              </option>
            ))}
          </select>
        )}
        <button
          type="button"
          className="chip"
          aria-pressed={settings.dir === 'de'}
          onClick={() => setSettings({ dir: settings.dir === 'es' ? 'de' : 'es' })}
        >
          <span className="lg">{settings.dir === 'es' ? 'Español → Deutsch' : 'Deutsch → Español'}</span>
          <span className="sm">{settings.dir === 'es' ? 'ES → DE' : 'DE → ES'}</span>
        </button>
        <label className="chk">
          <input type="checkbox" checked={settings.open} onChange={(e) => setSettings({ open: e.target.checked })} /> nur
          offene Wörter
        </label>
        {items.some((w) => w.passive) && (
          <label className="chk">
            <input
              type="checkbox"
              checked={settings.noPassive}
              onChange={(e) => setSettings({ noPassive: e.target.checked })}
            />{' '}
            ohne passive
          </label>
        )}
      </div>
      <div className="modes no-print" role="group" aria-label="Lernmodus">
        {MODES.map((m) => (
          <button
            key={m.id}
            type="button"
            className="chip"
            aria-pressed={settings.mode === m.id}
            onClick={() => setSettings(m.id === 'type' && settings.mode !== 'type' ? { mode: m.id, dir: 'de' } : { mode: m.id })}
          >
            <span className="lg">{m.label}</span>
            <span className="sm">{m.short}</span>
          </button>
        ))}
      </div>
      <div className="vgrid">
        <div className="stage" aria-live="polite">
          {settings.mode === 'list' ? (
            <VocabList key={key} pool={pool} />
          ) : (
            <VocabTrainer
              key={key}
              pool={pool}
              mode={settings.mode}
              dir={settings.dir}
              open={settings.open}
              onShowAll={() => setSettings({ open: false })}
            />
          )}
        </div>
        <VocabSide units={options} items={sideItems} onSelect={(id) => selectUnit(settings.shelf, id)} />
      </div>
    </section>
  )
}
