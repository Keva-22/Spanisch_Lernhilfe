import type { BookUnit } from '../types.ts'

const unit: BookUnit = {
  id: 'a2p-p2',
  book: 'a2p',
  label: '¡Preparémonos! 2',
  short: 'P2',
  order: 6.5,
  title: 'Repaso de las Unidades 4–6',
  color: '#94a4b0',
  themes: ['Wiederholung Unidad 4–6', 'Aufgaben im SRDP-Format: Lesen, Hören, Sprachverwendung, Schreiben, Sprechen', 'Textsorte E-Mail (formell und informell)'],
  goals: [
    'die Inhalte der Unidades 4–6 anwenden',
    'Aufgaben im Format der SRDP lösen (Lesen, Hören, Sprachverwendung im Kontext)',
    'eine formelle und eine informelle E-Mail schreiben',
    'monologisch und dialogisch sprechen (Prüfungsformat)',
  ],
  grammar: [
    { label: 'Wiederholung Unidad 4–5: Imperfecto und Indefinido', units: ['imperfect', 'past-tenses-contrast', 'mistake-ir-venir-llevar-traer'] },
    { label: 'Wiederholung Unidad 6: Imperativ und Subjuntivo', units: ['imperative-affirmative', 'imperative-negative', 'subjunctive-present'] },
    { label: 'Wiederholung: Verbalperiphrasen, *doler*', units: ['verb-periphrases', 'gustar'] },
  ],
  pages: 'S. 186',
  words: [
    { es: 'la Semana Santa', de: 'die Karwoche', part: 'L' },
    { es: 'el villancico', de: 'das Weihnachtslied', part: 'L' },
    { es: 'encima (adv.)', de: 'darüber hinaus', part: 'L' },
    { es: 'la modernidad', de: 'die Modernität', part: 'L' },
    { es: 'el evento', de: 'das Ereignis', part: 'L' },
    { es: 'transformarse en', de: 'sich verwandeln in', part: 'L' },
    { es: 'por excelencia (adv.)', de: 'schlechthin', part: 'L' },
    { es: 'fallero/-a (adj.)', de: 'die Fallas betreffend', part: 'L', passive: true },
    { es: 'inservible (adj.)', de: 'unbrauchbar', part: 'L' },
    { es: 'el patrón / la patrona', de: 'der/die Schutzheilige', part: 'L' },
    { es: 'el motivo', de: 'der Grund', part: 'L' },
    { es: 'coincidir con', de: 'zusammenfallen', part: 'L' },
    { es: 'la festividad', de: 'die Feierlichkeit', part: 'L' },
    { es: 'evolucionar', de: 'sich weiterentwickeln', part: 'L' },
    { es: 'irónico/-a (adj.)', de: 'ironisch', part: 'L' },
    { es: 'la escena', de: 'die Szene', part: 'L' },
    { es: 'reproducir', de: 'wiedergeben', part: 'L', passive: true },
    { es: 'el hecho', de: 'die Tatsache', part: 'L' },
    { es: 'censurable (adj.)', de: 'tadelnswert', part: 'L', passive: true },
    { es: 'el poder (político)', de: 'die (politische) Macht', part: 'L' },
  ],
}

export default unit
