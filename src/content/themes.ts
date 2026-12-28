// Grammatik nach Thema (Grammatik-Tab, Bereich „Themen“). Jede Einheit steht in genau einem Thema:
// neue Einheit → ID hier eintragen (der Test prüft das).

export interface Theme {
  id: string
  title: string
  /** kurze spanische Beispiele, damit man das Thema auch ohne Fachbegriff erkennt */
  sample: string
  /** Textmarker-Farbe: hell, dunkel (überall dieselbe, wo das Thema vorkommt) */
  mark: [string, string]
  /** Einheit-IDs in sinnvoller Lernreihenfolge */
  units: string[]
}

export const themes: Theme[] = [
  {
    id: 'present',
    title: 'Gegenwart',
    sample: 'hablo, tengo, estoy comiendo',
    mark: ['#cdf2cd', '#234725'],
    units: ['present-regular', 'present-irregular', 'present-stem-change', 'estar-gerund'],
  },
  {
    id: 'past',
    title: 'Vergangenheit',
    sample: 'he hablado, hablé, hablaba',
    mark: ['#ffd8ae', '#583810'],
    units: ['present-perfect', 'preterite', 'imperfect', 'past-tenses-contrast', 'pluperfect'],
  },
  {
    id: 'future',
    title: 'Zukunft & Condicional',
    sample: 'voy a hablar, hablaré, hablaría',
    mark: ['#c8e8ff', '#18405f'],
    units: ['ir-a-infinitive', 'future', 'conditional'],
  },
  {
    id: 'subjunctive',
    title: 'Subjuntivo',
    sample: 'quiero que hables',
    mark: ['#fdd1e5', '#5f2644'],
    units: [
      'subjunctive-present',
      'subjunctive-wishes-feelings',
      'subjunctive-clauses',
      'subjunctive-vs-indicative',
      'imperfect-subjunctive',
    ],
  },
  {
    id: 'imperative',
    title: 'Imperativo',
    sample: '¡habla!, ¡no hables!',
    mark: ['#e3d7fc', '#453065'],
    units: ['imperative-affirmative', 'imperative-negative'],
  },
  {
    id: 'verbs',
    title: 'Besondere Verben',
    sample: 'me gusta, me levanto, hay',
    mark: ['#c0efee', '#034747'],
    units: ['ser-estar-hay', 'reflexive-verbs', 'gustar', 'verb-periphrases', 'become-verbs', 'passive-impersonal'],
  },
  {
    id: 'nouns',
    title: 'Nomen & Adjektive',
    sample: 'el libro rojo, más alto que',
    mark: ['#fbefa8', '#4e4612'],
    units: [
      'articles-nouns',
      'adjectives',
      'possessives-demonstratives',
      'indefinites',
      'comparison',
      'adverbs',
      'word-formation',
      'numbers-dates',
    ],
  },
  {
    id: 'sentence',
    title: 'Pronomen & Satzbau',
    sample: 'lo veo, por eso, dice que',
    mark: ['#ebe4d8', '#433c30'],
    units: ['object-pronouns', 'relative-pronouns', 'questions-negation', 'prepositions', 'por-para', 'reported-speech'],
  },
  {
    id: 'mistakes',
    title: 'Typische Fehler',
    sample: '¿ser o estar?, el problema',
    mark: ['#ffd0cb', '#642724'],
    units: [
      'mistake-ser-estar',
      'mistake-agreement',
      'mistake-country-nationality',
      'mistake-accents',
      'mistake-personal-a',
      'mistake-irregular-forms',
      'mistake-time-expressions',
      'mistake-ir-venir-llevar-traer',
    ],
  },
]
