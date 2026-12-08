import type { Unit } from '../types.ts'

const unit: Unit = {
  id: 'mistake-personal-a',
  title: 'Personal-„a“: conozco a …',
  subtitle: 'Veo a Ana, aber: veo la tele – das kleine a vor Personen',
  grade: 6,
  area: 'mistakes',
  cefr: 'A2',
  order: 10,
  prerequisites: ['present-irregular'],
  keywords: ['a personal', 'Personal-a', 'conocer a', 'ver a', 'llamar a', 'visitar a', 'querer a', 'tener', 'al', 'Fehler'],

  summary: [
    {
      type: 'table',
      caption: 'falsch → richtig',
      head: ['falsch', 'richtig', 'warum?'],
      rows: [
        ['~~Conozco tu hermano.~~', '*Conozco a tu hermano.*', 'bestimmte Person → *a*'],
        ['~~Llamo mi madre.~~', '*Llamo a mi madre.*', 'Person → *a*'],
        ['~~Veo el profesor.~~', '*Veo al profesor.*', '*a* + *el* = *al*'],
        ['~~No veo nadie.~~', '*No veo a nadie.*', '*nadie, alguien* → *a*'],
        ['~~Veo a la tele.~~', '*Veo la tele.*', 'Sache → kein *a*'],
        ['~~Tengo a dos hermanos.~~', '*Tengo dos hermanos.*', '*tener* → kein *a*'],
      ],
    },
  ],

  explanation: [
    {
      title: 'Warum passiert der Fehler?',
      blocks: [
        {
          type: 'text',
          text: 'Im Deutschen gibt es dafür kein Wort. Im Spanischen steht vor dem direkten Objekt (wen?) ein **a**, wenn es eine **bestimmte Person** ist: *Veo a Ana.* Bei Sachen fehlt es: *Veo la película.*',
        },
        { type: 'text', text: 'Dieses *a* wird nicht übersetzt. Es zeigt nur: Hier kommt eine Person als Objekt – *Conozco a Pablo.* = „Ich kenne Pablo.“' },
      ],
    },
    {
      title: 'Entscheidungs-Checkliste',
      blocks: [
        {
          type: 'checklist',
          items: [
            'Ist es ein **direktes Objekt** (wen? was?)? Nein → kein Personal-*a* (*Voy a Madrid* ist ein Richtungs-*a*).',
            'Ist es eine **Person**? Nein → kein *a*: *Veo la tele. Espero el autobús.*',
            'Ist es eine **bestimmte** Person (Name, *mi/tu …*, *el/la …*, *alguien, nadie*)? Ja → **a**: *Busco a mi hermana.*',
            'Steht *tener* oder *hay*? → **kein** *a*: *Tengo un hermano. Hay un chico en la puerta.*',
            'Folgt *el*? → **al**: *Veo al profesor.*',
          ],
        },
      ],
    },
    {
      title: 'Mit a – ohne a',
      blocks: [
        {
          type: 'table',
          head: ['mit a', 'ohne a'],
          rows: [
            ['*Veo a Lucía.* (Person)', '*Veo la tele.* (Sache)'],
            ['*Busco a mi profesor.* (ein bestimmter)', '*Busco un profesor particular.* (irgendeiner)'],
            ['*Quiero a mi familia.* (lieben)', '*Quiero un perro.* (wollen)'],
            ['*Visito a mis abuelos.* (Personen)', '*Visito Barcelona.* (Ort)'],
            ['*No conozco a nadie.*', '*Tengo dos hermanos.* (*tener*)'],
            ['*Espero a mi amiga.*', '*Espero el autobús.*'],
          ],
        },
        {
          type: 'text',
          text: 'Häufige Verben mit Personal-*a*: *ver, conocer, llamar, buscar, esperar, invitar, visitar, ayudar, saludar, querer* (lieben).',
        },
        { type: 'warning', text: '*querer a* + Person = lieben · *querer* + Sache = wollen: *Quiero a mi abuela.* ≠ *Quiero una bici.*' },
      ],
    },
    {
      title: 'Merkhilfe',
      blocks: [
        { type: 'tip', text: '**Person als Objekt → a:** *Veo a Ana* – aber *Veo el partido*.' },
        { type: 'tip', text: '**tener und hay nie mit a:** *Tengo un hermano. Hay dos chicas.*' },
        { type: 'tip', text: '**a + el = al:** *Llamo al médico.*' },
      ],
    },
  ],

  examples: [
    { es: '¿Conoces a mi hermano?', de: 'Kennst du meinen Bruder?' },
    { es: 'Esta tarde visito a mis abuelos.', de: 'Heute Nachmittag besuche ich meine Großeltern.' },
    { es: 'Busco al profesor de Educación Física.', de: 'Ich suche den Turnlehrer.' },
    { es: 'No veo a nadie en el patio.', de: 'Ich sehe niemanden im Hof.' },
    { es: 'Tengo dos hermanas y un perro.', de: 'Ich habe zwei Schwestern und einen Hund.' },
    { es: 'Quiero mucho a mi abuela.', de: 'Ich habe meine Oma sehr lieb.' },
    { es: 'Llamo a Lucía después de clase.', de: 'Ich rufe Lucía nach dem Unterricht an.' },
    { es: 'Espero el autobús con mis amigos.', de: 'Ich warte mit meinen Freunden auf den Bus.' },
  ],

  exercises: [
    // ---------- leicht ----------
    {
      id: 'mistake-personal-a-e1',
      level: 'easy',
      instruction: 'Welcher Satz ist richtig? Die Bedeutung steht oben.',
      tasks: [
        {
          type: 'choice',
          prompt: 'Ich kenne deinen Bruder.',
          options: ['Conozco a tu hermano.', 'Conozco tu hermano.', 'Conozco al tu hermano.'],
          answer: 'Conozco a tu hermano.',
          reason: 'bestimmte Person als Objekt → **a**.',
        },
        {
          type: 'choice',
          prompt: 'Ich sehe fern.',
          options: ['Veo la tele.', 'Veo a la tele.', 'Veo al tele.'],
          answer: 'Veo la tele.',
          reason: 'Sache → **kein** *a*.',
        },
        {
          type: 'choice',
          prompt: 'Ich habe zwei Brüder.',
          options: ['Tengo dos hermanos.', 'Tengo a dos hermanos.', 'Tengo al dos hermanos.'],
          answer: 'Tengo dos hermanos.',
          reason: '*tener* → **kein** *a*.',
        },
        {
          type: 'choice',
          prompt: 'Ich rufe meine Mutter an.',
          options: ['Llamo a mi madre.', 'Llamo mi madre.', 'Llamo de mi madre.'],
          answer: 'Llamo a mi madre.',
          reason: 'Person als Objekt → **a**.',
        },
        {
          type: 'choice',
          prompt: 'Ich sehe den Lehrer.',
          options: ['Veo al profesor.', 'Veo el profesor.', 'Veo a el profesor.'],
          answer: 'Veo al profesor.',
          reason: 'Person → *a*; *a* + *el* → **al**.',
        },
        {
          type: 'choice',
          prompt: 'Ich besuche meine Großeltern.',
          options: ['Visito a mis abuelos.', 'Visito mis abuelos.', 'Visito de mis abuelos.'],
          answer: 'Visito a mis abuelos.',
          reason: 'Personen als Objekt → **a**.',
        },
        {
          type: 'choice',
          prompt: 'Ich liebe meine Familie.',
          options: ['Quiero a mi familia.', 'Quiero mi familia.', 'Quiero de mi familia.'],
          answer: 'Quiero a mi familia.',
          reason: '*querer a* + Person = lieben.',
        },
        {
          type: 'choice',
          prompt: 'Ich sehe niemanden.',
          options: ['No veo a nadie.', 'No veo nadie.', 'Veo a nadie.'],
          answer: 'No veo a nadie.',
          reason: '*nadie* als Objekt → **a**; *no* vor dem Verb.',
        },
        {
          type: 'choice',
          prompt: 'Ich möchte einen Hund.',
          options: ['Quiero un perro.', 'Quiero a un perro.', 'Quiero al perro.'],
          answer: 'Quiero un perro.',
          reason: '*querer* = wollen + irgendein Hund → **kein** *a*.',
        },
      ],
    },
    {
      id: 'mistake-personal-a-e2',
      level: 'easy',
      instruction: '*a*, *al* oder kein *a*? Wähle.',
      tasks: [
        { type: 'choice', prompt: 'Esta tarde visito ___ mis abuelos.', options: ['a', 'al', 'kein a'], answer: 'a', reason: 'Personen → **a**.' },
        { type: 'choice', prompt: 'Busco ___ profesor de Matemáticas.', options: ['al', 'a', 'kein a'], answer: 'al', reason: 'Person + *el* → **al**.' },
        { type: 'choice', prompt: 'Tengo ___ tres primos.', options: ['kein a', 'a', 'al'], answer: 'kein a', reason: '*tener* → kein *a*.' },
        { type: 'choice', prompt: 'Hay ___ un chico nuevo en clase.', options: ['kein a', 'a', 'al'], answer: 'kein a', reason: '*hay* → kein *a*.' },
        { type: 'choice', prompt: 'Ayudo ___ mi madre en la cocina.', options: ['a', 'al', 'kein a'], answer: 'a', reason: 'Person → **a**.' },
        { type: 'choice', prompt: 'Espero ___ mi amiga delante del cine.', options: ['a', 'al', 'kein a'], answer: 'a', reason: 'Person → **a**.' },
        { type: 'choice', prompt: 'Escucho ___ música.', options: ['kein a', 'a', 'al'], answer: 'kein a', reason: 'Sache → kein *a*.' },
        { type: 'choice', prompt: 'Invito ___ todos mis amigos a mi fiesta.', options: ['a', 'al', 'kein a'], answer: 'a', reason: 'Personen → **a**.' },
        { type: 'choice', prompt: 'Saludo ___ director.', options: ['al', 'a', 'kein a'], answer: 'al', reason: 'Person + *el* → **al**.' },
        { type: 'choice', prompt: 'Leo ___ el periódico.', options: ['kein a', 'a', 'al'], answer: 'kein a', reason: 'Sache → kein *a*.' },
      ],
    },

    // ---------- mittel ----------
    {
      id: 'mistake-personal-a-m1',
      level: 'medium',
      instruction: 'In jedem Satz fehlt ein *a* oder es ist eines zu viel. Korrigiere den Satz.',
      tasks: [
        { type: 'fix', wrong: 'Conozco tu hermana.', answers: ['Conozco a tu hermana.'], reason: 'bestimmte Person → **a**.' },
        { type: 'fix', wrong: 'Tengo a tres primos en Madrid.', answers: ['Tengo tres primos en Madrid.'], reason: '*tener* → **kein** *a*.' },
        { type: 'fix', wrong: 'Veo el profesor en el pasillo.', answers: ['Veo al profesor en el pasillo.'], reason: 'Person + *el* → **al**.' },
        { type: 'fix', wrong: 'Llamo mi abuela los domingos.', answers: ['Llamo a mi abuela los domingos.'], reason: 'Person → **a**.' },
        { type: 'fix', wrong: 'Veo a la tele por la noche.', answers: ['Veo la tele por la noche.'], reason: 'Sache → **kein** *a*.' },
        { type: 'fix', wrong: 'No conozco nadie aquí.', answers: ['No conozco a nadie aquí.'], reason: '*nadie* als Objekt → **a**.' },
        { type: 'fix', wrong: 'Esta tarde visito mis primos.', answers: ['Esta tarde visito a mis primos.'], reason: 'Personen → **a**.' },
        { type: 'fix', wrong: 'Ayudo mi padre en el jardín.', answers: ['Ayudo a mi padre en el jardín.'], reason: 'Person → **a**.' },
        { type: 'fix', wrong: 'Hay a muchos alumnos en el patio.', answers: ['Hay muchos alumnos en el patio.'], reason: '*hay* → **kein** *a*.' },
        { type: 'fix', wrong: '¿Invitas Pablo a tu fiesta?', answers: ['¿Invitas a Pablo a tu fiesta?'], reason: 'Person → **a** Pablo.' },
      ],
    },
    {
      id: 'mistake-personal-a-m2',
      level: 'medium',
      instruction: 'Übersetze ins Spanische. Denk an das Personal-*a*.',
      tasks: [
        { type: 'translate', de: 'Ich kenne Lucía.', answers: ['Conozco a Lucía.'], reason: 'Person → **a** Lucía.' },
        { type: 'translate', de: 'Ich sehe den Film.', answers: ['Veo la película.'], reason: 'Sache → kein *a*.' },
        { type: 'translate', de: 'Ich rufe den Arzt an.', answers: ['Llamo al médico.'], reason: 'Person + *el* → **al** médico.' },
        { type: 'translate', de: 'Ich habe einen Bruder.', answers: ['Tengo un hermano.'], reason: '*tener* → kein *a*.' },
        { type: 'translate', de: 'Wir besuchen unsere Großeltern.', answers: ['Visitamos a nuestros abuelos.'], reason: 'Personen → **a**.' },
        { type: 'translate', de: 'Ich warte auf meine Freundin.', answers: ['Espero a mi amiga.', 'Espero a mi novia.'], reason: 'Person → **a** (*esperar a alguien*).' },
        { type: 'translate', de: 'Ich liebe meine Eltern.', answers: ['Quiero a mis padres.'], reason: '*querer a* + Person = lieben.' },
        { type: 'translate', de: 'Siehst du jemanden?', answers: ['¿Ves a alguien?'], reason: '*alguien* als Objekt → **a**.' },
      ],
    },
  ],
}

export default unit
