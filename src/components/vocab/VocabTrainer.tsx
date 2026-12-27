import { useEffect, useRef, useState, type CSSProperties, type FormEvent } from 'react'
import { normalize } from '../../lib/answer.ts'
import { textOn } from '../../lib/color.ts'
import { insertChar, spanishInputProps } from '../../lib/input.ts'
import { getProgress, markWord } from '../../lib/progress.ts'
import type { VocabMode } from '../../lib/settings.ts'
import { buildDeck, checkVocab, speakable, type VocabItem, type VocabResult } from '../../lib/vocab.ts'
import AccentBar from '../AccentBar.tsx'
import SpeakButton from '../SpeakButton.tsx'
import { useQuizOptions } from './useQuizOptions.ts'

interface Props {
  pool: VocabItem[]
  mode: Exclude<VocabMode, 'list'>
  dir: 'es' | 'de'
  open: boolean
  onShowAll: () => void
}

/** Karteikarten, Quiz und Tippen – Stapel wie in der Vorlage: unsichere Wörter zuerst */
export default function VocabTrainer({ pool, mode, dir, open, onShowAll }: Props) {
  const [deck, setDeck] = useState<VocabItem[]>(() => buildDeck(pool, getProgress().words, open))
  const [flipped, setFlipped] = useState(false)
  const [picked, setPicked] = useState<string | null>(null)
  const [result, setResult] = useState<VocabResult | 'shown' | null>(null)
  const [typed, setTyped] = useState('')
  const [session, setSession] = useState({ ok: 0, n: 0 })
  const inputRef = useRef<HTMLInputElement>(null)
  const cur = deck[0] ?? null

  const front = (w: VocabItem) => (dir === 'es' ? w.es : w.de)
  const back = (w: VocabItem) => (dir === 'es' ? w.de : w.es)
  const options = useQuizOptions(mode === 'mc' ? deck : null, pool, dir)

  function next(rest = deck.slice(1)) {
    setDeck(rest)
    setFlipped(false)
    setPicked(null)
    setResult(null)
    setTyped('')
  }

  /** aktuelle Karte später nochmal (an Position 4 bzw. 5) */
  const later = (at: number) => {
    const rest = deck.slice(1)
    rest.splice(Math.min(at, rest.length), 0, deck[0])
    return rest
  }

  const again = () => {
    if (!cur) return
    markWord(cur.key, 1)
    next(later(4))
  }
  const knew = () => {
    if (!cur) return
    markWord(cur.key, 2)
    next()
  }

  // Tastatur im Karteikarten-Modus: Leertaste umdrehen, ← nochmal, → gewusst
  const keys = useRef({ again, knew, flip: () => setFlipped((f) => !f) })
  useEffect(() => {
    keys.current = { again, knew, flip: () => setFlipped((f) => !f) }
  })
  useEffect(() => {
    if (mode !== 'card') return
    const onKey = (e: KeyboardEvent) => {
      const el = document.activeElement
      if (el && /INPUT|TEXTAREA|SELECT/.test(el.tagName)) return
      if (e.key === ' ' || e.key === 'Enter') {
        // andere Knöpfe, Links und „Auswahl“ behalten ihre Tasten
        if (el?.matches('button:not(.icard), a, summary')) return
        e.preventDefault()
        keys.current.flip()
      } else if (e.key === 'ArrowRight') {
        e.preventDefault()
        keys.current.knew()
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault()
        keys.current.again()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [mode])

  useEffect(() => {
    if (mode === 'type') inputRef.current?.focus()
  }, [mode, cur])

  if (!cur) {
    return (
      <div className="box">
        <h3>{pool.length ? 'Alles gewusst in dieser Auswahl' : 'Noch keine Wörter hier'}</h3>
        <p className="lead">
          {pool.length
            ? 'Stark! Schalte „nur offene Wörter“ aus, um alles zu wiederholen, oder nimm eine andere Unidad.'
            : 'Unter „Eigene Vokabeln aus dem Unterricht“ kannst du Wörter ergänzen.'}
        </p>
        {pool.length > 0 && (
          <button type="button" className="btn dark" onClick={onShowAll}>
            Alles nochmal mischen
          </button>
        )}
      </div>
    )
  }

  const style = { '--uc': cur.color, '--uc-ink': textOn(cur.color) } as CSSProperties
  const same = pool.filter((w) => normalize(front(w)) === normalize(front(cur)))
  const solution = [...new Set(same.map(back))].join('  ·  ')

  const speaker = <SpeakButton text={speakable(cur.es)} label="Spanisch anhören" />
  const tab = (
    <span className="tab">
      <span>{cur.label}</span>
      <span className="num">
        {deck.length}
        <span className="lg"> von {pool.length}</span> übrig
      </span>
    </span>
  )
  const word = (
    <span className="word" lang={dir === 'es' ? 'es' : 'de'} style={{ '--n': front(cur).length } as CSSProperties}>
      {front(cur)}
    </span>
  )
  const passive = cur.passive ? <span className="pas">passiver Wortschatz</span> : null

  if (mode === 'card') {
    return (
      <div>
        <div className="deck">
          <button type="button" className="icard" style={style} onClick={() => setFlipped((f) => !f)} aria-label="Karte umdrehen">
            {tab}
            {word}
            {passive}
            {flipped && (
              <span className="ans flipin" lang={dir === 'es' ? 'de' : 'es'}>
                {back(cur)}
              </span>
            )}
            <span className="hint">
              {flipped ? (
                'Gewusst?'
              ) : (
                <>
                  Tippen<span className="kbd"> oder Leertaste</span> zum Umdrehen
                </>
              )}
            </span>
          </button>
          {speaker}
        </div>
        <div className="acts">
          <button type="button" className="btn" onClick={again}>
            <i className="icon no" aria-hidden="true" /> Nochmal
          </button>
          <button type="button" className="btn" onClick={knew}>
            <i className="icon yes" aria-hidden="true" /> Gewusst
          </button>
        </div>
        <p className="keys kbd">Tastatur: Leertaste umdrehen · ← nochmal · → gewusst</p>
      </div>
    )
  }

  const sessionLine = (
    <p className="keys">
      Sitzung:{' '}
      <span className="num">
        {session.ok} / {session.n}
      </span>{' '}
      richtig
    </p>
  )

  if (mode === 'mc') {
    const choose = (w: VocabItem) => {
      if (picked) return
      const right = w.key === cur.key
      setPicked(w.key)
      setSession((s) => ({ ok: s.ok + (right ? 1 : 0), n: s.n + 1 }))
      markWord(cur.key, right ? 2 : 1)
    }
    const right = picked === cur.key
    return (
      <div>
        <div className="deck">
          <div className="icard short" style={style}>
            {tab}
            {word}
            {passive}
          </div>
          {speaker}
        </div>
        <div className="opts">
          {options.map((w) => (
            <button
              key={w.key}
              type="button"
              className={
                'opt' + (picked && w.key === cur.key ? ' right' : '') + (picked === w.key && !right ? ' wrong' : '')
              }
              lang={dir === 'es' ? 'de' : 'es'}
              onClick={() => choose(w)}
            >
              {back(w)}
            </button>
          ))}
        </div>
        {picked && (
          <div className={right ? 'fb ok verdict' : 'fb bad verdict'}>
            {right ? (
              <p lang="es">¡Correcto!</p>
            ) : (
              <p>
                Leider falsch. Richtig: <span lang={dir === 'es' ? 'de' : 'es'}>{back(cur)}</span>
              </p>
            )}
            <button type="button" className="btn dark" autoFocus onClick={() => next(right ? undefined : later(4))}>
              Weiter
            </button>
          </div>
        )}
        {sessionLine}
      </div>
    )
  }

  // Tippen
  const grade = (input: string | null) => {
    const r = input === null ? 'shown' : checkVocab(input, cur, dir, same)
    setResult(r)
    setSession((s) => ({ ok: s.ok + (r === 'correct' ? 1 : 0), n: s.n + 1 }))
    markWord(cur.key, r === 'correct' ? 2 : 1)
  }
  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (result) {
      next(result === 'correct' ? undefined : later(result === 'wrong' || result === 'shown' ? 4 : 5))
      return
    }
    if (typed.trim()) grade(typed)
  }
  const messages: Record<string, [string, string]> = {
    correct: ['fb ok', '¡Correcto!'],
    accent: ['fb mid', dir === 'es' ? 'Fast – Schreibweise beachten. Richtig:' : 'Fast – Akzent! Richtig:'],
    article: ['fb mid', 'Fast – Artikel fehlt oder falsch. Richtig:'],
    wrong: ['fb bad', 'Leider falsch. Richtig:'],
    shown: ['fb', 'Lösung:'],
  }
  // Farbe und Durchstreichen am Feld selbst
  const look = { correct: 'is-correct', accent: 'is-accent', article: 'is-accent', wrong: 'is-wrong', shown: '' }
  return (
    <div>
      <div className="deck">
        <div className="icard short" style={style}>
          {tab}
          {word}
          {passive}
        </div>
        {speaker}
      </div>
      <form className="typein" onSubmit={submit}>
        <input
          ref={inputRef}
          type="text"
          className={result ? look[result] : undefined}
          value={typed}
          onChange={(e) => setTyped(e.target.value)}
          placeholder={dir === 'es' ? 'Auf Deutsch …' : 'En español, mit Artikel …'}
          aria-label="Antwort"
          readOnly={!!result}
          {...spanishInputProps}
          lang={dir === 'es' ? 'de' : 'es'}
        />
        <button type="submit" className="btn dark">
          {result ? 'Weiter' : 'Prüfen'}
        </button>
      </form>
      {dir === 'de' && !result && <AccentBar onInsert={(ch) => insertChar(inputRef.current, ch, setTyped)} />}
      {result && (
        <div className={messages[result][0]}>
          <p lang={result === 'correct' ? 'es' : undefined}>{messages[result][1]}</p>
          <p lang={dir === 'es' ? 'de' : 'es'}>{solution}</p>
        </div>
      )}
      <div className="row next-row">
        {!result && (
          <button type="button" className="btn small" onClick={() => grade(null)}>
            Lösung zeigen
          </button>
        )}
        {result && result !== 'correct' && result !== 'shown' && (
          <button
            type="button"
            className="btn small"
            onClick={() => {
              markWord(cur.key, 2)
              setSession((s) => ({ ...s, ok: s.ok + 1 }))
              next(deck.slice(1).filter((w) => w.key !== cur.key))
            }}
          >
            War doch richtig
          </button>
        )}
      </div>
      {sessionLine}
    </div>
  )
}
