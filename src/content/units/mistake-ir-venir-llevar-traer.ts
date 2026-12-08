import type { Unit } from '../types.ts'

const unit: Unit = {
  id: 'mistake-ir-venir-llevar-traer',
  title: 'ir/venir, llevar/traer',
  subtitle: 'kommen oder gehen? bringen oder mitnehmen? Es kommt darauf an, wo du bist.',
  grade: 6,
  area: 'mistakes',
  cefr: 'A2',
  order: 14,
  prerequisites: ['present-irregular', 'preterite', 'imperative-affirmative'],
  keywords: ['ir', 'venir', 'llevar', 'traer', 'kommen', 'gehen', 'bringen', 'mitbringen', 'mitnehmen', 'Ya voy', 'Fehler'],

  summary: [
    {
      type: 'table',
      caption: 'falsch → richtig',
      head: ['falsch', 'richtig', 'warum?'],
      rows: [
        ['~~¡Ya vengo!~~ (wenn dich jemand ruft)', '*¡Ya voy!*', 'du gehst zu der Person → *ir*'],
        ['~~Mañana vengo a tu casa.~~', '*Mañana voy a tu casa.*', 'zu dir = dorthin → *ir*'],
        ['~~¿Qué traigo a tu fiesta?~~', '*¿Qué llevo a tu fiesta?*', 'zu dir = dorthin → *llevar*'],
        ['~~Camarero, ¿me lleva la cuenta?~~', '*Camarero, ¿me trae la cuenta?*', 'zu mir = hierher → *traer*'],
        ['~~trajieron, venió~~', '*trajeron, vino*', 'unregelmäßiges Indefinido'],
      ],
    },
    {
      type: 'table',
      caption: 'Wo bin ich?',
      head: ['Was?', 'hierher (zu mir)', 'dorthin (weg von mir)'],
      rows: [
        ['sich bewegen', '*venir*', '*ir*'],
        ['etwas/jemanden bringen', '*traer*', '*llevar*'],
      ],
    },
  ],

  explanation: [
    {
      title: 'Warum passiert der Fehler?',
      blocks: [
        {
          type: 'text',
          text: 'Im Deutschen sagst du „kommen“ auch, wenn du **zu jemand anderem** gehst: „Ich komme zu dir“, „Ich komme schon!“. Und „bringen/mitbringen“ passt für beide Richtungen. Im Spanischen entscheidet der **Standpunkt des Sprechers**: Geht es **hierher** (wo ich bin) oder **dorthin** (wo ich nicht bin)?',
        },
        {
          type: 'table',
          head: ['Was?', 'hierher (zu mir)', 'dorthin (weg von mir)'],
          rows: [
            ['sich bewegen', '*venir* – kommen', '*ir* – gehen, fahren'],
            ['etwas/jemanden bringen', '*traer* – (her)bringen', '*llevar* – (hin)bringen, mitnehmen'],
          ],
        },
      ],
    },
    {
      title: 'ir oder venir?',
      blocks: [
        {
          type: 'list',
          items: [
            '*venir* = **hierher** kommen, dorthin, wo ich bin: *¡Ven aquí!* · *(Ich wohne in Salzburg.) Mis primos vienen a Salzburgo en verano.*',
            '*ir* = **dorthin** gehen oder fahren – auch zu der Person, mit der ich spreche: *¡Ya voy!* · *Mañana voy a tu casa.*',
            'Einladung: Wer die Party macht, fragt *¿Vienes a mi fiesta?* Der Gast antwortet: *Sí, voy.*',
            'Mitkommen (mit mir): *¿Vienes con nosotros al cine?*',
          ],
        },
        {
          type: 'warning',
          text: '„Ich komme schon!“ heißt nicht ~~¡Ya vengo!~~ → *¡Ya voy!* Du gehst ja zu der Person, die dich ruft.',
        },
        {
          type: 'warning',
          text: '„Ich komme morgen zu dir.“ → ~~Mañana vengo a tu casa.~~ → *Mañana voy a tu casa.*',
        },
      ],
    },
    {
      title: 'llevar oder traer?',
      blocks: [
        {
          type: 'list',
          items: [
            '*traer* = **hierher** bringen, zu mir: *¿Me traes un vaso de agua?* · *Camarero, ¿me trae la cuenta?*',
            '*llevar* = **dorthin** bringen, mitnehmen: *¿Qué llevo a tu fiesta?* · *Llevo a mi hermano a la guardería.*',
            '*llevar a alguien* = jemanden hinbringen, fahren: *¿Te llevo a casa?*',
            '*llevarse algo* = etwas mitnehmen: *Llévate el paraguas.*',
          ],
        },
        {
          type: 'warning',
          text: '„Was soll ich zu deiner Party mitbringen?“ → ~~¿Qué traigo a tu fiesta?~~ → *¿Qué llevo a tu fiesta?* Die Gastgeberin sagt aber: *Trae algo de beber.*',
        },
        {
          type: 'tip',
          text: '*llevar* hat noch andere Bedeutungen: *llevar gafas* (eine Brille tragen), *llevar una mochila* (einen Rucksack tragen).',
        },
      ],
    },
    {
      title: 'Formen: venir und traer sind unregelmäßig',
      blocks: [
        {
          type: 'table',
          head: ['Form', 'venir', 'traer', 'ir'],
          rows: [
            ['Presente (yo)', '*vengo*', '*traigo*', '*voy*'],
            ['Presente (tú)', '*vienes*', '*traes*', '*vas*'],
            ['Indefinido (yo)', '*vine*', '*traje*', '*fui*'],
            ['Indefinido (él)', '*vino*', '*trajo*', '*fue*'],
            ['Indefinido (ellos)', '*vinieron*', '*trajeron*', '*fueron*'],
            ['Imperativ (tú)', '*ven*', '*trae*', '*ve*'],
            ['Imperativ (vosotros)', '*venid*', '*traed*', '*id*'],
          ],
        },
        {
          type: 'warning',
          text: '~~trajieron~~ → *trajeron* (nach *j* kein *i*) · ~~venió~~ → *vino* · ~~traí~~ → *traje*. *llevar* ist regelmäßig.',
        },
      ],
    },
    {
      title: 'Merkhilfe',
      blocks: [
        {
          type: 'tip',
          text: 'Frag dich immer: **Wo bin ich?** Kommt etwas zu mir → *venir/traer*. Geht es von mir weg → *ir/llevar*.',
        },
        {
          type: 'tip',
          text: '*venir* und *traer* sind ein Team (zu mir): *¡Ven y trae la pelota!* – Komm her und bring den Ball mit!',
        },
      ],
    },
  ],

  examples: [
    { es: '¡Ven aquí, Toby!', de: 'Komm her, Toby!' },
    { es: '—¡A cenar! —¡Ya voy!', de: '„Essen!“ – „Ich komme schon!“' },
    { es: 'Esta tarde voy a tu casa.', de: 'Heute Nachmittag komme ich zu dir.' },
    { es: '¿Vienes a mi casa el sábado? Hago una fiesta.', de: 'Kommst du am Samstag zu mir? Ich mache eine Party.' },
    { es: '¿Qué llevo a la fiesta?', de: 'Was soll ich zur Party mitbringen?' },
    { es: 'Trae algo de beber, por favor.', de: 'Bring bitte etwas zu trinken mit.' },
    { es: 'Perdone, ¿nos trae la cuenta, por favor?', de: 'Entschuldigung, bringen Sie uns bitte die Rechnung?' },
    { es: 'Cada mañana llevo a mi hermano a la guardería.', de: 'Jeden Morgen bringe ich meinen Bruder in den Kindergarten.' },
    { es: 'Mi abuela siempre nos trae chocolate de Praga.', de: 'Meine Oma bringt uns immer Schokolade aus Prag mit.' },
    { es: 'Ayer vinieron mis primos y trajeron una tarta.', de: 'Gestern sind meine Cousins gekommen und haben eine Torte mitgebracht.' },
  ],

  exercises: [
    // ---------- leicht ----------
    {
      id: 'mistake-ir-venir-llevar-traer-e1',
      level: 'easy',
      instruction: '*ir* oder *venir*? Achte darauf, wo die Person ist, die spricht.',
      tasks: [
        {
          type: 'choice',
          prompt: '(Deine Mutter ruft dich zum Essen.) ¡Ya ___, mamá!',
          options: ['voy', 'vengo'],
          answer: 'voy',
          reason: 'Du gehst zu ihr (dorthin) → *ir*: **¡Ya voy!**',
        },
        {
          type: 'choice',
          prompt: '(Du bist zu Hause und rufst deinen Hund.) ¡Toby, ___ aquí!',
          options: ['ven', 've'],
          answer: 'ven',
          reason: '*aquí* = zu mir → *venir*, Imperativ: **ven**.',
        },
        {
          type: 'choice',
          prompt: '(Du telefonierst aus Salzburg mit einer Freundin in Wien.) El sábado ___ a Viena a verte.',
          options: ['voy', 'vengo'],
          answer: 'voy',
          reason: 'Du fährst dorthin, wo sie ist → *ir*.',
        },
        {
          type: 'choice',
          prompt: '(Du wohnst in Salzburg.) Mi primo de Praga ___ a Salzburgo en verano.',
          options: ['va', 'viene'],
          answer: 'viene',
          reason: 'Er kommt hierher, wo du wohnst → *venir*.',
        },
        {
          type: 'choice',
          prompt: '(Du bist zu Hause und rufst einen Freund an.) ¿___ a mi casa esta tarde?',
          options: ['Vas', 'Vienes'],
          answer: 'Vienes',
          reason: 'zu mir, wo ich bin → *venir*.',
        },
        {
          type: 'choice',
          prompt: '(Dein Freund fragt: „¿Vienes a mi casa esta tarde?“) Sí, ___ a las cinco.',
          options: ['voy', 'vengo'],
          answer: 'voy',
          reason: 'Du gehst zu ihm (dorthin) → *ir*.',
        },
        {
          type: 'choice',
          prompt: '(Du stehst vor dem Kino und rufst Laura an.) ¿Dónde estás? ¿Cuándo ___?',
          options: ['vas', 'vienes'],
          answer: 'vienes',
          reason: 'Laura soll hierher kommen, wo du bist → *venir*.',
        },
        {
          type: 'choice',
          prompt: '(Du bist krank zu Hause und schreibst deiner Lehrerin.) Mañana no ___ al colegio.',
          options: ['voy', 'vengo'],
          answer: 'voy',
          reason: 'Die Schule ist dort, du bist zu Hause → *ir*.',
        },
        {
          type: 'choice',
          prompt: '(Du bist auf Austausch in Madrid.) Mis padres ___ a Madrid en mayo.',
          options: ['van', 'vienen'],
          answer: 'vienen',
          reason: 'Sie kommen hierher, wo du bist → *venir*.',
        },
        {
          type: 'choice',
          prompt: '(Gestern war die Party bei dir zu Hause.) Ayer ___ muchos amigos a mi casa.',
          options: ['fueron', 'vinieron', 'venieron'],
          answer: 'vinieron',
          reason: 'zu mir → *venir*; Indefinido: **vinieron**.',
        },
      ],
    },
    {
      id: 'mistake-ir-venir-llevar-traer-e2',
      level: 'easy',
      instruction: '*llevar* oder *traer*? Achte darauf, wo die Person ist, die spricht.',
      tasks: [
        {
          type: 'choice',
          prompt: '(Im Restaurant zum Kellner:) ¿Me ___ la cuenta, por favor?',
          options: ['trae', 'lleva'],
          answer: 'trae',
          reason: 'zu mir (hierher) → *traer*.',
        },
        {
          type: 'choice',
          prompt: '(Du gehst heute zu Lauras Party und fragst sie:) ¿Qué ___ a tu fiesta?',
          options: ['traigo', 'llevo'],
          answer: 'llevo',
          reason: 'zu ihr (dorthin) → *llevar*.',
        },
        {
          type: 'choice',
          prompt: '(Laura antwortet – die Party ist bei ihr:) ___ algo de beber, por favor.',
          options: ['Trae', 'Lleva'],
          answer: 'Trae',
          reason: 'Aus Lauras Sicht: zu ihr (hierher) → *traer*.',
        },
        {
          type: 'choice',
          prompt: '(Jeden Morgen bringst du deinen kleinen Bruder von zu Hause in den Kindergarten.) ___ a mi hermano a la guardería.',
          options: ['Llevo', 'Traigo'],
          answer: 'Llevo',
          reason: 'von zu Hause weg (dorthin) → *llevar*.',
        },
        {
          type: 'choice',
          prompt: '(Deine Oma aus Prag besucht euch in Salzburg.) Mi abuela siempre nos ___ chocolate.',
          options: ['trae', 'lleva'],
          answer: 'trae',
          reason: 'zu uns (hierher) → *traer*.',
        },
        {
          type: 'choice',
          prompt: '(Pablo geht aus dem Haus, es regnet.) Pablo, ___ el paraguas.',
          options: ['llévate', 'tráete'],
          answer: 'llévate',
          reason: 'Er nimmt ihn mit (von hier weg) → *llevarse*: **llévate**.',
        },
        {
          type: 'choice',
          prompt: '(Deine Mutter ruft aus der Küche:) ¿Me ___ los platos, por favor?',
          options: ['traes', 'llevas'],
          answer: 'traes',
          reason: 'in die Küche, wo sie ist → *traer*.',
        },
        {
          type: 'choice',
          prompt: '(Du fährst mit dem Auto und fragst eine Freundin:) ¿Te ___ a casa?',
          options: ['traigo', 'llevo'],
          answer: 'llevo',
          reason: '*llevar a alguien* = jemanden hinbringen.',
        },
        {
          type: 'choice',
          prompt: '(Die Lehrerin sagt in der Klasse zu euch:) Mañana ___ el diccionario a clase.',
          options: ['traed', 'llevad'],
          answer: 'traed',
          reason: 'in die Klasse, wo sie jetzt ist → *traer*; Imperativ *vosotros*: **traed**.',
        },
        {
          type: 'choice',
          prompt: '(Gestern war deine Geburtstagsparty bei dir.) Mis amigos ___ una tarta.',
          options: ['trajeron', 'trajieron', 'llevaron'],
          answer: 'trajeron',
          reason: 'zu mir → *traer*; Indefinido: **trajeron** (kein *i* nach *j*).',
        },
      ],
    },
    {
      id: 'mistake-ir-venir-llevar-traer-e3',
      level: 'easy',
      instruction: 'Ordne zu.',
      tasks: [
        {
          type: 'match',
          instruction: 'Ordne die Sätze den Übersetzungen zu.',
          pairs: [
            ['¡Ya voy!', 'Ich komme schon!'],
            ['¡Ven aquí!', 'Komm her!'],
            ['¿Me traes un vaso?', 'Bringst du mir ein Glas?'],
            ['¿Te llevo a casa?', 'Soll ich dich heimbringen?'],
            ['Llévate el paraguas.', 'Nimm den Schirm mit.'],
          ],
          reason: 'hierher → *venir/traer*, dorthin → *ir/llevar*.',
        },
        {
          type: 'match',
          instruction: 'Ordne die Formen zu.',
          pairs: [
            ['vengo', 'venir – yo – Presente'],
            ['traigo', 'traer – yo – Presente'],
            ['vine', 'venir – yo – Indefinido'],
            ['traje', 'traer – yo – Indefinido'],
            ['ven', 'venir – tú – Imperativ'],
          ],
          reason: '*venir* und *traer* sind unregelmäßig.',
        },
      ],
    },

    // ---------- mittel ----------
    {
      id: 'mistake-ir-venir-llevar-traer-m1',
      level: 'medium',
      instruction: 'Setze *ir/venir* oder *llevar/traer* in der richtigen Form ein. Zeit: Presente, außer der Hinweis sagt etwas anderes.',
      tasks: [
        {
          type: 'gap',
          text: '(Am Telefon – du bist zu Hause, dein Freund wartet im Café.) Espérame, ___ en diez minutos.',
          hint: 'ir / venir, yo',
          answers: ['voy'],
          reason: 'zu ihm (dorthin) → *ir*: **voy**.',
        },
        {
          type: 'gap',
          text: '(Du wohnst in Salzburg.) ¿Cuándo ___ tus abuelos a Salzburgo?',
          hint: 'ir / venir, ellos',
          answers: ['vienen'],
          reason: 'hierher, wo du wohnst → *venir*: **vienen**.',
        },
        {
          type: 'gap',
          text: '(Ein Gast ist bei dir zu Hause.) ¿Te ___ algo de beber?',
          hint: 'llevar / traer, yo',
          answers: ['traigo'],
          reason: 'zum Gast, hier bei dir → *traer*: **traigo**.',
        },
        {
          type: 'gap',
          text: '(Du besuchst morgen Marcos.) Mañana te ___ tu libro.',
          hint: 'llevar / traer, yo',
          answers: ['llevo'],
          reason: 'zu ihm (dorthin) → *llevar*: **llevo**.',
        },
        {
          type: 'gap',
          text: '(Die Lehrerin steht an der Tafel und sagt zu euch:) Chicos, ___ aquí, por favor.',
          hint: 'ir / venir, vosotros, Imperativ',
          answers: ['venid'],
          reason: 'zu ihr (hierher) → *venir*; Imperativ *vosotros*: **venid**.',
        },
        {
          type: 'gap',
          text: '(Am Telefon mit deiner Oma in Prag:) En agosto ___ a Praga a verte.',
          hint: 'ir / venir, nosotros',
          answers: ['vamos'],
          reason: 'zu ihr (dorthin) → *ir*: **vamos**.',
        },
        {
          type: 'gap',
          text: '(Ihr seid zu Hause.) Esta noche nuestros vecinos ___ a cenar.',
          hint: 'ir / venir, ellos',
          answers: ['vienen'],
          reason: 'zu uns (hierher) → *venir*: **vienen**.',
        },
        {
          type: 'gap',
          text: '(Im Restaurant zum Kellner:) ¿Nos ___ la carta, por favor?',
          hint: 'llevar / traer, usted',
          answers: ['trae'],
          reason: 'zu uns (hierher) → *traer*: **trae**.',
        },
        {
          type: 'gap',
          text: '(Du erzählst zu Hause:) Mi padre me ___ al colegio en coche.',
          hint: 'llevar / traer, él',
          answers: ['lleva'],
          reason: 'von zu Hause weg (dorthin) → *llevar*: **lleva**.',
        },
        {
          type: 'gap',
          text: '(Gestern war deine Party bei dir.) Ayer ___ todos mis amigos.',
          hint: 'ir / venir, ellos, Indefinido',
          answers: ['vinieron'],
          reason: 'zu mir → *venir*; Indefinido: **vinieron**.',
        },
        {
          type: 'gap',
          text: '(Du bist zu Hause und siehst Blumen auf dem Tisch.) ¿Quién ___ estas flores?',
          hint: 'llevar / traer, él, Indefinido',
          answers: ['trajo'],
          reason: 'hierher → *traer*; Indefinido: **trajo**.',
        },
      ],
    },
    {
      id: 'mistake-ir-venir-llevar-traer-m2',
      level: 'medium',
      instruction: 'Finde den Fehler und korrigiere den Satz.',
      tasks: [
        {
          type: 'fix',
          wrong: 'Estoy delante del cine, ¿cuándo vas?',
          answers: ['Estoy delante del cine, ¿cuándo vienes?'],
          reason: 'Die Person soll zu dir kommen (hierher) → **vienes**.',
        },
        {
          type: 'fix',
          wrong: 'Mi madre me llama y contesto: ¡Ya vengo!',
          answers: ['Mi madre me llama y contesto: ¡Ya voy!'],
          reason: 'Du gehst zu ihr → **¡Ya voy!**',
        },
        {
          type: 'fix',
          wrong: 'Esta tarde vengo a tu casa, ¿vale?',
          answers: ['Esta tarde voy a tu casa, ¿vale?'],
          reason: 'zu dir = dorthin → **voy**.',
        },
        {
          type: 'fix',
          wrong: 'Camarero, ¿me lleva un café, por favor?',
          answers: ['Camarero, ¿me trae un café, por favor?'],
          reason: 'zu mir (hierher) → **trae**.',
        },
        {
          type: 'fix',
          wrong: '¿Qué traigo a tu fiesta? ¿Patatas fritas?',
          answers: ['¿Qué llevo a tu fiesta? ¿Patatas fritas?'],
          reason: 'zu deiner Party (dorthin) → **llevo**.',
        },
        {
          type: 'fix',
          wrong: 'Cada mañana traigo a mi hermano a la guardería y después voy al instituto.',
          answers: ['Cada mañana llevo a mi hermano a la guardería y después voy al instituto.'],
          reason: 'von zu Hause weg (dorthin) → **llevo**.',
        },
        {
          type: 'fix',
          wrong: 'Cuando mi abuela nos visita en Salzburgo, siempre nos lleva chocolate.',
          answers: ['Cuando mi abuela nos visita en Salzburgo, siempre nos trae chocolate.'],
          reason: 'zu uns (hierher) → **trae**.',
        },
        {
          type: 'fix',
          wrong: 'Ayer mis primos trajieron una tarta.',
          answers: ['Ayer mis primos trajeron una tarta.'],
          reason: 'Nach *j* kein *i*: **trajeron**.',
        },
        {
          type: 'fix',
          wrong: 'El año pasado mis tíos venieron a Salzburgo.',
          answers: ['El año pasado mis tíos vinieron a Salzburgo.'],
          reason: 'Indefinido von *venir*: **vinieron**.',
        },
        {
          type: 'fix',
          wrong: 'Pablo, viene aquí y tráeme el libro.',
          answers: ['Pablo, ven aquí y tráeme el libro.'],
          reason: 'Imperativ von *venir* (tú): **ven**.',
        },
      ],
    },
    {
      id: 'mistake-ir-venir-llevar-traer-m3',
      level: 'medium',
      instruction: 'Übersetze ins Spanische.',
      tasks: [
        {
          type: 'translate',
          de: 'Komm her!',
          answers: ['¡Ven aquí!', '¡Ven acá!'],
          reason: 'zu mir → *venir*, Imperativ: **ven**.',
        },
        {
          type: 'translate',
          de: 'Ich komme schon! (Antwort, wenn dich jemand ruft)',
          answers: ['¡Ya voy!', '¡Voy!'],
          reason: 'Du gehst zu der Person → *ir*.',
        },
        {
          type: 'translate',
          de: 'Morgen komme ich zu dir.',
          answers: ['Mañana voy a tu casa.', 'Voy a tu casa mañana.'],
          reason: 'zu dir = dorthin → *ir*.',
        },
        {
          type: 'translate',
          de: 'Was soll ich zu deiner Party mitbringen?',
          answers: [
            '¿Qué llevo a tu fiesta?',
            '¿Qué puedo llevar a tu fiesta?',
            '¿Qué tengo que llevar a tu fiesta?',
            '¿Qué debo llevar a tu fiesta?',
            '¿Qué llevo para tu fiesta?',
          ],
          reason: 'zu deiner Party (dorthin) → *llevar*.',
        },
        {
          type: 'translate',
          de: 'Bringen Sie mir bitte die Rechnung? (im Restaurant)',
          answers: [
            '¿Me trae la cuenta, por favor?',
            'Por favor, ¿me trae la cuenta?',
            '¿Me puede traer la cuenta, por favor?',
            'Por favor, ¿me puede traer la cuenta?',
            '¿Puede traerme la cuenta, por favor?',
            'Por favor, ¿puede traerme la cuenta?',
          ],
          reason: 'zu mir (hierher) → *traer*, *usted*-Form.',
        },
        {
          type: 'translate',
          de: 'Soll ich dich nach Hause bringen?',
          answers: ['¿Te llevo a casa?', '¿Te llevo a tu casa?'],
          reason: '*llevar a alguien* = jemanden hinbringen.',
        },
        {
          type: 'translate',
          de: 'Nimm den Regenschirm mit! (tú)',
          answers: ['¡Llévate el paraguas!', '¡Lleva el paraguas!', '¡Coge el paraguas!'],
          reason: 'etwas mitnehmen (von hier weg) → *llevarse*: **llévate**.',
        },
        {
          type: 'translate',
          de: 'Meine Großeltern kommen am Sonntag zu uns.',
          answers: [
            'Mis abuelos vienen a casa el domingo.',
            'Mis abuelos vienen a nuestra casa el domingo.',
            'Mis abuelos vienen el domingo a casa.',
            'Mis abuelos vienen el domingo a nuestra casa.',
            'El domingo mis abuelos vienen a casa.',
            'El domingo mis abuelos vienen a nuestra casa.',
            'El domingo vienen mis abuelos a casa.',
            'El domingo vienen mis abuelos a nuestra casa.',
          ],
          reason: 'zu uns (hierher) → *venir*.',
        },
        {
          type: 'translate',
          de: 'Gestern sind meine Freunde zu mir gekommen und haben eine Torte mitgebracht.',
          answers: ['Ayer mis amigos vinieron a mi casa y trajeron una tarta.'],
          free: true,
          reason: 'zu mir → *venir, traer*; Indefinido: *vinieron, trajeron*.',
        },
        {
          type: 'translate',
          de: 'Heute Abend gehe ich zu Lauras Party. Ich bringe Chips und Saft mit.',
          answers: ['Esta noche voy a la fiesta de Laura. Llevo patatas fritas y zumo.'],
          free: true,
          reason: 'zu Laura (dorthin) → *ir, llevar*.',
        },
      ],
    },
  ],
}

export default unit
