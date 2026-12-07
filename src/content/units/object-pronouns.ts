import type { Unit } from '../types.ts'

const unit: Unit = {
  id: 'object-pronouns',
  title: 'Objektpronomen: lo, la, le, se lo …',
  subtitle: 'wen? was? wem? – lo veo, le escribo, se lo doy, conmigo, para ti',
  grade: 6,
  area: 'grammar',
  cefr: 'A2',
  order: 5,
  prerequisites: ['present-regular', 'gustar'],
  keywords: [
    'Objektpronomen', 'Pronomen', 'direktes Objekt', 'indirektes Objekt', 'Akkusativ', 'Dativ', 'lo', 'la', 'le', 'los', 'las',
    'les', 'se lo', 'me lo', 'te lo', 'conmigo', 'contigo', 'para mí', 'para ti', 'Stellung der Pronomen', 'leísmo',
  ],

  summary: [
    {
      type: 'table',
      caption: 'Objektpronomen',
      head: ['', 'direkt (wen? was?)', 'indirekt (wem?)', 'nach Präposition'],
      rows: [
        ['yo', 'me', 'me', 'mí · conmigo'],
        ['tú', 'te', 'te', 'ti · contigo'],
        ['él/ella/usted', 'lo / la', 'le (→ se)', 'él / ella / usted'],
        ['nosotros/-as', 'nos', 'nos', 'nosotros/-as'],
        ['vosotros/-as', 'os', 'os', 'vosotros/-as'],
        ['ellos/ellas/ustedes', 'los / las', 'les (→ se)', 'ellos / ellas / ustedes'],
      ],
    },
    {
      type: 'list',
      items: [
        'Stellung: **vor** dem konjugierten Verb (*Lo compro. No lo compro.*) – an Infinitiv, Gerundium und bejahten Imperativ **angehängt** (*Voy a comprarlo. ¡Cómpralo!*).',
        'Zwei Pronomen: indirekt vor direkt – *me lo, te la*; *le/les* + *lo/la* → **se lo, se la**: *Se lo doy.*',
        'männliche Person: *lo* – in Spanien auch *le*: *A Pablo lo/le conozco.*',
        '*con* + *mí/ti* = **conmigo, contigo**.',
      ],
    },
  ],

  explanation: [
    {
      title: 'Direkte Objektpronomen (wen? was?)',
      blocks: [
        {
          type: 'text',
          text: 'Das direkte Objekt beantwortet die Frage **wen?** oder **was?** Statt das Nomen zu wiederholen, nimmt man ein Pronomen. Es richtet sich nach Geschlecht und Zahl des Nomens.',
        },
        {
          type: 'table',
          head: ['Person', 'Pronomen', 'Beispiel'],
          rows: [
            ['yo', 'me', '*Mis padres me llaman.* – Meine Eltern rufen mich an.'],
            ['tú', 'te', '*Te espero aquí.* – Ich warte hier auf dich.'],
            ['él/ella/usted', 'lo / la', '*¿El libro? Lo tengo. ¿La película? La veo hoy.*'],
            ['nosotros/-as', 'nos', '*La profesora nos ayuda.*'],
            ['vosotros/-as', 'os', '*Os invito a mi fiesta.*'],
            ['ellos/ellas/ustedes', 'los / las', '*¿Los billetes? Los compro yo. ¿Las fotos? Las mando.*'],
          ],
        },
        {
          type: 'text',
          text: 'Bei männlichen **Personen** hört man in Spanien oft *le* statt *lo*: *¿Conoces a Pablo? – Sí, lo conozco.* = *Sí, le conozco.* Beides ist richtig. Bei Sachen und Frauen nie *le*: *la conozco*.',
        },
        { type: 'text', text: 'Neutrales **lo** steht für „es“ = einen ganzen Satz oder Gedanken: *No lo sé.* (Ich weiß es nicht.) *¿Lo entiendes?*' },
      ],
    },
    {
      title: 'Indirekte Objektpronomen (wem?)',
      blocks: [
        { type: 'text', text: 'Das indirekte Objekt beantwortet die Frage **wem?** – oft bei *dar, regalar, escribir, decir, explicar, mandar, prestar* und bei *gustar*.' },
        {
          type: 'table',
          head: ['Person', 'Pronomen', 'Beispiel'],
          rows: [
            ['yo', 'me', '*Mi abuela me regala un jersey.*'],
            ['tú', 'te', '*¿Te explico el ejercicio?*'],
            ['él/ella/usted', 'le', '*Le escribo un mensaje a mi madre.*'],
            ['nosotros/-as', 'nos', '*El profesor nos da los exámenes.*'],
            ['vosotros/-as', 'os', '*Os mando las fotos.*'],
            ['ellos/ellas/ustedes', 'les', '*Les compro un regalo a mis padres.*'],
          ],
        },
        {
          type: 'text',
          text: '*le* und *les* gelten für Männer **und** Frauen. Oft steht die Person zusätzlich mit *a* im Satz – das ist kein Fehler, sondern normal: *Le doy el libro a Ana. A mis padres les gusta el cine.*',
        },
      ],
    },
    {
      title: 'Wo steht das Pronomen?',
      blocks: [
        {
          type: 'list',
          items: [
            '**vor** dem konjugierten Verb: *Lo compro.* – mit Verneinung: *No lo compro.*',
            'mit Infinitiv: angehängt **oder** vor dem konjugierten Verb: *Voy a comprarlo.* = *Lo voy a comprar.*',
            'mit Gerundium: angehängt **oder** davor: *Estoy leyéndolo.* = *Lo estoy leyendo.*',
            'bejahter Imperativ: immer angehängt: *¡Cómpralo! ¡Dímelo!* (mehr in Einheit 6.9)',
          ],
        },
        {
          type: 'warning',
          text: 'Wird ein Pronomen angehängt, braucht das Gerundium (und der Imperativ) oft einen **Akzent**, damit die Betonung bleibt: *leyendo* → *leyéndolo*, *compra* → *cómpralo*.',
        },
      ],
    },
    {
      title: 'Zwei Pronomen: me lo, te la, se lo',
      blocks: [
        { type: 'text', text: 'Stehen zwei Pronomen zusammen, kommt **indirekt vor direkt** (wem? vor was?): *¿Me prestas tu bici? – Sí, te la presto.*' },
        {
          type: 'text',
          text: 'Aus *le* oder *les* wird vor *lo, la, los, las* immer **se**: ~~le lo~~ → *se lo*. *¿Le das el regalo a Pablo? – Sí, se lo doy.* *¿Les mandas las fotos? – Sí, se las mando.*',
        },
        {
          type: 'table',
          head: ['wem?', '+ lo / la / los / las', 'Beispiel'],
          rows: [
            ['me', 'me lo, me la …', '*Me lo explica.*'],
            ['te', 'te lo, te la …', '*Te la presto.*'],
            ['le / les', '**se** lo, **se** la …', '*Se lo doy.*'],
            ['nos', 'nos lo, nos la …', '*Nos lo cuenta.*'],
            ['os', 'os lo, os la …', '*Os las mando.*'],
          ],
        },
      ],
    },
    {
      title: 'Nach Präpositionen: para mí, conmigo',
      blocks: [
        {
          type: 'text',
          text: 'Nach Präpositionen (*para, de, sin, a, en, por …*) stehen **mí** und **ti** – bei den anderen Personen die Subjektpronomen: *para mí, para ti, para él, sin nosotros, de vosotros, con ellas*.',
        },
        { type: 'text', text: 'Mit *con* gibt es zwei Sonderformen: **conmigo** (mit mir) und **contigo** (mit dir). Sonst normal: *con él, con usted, con nosotros*.' },
        { type: 'warning', text: '*mí* (mir/mich) hat einen Akzent – *mi* (mein) nicht. *ti* hat **nie** einen Akzent: *para ti*.' },
      ],
    },
    {
      title: 'Unterschied zum Deutschen',
      blocks: [
        {
          type: 'list',
          items: [
            'Deutsch: Pronomen **nach** dem Verb („Ich sehe ihn“) – Spanisch: **vor** dem Verb: *Lo veo.*',
            'Spanisch nennt die Person oft doppelt: *Le doy el libro a Juan.* – im Deutschen nur einmal: „Ich gebe Juan das Buch.“',
            '„es“ als Objekt = *lo*: „Ich weiß es.“ = *Lo sé.*',
            'Die Höflichkeitsform „Sie/Ihnen“ hat dieselben Formen wie „er/sie“: *¿Le traigo la carta?* (Soll ich Ihnen die Karte bringen?)',
            'Einige Verben haben im Deutschen ein anderes Objekt: *ayudar a alguien* (jemandem helfen) → *la ayudo*; *preguntar a alguien* (jemanden fragen) → *le pregunto*.',
          ],
        },
      ],
    },
    {
      title: 'Typische Fehler',
      blocks: [
        { type: 'warning', text: '~~Veo lo.~~ → *Lo veo.* · ~~Escribo le.~~ → *Le escribo.*' },
        { type: 'warning', text: '~~Le lo doy.~~ → *Se lo doy.* · ~~Les las mando.~~ → *Se las mando.*' },
        { type: 'warning', text: '~~Lo escribo una carta.~~ → *Le escribo una carta.* (wem? → *le*)' },
        { type: 'warning', text: '~~¿Los zapatos? Las compro.~~ → *Los compro.* (Geschlecht des Nomens!)' },
        { type: 'warning', text: '~~Quiero lo comprar.~~ → *Quiero comprarlo.* oder *Lo quiero comprar.*' },
        { type: 'warning', text: '~~Estoy leyendolo.~~ → *Estoy leyéndolo.*' },
        { type: 'warning', text: '~~con mí~~ → *conmigo* · ~~para yo~~ → *para mí* · ~~para tí~~ → *para ti*' },
      ],
    },
    {
      title: 'Merkhilfe',
      blocks: [
        { type: 'tip', text: '**Wen oder was?** → *lo, la, los, las* · **Wem?** → *le, les*.' },
        { type: 'tip', text: '**Zwei L hintereinander gibt es nicht:** *le lo* → *se lo*.' },
        { type: 'tip', text: '**Pronomen vor das konjugierte Verb** – oder hinten an Infinitiv, Gerundium und Imperativ.' },
        { type: 'tip', text: '**con + mí/ti = conmigo, contigo** – alle anderen bleiben: *con él, con nosotros*.' },
      ],
    },
  ],

  examples: [
    { es: '¿Tienes mi libro? – Sí, lo tengo en la mochila.', de: 'Hast du mein Buch? – Ja, ich habe es im Rucksack.' },
    { es: '¿Conoces a Lucía? – Sí, la conozco del instituto.', de: 'Kennst du Lucía? – Ja, ich kenne sie aus der Schule.' },
    { es: 'Le escribo un mensaje a mi madre.', de: 'Ich schreibe meiner Mutter eine Nachricht.' },
    { es: 'A mis abuelos les regalo un libro.', de: 'Meinen Großeltern schenke ich ein Buch.' },
    { es: '¿Me prestas tu bici? – Sí, te la presto.', de: 'Leihst du mir dein Rad? – Ja, ich leihe es dir.' },
    { es: '¿Le das el regalo a Pablo? – Sí, se lo doy mañana.', de: 'Gibst du Pablo das Geschenk? – Ja, ich gebe es ihm morgen.' },
    { es: '¿Las entradas? Voy a comprarlas hoy.', de: 'Die Eintrittskarten? Die kaufe ich heute.' },
    { es: '¿Y el libro? – Lo estoy leyendo ahora.', de: 'Und das Buch? – Ich lese es gerade.' },
    { es: 'No lo sé.', de: 'Ich weiß es nicht.' },
    { es: '¿Vienes conmigo al partido? – Sí, voy contigo.', de: 'Kommst du mit mir zum Spiel? – Ja, ich gehe mit dir.' },
    { es: 'Este regalo es para ti, no para mí.', de: 'Dieses Geschenk ist für dich, nicht für mich.' },
    { es: 'Os espero delante del cine.', de: 'Ich warte vor dem Kino auf euch.' },
  ],

  exercises: [
    // ---------- leicht ----------
    {
      id: 'object-pronouns-e1',
      level: 'easy',
      instruction: 'Antworte mit einem Pronomen: Wähle *lo, la, los* oder *las* (wen? was?).',
      tasks: [
        { type: 'choice', prompt: '¿Compras el pan? – Sí, ___ compro.', options: ['lo', 'la', 'le'], answer: 'lo', reason: '*el pan* (m. Sg., Sache) → **lo**.' },
        { type: 'choice', prompt: '¿Ves la película? – Sí, ___ veo.', options: ['la', 'lo', 'le'], answer: 'la', reason: '*la película* (w. Sg.) → **la**.' },
        { type: 'choice', prompt: '¿Tienes los billetes? – Sí, ___ tengo.', options: ['los', 'las', 'les'], answer: 'los', reason: '*los billetes* (m. Pl.) → **los**.' },
        { type: 'choice', prompt: '¿Lavas las camisetas? – Sí, ___ lavo.', options: ['las', 'los', 'les'], answer: 'las', reason: '*las camisetas* (w. Pl.) → **las**.' },
        { type: 'choice', prompt: '¿Conoces a Marta? – Sí, ___ conozco.', options: ['la', 'le', 'lo'], answer: 'la', reason: 'Frau als direktes Objekt → **la** (nie *le*).' },
        { type: 'choice', prompt: '¿Me llamas mañana? – Sí, ___ llamo.', options: ['te', 'me', 'lo'], answer: 'te', reason: '„Rufst du mich an?“ – „Ja, ich rufe **dich** an.“ → *te*.' },
        { type: 'choice', prompt: '¿Nos invitas a la fiesta? – Sí, ___ invito.', options: ['os', 'nos', 'te'], answer: 'os', reason: '„Lädst du uns ein?“ – „Ja, ich lade **euch** ein.“ → *os*.' },
        { type: 'choice', prompt: '¿Quién compra la tarta? – Yo ___ compro.', options: ['la', 'lo', 'le'], answer: 'la', reason: '*la tarta* (w. Sg.) → **la**.' },
        { type: 'choice', prompt: '¿Dónde está Pedro? – No ___ sé.', options: ['lo', 'la', 'le'], answer: 'lo', reason: '„es“ (den ganzen Sachverhalt) → neutral **lo**: *No lo sé.*' },
      ],
    },
    {
      id: 'object-pronouns-e2',
      level: 'easy',
      instruction: 'Wem? Wähle das indirekte Objektpronomen. Die Person steht in Klammern.',
      tasks: [
        { type: 'choice', prompt: '(a mi madre) ___ escribo un mensaje.', options: ['Le', 'La', 'Les'], answer: 'Le', reason: 'wem? → einer Person → **le** (auch bei Frauen).' },
        { type: 'choice', prompt: '(a mis padres) ___ doy un regalo.', options: ['Les', 'Los', 'Le'], answer: 'Les', reason: 'wem? → mehreren Personen → **les**.' },
        { type: 'choice', prompt: '(a ti) ¿___ gusta el fútbol?', options: ['Te', 'Ti', 'Tú'], answer: 'Te', reason: '*gustar*: dir → **te**.' },
        { type: 'choice', prompt: '(a nosotros) El profesor ___ explica la gramática.', options: ['nos', 'os', 'les'], answer: 'nos', reason: 'uns → **nos**.' },
        { type: 'choice', prompt: '(a vosotros) ¿___ mando las fotos?', options: ['Os', 'Nos', 'Vos'], answer: 'Os', reason: 'euch → **os**.' },
        { type: 'choice', prompt: '(a Pablo) ___ compro un libro.', options: ['Le', 'Lo', 'Les'], answer: 'Le', reason: 'wem? → **le**; *lo* wäre „ihn/es“.' },
        { type: 'choice', prompt: '(a mí) Mi abuela ___ regala un jersey.', options: ['me', 'mí', 'yo'], answer: 'me', reason: 'mir → **me** (*mí* nur nach Präpositionen).' },
        { type: 'choice', prompt: '(a usted) ¿___ traigo la carta?', options: ['Le', 'Lo', 'Les'], answer: 'Le', reason: 'Ihnen (*usted*) → **le**.' },
      ],
    },
    {
      id: 'object-pronouns-e3',
      level: 'easy',
      instruction: 'Ordne zu: zuerst links antippen, dann rechts.',
      tasks: [
        {
          type: 'match',
          pairs: [
            ['me', 'mich / mir'],
            ['te', 'dich / dir'],
            ['lo', 'ihn / es'],
            ['la', 'sie (eine Frau / Sache)'],
            ['le', 'ihm / ihr'],
            ['les', 'ihnen'],
          ],
          reason: '*lo/la* = wen? was? – *le/les* = wem?',
        },
        {
          type: 'match',
          pairs: [
            ['con + yo', 'conmigo'],
            ['con + tú', 'contigo'],
            ['para + yo', 'para mí'],
            ['para + tú', 'para ti'],
            ['con + él', 'con él'],
          ],
          reason: 'Nach Präpositionen *mí, ti*; mit *con* → *conmigo, contigo*.',
        },
      ],
    },

    // ---------- mittel ----------
    {
      id: 'object-pronouns-m1',
      level: 'medium',
      instruction: 'Antworte mit einem Pronomen: Setze *lo, la, los, las, le* oder *les* ein.',
      tasks: [
        { type: 'gap', text: '¿Llevas el móvil? – Sí, ___ llevo.', answers: ['lo'], reason: '*el móvil* → **lo**.' },
        { type: 'gap', text: '¿Tienes las entradas? – No, Ana ___ tiene.', answers: ['las'], reason: '*las entradas* → **las**.' },
        { type: 'gap', text: '¿Escribes a tus abuelos? – Sí, ___ escribo una postal.', answers: ['les'], reason: 'wem? → den Großeltern → **les**.' },
        { type: 'gap', text: '¿Invitas a Carmen? – Sí, ___ invito.', answers: ['la'], reason: 'wen? → Carmen → **la**.' },
        { type: 'gap', text: '¿Qué le regalas a tu hermano? – ___ regalo una camiseta.', answers: ['le'], reason: 'wem? → dem Bruder → **le**.' },
        { type: 'gap', text: '¿Ves a tus primos el domingo? – Sí, ___ veo en la comida familiar.', answers: ['los'], reason: 'wen? → *los primos* → **los**.' },
        { type: 'gap', text: '¿Compras los tomates? – Sí, ___ compro en el mercado.', answers: ['los'], reason: '*los tomates* → **los**.' },
        { type: 'gap', text: '¿Conoces a Pablo? – Sí, ___ conozco.', answers: ['lo', 'le'], reason: 'männliche Person → **lo** (in Spanien auch *le*).' },
        { type: 'gap', text: '¿Le dices la verdad a tu madre? – Sí, siempre ___ digo la verdad.', answers: ['le'], reason: 'wem? → der Mutter → **le**.' },
        { type: 'gap', text: '¿Preparas la cena? – Sí, ___ preparo yo.', answers: ['la'], reason: '*la cena* → **la**.' },
      ],
    },
    {
      id: 'object-pronouns-m2',
      level: 'medium',
      instruction: 'Ersetze, was in Klammern steht, durch Pronomen. Achte auf die Stellung.',
      tasks: [
        { type: 'gap', text: 'Voy a ___ mañana.', hint: 'comprar + el regalo', answers: ['comprarlo'], reason: 'an den Infinitiv angehängt: **comprarlo**.' },
        { type: 'gap', text: 'Estoy ___ ahora.', hint: 'leer + el libro', answers: ['leyéndolo'], reason: 'an das Gerundium angehängt, mit Akzent: **leyéndolo**.' },
        { type: 'gap', text: 'Quiero ___ hoy.', hint: 'ver + la película', answers: ['verla'], reason: 'an den Infinitiv angehängt: **verla**.' },
        { type: 'gap', text: 'Tienes que ___ hoy.', hint: 'llamar + a tu abuela', answers: ['llamarla'], reason: 'wen? → die Großmutter → **llamarla**.' },
        { type: 'gap', text: '¿El regalo? ___ doy a Ana mañana.', hint: 'a Ana + el regalo', answers: ['se lo'], reason: '*le* + *lo* → **se lo**.' },
        { type: 'gap', text: '¿Las fotos? ___ mando a mis padres.', hint: 'a mis padres + las fotos', answers: ['se las'], reason: '*les* + *las* → **se las**.' },
        { type: 'gap', text: '¿Me prestas tu libro? – Sí, ___ presto.', hint: 'a ti + el libro', answers: ['te lo'], reason: 'dir + es → **te lo**.' },
        { type: 'gap', text: '¿Nos explicas el problema? – Sí, ___ explico.', hint: 'a vosotros + el problema', answers: ['os lo'], reason: 'euch + es → **os lo**.' },
        { type: 'gap', text: 'No ___ entiendo.', hint: 'a ti', answers: ['te'], reason: 'vor dem konjugierten Verb, nach *no*: **te**.' },
        { type: 'gap', text: '¿Me das tu número? – Sí, ahora ___ doy.', hint: 'a ti + el número', answers: ['te lo'], reason: 'dir + ihn/es → **te lo**.' },
      ],
    },
    {
      id: 'object-pronouns-m3',
      level: 'medium',
      instruction: 'Pronomen nach Präpositionen: Wähle die richtige Form.',
      tasks: [
        { type: 'choice', prompt: '¿Vienes ___ al cine? (mit mir)', options: ['conmigo', 'con mí', 'con yo'], answer: 'conmigo', reason: '*con* + *mí* → **conmigo**.' },
        { type: 'choice', prompt: 'Este pastel es para ___. (mich)', options: ['mí', 'mi', 'me'], answer: 'mí', reason: '*para* + ich → **mí** (mit Akzent).' },
        { type: 'choice', prompt: 'Quiero hablar ___. (mit dir)', options: ['contigo', 'con ti', 'con tú'], answer: 'contigo', reason: '*con* + *ti* → **contigo**.' },
        { type: 'choice', prompt: 'Sin ___ no voy a la fiesta. (dich)', options: ['ti', 'te', 'tú'], answer: 'ti', reason: 'nach Präposition → **ti** (ohne Akzent).' },
        { type: 'choice', prompt: 'Para ___, el fútbol es lo más importante. (ihn)', options: ['él', 'lo', 'le'], answer: 'él', reason: 'nach Präposition → **él** (mit Akzent).' },
        { type: 'choice', prompt: 'Este mensaje es para ___. (uns)', options: ['nosotros', 'nos', 'nuestro'], answer: 'nosotros', reason: 'nach Präposition → **nosotros**.' },
        { type: 'choice', prompt: '¿Juegas al tenis ___? (mit ihr)', options: ['con ella', 'con la', 'con le'], answer: 'con ella', reason: 'nach Präposition → **ella**.' },
        { type: 'choice', prompt: '¿Habláis de ___? (von mir)', options: ['mí', 'me', 'yo'], answer: 'mí', reason: 'nach Präposition → **mí**.' },
      ],
    },

    // ---------- schwer ----------
    {
      id: 'object-pronouns-h1',
      level: 'hard',
      instruction: 'In jedem Satz steckt genau ein Fehler. Korrigiere ihn.',
      tasks: [
        { type: 'fix', wrong: 'Veo lo todos los días.', answers: ['Lo veo todos los días.', 'Le veo todos los días.'], reason: 'Pronomen **vor** das konjugierte Verb.' },
        { type: 'fix', wrong: 'Le lo doy mañana.', answers: ['Se lo doy mañana.'], reason: '*le* + *lo* → **se lo**.' },
        { type: 'fix', wrong: 'Escribo le un mensaje.', answers: ['Le escribo un mensaje.'], reason: 'Pronomen **vor** das konjugierte Verb.' },
        { type: 'fix', wrong: 'Lo escribo una carta a mi abuela.', answers: ['Le escribo una carta a mi abuela.'], reason: 'wem? → der Großmutter → **le**.' },
        { type: 'fix', wrong: '¿Vienes con mí?', answers: ['¿Vienes conmigo?'], reason: '*con* + *mí* → **conmigo**.' },
        { type: 'fix', wrong: 'Este regalo es para tú.', answers: ['Este regalo es para ti.'], reason: 'nach Präposition → **ti**.' },
        { type: 'fix', wrong: '¿Los zapatos? Las compro mañana.', answers: ['¿Los zapatos? Los compro mañana.'], reason: '*los zapatos* (m. Pl.) → **los**.' },
        { type: 'fix', wrong: 'Estoy leyendolo ahora.', answers: ['Estoy leyéndolo ahora.', 'Lo estoy leyendo ahora.'], reason: 'angehängtes Pronomen → Akzent: **leyéndolo**.' },
        { type: 'fix', wrong: 'Quiero lo comprar.', answers: ['Quiero comprarlo.', 'Lo quiero comprar.'], reason: 'an den Infinitiv anhängen oder vor das konjugierte Verb stellen.' },
        { type: 'fix', wrong: 'A mis padres le escribo una postal.', answers: ['A mis padres les escribo una postal.'], reason: 'mehrere Personen → **les**.' },
      ],
    },
    {
      id: 'object-pronouns-h2',
      level: 'hard',
      instruction: 'Übersetze ins Spanische.',
      tasks: [
        { type: 'translate', de: 'Ich sehe ihn.', answers: ['Lo veo.', 'Le veo.'], reason: 'wen? → **lo** (bei Personen in Spanien auch *le*), vor dem Verb.' },
        { type: 'translate', de: 'Ich kenne sie nicht. (eine Frau)', answers: ['No la conozco.'], reason: 'Frau als direktes Objekt → **la**; *no* + Pronomen + Verb.' },
        { type: 'translate', de: 'Ich gebe ihr das Buch.', answers: ['Le doy el libro.'], reason: 'wem? → **le**.' },
        { type: 'translate', de: 'Ich gebe es ihr.', answers: ['Se lo doy.'], reason: '*le* + *lo* → **se lo**.' },
        { type: 'translate', de: 'Kommst du mit mir?', answers: ['¿Vienes conmigo?'], reason: '„mit mir“ = **conmigo**.' },
        { type: 'translate', de: 'Ich rufe dich morgen an.', answers: ['Te llamo mañana.', 'Mañana te llamo.'], reason: 'dich → **te**, vor dem Verb.' },
        { type: 'translate', de: 'Ich will es kaufen.', answers: ['Quiero comprarlo.', 'Lo quiero comprar.'], reason: 'an den Infinitiv angehängt oder vor *quiero*.' },
        { type: 'translate', de: 'Ich weiß es nicht.', answers: ['No lo sé.'], reason: '„es“ = neutrales **lo**.' },
        {
          type: 'translate',
          de: 'Morgen hat meine Schwester Geburtstag. Ich kaufe ihr ein Buch und gebe es ihr am Abend.',
          answers: ['Mañana es el cumpleaños de mi hermana. Le compro un libro y se lo doy por la noche.'],
          free: true,
          reason: 'wem? → *le compro*; ihr + es → *se lo doy*.',
        },
      ],
    },
    {
      id: 'object-pronouns-h3',
      level: 'hard',
      instruction: 'Bilde den Satz: Tippe die Wörter in der richtigen Reihenfolge an.',
      tasks: [
        { type: 'order', words: ['se', 'lo', 'doy', 'mañana'], answers: ['mañana se lo doy'], de: 'Ich gebe es ihm morgen.', reason: '*se* (ihm) vor *lo* (es), beide vor dem Verb.' },
        { type: 'order', words: ['voy', 'a', 'comprarlo', 'hoy'], answers: ['hoy voy a comprarlo'], de: 'Ich werde es heute kaufen.', reason: 'Pronomen an den Infinitiv angehängt.' },
        { type: 'order', words: ['no', 'te', 'entiendo'], de: 'Ich verstehe dich nicht.', reason: '*no* + Pronomen + Verb.' },
        { type: 'order', words: ['te', 'lo', 'explico', 'después'], answers: ['después te lo explico'], de: 'Ich erkläre es dir später.', reason: 'indirekt (*te*) vor direkt (*lo*).' },
      ],
    },
  ],

  test: [
    { type: 'choice', prompt: '¿Compras la leche? – Sí, ___ compro.', options: ['la', 'lo', 'le'], answer: 'la', reason: '*la leche* → **la**.' },
    { type: 'choice', prompt: '(a mis abuelos) ___ escribo una carta.', options: ['Les', 'Los', 'Le'], answer: 'Les', reason: 'wem? → mehreren Personen → **les**.' },
    { type: 'choice', prompt: '¿El regalo? ___ doy a Juan mañana.', options: ['Se lo', 'Le lo', 'Lo le'], answer: 'Se lo', reason: '*le* + *lo* → **se lo**.' },
    { type: 'choice', prompt: '¿Vienes ___? (mit mir)', options: ['conmigo', 'con mí', 'con me'], answer: 'conmigo', reason: '*con* + *mí* → **conmigo**.' },
    {
      type: 'gap',
      instruction: 'Setze das passende Objektpronomen ein.',
      text: '¿Tienes los billetes? – Sí, ___ tengo.',
      answers: ['los'],
      reason: '*los billetes* → **los**.',
    },
    {
      type: 'gap',
      instruction: 'Setze das passende Objektpronomen ein.',
      text: '¿Conoces a mi hermano? – Sí, ___ conozco.',
      answers: ['lo', 'le'],
      reason: 'männliche Person → **lo** (in Spanien auch *le*).',
    },
    {
      type: 'gap',
      instruction: 'Ersetze, was in Klammern steht, durch ein Pronomen und hänge es an.',
      text: 'Voy a ___ esta tarde.',
      hint: 'llamar + a Lucía',
      answers: ['llamarla'],
      reason: 'wen? → Lucía → **llamarla**.',
    },
    { type: 'fix', wrong: 'Escribo les un mensaje.', answers: ['Les escribo un mensaje.'], reason: 'Pronomen **vor** das konjugierte Verb.' },
    { type: 'fix', wrong: 'Este libro es para tú.', answers: ['Este libro es para ti.'], reason: 'nach Präposition → **ti**.' },
    { type: 'translate', de: 'Ich gebe es dir.', answers: ['Te lo doy.'], reason: 'dir (*te*) vor es (*lo*), beide vor dem Verb.' },
  ],
}

export default unit
