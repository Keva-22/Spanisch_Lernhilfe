import type { Unit } from '../types.ts'

const unit: Unit = {
  id: 'mistake-irregular-forms',
  title: 'Unregelmäßige Verbformen',
  subtitle: 'sé statt sabo, tuve statt tení, escrito statt escribido: die häufigsten Formfehler',
  grade: 6,
  area: 'mistakes',
  cefr: 'A2',
  order: 11,
  prerequisites: ['present-irregular', 'preterite', 'present-perfect'],
  keywords: ['unregelmäßig', 'Verbformen', 'Fehler', 'Presente', 'Indefinido', 'Partizip', 'tuve', 'hice', 'dijeron', 'escrito', 'conozco', 'sé'],

  summary: [
    {
      type: 'table',
      caption: 'falsch → richtig',
      head: ['falsch', 'richtig', 'warum?'],
      rows: [
        ['~~sabo, conoco, salo~~', '*sé, conozco, salgo*', 'unregelmäßige *yo*-Form im Presente'],
        ['~~vuelvemos~~', '*volvemos*', 'kein Stammwechsel bei *nosotros/vosotros*'],
        ['~~tení, hací, poní~~', '*tuve, hice, puse*', 'eigener Stamm im Indefinido'],
        ['~~estuví, fuí, dió~~', '*estuve, fui, dio*', 'diese Formen haben keinen Akzent'],
        ['~~dijieron, trajieron~~', '*dijeron, trajeron*', 'nach *j* nur *-eron*'],
        ['~~pedió, dormió~~', '*pidió, durmió*', '*-ir*-Verben: *e → i, o → u* in der 3. Person'],
        ['~~leió, jugé~~', '*leyó, jugué*', 'Rechtschreibung: *y* und *-gué/-qué/-cé*'],
        ['~~escribido, rompido~~', '*escrito, roto*', 'unregelmäßige Partizipien'],
      ],
    },
  ],

  explanation: [
    {
      title: 'Warum passiert der Fehler?',
      blocks: [
        {
          type: 'text',
          text: 'Meistens überträgst du ein regelmäßiges Muster auf ein unregelmäßiges Verb: *hablo* → ~~sabo~~, *comí* → ~~tení~~, *comido* → ~~escribido~~. Die gute Nachricht: Die unregelmäßigen Formen kommen in **Gruppen** vor. Wer die Gruppen kennt, muss nicht jedes Verb einzeln lernen.',
        },
      ],
    },
    {
      title: 'Presente: die yo-Falle und der Stiefel',
      blocks: [
        {
          type: 'table',
          head: ['Gruppe', 'yo-Form', 'Rest regelmäßig'],
          rows: [
            ['*-go*', '*tengo, pongo, salgo, hago, digo, vengo, traigo, oigo*', '*tienes, pones, sales …*'],
            ['*-zco*', '*conozco, conduzco, traduzco, parezco, ofrezco*', '*conoces, conduces …*'],
            ['ganz eigen', '*soy, estoy, voy, doy, sé, veo*', '*eres, estás, vas, das, sabes, ves*'],
          ],
        },
        {
          type: 'text',
          text: 'Der **Stammwechsel** (*e → ie, o → ue, e → i, u → ue*) gilt nur für *yo, tú, él, ellos* – nicht für *nosotros* und *vosotros*: *vuelvo, vuelves, vuelve, volvemos, volvéis, vuelven*.',
        },
        {
          type: 'warning',
          text: '~~Vuelvemos a las nueve.~~ → *Volvemos a las nueve.* · ~~Duermimos poco.~~ → *Dormimos poco.*',
        },
      ],
    },
    {
      title: 'Indefinido: eigener Stamm, kein Akzent',
      blocks: [
        {
          type: 'table',
          head: ['Gruppe', 'Verben (yo)', 'Endungen'],
          rows: [
            ['*u*-Stamm', '*tuve, estuve, pude, puse, supe, anduve*', '*-e, -iste, -o, -imos, -isteis, -ieron*'],
            ['*i*-Stamm', '*hice (él: hizo), quise, vine*', 'wie oben'],
            ['*j*-Stamm', '*dije, traje, conduje*', 'wie oben, aber *ellos: -eron* (*dijeron*)'],
            ['ganz eigen', '*fui (ser/ir), di (dar), vi (ver)*', '*fui, fuiste, fue …*'],
          ],
        },
        {
          type: 'list',
          items: [
            'Diese Formen haben **keinen Akzent**: *tuve, hizo, pude, fui, fue, dio, vio*.',
            '*-ir*-Verben mit Stammwechsel ändern in der **3. Person** *e → i* und *o → u*: *pidió, pidieron, sintió, durmió, durmieron*.',
            'Zwischen zwei Vokalen wird *i* zu **y**: *leyó, leyeron, creyó, oyó, construyó*.',
            'Rechtschreibung bei *yo*: *jugar → jugué*, *buscar → busqué*, *empezar → empecé*.',
          ],
        },
      ],
    },
    {
      title: 'Partizip: die Unregelmäßigen',
      blocks: [
        {
          type: 'table',
          head: ['Infinitiv', 'Partizip', 'Infinitiv', 'Partizip'],
          rows: [
            ['abrir', 'abierto', 'poner', 'puesto'],
            ['decir', 'dicho', 'romper', 'roto'],
            ['escribir', 'escrito', 'ver', 'visto'],
            ['hacer', 'hecho', 'volver', 'vuelto'],
            ['morir', 'muerto', 'descubrir', 'descubierto'],
          ],
        },
        {
          type: 'text',
          text: 'Zusammengesetzte Verben machen es genauso: *devolver → devuelto*, *describir → descrito*, *deshacer → deshecho*. Ein **Akzent** steht bei *leído, creído, oído, traído*.',
        },
      ],
    },
    {
      title: 'Merkhilfe',
      blocks: [
        {
          type: 'tip',
          text: '**Starke Formen = Betonung auf dem Stamm:** *TU-ve, HI-ce, PU-de* – deshalb kein Akzent am Ende.',
        },
        {
          type: 'tip',
          text: '**Stiefel-Regel:** Schreib die sechs Personen untereinander und zeichne einen Stiefel um *yo, tú, él* und *ellos* – nur dort ändert sich der Stamm im Presente.',
        },
        {
          type: 'tip',
          text: 'Der **j** frisst das *i*: *dijeron, trajeron, condujeron* – nie ~~dijieron~~.',
        },
      ],
    },
  ],

  examples: [
    { es: 'No sé dónde está mi móvil.', de: 'Ich weiß nicht, wo mein Handy ist.' },
    { es: 'Mi padre conduce, pero yo todavía no conduzco.', de: 'Mein Vater fährt Auto, aber ich fahre noch nicht.' },
    { es: 'Volvemos a casa a las nueve.', de: 'Wir kommen um neun nach Hause.' },
    { es: 'Ayer tuve un examen y no pude dormir bien.', de: 'Gestern hatte ich einen Test und konnte nicht gut schlafen.' },
    { es: '¿Qué hiciste el fin de semana? – Fui al cine y vi una peli.', de: 'Was hast du am Wochenende gemacht? – Ich war im Kino und habe einen Film gesehen.' },
    { es: 'Mis amigos me dijeron la verdad.', de: 'Meine Freunde haben mir die Wahrheit gesagt.' },
    { es: 'Mi hermano durmió diez horas.', de: 'Mein Bruder hat zehn Stunden geschlafen.' },
    { es: 'Todavía no he escrito el correo.', de: 'Ich habe die E-Mail noch nicht geschrieben.' },
    { es: '¿Quién ha roto la ventana?', de: 'Wer hat das Fenster eingeschlagen?' },
  ],

  exercises: [
    // ---------- leicht ----------
    {
      id: 'mistake-irregular-forms-e1',
      level: 'easy',
      instruction: 'Welche Form ist richtig?',
      tasks: [
        {
          type: 'choice',
          prompt: 'saber (yo, Presente) → ___',
          options: ['sabo', 'sé', 'se', 'sepo'],
          answer: 'sé',
          reason: 'ganz eigene *yo*-Form: **sé** (mit Akzent, *se* ist ein Pronomen).',
        },
        {
          type: 'choice',
          prompt: 'conocer (yo, Presente) → ___',
          options: ['conoco', 'conozo', 'conozco', 'conosco'],
          answer: 'conozco',
          reason: 'Verben auf *-cer* → *yo* auf **-zco**.',
        },
        {
          type: 'choice',
          prompt: 'salir (yo, Presente) → ___',
          options: ['salo', 'salgo', 'sallo', 'salio'],
          answer: 'salgo',
          reason: '*-go*-Verb: **salgo**.',
        },
        {
          type: 'choice',
          prompt: 'volver (nosotros, Presente) → ___',
          options: ['vuelvemos', 'volvimos', 'volvemos', 'vuelvimos'],
          answer: 'volvemos',
          reason: 'kein Stammwechsel bei *nosotros*: **volvemos**.',
        },
        {
          type: 'choice',
          prompt: 'tener (yo, Indefinido) → ___',
          options: ['tení', 'tuve', 'tuví', 'tenié'],
          answer: 'tuve',
          reason: '*u*-Stamm, ohne Akzent: **tuve**.',
        },
        {
          type: 'choice',
          prompt: 'hacer (él, Indefinido) → ___',
          options: ['hició', 'hico', 'hizo', 'hació'],
          answer: 'hizo',
          reason: '*i*-Stamm; *c → z* vor *o*: **hizo**.',
        },
        {
          type: 'choice',
          prompt: 'decir (ellos, Indefinido) → ___',
          options: ['dijieron', 'dijeron', 'decieron', 'dicieron'],
          answer: 'dijeron',
          reason: '*j*-Stamm → **-eron**: *dijeron*.',
        },
        {
          type: 'choice',
          prompt: 'dormir (ella, Indefinido) → ___',
          options: ['dormió', 'duermió', 'durmió', 'dormí'],
          answer: 'durmió',
          reason: '*-ir* mit Stammwechsel: *o → u* in der 3. Person: **durmió**.',
        },
        {
          type: 'choice',
          prompt: 'escribir (Partizip) → ___',
          options: ['escribido', 'escrito', 'escrido', 'escribito'],
          answer: 'escrito',
          reason: 'unregelmäßiges Partizip: **escrito**.',
        },
        {
          type: 'choice',
          prompt: 'romper (Partizip) → ___',
          options: ['rompido', 'rompiendo', 'roto', 'rompto'],
          answer: 'roto',
          reason: 'unregelmäßiges Partizip: **roto**.',
        },
      ],
    },
    {
      id: 'mistake-irregular-forms-e2',
      level: 'easy',
      instruction: 'Mit oder ohne Akzent? Wähle die richtige Schreibung.',
      tasks: [
        {
          type: 'choice',
          prompt: 'ir (yo, Indefinido) → ___',
          options: ['fui', 'fuí'],
          answer: 'fui',
          reason: 'einsilbig → **kein** Akzent: *fui*.',
        },
        {
          type: 'choice',
          prompt: 'dar (él, Indefinido) → ___',
          options: ['dió', 'dio'],
          answer: 'dio',
          reason: 'einsilbig → **kein** Akzent: *dio*.',
        },
        {
          type: 'choice',
          prompt: 'ver (ella, Indefinido) → ___',
          options: ['vio', 'vió'],
          answer: 'vio',
          reason: 'einsilbig → **kein** Akzent: *vio*.',
        },
        {
          type: 'choice',
          prompt: 'estar (yo, Indefinido) → ___',
          options: ['estuvé', 'estuve'],
          answer: 'estuve',
          reason: 'starke Form, Betonung auf *-tu-*: **estuve**.',
        },
        {
          type: 'choice',
          prompt: 'poder (él, Indefinido) → ___',
          options: ['pudo', 'pudó'],
          answer: 'pudo',
          reason: 'starke Form: **pudo**.',
        },
        {
          type: 'choice',
          prompt: 'hablar (él, Indefinido) → ___',
          options: ['hablo', 'habló'],
          answer: 'habló',
          reason: 'regelmäßige Indefinido-Form → **mit** Akzent: *habló* (*hablo* = ich spreche).',
        },
        {
          type: 'choice',
          prompt: 'leer (Partizip) → ___',
          options: ['leido', 'leído'],
          answer: 'leído',
          reason: 'Akzent auf dem *í*: **leído**.',
        },
        {
          type: 'choice',
          prompt: 'jugar (yo, Indefinido) → ___',
          options: ['jugé', 'jugué', 'juge'],
          answer: 'jugué',
          reason: '*g* + *e* klingt wie *ch* → **gu**: *jugué*.',
        },
        {
          type: 'choice',
          prompt: 'empezar (yo, Indefinido) → ___',
          options: ['empecé', 'empezé', 'empeze'],
          answer: 'empecé',
          reason: 'vor *e* wird *z* zu **c**: *empecé*.',
        },
        {
          type: 'choice',
          prompt: 'buscar (yo, Indefinido) → ___',
          options: ['buscé', 'busqué', 'buské'],
          answer: 'busqué',
          reason: '*c* + *e* → **qu**: *busqué*.',
        },
      ],
    },
    {
      id: 'mistake-irregular-forms-e3',
      level: 'easy',
      instruction: 'Ordne die Formen zu.',
      tasks: [
        {
          type: 'match',
          instruction: 'Ordne die Indefinido-Formen (yo) zu: *u*-Stamm.',
          pairs: [
            ['tener', 'tuve'],
            ['estar', 'estuve'],
            ['poder', 'pude'],
            ['poner', 'puse'],
            ['saber', 'supe'],
          ],
          reason: 'Alle haben ein *u* im Stamm und keinen Akzent.',
        },
        {
          type: 'match',
          instruction: 'Ordne die Indefinido-Formen (yo) zu: *i*- und *j*-Stamm.',
          pairs: [
            ['hacer', 'hice'],
            ['querer', 'quise'],
            ['venir', 'vine'],
            ['decir', 'dije'],
            ['traer', 'traje'],
          ],
          reason: '*i*-Stamm: *hice, quise, vine* · *j*-Stamm: *dije, traje*.',
        },
        {
          type: 'match',
          instruction: 'Ordne jedem Infinitiv das unregelmäßige Partizip zu.',
          pairs: [
            ['abrir', 'abierto'],
            ['volver', 'vuelto'],
            ['morir', 'muerto'],
            ['poner', 'puesto'],
            ['ver', 'visto'],
            ['hacer', 'hecho'],
          ],
          reason: 'Diese Partizipien musst du auswendig lernen.',
        },
      ],
    },

    // ---------- mittel ----------
    {
      id: 'mistake-irregular-forms-m1',
      level: 'medium',
      instruction: 'Finde den Fehler und korrigiere den Satz.',
      tasks: [
        {
          type: 'fix',
          wrong: 'No sabo dónde está la estación.',
          answers: ['No sé dónde está la estación.'],
          reason: '*saber* → *yo* **sé**.',
        },
        {
          type: 'fix',
          wrong: 'Conoco a tu hermana del instituto.',
          answers: ['Conozco a tu hermana del instituto.'],
          reason: '*conocer* → *yo* **conozco**.',
        },
        {
          type: 'fix',
          wrong: 'Ayer poní la mesa para toda la familia.',
          answers: ['Ayer puse la mesa para toda la familia.'],
          reason: '*poner* → Indefinido **puse**.',
        },
        {
          type: 'fix',
          wrong: 'El sábado hací una tarta de chocolate.',
          answers: ['El sábado hice una tarta de chocolate.'],
          reason: '*hacer* → Indefinido **hice**.',
        },
        {
          type: 'fix',
          wrong: 'Mis primos nos trajieron regalos de México.',
          answers: ['Mis primos nos trajeron regalos de México.'],
          reason: '*j*-Stamm → **trajeron**.',
        },
        {
          type: 'fix',
          wrong: 'Anoche mi hermano dormió muy mal.',
          answers: ['Anoche mi hermano durmió muy mal.'],
          reason: '*o → u* in der 3. Person: **durmió**.',
        },
        {
          type: 'fix',
          wrong: 'Todavía no he escribido la redacción.',
          answers: ['Todavía no he escrito la redacción.'],
          reason: 'Partizip von *escribir*: **escrito**.',
        },
        {
          type: 'fix',
          wrong: 'Nosotros vuelvemos a casa en tren.',
          answers: ['Nosotros volvemos a casa en tren.', 'Volvemos a casa en tren.'],
          reason: 'kein Stammwechsel bei *nosotros*: **volvemos**.',
        },
        {
          type: 'fix',
          wrong: 'Mi madre pedió una pizza para todos.',
          answers: ['Mi madre pidió una pizza para todos.'],
          reason: '*e → i* in der 3. Person: **pidió**.',
        },
        {
          type: 'fix',
          wrong: 'Ayer Marta leió un libro entero.',
          answers: ['Ayer Marta leyó un libro entero.'],
          reason: 'zwischen zwei Vokalen → **y**: *leyó*.',
        },
      ],
    },
    {
      id: 'mistake-irregular-forms-m2',
      level: 'medium',
      instruction: 'Setze die richtige Form ein. Zeit und Person stehen im Hinweis.',
      tasks: [
        {
          type: 'gap',
          text: 'Todos los días ___ en bici al instituto.',
          hint: 'ir, yo, Presente',
          answers: ['voy'],
          reason: '*ir* → *yo* **voy**.',
        },
        {
          type: 'gap',
          text: 'Siempre ___ la verdad.',
          hint: 'decir, yo, Presente',
          answers: ['digo'],
          reason: '*-go*-Verb, dazu *e → i*: **digo**.',
        },
        {
          type: 'gap',
          text: '¿Qué ___ tus padres cuando les contaste la noticia?',
          hint: 'decir, ellos, Indefinido',
          answers: ['dijeron'],
          reason: '*j*-Stamm → **dijeron**.',
        },
        {
          type: 'gap',
          text: 'Ayer no ___ ir al entrenamiento.',
          hint: 'poder, yo, Indefinido',
          answers: ['pude'],
          reason: '*u*-Stamm, ohne Akzent: **pude**.',
        },
        {
          type: 'gap',
          text: 'El verano pasado ___ dos meses en Irlanda.',
          hint: 'estar, nosotros, Indefinido',
          answers: ['estuvimos'],
          reason: '*u*-Stamm: **estuvimos**.',
        },
        {
          type: 'gap',
          text: '¿Quién ___ la ventana?',
          hint: 'romper, él, Perfecto',
          answers: ['ha roto'],
          reason: 'Partizip **roto**.',
        },
        {
          type: 'gap',
          text: 'Esta semana mis abuelos ___ de su viaje.',
          hint: 'volver, ellos, Perfecto',
          answers: ['han vuelto'],
          reason: 'Partizip **vuelto**.',
        },
        {
          type: 'gap',
          text: '¿Dónde ___ las llaves?',
          hint: 'poner, tú, Perfecto',
          answers: ['has puesto'],
          reason: 'Partizip **puesto**.',
        },
        {
          type: 'gap',
          text: 'Mis vecinos ___ la noticia en la radio.',
          hint: 'oír, ellos, Indefinido',
          answers: ['oyeron'],
          reason: 'zwischen zwei Vokalen → **y**: *oyeron*.',
        },
        {
          type: 'gap',
          text: 'Mi padre conduce, pero yo todavía no ___.',
          hint: 'conducir, yo, Presente',
          answers: ['conduzco'],
          reason: '*-ducir* → *yo* **conduzco**.',
        },
      ],
    },
  ],
}

export default unit
