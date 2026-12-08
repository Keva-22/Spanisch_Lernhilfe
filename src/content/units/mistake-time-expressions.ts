import type { Unit } from '../types.ts'

const unit: Unit = {
  id: 'mistake-time-expressions',
  title: '„seit", „vor", „während"',
  subtitle: 'desde oder desde hace? hace oder antes? durante oder mientras?',
  grade: 6,
  area: 'mistakes',
  cefr: 'A2',
  order: 12,
  prerequisites: ['present-regular', 'preterite'],
  keywords: ['desde', 'desde hace', 'hace', 'antes de', 'durante', 'mientras', 'seit', 'vor', 'während', 'Zeitangaben', 'Fehler'],

  summary: [
    {
      type: 'table',
      caption: 'falsch → richtig',
      head: ['falsch', 'richtig', 'warum?'],
      rows: [
        ['~~desde tres años~~', '*desde hace tres años*', 'Zeitspanne (seit wie lange?) → *desde hace*'],
        ['~~desde hace 2019~~', '*desde 2019*', 'Zeitpunkt (seit wann?) → *desde*'],
        ['~~antes de dos años~~', '*hace dos años*', '„vor" + Zeitspanne → *hace*'],
        ['~~mientras las vacaciones~~', '*durante las vacaciones*', '*durante* + Nomen'],
        ['~~durante cocinaba~~', '*mientras cocinaba*', '*mientras* + Verb'],
        ['~~He vivido aquí desde hace un año.~~', '*Vivo aquí desde hace un año.*', 'dauert noch an → Presente'],
      ],
    },
  ],

  explanation: [
    {
      title: 'Warum passiert der Fehler?',
      blocks: [
        {
          type: 'text',
          text: 'Im Deutschen sagst du „seit" vor einem Zeitpunkt (*seit 2019*) **und** vor einer Zeitspanne (*seit drei Jahren*). Das Spanische unterscheidet: *desde* – *desde hace*. Auch „vor" und „während" haben je zwei spanische Entsprechungen.',
        },
      ],
    },
    {
      title: 'seit: desde oder desde hace?',
      blocks: [
        {
          type: 'table',
          head: ['Frage', 'Spanisch', 'Beispiel'],
          rows: [
            ['Seit wann? (Zeitpunkt)', '**desde** + Datum, Jahr, Uhrzeit, Ereignis', '*desde 2019, desde el lunes, desde las ocho, desde el verano*'],
            ['Seit wie lange? (Zeitspanne)', '**desde hace** + Zeitspanne', '*desde hace tres años, desde hace un mes, desde hace mucho*'],
          ],
        },
        {
          type: 'text',
          text: 'Wenn etwas **noch andauert**, steht das Verb wie im Deutschen im **Presente**: *Vivo aquí desde hace tres años.* = „Ich wohne seit drei Jahren hier."',
        },
        {
          type: 'list',
          items: [
            'Gleiche Bedeutung: *Hace tres años que vivo aquí.* · *Llevo tres años viviendo aquí.* (Einheit 7.7)',
            'Fragen: *¿Desde cuándo juegas al hockey?* – *Desde 2015.* · *¿Cuánto tiempo hace que juegas?* – *Diez años.*',
            '*desde … hasta* = von … bis: *desde las ocho hasta las dos*.',
          ],
        },
      ],
    },
    {
      title: 'vor: hace oder antes de?',
      blocks: [
        {
          type: 'table',
          head: ['Deutsch', 'Spanisch', 'Beispiel'],
          rows: [
            ['vor + Zeitspanne (zurück von heute)', '**hace** + Zeitspanne', '*Llegué hace tres días.*'],
            ['vor + Ereignis', '**antes de** + Nomen / Infinitiv', '*antes de la cena, antes de salir*'],
            ['vorher, früher', '**antes**', '*Antes vivía en Linz.*'],
            ['vor (Ort)', '**delante de**', '*Te espero delante del cine.*'],
          ],
        },
        {
          type: 'text',
          text: '*hace* + Zeitspanne steht meistens mit dem **Indefinido**: *Hace dos años fuimos a Perú.*',
        },
      ],
    },
    {
      title: 'während: durante oder mientras?',
      blocks: [
        {
          type: 'list',
          items: [
            '**durante** + Nomen oder Zeitspanne: *durante el partido, durante las vacaciones, durante dos horas*.',
            '**mientras** + konjugiertes Verb: *mientras comíamos, mientras estudio*.',
            '*mientras que* = „wohingegen": *Yo soy alta, mientras que mi hermano es bajo.*',
          ],
        },
      ],
    },
    {
      title: 'Merkhilfe',
      blocks: [
        {
          type: 'tip',
          text: '**desde** + Punkt (•) · **desde hace** + Strecke (•—•). Kannst du „seit wann?" fragen → *desde*. Passt „seit wie lange?" → *desde hace*.',
        },
        {
          type: 'tip',
          text: '*hace* ist wie die Rückspultaste: *hace tres días* = drei Tage zurück. Und *antes* steht nie mit einer Zahl.',
        },
        {
          type: 'tip',
          text: '*mientras* braucht ein **Verb**, *durante* ein **Nomen**.',
        },
      ],
    },
  ],

  examples: [
    { es: 'Juego al hockey sobre hielo desde 2015.', de: 'Ich spiele seit 2015 Eishockey.' },
    { es: 'Juego al hockey sobre hielo desde hace diez años.', de: 'Ich spiele seit zehn Jahren Eishockey.' },
    { es: 'Hace dos años fuimos a Perú.', de: 'Vor zwei Jahren sind wir nach Peru gefahren.' },
    { es: 'Antes de salir, cierra la ventana.', de: 'Bevor du gehst, schließ das Fenster.' },
    { es: 'Durante las vacaciones trabajé en un hotel.', de: 'In den Ferien habe ich in einem Hotel gearbeitet.' },
    { es: 'Mientras trabajaba en el hotel, aprendí mucho español.', de: 'Während ich im Hotel arbeitete, lernte ich viel Spanisch.' },
    { es: '¿Desde cuándo vives en Austria? – Desde hace cinco años.', de: 'Seit wann wohnst du in Österreich? – Seit fünf Jahren.' },
    { es: 'Hace tres meses que no veo a mi abuela.', de: 'Ich habe meine Oma seit drei Monaten nicht gesehen.' },
  ],

  exercises: [
    // ---------- leicht ----------
    {
      id: 'mistake-time-expressions-e1',
      level: 'easy',
      instruction: '*desde* oder *desde hace*?',
      tasks: [
        {
          type: 'choice',
          prompt: 'Vivo en Graz ___ 2018.',
          options: ['desde', 'desde hace', 'hace'],
          answer: 'desde',
          reason: 'Jahreszahl = Zeitpunkt → **desde**.',
        },
        {
          type: 'choice',
          prompt: 'Estudio español ___ dos años.',
          options: ['desde', 'desde hace', 'durante'],
          answer: 'desde hace',
          reason: 'Zeitspanne, dauert noch an → **desde hace**.',
        },
        {
          type: 'choice',
          prompt: 'Te espero ___ las cinco.',
          options: ['desde', 'desde hace', 'hace'],
          answer: 'desde',
          reason: 'Uhrzeit = Zeitpunkt → **desde**.',
        },
        {
          type: 'choice',
          prompt: 'No como carne ___ un año.',
          options: ['desde', 'desde hace', 'durante'],
          answer: 'desde hace',
          reason: 'Zeitspanne → **desde hace**.',
        },
        {
          type: 'choice',
          prompt: 'Mi hermano trabaja en Viena ___ el verano pasado.',
          options: ['desde hace', 'hace', 'desde'],
          answer: 'desde',
          reason: '*el verano pasado* = Zeitpunkt → **desde**.',
        },
        {
          type: 'choice',
          prompt: 'Conozco a Lucía ___ mucho tiempo.',
          options: ['desde', 'desde hace', 'hace que'],
          answer: 'desde hace',
          reason: '*mucho tiempo* = Zeitspanne → **desde hace**.',
        },
        {
          type: 'choice',
          prompt: 'Llueve ___ ayer.',
          options: ['desde', 'desde hace', 'hace'],
          answer: 'desde',
          reason: '*ayer* = Zeitpunkt → **desde**.',
        },
        {
          type: 'choice',
          prompt: 'Estoy enfermo ___ tres días.',
          options: ['desde', 'durante', 'desde hace'],
          answer: 'desde hace',
          reason: 'Zeitspanne, dauert noch an → **desde hace**.',
        },
        {
          type: 'choice',
          prompt: 'Tengo este móvil ___ mi cumpleaños.',
          options: ['desde hace', 'desde', 'hace'],
          answer: 'desde',
          reason: 'Ereignis = Zeitpunkt → **desde**.',
        },
        {
          type: 'choice',
          prompt: 'Mis padres están casados ___ veinte años.',
          options: ['desde', 'desde hace', 'antes de'],
          answer: 'desde hace',
          reason: 'Zeitspanne → **desde hace**.',
        },
      ],
    },
    {
      id: 'mistake-time-expressions-e2',
      level: 'easy',
      instruction: '*hace, antes (de), durante* oder *mientras*?',
      tasks: [
        {
          type: 'choice',
          prompt: 'Llegamos a Madrid ___ tres días.',
          options: ['antes', 'hace', 'desde'],
          answer: 'hace',
          reason: '„vor drei Tagen" → **hace** tres días.',
        },
        {
          type: 'choice',
          prompt: 'Lávate las manos ___ comer.',
          options: ['antes de', 'hace', 'durante'],
          answer: 'antes de',
          reason: '„vor dem Essen" → **antes de** + Infinitiv.',
        },
        {
          type: 'choice',
          prompt: '___ el partido, nadie habló.',
          options: ['Mientras', 'Durante', 'Hace'],
          answer: 'Durante',
          reason: '*el partido* ist ein Nomen → **durante**.',
        },
        {
          type: 'choice',
          prompt: '___ yo cocinaba, mi hermano ponía la mesa.',
          options: ['Durante', 'Mientras', 'Hace'],
          answer: 'Mientras',
          reason: 'danach kommt ein Verb (*cocinaba*) → **mientras**.',
        },
        {
          type: 'choice',
          prompt: 'Vi a Pablo ___ una semana.',
          options: ['hace', 'antes de', 'durante'],
          answer: 'hace',
          reason: '„vor einer Woche" → **hace** una semana.',
        },
        {
          type: 'choice',
          prompt: 'Dormí ___ todo el viaje.',
          options: ['mientras', 'durante', 'hace'],
          answer: 'durante',
          reason: '*todo el viaje* ist ein Nomen → **durante**.',
        },
        {
          type: 'choice',
          prompt: 'Escucho música ___ estudio.',
          options: ['mientras', 'durante', 'antes'],
          answer: 'mientras',
          reason: 'danach kommt ein Verb (*estudio*) → **mientras**.',
        },
        {
          type: 'choice',
          prompt: '___ de la clase, hablé con la profesora.',
          options: ['Hace', 'Antes', 'Durante'],
          answer: 'Antes',
          reason: '„vor der Stunde" → **antes de** la clase.',
        },
        {
          type: 'choice',
          prompt: 'Mi abuela nació ___ ochenta años.',
          options: ['desde hace', 'antes', 'hace'],
          answer: 'hace',
          reason: '„vor achtzig Jahren" → **hace** ochenta años.',
        },
        {
          type: 'choice',
          prompt: 'No uses el móvil ___ el examen.',
          options: ['durante', 'mientras', 'hace'],
          answer: 'durante',
          reason: '*el examen* ist ein Nomen → **durante**.',
        },
      ],
    },
    {
      id: 'mistake-time-expressions-e3',
      level: 'easy',
      instruction: 'Ordne zu.',
      tasks: [
        {
          type: 'match',
          pairs: [
            ['desde 2019', 'seit 2019'],
            ['desde hace un año', 'seit einem Jahr'],
            ['hace un año', 'vor einem Jahr'],
            ['antes de la cena', 'vor dem Abendessen'],
            ['durante la cena', 'während des Abendessens'],
          ],
          reason: 'Zeitpunkt → *desde* · Zeitspanne → *desde hace* · zurück → *hace* · vor einem Ereignis → *antes de* · während + Nomen → *durante*.',
        },
      ],
    },

    // ---------- mittel ----------
    {
      id: 'mistake-time-expressions-m1',
      level: 'medium',
      instruction: 'Finde den Fehler und korrigiere den Satz.',
      tasks: [
        {
          type: 'fix',
          wrong: 'Vivo en Salzburgo desde tres años.',
          answers: ['Vivo en Salzburgo desde hace tres años.'],
          reason: 'Zeitspanne → **desde hace**.',
        },
        {
          type: 'fix',
          wrong: 'Juego al hockey desde hace 2015.',
          answers: ['Juego al hockey desde 2015.'],
          reason: 'Jahreszahl → nur **desde**.',
        },
        {
          type: 'fix',
          wrong: 'Llegué a Austria antes de dos años.',
          answers: ['Llegué a Austria hace dos años.'],
          reason: '„vor zwei Jahren" → **hace** dos años.',
        },
        {
          type: 'fix',
          wrong: 'Mientras las vacaciones trabajé en un bar.',
          answers: ['Durante las vacaciones trabajé en un bar.'],
          reason: 'vor einem Nomen → **durante**.',
        },
        {
          type: 'fix',
          wrong: 'Durante yo estudiaba, mi hermana veía la tele.',
          answers: ['Mientras yo estudiaba, mi hermana veía la tele.', 'Mientras estudiaba, mi hermana veía la tele.'],
          reason: 'vor einem Verb → **mientras**.',
        },
        {
          type: 'fix',
          wrong: 'He vivido aquí desde hace un año.',
          answers: ['Vivo aquí desde hace un año.'],
          reason: 'dauert noch an → **Presente** (wie „ich wohne").',
        },
        {
          type: 'fix',
          wrong: 'Vi esa película desde hace dos semanas.',
          answers: ['Vi esa película hace dos semanas.'],
          reason: 'abgeschlossen, „vor zwei Wochen" → **hace**.',
        },
        {
          type: 'fix',
          wrong: 'Mi hermana estudia en Viena hace octubre.',
          answers: ['Mi hermana estudia en Viena desde octubre.'],
          reason: '„seit Oktober" (Zeitpunkt) → **desde**.',
        },
        {
          type: 'fix',
          wrong: '¿Desde hace cuándo tocas la guitarra?',
          answers: ['¿Desde cuándo tocas la guitarra?'],
          reason: '„Seit wann?" → **¿Desde cuándo?**',
        },
        {
          type: 'fix',
          wrong: 'Hablamos mucho durante comíamos.',
          answers: ['Hablamos mucho mientras comíamos.'],
          reason: 'vor einem Verb → **mientras**.',
        },
      ],
    },
    {
      id: 'mistake-time-expressions-m2',
      level: 'medium',
      instruction: 'Übersetze ins Spanische.',
      tasks: [
        {
          type: 'translate',
          de: 'Ich spiele seit 2015 Eishockey.',
          answers: ['Juego al hockey sobre hielo desde 2015.', 'Desde 2015 juego al hockey sobre hielo.'],
          reason: 'Jahreszahl → *desde*; dauert an → Presente.',
        },
        {
          type: 'translate',
          de: 'Ich spiele seit acht Jahren Gitarre.',
          answers: [
            'Toco la guitarra desde hace ocho años.',
            'Desde hace ocho años toco la guitarra.',
            'Hace ocho años que toco la guitarra.',
            'Llevo ocho años tocando la guitarra.',
          ],
          reason: 'Zeitspanne → *desde hace* (oder *hace … que*); Instrument → *tocar*.',
        },
        {
          type: 'translate',
          de: 'Vor zwei Wochen war ich in Madrid.',
          answers: [
            'Hace dos semanas estuve en Madrid.',
            'Estuve en Madrid hace dos semanas.',
            'Hace dos semanas fui a Madrid.',
            'Fui a Madrid hace dos semanas.',
          ],
          reason: '„vor" + Zeitspanne → *hace*, dazu Indefinido.',
        },
        {
          type: 'translate',
          de: 'Während des Films bin ich eingeschlafen.',
          answers: ['Durante la película me dormí.', 'Me dormí durante la película.', 'Durante la película me quedé dormido.', 'Me quedé dormido durante la película.', 'Durante la película me quedé dormida.', 'Me quedé dormida durante la película.'],
          reason: 'vor einem Nomen → *durante*; einschlafen = *dormirse*.',
        },
        {
          type: 'translate',
          de: 'Während ich koche, höre ich Musik.',
          answers: ['Mientras cocino, escucho música.', 'Escucho música mientras cocino.'],
          reason: 'vor einem Verb → *mientras*.',
        },
        {
          type: 'translate',
          de: 'Seit wann wohnst du hier?',
          answers: ['¿Desde cuándo vives aquí?'],
          reason: '„Seit wann?" → *¿Desde cuándo?* + Presente.',
        },
        {
          type: 'translate',
          de: 'Ich habe ihn seit Monaten nicht gesehen.',
          answers: [
            'No lo veo desde hace meses.',
            'No le veo desde hace meses.',
            'Hace meses que no lo veo.',
            'Hace meses que no le veo.',
            'Desde hace meses no lo veo.',
            'Desde hace meses no le veo.',
          ],
          reason: 'Zeitspanne, dauert an → *desde hace* + **Presente** (nicht Perfecto).',
        },
        {
          type: 'translate',
          de: 'Vor dem Training esse ich nichts.',
          answers: [
            'Antes del entrenamiento no como nada.',
            'No como nada antes del entrenamiento.',
            'Antes de entrenar no como nada.',
            'No como nada antes de entrenar.',
          ],
          reason: 'vor einem Ereignis → *antes de* (+ *el* → *del*).',
        },
      ],
    },
  ],
}

export default unit
