import type { BookUnit } from '../types.ts'

const unit: BookUnit = {
  id: 'b1-u0',
  book: 'b1',
  label: '¡Ya sabemos mucho!',
  short: '0',
  order: 0,
  title: 'Repaso del libro 2',
  color: '#94a4b0',
  themes: ['repaso del libro 2', 'el Caribe', 'Centroamérica'],
  goals: [
    'die Redemittel aus Band 2 wiederholen (Tandemübung)',
    'Länder der Karibik und Zentralamerikas nennen',
    'eine Collage über ein Land gestalten',
  ],
  grammar: [
    { label: 'Wiederholung: Vergangenheitszeiten', units: ['present-perfect', 'preterite', 'imperfect', 'past-tenses-contrast'] },
    { label: 'Wiederholung: Objektpronomen, *gustar* und *doler*', units: ['object-pronouns', 'gustar'] },
    { label: 'Wiederholung: Subjuntivo (Wünsche)', units: ['subjunctive-present', 'subjunctive-wishes-feelings'] },
    { label: 'Wiederholung: *estar* + Gerundio, *soler*', units: ['estar-gerund', 'verb-periphrases'] },
  ],
  pages: 'S. 157',
  words: [
    { es: 'el Caribe', de: 'die Karibik', part: 'L' },
    { es: 'Centroamérica', de: 'Zentralamerika', part: 'L' },
    { es: 'al revés (adv.)', de: 'umgekehrt', part: 'L' },
    { es: 'el colaje', de: 'die Collage', part: 'L' },
  ],
}

export default unit
