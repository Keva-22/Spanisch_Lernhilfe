import type { BookUnit } from '../types.ts'

const unit: BookUnit = {
  id: 'a2p-p1',
  book: 'a2p',
  label: '¡Preparémonos! 1',
  short: 'P1',
  order: 3.5,
  title: 'Repaso de las Unidades 1–3',
  color: '#94a4b0',
  themes: ['Wiederholung Unidad 1–3', 'Aufgaben im SRDP-Format: Lesen, Hören, Sprachverwendung, Schreiben, Sprechen', 'Textsorte Blog'],
  goals: [
    'die Inhalte der Unidades 1–3 anwenden',
    'Aufgaben im Format der SRDP lösen (Lesen, Hören, Sprachverwendung im Kontext)',
    'einen Blogeintrag schreiben',
    'monologisch und dialogisch sprechen (Prüfungsformat)',
  ],
  grammar: [
    { label: 'Wiederholung Unidad 1: Imperativ, Adjektive, Pronomen', units: ['imperative-affirmative', 'adjectives', 'object-pronouns', 'possessives-demonstratives'] },
    { label: 'Wiederholung Unidad 2–3: Vergangenheit', units: ['preterite', 'present-perfect', 'past-tenses-contrast'] },
    { label: 'Wiederholung: Relativpronomen, Wortbildung, Präpositionen', units: ['relative-pronouns', 'word-formation', 'prepositions', 'mistake-time-expressions'] },
  ],
  pages: 'S. 177',
  words: [
    { es: 'el valle', de: 'das Tal', part: 'L' },
    { es: 'el centro industrial', de: 'das Industriezentrum', part: 'L' },
    { es: 'la obra maestra', de: 'das Meisterwerk', part: 'L' },
    { es: 'contemporáneo/-a (adj.)', de: 'zeitgenössisch', part: 'L' },
    { es: 'el vascuence', de: 'Baskisch', part: 'L', accept: ['el vasco', 'el euskera'] },
    { es: 'el letrero', de: 'das Schild', part: 'L' },
    { es: 'el escaparate', de: 'das Schaufenster', part: 'L' },
    { es: 'devolver (o → ue)', de: 'zurückgeben', part: 'L' },
    { es: 'en efectivo (adv.)', de: 'in bar', part: 'L' },
    { es: 'volar (o → ue)', de: 'fliegen', part: 'L' },
    { es: 'la especialidad', de: 'die Spezialität', part: 'L' },
    { es: 'la colina', de: 'der Hügel', part: 'L' },
    { es: 'el prado', de: 'die Weide', part: 'L', passive: true },
    { es: 'la mina', de: 'das Bergwerk/die Mine', part: 'L', passive: true },
    { es: 'la cima', de: 'der Gipfel', part: 'L', passive: true },
    { es: 'el acero', de: 'der Stahl', part: 'L' },
    { es: 'la sede', de: 'der Sitz', part: 'L' },
    { es: 'la pista de esquí', de: 'die Schipiste', part: 'L' },
  ],
}

export default unit
