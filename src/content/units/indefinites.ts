import type { Unit } from '../types.ts'

const unit: Unit = {
  id: 'indefinites',
  title: 'Indefinitbegleiter: mucho, poco, otro, todo …',
  subtitle: 'mucha gente, demasiado caro, otro día, todos los días, algo, nadie, ningún – Mengen und unbestimmte Angaben',
  grade: 6,
  area: 'grammar',
  cefr: 'A2',
  order: 8,
  prerequisites: ['questions-negation', 'adjectives'],
  keywords: [
    'Indefinitbegleiter', 'Indefinitpronomen', 'mucho', 'poco', 'muy', 'demasiado', 'tanto', 'otro', 'todo', 'cada', 'algo',
    'alguien', 'algún', 'alguno', 'nada', 'nadie', 'ningún', 'ninguno', 'un poco de', 'gente', 'muy oder mucho',
  ],

  summary: [
    {
      type: 'table',
      caption: 'Mengen und unbestimmte Angaben',
      head: ['Spanisch', 'Deutsch', 'Beispiel'],
      rows: [
        ['mucho/-a/-os/-as', 'viel, viele', '*mucha gente, muchos amigos*'],
        ['poco/-a/-os/-as', 'wenig, wenige', '*poca agua, pocos turistas*'],
        ['demasiado/-a/-os/-as', 'zu viel, zu viele', '*demasiados deberes*'],
        ['tanto/-a/-os/-as', 'so viel, so viele', '*¡Tengo tantos exámenes!*'],
        ['otro/-a/-os/-as', 'ein anderer, noch ein', '*otro día, otra vez* (ohne *un*)'],
        ['todo/-a/-os/-as + Artikel', 'ganz, alle', '*todo el día, todos los días*'],
        ['cada', 'jeder, jede, jedes', '*cada semana*'],
      ],
    },
    {
      type: 'table',
      caption: 'etwas – nichts, jemand – niemand',
      head: ['', 'positiv', 'negativ'],
      rows: [
        ['Sache', 'algo (etwas)', 'nada (nichts)'],
        ['Person', 'alguien (jemand)', 'nadie (niemand)'],
        ['vor Nomen', 'algún / alguna (irgendein)', 'ningún / ninguna (kein)'],
      ],
    },
    {
      type: 'list',
      items: [
        '**muy** + Adjektiv/Adverb (*muy caro, muy bien*) – **mucho** + Nomen oder nach dem Verb (*mucho dinero, trabajo mucho*).',
        'Nach dem Verb bleiben *mucho, poco, demasiado, tanto* **unverändert**: *Ana estudia mucho.*',
        '*nada, nadie, ningún* nach dem Verb → **no** davor: *No tengo ningún problema.*',
      ],
    },
  ],

  explanation: [
    {
      title: 'mucho, poco, demasiado, tanto',
      blocks: [
        {
          type: 'text',
          text: 'Vor einem Nomen richten sich *mucho, poco, demasiado* und *tanto* nach dem Nomen (wie ein Adjektiv). **Nach dem Verb** bleiben sie unverändert.',
        },
        {
          type: 'table',
          head: ['', 'vor Nomen (angeglichen)', 'nach dem Verb'],
          rows: [
            ['mucho', '*mucho tiempo, mucha gente, muchos libros, muchas fotos*', '*Trabajo mucho.*'],
            ['poco', '*poco dinero, poca agua, pocos amigos, pocas horas*', '*Duermo poco.*'],
            ['demasiado', '*demasiado ruido, demasiada sal, demasiados deberes*', '*Comes demasiado.*'],
            ['tanto', '*tanto calor, tanta gente, tantos exámenes*', '*¿Por qué estudias tanto?*'],
          ],
        },
        { type: 'text', text: 'Vor einem **Adjektiv** heißt *demasiado* „zu“ und bleibt unverändert: *Los zapatos son demasiado caros.*' },
        { type: 'text', text: '*un poco de* + Nomen = ein bisschen: *un poco de azúcar*. *poco* allein klingt eher negativ: *Tengo poco tiempo.* (wenig Zeit)' },
        { type: 'warning', text: '*la gente* (die Leute) ist **Singular**: *mucha gente*, *La gente es simpática.*' },
      ],
    },
    {
      title: 'muy oder mucho?',
      blocks: [
        {
          type: 'table',
          head: ['Wort', 'wann?', 'Beispiel'],
          rows: [
            ['muy', 'vor Adjektiv oder Adverb', '*muy grande, muy bien, muy tarde*'],
            ['mucho/-a/-os/-as', 'vor Nomen (angeglichen)', '*mucho frío, muchas gracias*'],
            ['mucho', 'nach dem Verb (unverändert)', '*Me gusta mucho. Llueve mucho.*'],
          ],
        },
        { type: 'text', text: 'Vor *más, menos, mejor, peor, mayor, menor* steht **mucho**: *mucho mejor, mucho más caro*.' },
        { type: 'text', text: 'Noch stärker: *muchísimo* – *Me gusta muchísimo.* (nie ~~muy mucho~~)' },
      ],
    },
    {
      title: 'otro, todo, cada',
      blocks: [
        {
          type: 'list',
          items: [
            '**otro/-a/-os/-as** = ein anderer / noch ein – **ohne** *un*: *otro día, otra vez, ¿Quieres otro café?*',
            '**todo/-a/-os/-as** + Artikel = ganz / alle: *todo el día* (den ganzen Tag), *toda la clase*, *todos los días* (jeden Tag), *todas las semanas*',
            '**todo** allein = alles: *Lo sé todo.* · *todo el mundo* = alle – mit Verb im Singular: *Todo el mundo habla de eso.*',
            '**cada** = jeder, jede, jedes – unveränderlich: *cada día, cada semana, cada alumno*',
          ],
        },
        { type: 'tip', text: '*todos los días* = jeden Tag (wie oft?) · *todo el día* = den ganzen Tag (wie lange?).' },
      ],
    },
    {
      title: 'algo, alguien, algún – nada, nadie, ningún',
      blocks: [
        {
          type: 'table',
          head: ['', 'positiv', 'negativ'],
          rows: [
            ['Sache', '*algo* – etwas', '*nada* – nichts'],
            ['Person', '*alguien* – jemand', '*nadie* – niemand'],
            ['vor Nomen', '*algún/alguna, algunos/-as* – irgendein, einige', '*ningún/ninguna* – kein'],
          ],
        },
        {
          type: 'text',
          text: 'Vor männlichen Nomen im Singular fällt das *-o* weg: **algún** libro, **ningún** problema. Ohne Nomen bleibt es: *¿Tienes algún bolígrafo? – No, no tengo ninguno.*',
        },
        {
          type: 'text',
          text: 'Stehen *nada, nadie, ningún* **nach** dem Verb, braucht es **no** davor (doppelte Verneinung, siehe Einheit 5.10): *No tengo ningún problema. No hay nadie.*',
        },
        { type: 'text', text: '*ninguno/-a* steht fast immer im **Singular**: *No tengo ningún amigo aquí.* Als Objekt bekommen Personen ein *a*: *¿Buscas a alguien? No conozco a nadie.*' },
      ],
    },
    {
      title: 'Unterschied zum Deutschen',
      blocks: [
        {
          type: 'list',
          items: [
            '„viel“ und „sehr“ sind zwei verschiedene Wörter: *mucho* und *muy*. „sehr gern“ nach dem Verb = *mucho*: *Me gusta mucho.*',
            '„ein anderer“, „noch ein“ = *otro* – ohne „ein“: *otro libro*.',
            '„jeden Tag“ = *todos los días* oder *cada día* – „alle Schüler“ = *todos los alumnos* (mit Artikel).',
            '„kein“ heißt meist einfach *no*: „Ich habe kein Geld.“ = *No tengo dinero.* *ningún* betont („überhaupt kein“): *No tengo ningún problema.*',
            '*la gente* („die Leute“) ist Singular: *La gente es amable.*',
          ],
        },
      ],
    },
    {
      title: 'Typische Fehler',
      blocks: [
        { type: 'warning', text: '~~un otro libro~~ → *otro libro* · ~~una otra vez~~ → *otra vez*' },
        { type: 'warning', text: '~~muchos gente~~ → *mucha gente* · ~~La gente son …~~ → *La gente es …*' },
        { type: 'warning', text: '~~Me gusta muy.~~ → *Me gusta mucho.* · ~~Es mucho bonito.~~ → *Es muy bonito.*' },
        { type: 'warning', text: '~~todos días~~ → *todos los días* · ~~todo la semana~~ → *toda la semana*' },
        { type: 'warning', text: '~~alguno libro~~ → *algún libro* · ~~ninguno problema~~ → *ningún problema*' },
        { type: 'warning', text: '~~Tengo ningún problema.~~ → *No tengo ningún problema.*' },
        { type: 'warning', text: '~~demasiadas caras~~ → *demasiado caras* (vor Adjektiv unverändert)' },
      ],
    },
    {
      title: 'Merkhilfe',
      blocks: [
        { type: 'tip', text: '**muy** vor Adjektiv und Adverb, **mucho** vor Nomen und nach dem Verb: *muy rico – mucho dinero – como mucho*.' },
        { type: 'tip', text: '**otro steht allein** – nie *un otro*.' },
        { type: 'tip', text: '**todo + Artikel:** *todo el, toda la, todos los, todas las*.' },
        { type: 'tip', text: '**Paare:** *algo ↔ nada, alguien ↔ nadie, algún ↔ ningún*.' },
      ],
    },
  ],

  examples: [
    { es: 'En verano hay mucha gente en la playa.', de: 'Im Sommer sind viele Leute am Strand.' },
    { es: 'Tengo pocos deberes esta semana.', de: 'Ich habe diese Woche wenig Hausübungen.' },
    { es: 'Este móvil es demasiado caro para mí.', de: 'Dieses Handy ist zu teuer für mich.' },
    { es: '¡Hoy tenemos tantos exámenes!', de: 'Heute haben wir so viele Prüfungen!' },
    { es: '¿Quieres otro trozo de tarta?', de: 'Willst du noch ein Stück Kuchen?' },
    { es: 'Entreno todos los días después de clase.', de: 'Ich trainiere jeden Tag nach dem Unterricht.' },
    { es: 'Los domingos paso toda la tarde en la pista de hielo.', de: 'Sonntags verbringe ich den ganzen Nachmittag in der Eishalle.' },
    { es: '¿Tienes algo para el dolor de cabeza?', de: 'Hast du etwas gegen Kopfweh?' },
    { es: 'No hay nadie en casa.', de: 'Es ist niemand zu Hause.' },
    { es: '¿Hay algún supermercado cerca? – No, no hay ninguno.', de: 'Gibt es in der Nähe einen Supermarkt? – Nein, es gibt keinen.' },
    { es: 'Me gusta mucho esta canción.', de: 'Dieses Lied gefällt mir sehr.' },
    { es: 'Cada semana leo un libro.', de: 'Jede Woche lese ich ein Buch.' },
  ],

  exercises: [
    // ---------- leicht ----------
    {
      id: 'indefinites-e1',
      level: 'easy',
      instruction: 'Wähle die passende Form.',
      tasks: [
        { type: 'choice', prompt: 'Hay ___ gente en la calle.', options: ['mucha', 'mucho', 'muchas'], answer: 'mucha', reason: '*la gente* (w. Sg.) → **mucha**.' },
        { type: 'choice', prompt: 'Tengo ___ amigos en Madrid.', options: ['muchos', 'mucho', 'muchas'], answer: 'muchos', reason: '*los amigos* (m. Pl.) → **muchos**.' },
        { type: 'choice', prompt: 'Bebo ___ agua: solo un vaso al día.', options: ['poca', 'poco', 'pocas'], answer: 'poca', reason: '*el agua* ist weiblich → **poca** agua.' },
        { type: 'choice', prompt: 'En invierno hay ___ turistas.', options: ['pocos', 'poco', 'pocas'], answer: 'pocos', reason: '*los turistas* (m. Pl.) → **pocos**.' },
        {
          type: 'choice',
          prompt: 'Tenemos ___ deberes: ¡no tengo tiempo libre!',
          options: ['demasiados', 'demasiado', 'demasiadas'],
          answer: 'demasiados',
          reason: '*los deberes* (m. Pl.) → **demasiados**.',
        },
        { type: 'choice', prompt: 'Mi hermano estudia ___.', options: ['mucho', 'mucha', 'muy'], answer: 'mucho', reason: 'nach dem Verb → unverändert **mucho**.' },
        {
          type: 'choice',
          prompt: 'Esta chaqueta es ___ cara.',
          options: ['demasiado', 'demasiada', 'demasiados'],
          answer: 'demasiado',
          reason: 'vor einem Adjektiv: *demasiado* = „zu“, unverändert.',
        },
        { type: 'choice', prompt: '¡Hoy hace ___ calor!', options: ['tanto', 'tanta', 'tan'], answer: 'tanto', reason: '*el calor* (m. Sg.) → **tanto** calor.' },
        { type: 'choice', prompt: '¿Por qué hay ___ coches en la calle?', options: ['tantos', 'tanto', 'tantas'], answer: 'tantos', reason: '*los coches* (m. Pl.) → **tantos**.' },
        { type: 'choice', prompt: 'Necesito un ___ de ayuda.', options: ['poco', 'poca', 'pocos'], answer: 'poco', reason: '*un poco de* = ein bisschen (unverändert).' },
      ],
    },
    {
      id: 'indefinites-e2',
      level: 'easy',
      instruction: '*muy* oder *mucho*? *otro, todo* oder *cada*? Wähle.',
      tasks: [
        { type: 'choice', prompt: 'El examen es ___ difícil.', options: ['muy', 'mucho', 'mucha'], answer: 'muy', reason: 'vor einem Adjektiv → **muy**.' },
        { type: 'choice', prompt: 'Me gusta ___ esta canción.', options: ['mucho', 'muy', 'mucha'], answer: 'mucho', reason: 'nach dem Verb → **mucho**.' },
        { type: 'choice', prompt: 'Hoy hace ___ frío.', options: ['mucho', 'muy', 'mucha'], answer: 'mucho', reason: 'vor dem Nomen *el frío* → **mucho**.' },
        { type: 'choice', prompt: 'Hablas español ___ bien.', options: ['muy', 'mucho', 'tanto'], answer: 'muy', reason: 'vor einem Adverb → **muy**.' },
        { type: 'choice', prompt: '¿Quieres ___ café?', options: ['otro', 'un otro', 'otra'], answer: 'otro', reason: 'ohne *un*; *el café* → **otro**.' },
        { type: 'choice', prompt: 'Entreno ___ los días.', options: ['todos', 'todo', 'cada'], answer: 'todos', reason: '„jeden Tag“ = **todos** los días.' },
        { type: 'choice', prompt: 'Estudio ___ la tarde.', options: ['toda', 'todo', 'todas'], answer: 'toda', reason: '*la tarde* → **toda** la tarde (den ganzen Nachmittag).' },
        { type: 'choice', prompt: 'Voy al gimnasio ___ semana.', options: ['cada', 'todas', 'toda'], answer: 'cada', reason: 'ohne Artikel → **cada** semana.' },
        {
          type: 'choice',
          prompt: 'Este hotel es ___ más bonito que el otro.',
          options: ['mucho', 'muy', 'mucha'],
          answer: 'mucho',
          reason: 'vor *más* → **mucho**.',
        },
      ],
    },
    {
      id: 'indefinites-e3',
      level: 'easy',
      instruction: 'Ordne zu: zuerst links antippen, dann rechts.',
      tasks: [
        {
          type: 'match',
          pairs: [
            ['algo', 'etwas'],
            ['nada', 'nichts'],
            ['alguien', 'jemand'],
            ['nadie', 'niemand'],
            ['algún libro', 'irgendein Buch'],
            ['ningún libro', 'kein Buch'],
          ],
          reason: 'Paare: *algo – nada, alguien – nadie, algún – ningún*.',
        },
        {
          type: 'match',
          pairs: [
            ['todo el día', 'den ganzen Tag'],
            ['todos los días', 'jeden Tag'],
            ['otra vez', 'noch einmal'],
            ['un poco de', 'ein bisschen'],
            ['todo el mundo', 'alle'],
          ],
          reason: '*todo el día* (wie lange?) ≠ *todos los días* (wie oft?).',
        },
      ],
    },

    // ---------- mittel ----------
    {
      id: 'indefinites-m1',
      level: 'medium',
      instruction: 'Setze die passende Form von *mucho, poco, demasiado, otro* oder *todo* ein. In Klammern steht die Bedeutung.',
      tasks: [
        { type: 'gap', text: 'En el concierto hay ___ gente.', hint: 'viel', answers: ['mucha'], reason: '*la gente* → **mucha**.' },
        { type: 'gap', text: 'Tengo ___ tiempo esta semana.', hint: 'wenig', answers: ['poco'], reason: '*el tiempo* → **poco**.' },
        { type: 'gap', text: 'Hay ___ coches en el centro.', hint: 'zu viele', answers: ['demasiados'], reason: '*los coches* → **demasiados**.' },
        { type: 'gap', text: '¿Me das ___ botella de agua?', hint: 'noch eine', answers: ['otra'], reason: '*la botella* → **otra** (ohne *un*).' },
        { type: 'gap', text: 'Juego al hockey ___ los sábados.', hint: 'alle', answers: ['todos'], reason: '„jeden Samstag“ = **todos** los sábados.' },
        { type: 'gap', text: 'En Salzburgo llueve ___.', hint: 'viel', answers: ['mucho'], reason: 'nach dem Verb → **mucho** (unverändert).' },
        { type: 'gap', text: '___ la clase va de excursión.', hint: 'die ganze', answers: ['toda'], reason: '*la clase* → **toda** la clase.' },
        { type: 'gap', text: 'Estos pantalones son ___ largos.', hint: 'zu', answers: ['demasiado'], reason: 'vor einem Adjektiv → **demasiado** (unverändert).' },
        {
          type: 'gap',
          text: 'Mis abuelos tienen ___ animales: dos gatos, un perro y tres gallinas.',
          hint: 'viele',
          answers: ['muchos'],
          reason: '*los animales* (m. Pl.) → **muchos**.',
        },
        { type: 'gap', text: 'Quiero ver ___ película.', hint: 'einen anderen Film', answers: ['otra'], reason: '*la película* ist weiblich → **otra** película.' },
      ],
    },
    {
      id: 'indefinites-m2',
      level: 'medium',
      instruction: 'Setze *algo, alguien, algún, alguna, nada, nadie, ningún* oder *ninguna* ein.',
      tasks: [
        { type: 'gap', text: '¿Quieres ___ de beber?', answers: ['algo'], reason: 'etwas (Sache) → **algo**.' },
        { type: 'gap', text: 'No quiero ___, gracias.', answers: ['nada'], reason: 'nichts → **nada** (mit *no*).' },
        { type: 'gap', text: '¿Hay ___ en casa? – No, no hay nadie.', answers: ['alguien'], reason: 'jemand (Person) → **alguien**.' },
        { type: 'gap', text: 'No conozco a ___ en esta ciudad.', answers: ['nadie'], reason: 'niemand → **nadie** (mit *no*).' },
        { type: 'gap', text: '¿Tienes ___ libro en español?', answers: ['algún'], reason: 'vor *libro* (m. Sg.) → **algún**.' },
        { type: 'gap', text: 'No tengo ___ problema.', answers: ['ningún'], reason: 'vor *problema* (m. Sg.) → **ningún**.' },
        { type: 'gap', text: '¿Hay ___ farmacia por aquí?', answers: ['alguna'], reason: '*la farmacia* → **alguna**.' },
        { type: 'gap', text: 'El domingo no hay ___ tienda abierta.', answers: ['ninguna'], reason: '*la tienda* → **ninguna**.' },
        { type: 'gap', text: 'Tengo hambre, pero no hay ___ en la nevera.', answers: ['nada'], reason: 'nichts → **nada**.' },
        { type: 'gap', text: '¿Me ayuda ___? – Sí, yo te ayudo.', answers: ['alguien'], reason: 'jemand → **alguien**.' },
      ],
    },

    // ---------- schwer ----------
    {
      id: 'indefinites-h1',
      level: 'hard',
      instruction: 'In jedem Satz steckt genau ein Fehler. Korrigiere ihn.',
      tasks: [
        { type: 'fix', wrong: 'Quiero un otro café.', answers: ['Quiero otro café.'], reason: '*otro* steht ohne *un*.' },
        { type: 'fix', wrong: 'Hay muchos gente en la plaza.', answers: ['Hay mucha gente en la plaza.'], reason: '*la gente* (w. Sg.) → **mucha**.' },
        { type: 'fix', wrong: 'Me gusta muy el fútbol.', answers: ['Me gusta mucho el fútbol.'], reason: 'nach dem Verb → **mucho**.' },
        { type: 'fix', wrong: 'El móvil es mucho caro.', answers: ['El móvil es muy caro.'], reason: 'vor einem Adjektiv → **muy**.' },
        { type: 'fix', wrong: 'Entreno todos días.', answers: ['Entreno todos los días.'], reason: '*todos* + **Artikel**.' },
        { type: 'fix', wrong: 'Estudio todo la tarde.', answers: ['Estudio toda la tarde.'], reason: '*la tarde* → **toda**.' },
        { type: 'fix', wrong: 'No tengo ninguno problema.', answers: ['No tengo ningún problema.'], reason: 'vor m. Sg. → **ningún**.' },
        { type: 'fix', wrong: '¿Tienes alguno bolígrafo?', answers: ['¿Tienes algún bolígrafo?'], reason: 'vor m. Sg. → **algún**.' },
        { type: 'fix', wrong: 'Los zapatos son demasiados caros.', answers: ['Los zapatos son demasiado caros.'], reason: 'vor einem Adjektiv bleibt **demasiado** unverändert.' },
        { type: 'fix', wrong: 'La gente son muy simpática.', answers: ['La gente es muy simpática.'], reason: '*la gente* ist Singular → **es**.' },
        { type: 'fix', wrong: 'Hay nada en la mesa.', answers: ['No hay nada en la mesa.'], reason: '*nada* nach dem Verb → **no** davor.' },
      ],
    },
    {
      id: 'indefinites-h2',
      level: 'hard',
      instruction: 'Übersetze ins Spanische.',
      tasks: [
        { type: 'translate', de: 'viele Leute', answers: ['mucha gente'], reason: '*la gente* → **mucha gente**.' },
        { type: 'translate', de: 'Ich habe wenig Zeit.', answers: ['Tengo poco tiempo.'], reason: '*el tiempo* → **poco**.' },
        { type: 'translate', de: 'noch einmal', answers: ['otra vez'], reason: '*la vez* → **otra vez** (ohne *una*).' },
        { type: 'translate', de: 'jeden Tag', answers: ['todos los días', 'cada día'], reason: '**todos los días** oder *cada día*.' },
        { type: 'translate', de: 'den ganzen Tag', answers: ['todo el día'], reason: '**todo el día** (wie lange?).' },
        {
          type: 'translate',
          de: 'Das ist zu teuer.',
          answers: ['Es demasiado caro.', 'Eso es demasiado caro.', 'Esto es demasiado caro.'],
          reason: '„zu“ vor Adjektiv = **demasiado**.',
        },
        {
          type: 'translate',
          de: 'Möchtest du etwas trinken?',
          answers: ['¿Quieres algo de beber?', '¿Quieres beber algo?', '¿Quieres tomar algo?'],
          reason: 'etwas = **algo**.',
        },
        { type: 'translate', de: 'Ich kenne niemanden.', answers: ['No conozco a nadie.'], reason: '*no* … **a nadie** (Person → *a*).' },
        { type: 'translate', de: 'Es gefällt mir sehr.', answers: ['Me gusta mucho.'], reason: 'nach dem Verb → **mucho**.' },
        {
          type: 'translate',
          de: 'Am Wochenende sind zu viele Touristen in der Stadt. Ich bleibe den ganzen Tag zu Hause und lese ein bisschen.',
          answers: ['El fin de semana hay demasiados turistas en la ciudad. Me quedo todo el día en casa y leo un poco.'],
          free: true,
          reason: '*demasiados turistas*, *todo el día*, *un poco*.',
        },
      ],
    },
    {
      id: 'indefinites-h3',
      level: 'hard',
      instruction: 'Bilde den Satz: Tippe die Wörter in der richtigen Reihenfolge an.',
      tasks: [
        { type: 'order', words: ['no', 'hay', 'ningún', 'problema'], de: 'Es gibt kein Problem.', reason: '*no* + Verb + *ningún*.' },
        {
          type: 'order',
          words: ['tengo', 'demasiados', 'deberes', 'para', 'mañana'],
          answers: ['para mañana tengo demasiados deberes'],
          de: 'Ich habe zu viele Hausübungen für morgen.',
          reason: '*demasiados* + Nomen.',
        },
        {
          type: 'order',
          words: ['todo', 'el', 'mundo', 'habla', 'de', 'la', 'fiesta'],
          de: 'Alle reden von der Party.',
          reason: '*todo el mundo* + Verb im Singular.',
        },
        { type: 'order', words: ['quiero', 'otra', 'pizza'], de: 'Ich will noch eine Pizza.', reason: '*otra* ohne *una*.' },
      ],
    },
  ],

  test: [
    { type: 'choice', prompt: 'Hay ___ gente en el estadio.', options: ['mucha', 'mucho', 'muchos'], answer: 'mucha', reason: '*la gente* → **mucha**.' },
    { type: 'choice', prompt: 'Me gusta ___ bailar.', options: ['mucho', 'muy', 'mucha'], answer: 'mucho', reason: 'nach dem Verb → **mucho**.' },
    { type: 'choice', prompt: '¿Quieres ___ refresco?', options: ['otro', 'un otro', 'otra'], answer: 'otro', reason: '*el refresco* → **otro** (ohne *un*).' },
    { type: 'choice', prompt: 'No tengo ___ problema.', options: ['ningún', 'ninguno', 'nada'], answer: 'ningún', reason: 'vor m. Sg. → **ningún**.' },
    {
      type: 'gap',
      instruction: 'Setze die passende Form von *todo* ein.',
      text: '___ los alumnos tienen móvil.',
      answers: ['todos'],
      reason: '*los alumnos* → **todos** los alumnos.',
    },
    {
      type: 'gap',
      instruction: 'Setze die passende Form von *demasiado* ein.',
      text: 'Hay ___ coches en esta calle.',
      answers: ['demasiados'],
      reason: '*los coches* → **demasiados**.',
    },
    {
      type: 'gap',
      instruction: 'Setze *algo, alguien, nada* oder *nadie* ein.',
      text: 'No conozco a ___ en el nuevo instituto.',
      answers: ['nadie'],
      reason: '*no* … *a* **nadie**.',
    },
    {
      type: 'fix',
      wrong: 'Hoy hace mucho calor y estoy mucho cansado.',
      answers: ['Hoy hace mucho calor y estoy muy cansado.'],
      reason: 'vor einem Adjektiv → **muy**.',
    },
    { type: 'fix', wrong: 'Estudio todo los días.', answers: ['Estudio todos los días.'], reason: '*los días* → **todos**.' },
    { type: 'translate', de: 'noch ein Kaffee', answers: ['otro café'], reason: '**otro** – ohne *un*.' },
  ],
}

export default unit
