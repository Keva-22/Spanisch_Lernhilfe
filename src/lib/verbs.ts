import { getVerb, type Verb } from '../content/verbs.ts'

export const PERSONS = ['yo', 'tú', 'él/ella/usted', 'nosotros/-as', 'vosotros/-as', 'ellos/ellas/ustedes'] as const

export type TenseId =
  | 'present'
  | 'perfect'
  | 'preterite'
  | 'imperfect'
  | 'pluperfect'
  | 'future'
  | 'conditional'
  | 'subjunctive'

/** Zeiten der Verbtabellen und des Verb-Drills, mit zugehöriger Einheit */
export const verbTenses: { id: TenseId; name: string; unit: string }[] = [
  { id: 'present', name: 'Presente', unit: 'present-regular' },
  { id: 'perfect', name: 'Pretérito perfecto', unit: 'present-perfect' },
  { id: 'preterite', name: 'Pretérito indefinido', unit: 'preterite' },
  { id: 'imperfect', name: 'Pretérito imperfecto', unit: 'imperfect' },
  { id: 'pluperfect', name: 'Pluscuamperfecto', unit: 'pluperfect' },
  { id: 'future', name: 'Futuro simple', unit: 'future' },
  { id: 'conditional', name: 'Condicional', unit: 'conditional' },
  { id: 'subjunctive', name: 'Presente de subjuntivo', unit: 'subjunctive-present' },
]

const haber = getVerb('haber')!

/** Alle sechs Formen einer Zeit; Perfecto/Pluscuamperfecto = haber + Partizip */
export function conjugate(verb: Verb, tense: TenseId): string[] {
  switch (tense) {
    case 'perfect':
      return haber.present.map((h) => `${h} ${verb.participle}`)
    case 'pluperfect':
      return haber.imperfect.map((h) => `${h} ${verb.participle}`)
    default:
      return verb[tense]
  }
}

export const IMP_PERSONS = ['tú', 'usted', 'nosotros/-as', 'vosotros/-as', 'ustedes'] as const

/** Imperativ für 5 Personen: tú/vosotros aus den Daten, der Rest (und alle verneinten Formen) aus dem Subjuntivo */
export function imperativeForms(verb: Verb): { affirmative: string[]; negative: string[] } | null {
  if (!verb.imperative) return null
  const s = verb.subjunctive
  return {
    affirmative: [verb.imperative.tu, s[2], verb.inf === 'ir' ? 'vamos' : s[3], verb.imperative.vosotros, s[5]],
    negative: [s[1], s[2], s[3], s[4], s[5]].map((f) => `no ${f}`),
  }
}

export function imperativeRows(verb: Verb): { person: string; affirmative: string; negative: string }[] | null {
  const forms = imperativeForms(verb)
  if (!forms) return null
  return IMP_PERSONS.map((person, i) => ({ person, affirmative: forms.affirmative[i], negative: forms.negative[i] }))
}

/** Zeiten im Konjugations-Trainer (Imperativ: 5 Personen) */
export type TrainerTense = TenseId | 'imp_afirm' | 'imp_neg'

export const trainerTenses: { id: TrainerTense; name: string; unit: string }[] = [
  ...verbTenses.map((t) => {
    const name = t.name.replace('Pretérito ', '')
    return { id: t.id, name: name.charAt(0).toUpperCase() + name.slice(1), unit: t.unit }
  }),
  { id: 'imp_afirm', name: 'Imperativ bejaht', unit: 'imperative-affirmative' },
  { id: 'imp_neg', name: 'Imperativ verneint', unit: 'imperative-negative' },
]

/** weitere richtige Formen im Trainer */
const ALTERNATIVES: Record<string, string[]> = { 'ir|imp_afirm|2': ['vayamos'] }

export function trainerForms(verb: Verb, tense: TrainerTense): { persons: readonly string[]; forms: string[] } | null {
  if (tense === 'imp_afirm' || tense === 'imp_neg') {
    const f = imperativeForms(verb)
    return f ? { persons: IMP_PERSONS, forms: tense === 'imp_afirm' ? f.affirmative : f.negative } : null
  }
  return { persons: PERSONS, forms: conjugate(verb, tense) }
}

/** richtige Antworten für eine Person (verneinter Imperativ auch ohne „no") */
export function trainerAnswers(verb: Verb, tense: TrainerTense, person: number): string[] {
  const t = trainerForms(verb, tense)
  if (!t) return []
  const answers = [t.forms[person], ...(ALTERNATIVES[`${verb.inf}|${tense}|${person}`] ?? [])]
  return tense === 'imp_neg' ? [...answers, ...answers.map((a) => a.replace(/^no /, ''))] : answers
}
