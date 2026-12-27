import { useEffect } from 'react'
import { Link, useLocation, useSearchParams } from 'react-router-dom'
import { bookUnits, getBookUnit, textTypes } from '../content/index.ts'
import { getBook } from '../content/meta.ts'
import type { BookUnit } from '../content/types.ts'
import UnitChips from '../components/UnitChips.tsx'
import ExtraWord from '../components/writing/ExtraWord.tsx'
import ModelTexts from '../components/writing/ModelTexts.tsx'
import PhraseLists from '../components/writing/PhraseLists.tsx'
import TextSheet from '../components/writing/TextSheet.tsx'
import ThemeCards from '../components/writing/ThemeCards.tsx'
import WritingTrainer from '../components/writing/WritingTrainer.tsx'
import { currentUnit, selectUnit, setSettings, useSettings, type Settings } from '../lib/settings.ts'
import { applyUnitParam } from '../lib/shelf.ts'

/** Unidades mit Inhalt für einen Bereich: zuerst die des aktuellen Bands, sonst alle */
function candidates(settings: Settings, has: (u: BookUnit) => boolean) {
  const inShelf = bookUnits.filter((u) => u.book === settings.shelf && has(u))
  return inShelf.length ? inShelf : bookUnits.filter(has)
}

function UnitPicker({ list, value, label }: { list: BookUnit[]; value: BookUnit; label: string }) {
  const mixed = new Set(list.map((u) => u.book)).size > 1
  const book = (u: BookUnit) => (mixed ? `${getBook(u.book)?.short} ` : '')
  return (
    <>
      <UnitChips
        label={label}
        options={list.map((u) => ({ id: u.id, label: `${u.label} ${u.title}`, short: book(u) + u.short, color: u.color }))}
        value={value.id}
        onChange={(id) => {
          const u = getBookUnit(id)
          if (u) selectUnit(u.book, id)
        }}
      />
      <p className="picked">
        {book(value)}
        {value.label}: <span lang="es">{value.title}</span>
      </p>
    </>
  )
}

export default function WritingPage() {
  const settings = useSettings()
  const [params, setParams] = useSearchParams()
  const { hash } = useLocation()

  useEffect(() => {
    if (applyUnitParam(params)) setParams({}, { replace: true })
  }, [params, setParams])
  useEffect(() => {
    if (!hash) return
    const id = hash.slice(1)
    requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ block: 'start' }))
  }, [hash])

  const types = [...textTypes].sort((a, b) => a.order - b.order)
  const t = types.find((x) => x.id === settings.textType) ?? types[0]
  const chosen = currentUnit(settings)
  const themeUnits = candidates(settings, (u) => !!u.topics?.length)
  const theme = themeUnits.find((u) => u.id === chosen) ?? themeUnits[0]
  const extraUnits = candidates(settings, (u) => !!u.extraWord)
  const extra = extraUnits.find((u) => u.id === chosen) ?? extraUnits[0]

  return (
    <section className="writing-tab">
      <h2 className="sr-only">Schreiben</h2>
      <div className="seg types" role="group" aria-label="Textsorte wählen">
        {types.map((x) => (
          <button
            key={x.id}
            type="button"
            className="chip"
            aria-pressed={x.id === t.id}
            onClick={() => setSettings({ textType: x.id })}
          >
            {x.title}
          </button>
        ))}
      </div>
      {t && (
        <>
          <TextSheet key={t.id} t={t} />
          <PhraseLists t={t} />
        </>
      )}

      {theme && (
        <div className="sec">
          <h2>Themen-Baukasten</h2>
          <p className="lead">
            Inhalte zu den Kommunikationszielen der Unidad: Argumente, Gründe, Folgen und Lösungen, die du in jeden Text
            einbauen kannst.
          </p>
          <UnitPicker list={themeUnits} value={theme} label="Unidad für Themen" />
          <ThemeCards topics={theme.topics ?? []} />
        </div>
      )}

      {t && <ModelTexts key={t.id} t={t} />}
      {t && <WritingTrainer t={t} />}

      {extra && (
        <div className="sec" id="extra-word">
          <h2>„Wort zu viel“</h2>
          <p className="lead">
            So wie in der Schularbeit (Sprachverwendung): pro Zeile höchstens ein überflüssiges Wort, einige Zeilen sind
            korrekt. Meist ein kleines Wort: Artikel, Präposition, Pronomen, <i lang="es">que, más, muy</i>.{' '}
            <b>Nicht streichen:</b> persönliches <i lang="es">a</i>, <i lang="es">dejar de, empezar a, tener que,
            darse cuenta de, más del 50 %</i>.
          </p>
          <UnitPicker list={extraUnits} value={extra} label="Unidad für „Wort zu viel“" />
          <ExtraWord key={extra.id} unit={extra} />
        </div>
      )}
      <div className="sec">
        <h2>Zum Ausdrucken</h2>
        <p className="lead">Aufbau, alle Redemittel und die Checkliste einer Textsorte auf einer Seite.</p>
        <p className="links">
          {types.map((x) => (
            <Link key={x.id} to={`/writing/${x.id}`}>
              {x.title}
            </Link>
          ))}
        </p>
      </div>
    </section>
  )
}
