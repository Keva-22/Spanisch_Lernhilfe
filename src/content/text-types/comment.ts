import type { TextType } from '../types.ts'

// Kommentar (Stellungnahme) für B1: Bezug zum Text, These, Argumente, Gegenargument, Schluss. Mustertexte selbst geschrieben.
const textType: TextType = {
  id: 'comment',
  title: 'Kommentar (Stellungnahme)',
  grade: 8,
  cefr: 'B1',
  order: 5,
  description:
    'Kommentar zu einem Zeitungsartikel, einer Aussage oder einem aktuellen Thema – z. B. für die Online-Ausgabe einer Zeitung oder die Schülerzeitung. Du beziehst dich auf den Text, sagst klar deine Meinung, begründest sie mit Argumenten und Beispielen, gehst auf ein Gegenargument ein und schließt mit Fazit und Vorschlag. Sachlich, ohne Umgangssprache. Umfang 180–220 Wörter.',
  structure: [
    {
      part: 'Titel',
      goal: 'zeigt deine Position',
      tip: 'Kurz und pointiert: eine Frage mit Antwort oder eine klare Aussage. Der Titel verrät schon, wohin dein Kommentar geht.',
      phrases: [
        { es: '¿Prohibir el móvil en clase? Sí, por favor.', de: 'Handyverbot im Unterricht? Ja, bitte.' },
        { es: '¡Turismo sí, pero no así!', de: 'Tourismus ja, aber nicht so!' },
        { es: 'Cuatro días de clase no son la solución', de: 'Vier Schultage sind nicht die Lösung' },
      ],
    },
    {
      part: 'Einleitung: Bezug zum Text',
      goal: 'Quelle, Thema, Position des Autors',
      tip: 'Nenne den Text und fasse die Position des Autors in **einem** Satz mit eigenen Worten zusammen (indirekte Rede, 8.1). Dann sag kurz, warum das Thema wichtig ist.',
      phrases: [
        { es: 'En el artículo «…», publicado en …, el autor afirma que …', de: 'Im Artikel „…“, erschienen in …, behauptet der Autor, dass …' },
        { es: 'La autora defiende la idea de que …', de: 'Die Autorin vertritt die Ansicht, dass …' },
        { es: 'Según el texto, …', de: 'Laut dem Text …' },
        { es: 'Últimamente se habla mucho de …', de: 'In letzter Zeit spricht man viel über …' },
        { es: 'Es un tema que nos afecta a todos.', de: 'Es ist ein Thema, das uns alle betrifft.' },
      ],
    },
    {
      part: 'Deine Meinung',
      goal: 'klar Position beziehen',
      tip: 'Sag gleich am Anfang, ob du zustimmst, teilweise zustimmst oder widersprichst. Achtung: *creo que* + Indicativo, aber *no creo que* + Subjuntivo (7.5).',
      phrases: [
        { es: 'En mi opinión, … / Desde mi punto de vista, …', de: 'Meiner Meinung nach … / Aus meiner Sicht …' },
        { es: 'Estoy totalmente de acuerdo con el autor.', de: 'Ich stimme dem Autor völlig zu.' },
        { es: 'La autora tiene razón solo en parte.', de: 'Die Autorin hat nur teilweise recht.' },
        { es: 'No estoy de acuerdo con la idea de que …', de: 'Ich bin nicht einverstanden mit der Ansicht, dass …' },
        { es: 'No creo que + Subjuntivo', de: 'Ich glaube nicht, dass …' },
      ],
    },
    {
      part: 'Argumente',
      goal: 'begründen, Beispiele',
      tip: 'Zwei Argumente, jedes mit einem Beispiel, einer Erfahrung oder einer Zahl. Ordne sie mit *en primer lugar … en segundo lugar … además*.',
      phrases: [
        { es: 'En primer lugar, … En segundo lugar, …', de: 'Erstens … Zweitens …' },
        { es: 'Además, … / Otro argumento es que …', de: 'Außerdem … / Ein weiteres Argument ist, dass …' },
        { es: 'Por ejemplo, en mi instituto …', de: 'Zum Beispiel an meiner Schule …' },
        { es: 'Esto demuestra que …', de: 'Das zeigt, dass …' },
        { es: 'Es importante que + Subjuntivo', de: 'Es ist wichtig, dass …' },
      ],
    },
    {
      part: 'Gegenargument',
      goal: 'andere Sicht nennen und entkräften',
      tip: 'Ein guter Kommentar nimmt die Gegenseite ernst: Nenne ein Gegenargument und erkläre, warum es dich nicht überzeugt.',
      phrases: [
        { es: 'Es verdad que …, pero …', de: 'Es stimmt, dass …, aber …' },
        { es: 'Algunos piensan que …; sin embargo, …', de: 'Manche denken, dass …; jedoch …' },
        { es: 'Aunque + Indicativo, …', de: 'Obwohl …' },
        { es: 'Por otro lado, hay que reconocer que …', de: 'Andererseits muss man zugeben, dass …' },
        { es: 'No hay que olvidar que …', de: 'Man darf nicht vergessen, dass …' },
      ],
    },
    {
      part: 'Schluss',
      goal: 'Fazit, Vorschlag, Frage',
      tip: 'Fasse deine Meinung in einem Satz zusammen und mach einen Vorschlag oder stell den Leser:innen eine Frage. Keine neuen Argumente.',
      phrases: [
        { es: 'En conclusión, … / En definitiva, …', de: 'Abschließend … / Alles in allem …' },
        { es: 'Por todo esto, creo que …', de: 'Aus all diesen Gründen glaube ich, dass …' },
        { es: 'Propongo que + Subjuntivo', de: 'Ich schlage vor, dass …' },
        { es: 'Sería bueno que + Imperfecto de subjuntivo', de: 'Es wäre gut, wenn …' },
        { es: 'Si yo fuera …, + Condicional', de: 'Wenn ich … wäre, würde ich …' },
      ],
    },
  ],
  phrases: [
    {
      title: 'Meinung äußern',
      items: [
        { es: 'en mi opinión / desde mi punto de vista', de: 'meiner Meinung nach / aus meiner Sicht' },
        { es: 'a mi modo de ver', de: 'so wie ich es sehe' },
        { es: 'creo que / pienso que / me parece que + Indicativo', de: 'ich glaube / denke / finde, dass …' },
        { es: 'no creo que / no pienso que + Subjuntivo', de: 'ich glaube / denke nicht, dass …' },
        { es: 'estoy convencido/-a de que …', de: 'ich bin überzeugt, dass …' },
      ],
    },
    {
      title: 'Zustimmen & widersprechen',
      items: [
        { es: 'estoy (totalmente) de acuerdo con …', de: 'ich stimme … (völlig) zu' },
        { es: 'el autor tiene razón cuando dice que …', de: 'der Autor hat recht, wenn er sagt, dass …' },
        { es: 'no comparto esta opinión', de: 'diese Meinung teile ich nicht' },
        { es: 'no estoy de acuerdo en absoluto', de: 'ich bin überhaupt nicht einverstanden' },
        { es: 'es cierto que …, pero …', de: 'es stimmt, dass …, aber …' },
      ],
    },
    {
      title: 'Argumentieren',
      items: [
        { es: 'en primer lugar / en segundo lugar', de: 'erstens / zweitens' },
        { es: 'además / otro argumento es que …', de: 'außerdem / ein weiteres Argument ist, dass …' },
        { es: 'ya que / puesto que', de: 'da, weil' },
        { es: 'por eso / por lo tanto', de: 'deshalb / daher' },
        { es: 'por un lado … por otro lado …', de: 'einerseits … andererseits …' },
        { es: 'sin embargo', de: 'jedoch' },
      ],
    },
    {
      title: 'Schluss & Vorschläge',
      items: [
        { es: 'en conclusión / en definitiva', de: 'abschließend / alles in allem' },
        { es: 'por todo esto', de: 'aus all diesen Gründen' },
        { es: 'propongo que + Subjuntivo', de: 'ich schlage vor, dass …' },
        { es: 'habría que + Infinitiv', de: 'man müsste …' },
        { es: 'sería bueno que + Imperfecto de subjuntivo', de: 'es wäre gut, wenn …' },
      ],
    },
  ],
  models: [
    {
      title: '¿Prohibir los vuelos cortos? Sí, pero con alternativas',
      unit: 'b1-u4',
      task: 'En la web de un periódico español lees el artículo «Volar es un lujo que el planeta no puede pagar». La autora pide prohibir los vuelos cortos dentro de Europa. Escribe un comentario para la web del periódico.',
      points: ['resumir la idea principal del artículo', 'dar tu opinión con argumentos y ejemplos', 'proponer alternativas'],
      body: [
        [
          '¿Prohibir los vuelos cortos? Sí, pero con alternativas',
          'En el artículo «Volar es un lujo que el planeta no puede pagar», la autora afirma que habría que prohibir los vuelos cortos dentro de Europa, porque contaminan mucho más que el tren. Es un tema que nos afecta a todos.',
        ],
        [
          '',
          'En mi opinión, la autora tiene razón. En primer lugar, un avión produce mucho más CO₂ por pasajero que un tren. En segundo lugar, muchos vuelos no ahorran tiempo. Por ejemplo, el vuelo de Viena a Múnich dura una hora, pero con el viaje al aeropuerto y los controles se tarda casi lo mismo que en tren. Además, en el tren se puede leer, trabajar o mirar el paisaje.',
        ],
        [
          '',
          'Es verdad que el tren a menudo es más caro y que algunas regiones no tienen buenas conexiones. Sin embargo, no creo que la solución sea seguir volando como hasta ahora. Es importante que los gobiernos inviertan en trenes nocturnos y que los billetes sean más baratos para los jóvenes.',
        ],
        [
          '',
          'En conclusión, prohibir los vuelos cortos solo funciona si hay buenas alternativas. Si yo fuera ministro de Transportes, empezaría por bajar el precio del tren. ¿Y vosotros? ¿Cuándo fue la última vez que viajasteis en tren?',
        ],
      ],
      grammar: 'indirekte Rede (la autora afirma que …) · no creo que / es importante que + Subjuntivo · Si yo fuera …, empezaría … (8.4) · se tarda, se puede (8.3)',
    },
    {
      title: 'Un año sabático no es tiempo perdido',
      unit: 'b1-u5',
      task: 'En una revista juvenil lees el artículo «Año sabático: un año perdido». El autor opina que los jóvenes deberían empezar a estudiar o a trabajar justo después del instituto. Escribe un comentario.',
      points: ['resumir la opinión del autor', 'dar tu opinión con argumentos y ejemplos', 'contar qué piensas hacer tú después del instituto'],
      body: [
        [
          'Un año sabático no es tiempo perdido',
          'En su artículo «Año sabático: un año perdido», el autor sostiene que los jóvenes deberían empezar la universidad o un trabajo justo después del instituto. Según él, un año de pausa solo sirve para viajar y perder el ritmo de estudio.',
        ],
        [
          '',
          'No estoy de acuerdo con esta idea. En primer lugar, muchos jóvenes todavía no saben qué quieren estudiar. Unas prácticas o un voluntariado pueden ayudarlos a descubrir sus intereses. Por ejemplo, mi prima trabajó seis meses en un hospital y después decidió estudiar Enfermería. Además, vivir en otro país nos hace más independientes y mejora nuestros idiomas.',
        ],
        [
          '',
          'Es cierto que algunos pasan el año sin hacer nada. Sin embargo, esto no es un argumento contra el año sabático, sino contra una mala planificación. Por eso, es importante que el año sabático tenga un plan claro. Yo, por ejemplo, terminaré la Matura en junio y me gustaría trabajar unos meses en España antes de empezar la universidad.',
        ],
        [
          '',
          'En definitiva, un año sabático bien organizado no es un año perdido, sino una inversión en el futuro. Propongo que los institutos informen mejor sobre estas posibilidades y que las universidades valoren esta experiencia.',
        ],
      ],
      grammar: 'según él (indirekte Rede) · es importante que / propongo que + Subjuntivo · Futuro (terminaré) · no es …, sino …',
    },
    {
      title: '¿Los jóvenes ya no leen? Leemos de otra manera',
      unit: 'b1-u6',
      task: 'En la web de una revista cultural aparece el artículo «Generación sin libros». El autor dice que los jóvenes ya no leen porque solo usan el móvil. Escribe un comentario.',
      points: ['resumir la tesis del autor', 'dar tu opinión sobre los hábitos de lectura de los jóvenes', 'proponer cómo se puede animar a leer'],
      body: [
        [
          '¿Los jóvenes ya no leen? Leemos de otra manera',
          'En el artículo «Generación sin libros», el autor afirma que los jóvenes ya no leen porque pasan todo el día con el móvil. Para él, el libro está desapareciendo y, con él, la cultura.',
        ],
        [
          '',
          'Desde mi punto de vista, el autor tiene razón solo en parte. Es verdad que muchos jóvenes leen menos novelas que antes. Sin embargo, no creo que lean menos en general. En primer lugar, leemos mucho en internet: noticias, blogs, foros y hasta las letras de nuestras canciones favoritas. En segundo lugar, muchos de mis amigos leen libros electrónicos o escuchan audiolibros en el autobús. Por ejemplo, mi mejor amiga ha leído una saga fantástica entera en el móvil.',
        ],
        [
          '',
          'Por otro lado, hay que reconocer que leer en una pantalla no es lo mismo: nos distraemos más con los mensajes y, después de una hora, nos cansamos antes. Por eso, para leer una novela, a veces es mejor apagar las notificaciones o usar un libro de papel.',
        ],
        [
          '',
          'En conclusión, los jóvenes no han dejado de leer, sino que leen de otra manera. Para animarlos, sería bueno que las bibliotecas ofrecieran libros electrónicos gratis y que en clase se leyeran libros actuales. ¿Y vosotros? ¿Qué leéis?',
        ],
      ],
      grammar: 'Pretérito perfecto (ha leído, han dejado) · no creo que + Subjuntivo · sería bueno que + Imperfecto de subjuntivo (8.4) · se leyeran (8.3)',
    },
  ],
  highlight: [
    'En el artículo',
    'En su artículo',
    'la autora afirma que',
    'el autor afirma que',
    'el autor sostiene que',
    'Según él',
    'Para él',
    'Es un tema que nos afecta a todos',
    'En mi opinión',
    'Desde mi punto de vista',
    'tiene razón',
    'solo en parte',
    'No estoy de acuerdo',
    'En primer lugar',
    'En segundo lugar',
    'Por ejemplo',
    'Además',
    'Es verdad que',
    'Es cierto que',
    'Sin embargo',
    'no creo que',
    'Es importante que',
    'es importante que',
    'Por eso',
    'Por otro lado, hay que reconocer que',
    'En conclusión',
    'En definitiva',
    'Si yo fuera',
    'Propongo que',
    'sería bueno que',
    'me gustaría',
    '¿Y vosotros?',
  ],
  checklist: [
    'Titel, der deine Position zeigt',
    'Bezug zum Text: Quelle und Hauptgedanke in einem Satz, mit eigenen Worten (*En el artículo …, el autor afirma que …*)',
    'Klare Meinung gleich am Anfang (*En mi opinión, …*, *Estoy de acuerdo solo en parte*)',
    'Mindestens zwei Argumente mit Beispielen, geordnet (*en primer lugar, en segundo lugar, además*)',
    'Ein Gegenargument genannt und entkräftet (*Es verdad que …, pero …*, *sin embargo*)',
    'Schluss mit Fazit und Vorschlag – keine neuen Argumente (*En conclusión, … Propongo que …*)',
    'Subjuntivo richtig: *no creo que, es importante que, propongo que* + Subjuntivo',
    'Sachlicher Ton ohne Umgangssprache · 180–220 Wörter',
  ],
  words: [180, 220],
  template:
    'Título\n\nEn el artículo «…», el autor / la autora afirma que … Es un tema que …\n\nEn mi opinión, … En primer lugar, … En segundo lugar, … Por ejemplo, …\n\nEs verdad que …, pero … Sin embargo, no creo que …\n\nEn conclusión, … Propongo que …',
  checks: [
    { type: 'words' },
    {
      type: 'phrases',
      label: 'Bezug zum Text',
      min: 1,
      items: ['en el artículo', 'en su artículo', 'en el texto', 'según el texto', 'según el autor', 'según la autora', 'afirma que', 'sostiene que', 'defiende'],
    },
    {
      type: 'phrases',
      label: 'Meinung',
      min: 2,
      items: ['en mi opinión', 'desde mi punto de vista', 'a mi modo de ver', 'creo que', 'pienso que', 'me parece que', 'estoy de acuerdo', 'tiene razón', 'estoy convencido', 'estoy convencida'],
    },
    {
      type: 'phrases',
      label: 'Gegenargument',
      min: 1,
      items: ['es verdad que', 'es cierto que', 'sin embargo', 'aunque', 'por otra parte', 'por otro lado', 'algunos piensan', 'hay que reconocer'],
    },
    {
      type: 'phrases',
      label: 'Konnektoren',
      min: 4,
      items: ['en primer lugar', 'en segundo lugar', 'además', 'por ejemplo', 'por eso', 'por lo tanto', 'ya que', 'puesto que', 'sin embargo', 'aunque', 'por una parte', 'por otra parte', 'por un lado', 'por otro lado', 'esto demuestra'],
    },
    { type: 'phrases', label: 'Schluss (en conclusión …)', min: 1, items: ['en conclusión', 'para terminar', 'para concluir', 'en definitiva', 'por todo esto', 'en resumen'] },
  ],
}

export default textType
