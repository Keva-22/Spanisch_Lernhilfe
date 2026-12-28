import { useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import UnitChips from '../components/UnitChips.tsx'
import VocabList from '../components/vocab/VocabList.tsx'
import { KnownBox, OwnWords } from '../components/vocab/VocabSide.tsx'
import VocabTrainer from '../components/vocab/VocabTrainer.tsx'
import { partLabels } from '../content/meta.ts'
import type { WordPart } from '../content/types.ts'
import { useMedia, WIDE } from '../lib/media.ts'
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
  const wide = useMedia(WIDE)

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

  const cards = settings.mode !== 'list'
  const passive = items.some((w) => w.passive)
  const part = parts.length > 1 && settings.part ? partLabels[settings.part] : ''
  // Kurzfassung der eingeklappten Auswahl; Richtung und „nur offene“ gelten nicht für die Liste
  const chosenText = [
    cards && (settings.dir === 'es' ? 'Español → Deutsch' : 'Deutsch → Español'),
    part || (!cards && 'alle Teile'),
    cards && settings.open && 'nur offene',
    settings.noPassive && passive && 'ohne passive',
  ]
    .filter(Boolean)
    .join(', ')

  const choices = (cards || parts.length > 1 || passive) && (
    <>
      {cards && (
        <div className="segmented" role="group" aria-label="Richtung">
          <button type="button" aria-pressed={settings.dir === 'es'} onClick={() => setSettings({ dir: 'es' })}>
            Español → Deutsch
          </button>
          <button type="button" aria-pressed={settings.dir === 'de'} onClick={() => setSettings({ dir: 'de' })}>
            Deutsch → Español
          </button>
        </div>
      )}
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
      {cards && (
        <label className="chk">
          <input type="checkbox" checked={settings.open} onChange={(e) => setSettings({ open: e.target.checked })} />
          nur offene Wörter
        </label>
      )}
      {passive && (
        <label className="chk">
          <input
            type="checkbox"
            checked={settings.noPassive}
            onChange={(e) => setSettings({ noPassive: e.target.checked })}
          />
          ohne passive
        </label>
      )}
    </>
  )
  // am großen Monitor steht die Auswahl offen links neben der Karte
  const filters = choices && !wide && (
    <details className="filters no-print">
      <summary>Auswahl: {chosenText}</summary>
      {choices}
    </details>
  )

  return (
    <section className="vocab-tab">
      <h2 className="sr-only">Vokabeln</h2>
      <div className="segmented modes no-print" role="group" aria-label="Lernmodus">
        {MODES.map((m) => (
          <button
            key={m.id}
            type="button"
            aria-pressed={settings.mode === m.id}
            onClick={() => setSettings(m.id === 'type' && settings.mode !== 'type' ? { mode: m.id, dir: 'de' } : { mode: m.id })}
          >
            <span className="lg">{m.label}</span>
            <span className="sm">{m.short}</span>
          </button>
        ))}
      </div>
      <div className="vgrid">
        {wide && (
          <aside className="side no-print" aria-label="Auswahl">
            {choices && (
              <div className="box options">
                <h3>Auswahl</h3>
                {choices}
              </div>
            )}
            <OwnWords open />
          </aside>
        )}
        <div>
          <UnitChips
            label="Unidad wählen"
            options={options}
            value={unit}
            onChange={(id) => selectUnit(settings.shelf, id)}
          />
          {!cards && filters}
          <div aria-live="polite">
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
          {cards && filters}
        </div>
        <aside className="side no-print">
          <KnownBox units={options} items={sideItems} onSelect={(id) => selectUnit(settings.shelf, id)} />
          {!wide && <OwnWords open={false} />}
        </aside>
      </div>
    </section>
  )
}
