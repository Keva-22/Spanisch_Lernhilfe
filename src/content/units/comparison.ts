import type { Unit } from '../types.ts'

const unit: Unit = {
  id: 'comparison',
  title: 'Komparativ & Superlativ',
  subtitle: 'más alto que, tan rápido como, el mejor de la clase, carísimo – vergleichen und steigern',
  grade: 6,
  area: 'grammar',
  cefr: 'A2',
  order: 6,
  prerequisites: ['adjectives'],
  keywords: [
    'Vergleich', 'Komparativ', 'Superlativ', 'Steigerung', 'más que', 'menos que', 'tan como', 'tanto como', 'mejor', 'peor',
    'mayor', 'menor', 'el más', '-ísimo', 'absoluter Superlativ', 'más de',
  ],

  summary: [
    {
      type: 'table',
      caption: 'Vergleichen und steigern',
      head: ['Deutsch', 'Spanisch', 'Beispiel'],
      rows: [
        ['mehr … als', 'más + Adjektiv + que', '*Ana es más alta que Pablo.*'],
        ['weniger … als', 'menos + Adjektiv + que', '*El tren es menos caro que el avión.*'],
        ['so … wie', 'tan + Adjektiv + como', '*Soy tan alto como mi padre.*'],
        ['so viel(e) … wie', 'tanto/-a/-os/-as + Nomen + como', '*Tengo tantos libros como tú.*'],
        ['der/die/das …ste', 'el/la + (Nomen) + más + Adjektiv + de', '*el chico más alto de la clase*'],
        ['sehr …, total …', 'Adjektiv + -ísimo/-a', '*caro → carísimo*'],
      ],
    },
    {
      type: 'table',
      caption: 'Unregelmäßig',
      head: ['Grundform', 'Komparativ', 'Superlativ'],
      rows: [
        ['bueno / bien', 'mejor', 'el/la mejor'],
        ['malo / mal', 'peor', 'el/la peor'],
        ['viejo (Alter)', 'mayor', 'el/la mayor'],
        ['joven (Alter)', 'menor', 'el/la menor'],
      ],
    },
    {
      type: 'list',
      items: [
        'mit Zahlen: **más de** / **menos de**: *más de diez personas*',
        'nach *que* und *como* das Subjektpronomen: *más alto que yo, tan rápido como tú*',
      ],
    },
  ],

  explanation: [
    {
      title: 'Mehr oder weniger: más … que, menos … que',
      blocks: [
        {
          type: 'text',
          text: 'Spanisch hat keine Endung wie „-er“ – man stellt **más** (mehr) oder **menos** (weniger) vor das Adjektiv. „als“ heißt **que**: *Madrid es más grande que Salzburgo.*',
        },
        {
          type: 'table',
          head: ['vor …', 'Beispiel', 'Deutsch'],
          rows: [
            ['Adjektiv', '*Mi hermano es más alto que yo.*', 'Mein Bruder ist größer als ich.'],
            ['Adverb', '*Ana corre más rápido que Pablo.*', 'Ana läuft schneller als Pablo.'],
            ['Nomen', '*Tengo menos deberes que tú.*', 'Ich habe weniger Hausübungen als du.'],
            ['nach dem Verb', '*Mi padre trabaja más que yo.*', 'Mein Vater arbeitet mehr als ich.'],
          ],
        },
        { type: 'text', text: 'Das Adjektiv richtet sich wie immer nach dem Nomen: *Lucía es más alta que Pablo. Estas zapatillas son más caras.*' },
        { type: 'text', text: 'Vor einer **Zahl** heißt „mehr als“ **más de**: *En mi clase hay más de veinte alumnos.*' },
      ],
    },
    {
      title: 'Gleich: tan … como, tanto … como',
      blocks: [
        {
          type: 'list',
          items: [
            '**tan** + Adjektiv/Adverb + **como**: *Soy tan alto como mi padre. Hablas tan bien como él.*',
            '**tanto/-a/-os/-as** + Nomen + **como** (angeglichen): *tanto dinero, tanta paciencia, tantos libros, tantas hermanas como tú*',
            'Verb + **tanto como**: *Mi madre trabaja tanto como mi padre.*',
          ],
        },
        { type: 'text', text: 'Verneint bedeutet es „nicht so … wie“: *No soy tan alto como tú. No tengo tanto tiempo como tú.*' },
      ],
    },
    {
      title: 'Unregelmäßig: mejor, peor, mayor, menor',
      blocks: [
        {
          type: 'table',
          head: ['Grundform', 'Komparativ', 'Beispiel'],
          rows: [
            ['bueno / bien', 'mejor (besser)', '*Messi juega mejor que yo.*'],
            ['malo / mal', 'peor (schlechter)', '*Hoy el tiempo está peor que ayer.*'],
            ['viejo (Alter)', 'mayor (älter)', '*Mi hermana es mayor que yo.*'],
            ['joven (Alter)', 'menor (jünger)', '*Mi primo es menor que yo.*'],
          ],
        },
        {
          type: 'text',
          text: '*mejor, peor, mayor, menor* haben im Singular dieselbe Form für männlich und weiblich, im Plural ein **-es**: *mis hermanos mayores, las mejores notas*.',
        },
        { type: 'text', text: 'Bei Größe sagt man *más grande / más pequeño*: *Mi habitación es más grande que la tuya.* *mayor/menor* verwendet man vor allem fürs **Alter**.' },
      ],
    },
    {
      title: 'Superlativ: el más … de',
      blocks: [
        {
          type: 'text',
          text: 'Der Superlativ („der höchste, die schönste …“) wird mit dem **bestimmten Artikel** + *más/menos* + Adjektiv gebildet. Den Bereich („in, von“) gibt **de** an: *la montaña más alta de Austria*.',
        },
        {
          type: 'table',
          head: ['Bauplan', 'Beispiel'],
          rows: [
            ['el/la + Nomen + más + Adjektiv + de', '*Es el chico más alto de la clase.*'],
            ['el/la + más + Adjektiv + de', '*Ana es la más rápida del equipo.*'],
            ['el/la + mejor/peor + Nomen + de', '*Es el mejor día del año.*'],
          ],
        },
        { type: 'text', text: 'Bei *mejor* und *peor* steht das Nomen **dahinter**: *la mejor película, el peor día*.' },
      ],
    },
    {
      title: 'Sehr …: die Endung -ísimo',
      blocks: [
        {
          type: 'text',
          text: '**-ísimo/-a** bedeutet „sehr, extrem“ (absoluter Superlativ). Ein Vokal am Ende fällt weg: *caro → carísimo, guapa → guapísima, fácil → facilísimo*.',
        },
        {
          type: 'table',
          head: ['Grundform', '-ísimo', 'Achtung'],
          rows: [
            ['caro, guapo, alto', 'carísimo, guapísimo, altísimo', 'Vokal weg'],
            ['fácil, difícil', 'facilísimo, dificilísimo', 'Akzent nur auf *-ísimo*'],
            ['rico, poco', 'riquísimo, poquísimo', '*c → qu*'],
            ['largo', 'larguísimo', '*g → gu*'],
            ['mucho', 'muchísimo', ''],
          ],
        },
        { type: 'text', text: '*-ísimo* ist stärker als *muy* – darum nie beides zusammen: ~~muy carísimo~~ → *carísimo*.' },
      ],
    },
    {
      title: 'Unterschied zum Deutschen',
      blocks: [
        {
          type: 'list',
          items: [
            'Statt der Endung „-er“ steht **más** vor dem Adjektiv: „größer“ = *más grande*, „schneller“ = *más rápido*.',
            '„als“ = **que**, „wie“ = **como**: *más alto que yo, tan alto como yo*.',
            '„der höchste Berg Österreichs“ = *la montaña más alta de Austria* – mit **de** statt Genitiv.',
            '„mehr als zehn“ = *más de diez* – vor Zahlen **de** statt *que*.',
            '„älter/jünger“ bei Personen: lieber *mayor/menor* als *más viejo/más joven*.',
          ],
        },
      ],
    },
    {
      title: 'Typische Fehler',
      blocks: [
        { type: 'warning', text: '~~más alto como yo~~ → *más alto que yo* · ~~tan alto que yo~~ → *tan alto como yo*' },
        { type: 'warning', text: '~~tan amigos como tú~~ → *tantos amigos como tú* (vor Nomen *tanto/-a/-os/-as*)' },
        { type: 'warning', text: '~~más bien que yo~~ → *mejor que yo* · ~~más malo~~ → *peor* · ~~más mayor~~ → *mayor*' },
        { type: 'warning', text: '~~el más alto en la clase~~ → *el más alto de la clase*' },
        { type: 'warning', text: '~~más que diez personas~~ → *más de diez personas*' },
        { type: 'warning', text: '~~muy riquísimo~~ → *riquísimo* · ~~ricísimo~~ → *riquísimo*' },
        { type: 'warning', text: '~~más alta que mí~~ → *más alta que yo*' },
      ],
    },
    {
      title: 'Merkhilfe',
      blocks: [
        { type: 'tip', text: '**que = als, como = wie** – genau wie im Deutschen: „größer als“ = *más grande que*, „so groß wie“ = *tan grande como*.' },
        { type: 'tip', text: '**Die vier Unregelmäßigen:** *mejor, peor, mayor, menor* – nie mit *más*.' },
        { type: 'tip', text: '**Superlativ = Artikel + más + de:** *el más alto de la clase*.' },
        { type: 'tip', text: '**-ísimo** ersetzt *muy*: *muy caro = carísimo*.' },
      ],
    },
  ],

  examples: [
    { es: 'Mi hermano es más alto que yo.', de: 'Mein Bruder ist größer als ich.' },
    { es: 'El tren es menos rápido que el avión, pero más cómodo.', de: 'Der Zug ist langsamer als das Flugzeug, aber bequemer.' },
    { es: 'Lucía es tan simpática como su hermana.', de: 'Lucía ist so nett wie ihre Schwester.' },
    { es: 'No tengo tanto tiempo como tú.', de: 'Ich habe nicht so viel Zeit wie du.' },
    { es: 'Para mí, el hockey sobre hielo es mejor que el fútbol.', de: 'Für mich ist Eishockey besser als Fußball.' },
    { es: 'Mi abuela es mayor que mi abuelo.', de: 'Meine Oma ist älter als mein Opa.' },
    { es: 'Mi hermana menor tiene doce años.', de: 'Meine jüngere Schwester ist zwölf.' },
    { es: 'El Großglockner es la montaña más alta de Austria.', de: 'Der Großglockner ist der höchste Berg Österreichs.' },
    { es: 'Hoy es el mejor día del año.', de: 'Heute ist der beste Tag des Jahres.' },
    { es: 'La paella de mi abuela está riquísima.', de: 'Die Paella meiner Oma schmeckt köstlich.' },
    { es: 'El examen de hoy es facilísimo.', de: 'Die Prüfung heute ist total leicht.' },
    { es: 'En mi clase hay más de veinte alumnos.', de: 'In meiner Klasse sind mehr als zwanzig Schüler.' },
  ],

  exercises: [
    // ---------- leicht ----------
    {
      id: 'comparison-e1',
      level: 'easy',
      instruction: 'Wähle das passende Wort.',
      tasks: [
        { type: 'choice', prompt: 'Ana es más alta ___ Pablo.', options: ['que', 'como', 'de'], answer: 'que', reason: '*más … que* (mehr … als).' },
        { type: 'choice', prompt: 'Soy tan alto ___ mi padre.', options: ['como', 'que', 'de'], answer: 'como', reason: '*tan … como* (so … wie).' },
        { type: 'choice', prompt: 'El tren es menos caro ___ el avión.', options: ['que', 'como', 'tan'], answer: 'que', reason: '*menos … que* (weniger … als).' },
        { type: 'choice', prompt: 'Mi gato es ___ gordo como tu perro.', options: ['tan', 'más', 'tanto'], answer: 'tan', reason: '*como* → Gleichheit → **tan** + Adjektiv.' },
        { type: 'choice', prompt: 'Tengo ___ amigos como tú.', options: ['tantos', 'tan', 'tantas'], answer: 'tantos', reason: 'vor Nomen: *tanto* angeglichen → *los amigos* → **tantos**.' },
        { type: 'choice', prompt: 'Hoy hace ___ calor como ayer.', options: ['tanto', 'tan', 'tanta'], answer: 'tanto', reason: '*el calor* (m. Sg.) → **tanto** calor.' },
        { type: 'choice', prompt: 'Madrid es ___ grande que Salzburgo.', options: ['más', 'tan', 'tanto'], answer: 'más', reason: '*que* → Ungleichheit → **más**.' },
        { type: 'choice', prompt: 'Hay ___ de treinta alumnos en el aula.', options: ['más', 'tan', 'mejor'], answer: 'más', reason: 'vor einer Zahl: **más de**.' },
        {
          type: 'choice',
          prompt: 'El examen de Matemáticas es ___ difícil que el de Inglés.',
          options: ['más', 'tan', 'muy'],
          answer: 'más',
          reason: '*que* → Vergleich mit **más**.',
        },
        {
          type: 'choice',
          prompt: 'Mi hermano tiene veinte años y yo dieciséis. Él es ___ que yo.',
          options: ['mayor', 'menor', 'mejor'],
          answer: 'mayor',
          reason: '„älter“ → **mayor**.',
        },
      ],
    },
    {
      id: 'comparison-e2',
      level: 'easy',
      instruction: '*mejor, peor, mayor* oder *menor*? Wähle.',
      tasks: [
        { type: 'choice', prompt: 'Messi juega ___ que yo: ¡es un genio!', options: ['mejor', 'peor', 'menor'], answer: 'mejor', reason: '*bien* → **mejor** (besser).' },
        { type: 'choice', prompt: 'Esta pizza es ___ que la otra: está fría.', options: ['peor', 'mejor', 'menor'], answer: 'peor', reason: 'kalt = schlechter → **peor**.' },
        { type: 'choice', prompt: 'Tengo dieciséis años; mi hermana ___ tiene diez.', options: ['menor', 'mayor', 'mejor'], answer: 'menor', reason: 'jünger → **menor**.' },
        { type: 'choice', prompt: 'Es el ___ día de mi vida: ¡estoy feliz!', options: ['mejor', 'peor', 'mayor'], answer: 'mejor', reason: 'glücklich → der beste Tag → **el mejor**.' },
        { type: 'choice', prompt: 'Mis abuelos son ___ que mis padres.', options: ['mayores', 'menores', 'mejores'], answer: 'mayores', reason: 'Großeltern sind älter → **mayores** (Plural *-es*).' },
        {
          type: 'choice',
          prompt: 'Hoy me siento ___ que ayer: ya no me duele la cabeza.',
          options: ['mejor', 'peor', 'mayor'],
          answer: 'mejor',
          reason: 'kein Kopfweh mehr → **mejor** (besser).',
        },
        { type: 'choice', prompt: 'Es la ___ película del año: ¡aburridísima!', options: ['peor', 'mejor', 'menor'], answer: 'peor', reason: 'total langweilig → **la peor** película.' },
        {
          type: 'choice',
          prompt: 'Este restaurante es ___ que el otro: la comida es más rica.',
          options: ['mejor', 'peor', 'mayor'],
          answer: 'mejor',
          reason: 'besseres Essen → **mejor**.',
        },
      ],
    },
    {
      id: 'comparison-e3',
      level: 'easy',
      instruction: 'Ordne zu: zuerst links antippen, dann rechts.',
      tasks: [
        {
          type: 'match',
          pairs: [
            ['bueno', 'mejor'],
            ['malo', 'peor'],
            ['viejo (Alter)', 'mayor'],
            ['joven (Alter)', 'menor'],
          ],
          reason: 'Die vier unregelmäßigen Komparative.',
        },
        {
          type: 'match',
          pairs: [
            ['caro', 'carísimo'],
            ['rico', 'riquísimo'],
            ['largo', 'larguísimo'],
            ['fácil', 'facilísimo'],
            ['guapo', 'guapísimo'],
          ],
          reason: 'Vokal weg + *-ísimo*; *c → qu*, *g → gu*.',
        },
      ],
    },

    // ---------- mittel ----------
    {
      id: 'comparison-m1',
      level: 'medium',
      instruction: 'Ergänze den Vergleich. In Klammern: + (mehr), − (weniger), = (gleich) oder die deutsche Bedeutung.',
      tasks: [
        { type: 'gap', text: 'Mi hermano es ___ alto que yo.', hint: '+', answers: ['más'], reason: 'mehr → **más** … *que*.' },
        { type: 'gap', text: 'El autobús es ___ rápido que el metro.', hint: '−', answers: ['menos'], reason: 'weniger → **menos** … *que*.' },
        { type: 'gap', text: 'Lucía es ___ simpática como su madre.', hint: '=', answers: ['tan'], reason: 'gleich + Adjektiv → **tan** … *como*.' },
        { type: 'gap', text: 'No tengo ___ dinero como tú.', hint: '=', answers: ['tanto'], reason: '*el dinero* (m. Sg.) → **tanto** … *como*.' },
        { type: 'gap', text: 'Mi padre trabaja ___ como mi madre.', hint: '=', answers: ['tanto'], reason: 'nach dem Verb → **tanto como**.' },
        { type: 'gap', text: 'Tengo ___ hermanas como tú.', hint: '=', answers: ['tantas'], reason: '*las hermanas* (w. Pl.) → **tantas**.' },
        { type: 'gap', text: 'Mi hermana canta ___ que yo.', hint: 'besser', answers: ['mejor'], reason: '*bien* → **mejor**.' },
        {
          type: 'gap',
          text: 'Mi primo es ___ que yo: tiene catorce años y yo dieciséis.',
          hint: 'jünger',
          answers: ['menor', 'más joven'],
          reason: 'jünger → **menor** (oder *más joven*).',
        },
        { type: 'gap', text: 'En el concierto hay ___ de mil personas.', hint: '+', answers: ['más'], reason: 'vor Zahlen → **más de**.' },
        { type: 'gap', text: 'Hoy hace ___ frío como ayer.', hint: '=', answers: ['tanto'], reason: '*el frío* (m. Sg.) → **tanto** frío.' },
      ],
    },
    {
      id: 'comparison-m2',
      level: 'medium',
      instruction: 'Superlativ und *-ísimo*: Setze das fehlende Wort ein.',
      tasks: [
        { type: 'gap', text: 'El Großglockner es la montaña ___ alta de Austria.', answers: ['más'], reason: 'Superlativ: *la montaña* **más** *alta*.' },
        { type: 'gap', text: 'Es el chico más simpático ___ la clase.', answers: ['de'], reason: 'Bereich des Superlativs → **de**.' },
        { type: 'gap', text: 'Para mí, el hockey es el ___ deporte del mundo.', hint: 'bueno', answers: ['mejor'], reason: '*bueno* → **el mejor** + Nomen.' },
        { type: 'gap', text: 'La paella está ___.', hint: 'rico, -ísimo', answers: ['riquísima'], reason: '*rico* → *c → qu*: **riquísima** (*la paella*).' },
        { type: 'gap', text: 'El examen es ___.', hint: 'fácil, -ísimo', answers: ['facilísimo'], reason: '*fácil* → **facilísimo** (nur ein Akzent).' },
        { type: 'gap', text: 'Estos zapatos son ___.', hint: 'caro, -ísimo', answers: ['carísimos'], reason: '*caro* → **carísimos** (m. Pl.).' },
        { type: 'gap', text: 'La película es ___.', hint: 'largo, -ísimo', answers: ['larguísima'], reason: '*largo* → *g → gu*: **larguísima**.' },
        {
          type: 'gap',
          text: 'Mi abuela es la persona ___ de la familia.',
          hint: 'alt',
          answers: ['mayor', 'más vieja'],
          reason: 'Alter → **la mayor** (oder *la más vieja*).',
        },
        {
          type: 'gap',
          text: 'Es el ___ restaurante de la ciudad: la comida es horrible.',
          hint: 'malo',
          answers: ['peor'],
          reason: '*malo* → **el peor** + Nomen.',
        },
        { type: 'gap', text: 'Después del partido estamos ___.', hint: 'cansado, -ísimo', answers: ['cansadísimos'], reason: '*cansado* → **cansadísimos** (wir, m. Pl.).' },
      ],
    },

    // ---------- schwer ----------
    {
      id: 'comparison-h1',
      level: 'hard',
      instruction: 'In jedem Satz steckt genau ein Fehler. Korrigiere ihn.',
      tasks: [
        { type: 'fix', wrong: 'Mi hermano es más alto como yo.', answers: ['Mi hermano es más alto que yo.'], reason: '*más … que*.' },
        { type: 'fix', wrong: 'Soy tan alto que mi padre.', answers: ['Soy tan alto como mi padre.'], reason: '*tan … como*.' },
        { type: 'fix', wrong: 'Tengo tan amigos como tú.', answers: ['Tengo tantos amigos como tú.'], reason: 'vor Nomen → **tantos** (angeglichen).' },
        { type: 'fix', wrong: 'Messi juega más bien que yo.', answers: ['Messi juega mejor que yo.'], reason: '*bien* → **mejor**.' },
        { type: 'fix', wrong: 'Es el chico más alto en la clase.', answers: ['Es el chico más alto de la clase.'], reason: 'Superlativ + **de**.' },
        { type: 'fix', wrong: 'La comida está muy riquísima.', answers: ['La comida está riquísima.', 'La comida está muy rica.'], reason: '*-ísimo* steht ohne *muy*.' },
        { type: 'fix', wrong: 'Hay más que diez personas.', answers: ['Hay más de diez personas.'], reason: 'vor Zahlen → **más de**.' },
        { type: 'fix', wrong: 'Mi abuelo es más mayor que mi abuela.', answers: ['Mi abuelo es mayor que mi abuela.'], reason: '*mayor* steht ohne *más*.' },
        { type: 'fix', wrong: 'Es la ciudad más bonito de España.', answers: ['Es la ciudad más bonita de España.'], reason: '*la ciudad* → **bonita**.' },
        { type: 'fix', wrong: 'Ana es más alta que mí.', answers: ['Ana es más alta que yo.'], reason: 'nach *que* (Vergleich) → **yo**.' },
      ],
    },
    {
      id: 'comparison-h2',
      level: 'hard',
      instruction: 'Übersetze ins Spanische.',
      tasks: [
        { type: 'translate', de: 'Ich bin größer als du.', answers: ['Soy más alto que tú.', 'Soy más alta que tú.'], reason: '*más* + Adjektiv + *que* + *tú*.' },
        { type: 'translate', de: 'Mein Bruder ist älter als ich.', answers: ['Mi hermano es mayor que yo.'], reason: 'älter → **mayor**; *que yo*.' },
        {
          type: 'translate',
          de: 'Der Zug ist so schnell wie das Auto.',
          answers: ['El tren es tan rápido como el coche.'],
          reason: '*tan* + Adjektiv + *como*; Spanien: *el coche*.',
        },
        { type: 'translate', de: 'Ich habe so viel Zeit wie du.', answers: ['Tengo tanto tiempo como tú.'], reason: '*el tiempo* → **tanto** … *como*.' },
        { type: 'translate', de: 'der beste Freund', answers: ['el mejor amigo'], reason: '*el mejor* + Nomen.' },
        {
          type: 'translate',
          de: 'die schönste Stadt Österreichs',
          answers: ['la ciudad más bonita de Austria', 'la ciudad más bella de Austria'],
          reason: 'Artikel + Nomen + *más* + Adjektiv + **de**.',
        },
        { type: 'translate', de: 'mehr als hundert Euro', answers: ['más de cien euros'], reason: 'vor Zahlen → **más de**; 100 = *cien*.' },
        {
          type: 'translate',
          de: 'Meine Schwester ist jünger als ich, aber sie ist größer. Sie ist die beste Schülerin der Klasse.',
          answers: ['Mi hermana es menor que yo, pero es más alta. Es la mejor alumna de la clase.'],
          free: true,
          reason: '*menor que yo*, *más alta*, *la mejor alumna de la clase*.',
        },
      ],
    },
    {
      id: 'comparison-h3',
      level: 'hard',
      instruction: 'Bilde den Satz: Tippe die Wörter in der richtigen Reihenfolge an.',
      tasks: [
        {
          type: 'order',
          words: ['mi', 'casa', 'es', 'más', 'grande', 'que', 'tu', 'piso'],
          de: 'Mein Haus ist größer als deine Wohnung.',
          reason: '*más* + Adjektiv + *que*.',
        },
        { type: 'order', words: ['es', 'el', 'mejor', 'jugador', 'del', 'equipo'], de: 'Er ist der beste Spieler der Mannschaft.', reason: '*el mejor* + Nomen + *de*.' },
        { type: 'order', words: ['no', 'tengo', 'tanto', 'tiempo', 'como', 'tú'], de: 'Ich habe nicht so viel Zeit wie du.', reason: '*tanto* + Nomen + *como*.' },
        { type: 'order', words: ['la', 'paella', 'está', 'riquísima'], de: 'Die Paella schmeckt köstlich.', reason: '*rico* → *riquísima*.' },
      ],
    },
  ],

  test: [
    { type: 'choice', prompt: 'Pablo es más alto ___ Ana.', options: ['que', 'como', 'de'], answer: 'que', reason: '*más … que*.' },
    { type: 'choice', prompt: 'Soy tan rápido ___ tú.', options: ['como', 'que', 'de'], answer: 'como', reason: '*tan … como*.' },
    { type: 'choice', prompt: 'Mi hermano juega ___ que yo.', options: ['mejor', 'más bien', 'mayor'], answer: 'mejor', reason: '*bien* → **mejor**.' },
    { type: 'choice', prompt: 'Es la chica más simpática ___ la clase.', options: ['de', 'en', 'que'], answer: 'de', reason: 'Superlativ + **de**.' },
    {
      type: 'gap',
      instruction: 'Ergänze *tan, tanto, tanta, tantos* oder *tantas*.',
      text: 'Tengo ___ libros como tú.',
      answers: ['tantos'],
      reason: '*los libros* → **tantos**.',
    },
    { type: 'gap', instruction: 'Bilde die Form auf *-ísimo*.', text: 'El hotel es ___.', hint: 'caro', answers: ['carísimo'], reason: '*caro* → **carísimo**.' },
    {
      type: 'gap',
      instruction: 'Setze die passende Form ein.',
      text: 'Mi abuela es ___ que mi abuelo.',
      hint: 'älter',
      answers: ['mayor'],
      reason: 'älter → **mayor**.',
    },
    { type: 'fix', wrong: 'Hay más que veinte alumnos.', answers: ['Hay más de veinte alumnos.'], reason: 'vor Zahlen → **más de**.' },
    { type: 'fix', wrong: 'Mi hermana es más alta como yo.', answers: ['Mi hermana es más alta que yo.'], reason: '*más … que*.' },
    { type: 'translate', de: 'der schlechteste Film', answers: ['la peor película'], reason: '*la película* → **la peor película**.' },
  ],
}

export default unit
