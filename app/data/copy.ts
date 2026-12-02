/* All page copy in English and Norwegian (Bokmål). The language comes from the URL: / = English, /no = Norwegian (useLang).
   The Norwegian text is the client's translation (Maresol-website-copy-for-translation RR norwegian.docx).
   Prices use a no-break space as the thousands separator so they never wrap. */
export type Seg = string | { a: string, href: string, ext?: true } | { br: true }

const NB = ' '
const MAIL = { a: 'contact@maresol.eu', href: 'mailto:contact@maresol.eu' }
const PHONE = { a: '+47 900 81 217', href: 'tel:+4790081217' }
const DT = { a: 'datatilsynet.no', href: 'https://www.datatilsynet.no/', ext: true as const }

const en = {
  seo: {
    title: 'Homes in Alanya, Built and Managed by Memoshome | Maresol',
    description: 'Memoshome builds homes in Oba and around Alanya, and looks after them once they are yours. Four selected projects, and how buying and owning work in Turkey.',
    shareTitle: 'A home in Alanya, and someone to look after it',
    share: 'Homes built by Memoshome in Oba and around Alanya, with a local team that stays with you after the purchase.',
    imageAlt: 'A Memoshome residential project in Alanya, with the sea in the background',
    pageName: 'Homes in Alanya, Built and Managed by Memoshome',
    listName: 'Selected homes',
    prada: 'Sixteen villas on a hilltop, each with its own infinity pool and heated jacuzzi.',
    amenities: ['Indoor pool', 'Outdoor pool', 'Hamam', 'Massage rooms', 'Fitness centre'],
  },
  nav: {
    links: ['Local Partner', 'Alanya', 'Homes', 'Buying', 'Ownership'],
    sections: 'Sections',
    contact: 'Contact',
    contactCard: 'Contact Glenn Spydslaug',
    menu: 'Menu',
    close: 'Close',
    role: 'Real Estate Agent',
    whatsapp: 'Message on WhatsApp',
    sendEnquiry: 'Send an enquiry',
    enquire: 'Enquire',
  },
  hero: {
    title: ['A home in Alanya,', ' and', ' someone to', ' look after it'],
    lead: ['Own a home in Alanya on your terms.', 'Through Memoshome, we make buying property in Turkey simpler, with flexible ownership options, local expertise and support from choosing your home to making the most of it.'],
    enquire: 'Enquire',
    alt: 'The old shipyard and fortress walls of Alanya above the sea',
  },
  why: {
    title: 'Why Memoshome',
    lead: 'A home abroad should come with local support you can count on, from the day you buy to the years that follow.',
    body: [
      'Buying property in another country is about more than finding the right home. It is about knowing that someone is there to look after it, both before you move in – and long after.',
      'Memoshome takes responsibility throughout the entire journey. They develop and build their own residential projects, sell the properties and continue managing the residential complexes after completion. This means homeowners benefit from an established local team who knows the buildings, understands the details and is there when needed.',
      'Since 2000, Memoshome has completed 48 projects in and around Alanya. That experience brings something particularly valuable when buying abroad: continuity, local knowledge and support beyond the purchase itself.',
      "Maresol brings this experience closer to you, providing an international point of contact and a trusted connection to Memoshome's local team.",
    ],
    altBig: 'A Memoshome residential complex in Alanya, with its pool and sun loungers',
    altSmall: 'A modern Memoshome villa with a landscaped garden and sea view',
  },
  map: {
    title: 'Where is Alanya?',
    sea: 'Mediterranean Sea',
    ayt: 'Antalya Airport',
    gzp: 'Gazipaşa–Alanya\nAirport',
    aytTime: '~ 2 h',
    gzpTime: '30–45 min',
    caption: 'Map of the southern Turkish coast: Antalya and Antalya Airport in the west, Alanya and Oba further east, and Gazipaşa–Alanya Airport east of Alanya. By road, Alanya is about two hours from Antalya Airport and 30 to 45 minutes from Gazipaşa–Alanya Airport.',
  },
  coast: {
    title: 'Oba and the coast around it',
    airports: [
      { name: 'Gazipaşa–Alanya Airport', time: 'About 30 to 45 minutes' },
      { name: 'Antalya Airport', time: 'About two hours' },
    ],
    note: 'Travel times vary with traffic and property location. Transport from either airport can be arranged.',
    p1: 'Just east of central Alanya, Oba is an established residential neighbourhood between the Mediterranean and the Taurus foothills. It is a place people live in, not only a holiday area: supermarkets, pharmacies, banks and bakeries sit alongside the cafés and restaurants, and there is a market every Monday.',
    p2: 'A promenade follows the beach for walking, running and cycling. Gyms, tennis and padel courts are close by, and the Alanyum shopping centre covers what the local shops do not. Depending on the home, much of this is within walking distance.',
    alt: 'The seafront promenade in Alanya, lined with palms and benches above the sea',
  },
  homes: {
    title: 'Choosing a home',
    intro: 'Through Maresol you can choose from new homes Memoshome is still building, where you can buy early and pay in stages, and finished homes across Alanya, ready to use.',
    price: 'Properties are for sale in all price categories and with flexible payment plans.',
    sea: { lines: ['Apartments by', 'the sea'], text: 'Furnished apartments a short walk from the beach, in complexes with pools and a hamam. Easy to use for a few weeks at a time and, where allowed, to rent out while you are away.', cta: 'View apartments', alt: 'Renda Park, a completed Memoshome residential complex in Oba' },
    villa: { lines: ['Villas on', 'the hill'], text: 'Private houses above Alanya with their own pools, terraces and views across the coast. Room for family and guests, and enough privacy to feel far from the town below.', cta: 'View villas', alt: 'Modern villa with a garden and private pool beside a wooded hillside' },
  },
  more: {
    title: 'Where life finds its place.',
    cta: 'See all homes on Maresol',
  },
  buy: {
    title: 'The purchase, handled locally',
    lead: 'Buying property in another country means documents, offices and formalities in a language you may not read. Memoshome handles them as part of every sale: it meets you in Alanya, arranges the viewings, and takes you through the paperwork until ownership is transferred into your name.',
    body: 'We stay your point of contact throughout, so you have one person to call whatever the question. Once the purchase is done, Memoshome can furnish the home and take care of it, and that is where ownership begins.',
    alt: 'A furnished living room with a view of the sea in a completed Memoshome apartment in Alanya',
  },
  pay: {
    title: 'Half now, half over five years',
    lead: 'On selected new Memoshome developments, you can pay half when you buy and the rest in instalments. At Valentino VIP, that means five years, interest-free.',
    cta: 'Ask about payment plans',
    steps: [
      { k: 'Purchase price', v: '€330,000', d: 'Apartment B31 at Valentino VIP' },
      { k: 'On purchase', v: '€165,000', d: 'Half, paid when you buy' },
      { k: 'Each year, for five years', v: '€33,000', d: '€2,750 a month, interest-free' },
      { k: 'From letting, each year', v: '€28,800', d: '€160 a night × 180 nights in the high season' },
      { k: 'Covered by letting', v: '87%*', d: 'You add €4,200 a year, about €350 a month' },
    ],
    note: '* Example based on Apartment B31 at Valentino VIP. Financing is shown interest-free with no additional fees. Rental income is an estimate before cleaning, management, utilities and taxes, and assumes the apartment is let for all 180 nights. Actual terms, rental income and availability vary by property.',
    alt: 'Valentino VIP, a Memoshome residential project in Alanya',
  },
  own: {
    title: 'A complete ownership experience',
    lead: 'Most of what a home abroad needs happens while you are somewhere else.',
    items: {
      arrive: { name: 'Before you arrive', text: 'A transfer from the airport whatever time you land, the home cleaned and ready, and groceries in the fridge when you walk in.', alt: 'A traveller with a suitcase walking to a car waiting with its door open at the airport' },
      there: { name: 'While you are there', text: 'Where the complex has the facilities, massage and hamam treatments can be arranged with staff who visit.', alt: 'A therapist preparing a massage table on a terrace above the sea' },
      away: { name: 'While you are away', text: 'Regular inspections and upkeep, and Memoshome’s own team for repairs, from plumbing and electrics to air conditioning and the garden.', alt: 'A gardener pruning a lemon tree beside a modern home' },
      rent: { name: 'If you rent it out', text: 'Help organising lettings, cleaning and changeovers between guests, and the practical side of hosting.', alt: 'A bright living room and dining table set for guests, with open doors to a terrace and the hills' },
      year: { name: 'All year', text: 'The owner app shows your bills, payments, property expenses and rental income in one place. You can order services through it, and reach the team around the clock if something urgent comes up.', alt: 'An owner checking the Memoshome owner app on his phone on a terrace above the bay' },
    },
    note: 'Services vary from property to property and are confirmed for each home.',
  },
  visit: {
    lines: ['Come and see Alanya', 'for yourself.'],
    alt: 'Alanya Castle walls above the sea at sunset',
  },
  contact: {
    title: 'Start with a conversation',
    lead: 'Every home is different, and so is what people want from one. If you are thinking about Alanya, I am happy to talk it through, whether you already have something in mind or are just starting to look.',
    enquire: 'Enquire',
    alt: 'Glenn Spydslaug, real estate agent at Maresol',
  },
  foot: {
    by: 'operated by',
    policy: 'Privacy policy',
  },
  form: {
    title: 'Enquire',
    close: 'Close',
    intentLabel: 'What are you looking for?',
    choose: 'Choose one',
    intents: ['A holiday home for personal use', 'A home with rental income potential', 'An investment property', 'A permanent home in Alanya', 'Just exploring the possibilities'],
    name: 'Name',
    contact: 'Email or phone',
    message: 'Message',
    send: 'Send',
    sending: 'Sending…',
    notice: 'We use your details only to reply to your enquiry.',
    policy: 'Privacy policy',
    errName: 'Please enter your name.',
    errContactEmpty: 'Please enter an email address or phone number.',
    errContactBad: 'Please check the email address or phone number.',
    failed: 'Sorry, your enquiry could not be sent. Please try again, or email',
    thanks: 'Thank you. Your enquiry has been received.',
  },
  notFound: {
    title: 'Page not found | Maresol',
    heading: 'Page not found',
    text: 'The page you were looking for is not here.',
    back: 'Back to the homepage',
  },
  policy: {
    title: 'Privacy policy | Maresol',
    description: 'How Maresol, operated by Skippern Yachts AS, collects and uses personal data sent through this page.',
    heading: 'Privacy policy',
    updated: 'Last updated: 2 December 2026',
    rows: [
      { id: 'who', h: 'Who we are', ps: [
        ['Maresol is a brand operated by Skippern Yachts AS (company ID 932 726 874), Pastor Løkens vei 3, 1410 Kolbotn, Norway. Skippern Yachts AS is responsible for the personal data collected through this page.'],
        ['Email: ', MAIL, { br: true }, 'Phone: ', PHONE],
      ] },
      { id: 'collect', h: 'What we collect', ps: [
        ['You can visit this page without giving us any personal details. When you send an enquiry, we receive the name, the email address or phone number and the message you enter.'],
        ['Our hosting provider also records standard technical information, such as your IP address and your browser and device type, to keep the site running and secure.'],
      ] },
      { id: 'use', h: 'How we use it', ps: [
        ['We use your details only to answer your enquiry and to follow it up, for example to suggest homes or to arrange a viewing. We do not add you to a newsletter or send you marketing unless you ask us to.'],
        ['We process your details because you asked us to contact you (Article 6(1)(b) GDPR). We process technical information because we have a legitimate interest in a secure and working site (Article 6(1)(f) GDPR).'],
      ] },
      { id: 'share', h: 'Who we share it with', parties: [
        ['Memoshome', 'Where it is needed to answer your enquiry, for example to arrange viewings in Alanya, we share your name, contact details and message with our partner Memoshome in Turkey. Turkey is outside the European Economic Area. We share only what your enquiry requires. Because this transfer is needed to answer your request, it is based on Article 49(1)(b) GDPR.'],
        ['Service providers', 'Vercel Inc. hosts this site and Resend delivers the enquiry emails. Both are based in the United States, process data on our behalf and only on our instructions, and protect transfers from the European Economic Area under the EU–US Data Privacy Framework and the EU Standard Contractual Clauses. Our email provider also stores the enquiries we receive.'],
      ], ps: [
        ['We do not sell, trade or rent your personal data.'],
      ] },
      { id: 'keep', h: 'How long we keep it', ps: [
        ['We keep your enquiry for as long as we are in contact with you, and delete it 24 months after our last contact, unless the law requires us to keep records for longer, for example after a purchase.'],
      ] },
      { id: 'cookies', h: 'Cookies', ps: [
        ['This page does not use cookies. We count visits with Vercel Web Analytics, which works without cookies and does not identify you.'],
      ] },
      { id: 'rights', h: 'Your rights', ps: [
        ['You can ask to see the personal data we hold about you, have it corrected or deleted, restrict or object to how we use it, or receive a copy of it. Write to ', MAIL, '.'],
        ['If you believe we handle your data wrongly, you can complain to the Norwegian Data Protection Authority, Datatilsynet (', DT, ').'],
      ] },
      { id: 'changes', h: 'Changes', ps: [
        ['We may update this policy. The date at the top shows when it was last changed.'],
      ] },
    ] as { id: string, h: string, ps: Seg[][], parties?: [string, string][] }[],
  },
}

export type Copy = typeof en

const no: Copy = {
  seo: {
    title: 'Boliger i Alanya, bygget og forvaltet av Memoshome | Maresol',
    description: 'Memoshome bygger boliger i Oba og rundt Alanya, og tar vare på dem når de er dine. Fire utvalgte prosjekter, og hvordan kjøp og eierskap fungerer i Tyrkia.',
    shareTitle: 'Et hjem i Alanya, og noen som tar vare på det',
    share: 'Boliger bygget av Memoshome i Oba og rundt Alanya, med et lokalt team som er med deg også etter kjøpet.',
    imageAlt: 'Et boligprosjekt fra Memoshome i Alanya, med havet i bakgrunnen',
    pageName: 'Boliger i Alanya, bygget og forvaltet av Memoshome',
    listName: 'Utvalgte boliger',
    prada: 'Seksten villaer på en åstopp, hver med eget infinity-basseng og oppvarmet jacuzzi.',
    amenities: ['Innendørsbasseng', 'Utendørsbasseng', 'Hamam', 'Massasjerom', 'Treningssenter'],
  },
  nav: {
    links: ['Lokal partner', 'Alanya', 'Boliger', 'Kjøp', 'Eierskap'],
    sections: 'Seksjoner',
    contact: 'Kontakt',
    contactCard: 'Kontakt Glenn Spydslaug',
    menu: 'Meny',
    close: 'Lukk',
    role: 'Real Estate Agent',
    whatsapp: 'Send melding på WhatsApp',
    sendEnquiry: 'Send en henvendelse',
    enquire: 'Ta kontakt',
  },
  hero: {
    title: ['Et hjem i Alanya,', ' og', ' noen som tar', ' vare på det'],
    lead: ['Ei bolig i Alanya – på dine premisser.', 'Med Memoshome blir det enklere å realisere boligdrømmen i Tyrkia. Vi tilbyr fleksible løsninger for boligkjøp og eierskap, kombinert med lokal kunnskap og personlig oppfølging. Vi hjelper deg hele veien – fra du finner din nye bolig, til du får mest mulig glede og verdi ut av den.'],
    enquire: 'Send henvendelse',
    alt: 'Det gamle skipsverftet og festningsmurene i Alanya over havet',
  },
  why: {
    title: 'Hvorfor Memoshome',
    lead: 'Når du kjøper bolig i utlandet, skal du ha noen lokale å stole på. Vi er der for deg fra første dag – og i årene som følger.',
    body: [
      'Å kjøpe eiendom i et annet land handler om mer enn å finne riktig bolig. Det handler om å vite at noen er der og tar vare på den, både før du flytter inn – og lenge etterpå.',
      'Memoshome tar ansvar gjennom hele reisen. De utvikler og bygger egne boligprosjekter, selger eiendommene og fortsetter å forvalte boligkompleksene etter ferdigstillelse. Det betyr at du og andre eiere har støtte fra et etablert lokalt team som kjenner byggene, forstår detaljene og er der når det trengs.',
      'Siden 2000 har Memoshome fullført 48 prosjekter i og rundt Alanya. Den erfaringen gir noe særlig verdifullt når man kjøper i utlandet: kontinuitet, lokalkunnskap og støtte utover selve kjøpet.',
      'Maresol bringer denne erfaringen nærmere deg, med et internasjonalt kontaktpunkt og en pålitelig forbindelse til Memoshomes lokale team.',
    ],
    altBig: 'Et boligkompleks fra Memoshome i Alanya, med basseng og solsenger',
    altSmall: 'En moderne Memoshome-villa med anlagt hage og havutsikt',
  },
  map: {
    title: 'Hvor ligger Alanya?',
    sea: 'Middelhavet',
    ayt: 'Antalya lufthavn',
    gzp: 'Gazipaşa–Alanya\nlufthavn',
    aytTime: '~ 2 t',
    gzpTime: '30–45 min',
    caption: 'Kart over den tyrkiske sørkysten: Antalya og Antalya lufthavn i vest, Alanya og Oba lenger øst, og Gazipaşa–Alanya lufthavn øst for Alanya. På vei er Alanya omtrent to timer fra Antalya lufthavn og 30 til 45 minutter fra Gazipaşa–Alanya lufthavn.',
  },
  coast: {
    title: 'Oba og kysten rundt',
    airports: [
      { name: 'Gazipaşa–Alanya lufthavn', time: 'Omtrent 30 til 45 minutter' },
      { name: 'Antalya lufthavn', time: 'Omtrent to timer' },
    ],
    note: 'Reisetiden varierer med trafikk og boligens beliggenhet. Transport fra begge lufthavner kan ordnes.',
    p1: 'Rett øst for sentrum av Alanya ligger Oba, et etablert boligområde mellom Middelhavet og foten av Taurusfjellene. Det er et sted folk bor, ikke bare et feriested: supermarkeder, apotek, banker og bakerier ligger side om side med kafeer og restauranter, og det er marked hver mandag.',
    p2: 'En promenade følger stranden for gåturer, løping og sykling. Treningssentre, tennis- og padelbaner ligger like ved, og kjøpesenteret Alanyum dekker det de lokale butikkene ikke gjør. Avhengig av boligen er mye av dette i gangavstand.',
    alt: 'Strandpromenaden i Alanya, kantet av palmer og benker over havet',
  },
  homes: {
    title: 'Å velge bolig',
    intro: 'Gjennom Maresol kan du velge mellom nye boliger Memoshome fortsatt bygger, der du kan kjøpe tidlig og betale i rater, og ferdige boliger i hele Alanya, klare til bruk.',
    price: 'Eiendommer er til salgs i alle prisklasser og med fleksible betalingsplaner.',
    sea: { lines: ['Leiligheter', 'ved sjøen'], text: 'Møblerte leiligheter et kort stykke fra stranden, i kompleks med basseng og hamam (tyrkisk bad). Enkle å bruke noen uker om gangen og, der det er tillatt, å leie ut mens du er borte.', cta: 'Se leiligheter', alt: 'Renda Park, et ferdigstilt boligkompleks fra Memoshome i Oba' },
    villa: { lines: ['Villaer', 'i åssiden'], text: 'Private hus over Alanya med eget basseng, terrasser og utsikt over kysten. Plass til familie og gjester, og nok privatliv til å føles langt unna byen nedenfor.', cta: 'Se villaer', alt: 'Moderne villa med hage og privat basseng ved en skogkledd åsside' },
  },
  more: {
    title: 'Der livet finner sin plass.',
    cta: 'Se alle boliger på Maresol',
  },
  buy: {
    title: 'Kjøpet, håndtert lokalt',
    lead: 'Å kjøpe eiendom i et annet land betyr dokumenter, besøke kontorer og håndtere formaliteter på et språk du kanskje ikke behersker. Memoshome tar seg av dette som en del av hvert salg: de møter deg i Alanya, ordner visninger og går gjennom papirarbeidet til eiendomsretten er overført til ditt navn.',
    body: 'Vi er kontaktpunktet ditt hele veien, slik at du har én person å ringe uansett spørsmål. Når kjøpet er gjort, kan Memoshome innrede boligen og ta vare på den, og det er der eierskapet begynner.',
    alt: 'En møblert stue med havutsikt i en ferdigstilt Memoshome-leilighet i Alanya',
  },
  pay: {
    title: 'Halvparten nå, halvparten over fem år',
    lead: 'På utvalgte nye Memoshome-prosjekter kan du betale halvparten ved kjøp og resten i avdrag. På Valentino VIP betyr det fem år, rentefritt.',
    cta: 'Spør om betalingsplaner',
    steps: [
      { k: 'Kjøpesum', v: `€330${NB}000`, d: 'Leilighet B31 på Valentino VIP' },
      { k: 'Ved kjøp', v: `€165${NB}000`, d: 'Halvparten, betalt ved kjøp' },
      { k: 'Hvert år, i fem år', v: `€33${NB}000`, d: `€2${NB}750 i måneden, rentefritt` },
      { k: 'Fra utleie, hvert år', v: `€28${NB}800`, d: '€160 per natt × 180 netter i høysesongen' },
      { k: 'Dekket av utleie', v: `87${NB}%*`, d: `Du legger til €4${NB}200 i året, omtrent €350 i måneden` },
    ],
    note: '* Eksempel basert på leilighet B31 på Valentino VIP. Finansieringen vises rentefri og uten ekstra gebyrer. Leieinntekten er et anslag før rengjøring, forvaltning, strøm og vann og skatter, og forutsetter at leiligheten leies ut alle 180 nettene. Faktiske vilkår, leieinntekter og tilgjengelighet varierer fra eiendom til eiendom.',
    alt: 'Valentino VIP, et boligprosjekt fra Memoshome i Alanya',
  },
  own: {
    title: 'En komplett eieropplevelse',
    lead: 'Det meste en bolig i utlandet trenger skjer mens du er et annet sted.',
    items: {
      arrive: { name: 'Før du kommer', text: 'Transport fra flyplassen uansett når du lander, boligen rengjort og klar, og mat i kjøleskapet når du går inn.', alt: 'En reisende med koffert som går mot en bil som venter med åpen dør på flyplassen' },
      there: { name: 'Mens du er der', text: 'Der komplekset har fasilitetene, kan massasje- og hamambehandlinger ordnes med personale som kommer til deg.', alt: 'En terapeut som gjør klar en massasjebenk på en terrasse over havet' },
      away: { name: 'Mens du er borte', text: 'Jevnlig tilsyn og vedlikehold, og Memoshomes eget team for reparasjoner, fra rørleggerarbeid og elektrisk til klimaanlegg og hage.', alt: 'En gartner som beskjærer et sitrontre ved siden av et moderne hus' },
      rent: { name: 'Hvis du leier den ut', text: 'Hjelp med å organisere utleie, rengjøring og skifte mellom gjester, og de praktiske sidene ved å være vert.', alt: 'En lys stue og et dekket spisebord for gjester, med åpne dører til en terrasse og åsene' },
      year: { name: 'Hele året', text: 'Eier-appen viser regninger, betalinger, eiendomsutgifter og leieinntekter på ett sted. Du kan bestille tjenester gjennom den, og nå teamet døgnet rundt hvis det oppstår noe akutt.', alt: 'En eier som sjekker Memoshomes eier-app på mobilen på en terrasse over bukta' },
    },
    note: 'Tjenester varierer fra eiendom til eiendom og bekreftes for hver bolig.',
  },
  visit: {
    lines: ['Kom og se', 'Alanya selv.'],
    alt: 'Slottsmurene i Alanya over havet ved solnedgang',
  },
  contact: {
    title: 'Start med en samtale',
    lead: 'Hver bolig er forskjellig, og det samme er hva folk ønsker seg. Hvis du vurderer Alanya, tar jeg gjerne en prat om det, enten du allerede har noe i tankene eller bare er i startfasen.',
    enquire: 'Send henvendelse',
    alt: 'Glenn Spydslaug, Real Estate Agent i Maresol',
  },
  foot: {
    by: 'drevet av',
    policy: 'Personvernerklæring',
  },
  form: {
    title: 'Henvendelse',
    close: 'Lukk',
    intentLabel: 'Hva leter du etter?',
    choose: 'Velg én',
    intents: ['En feriebolig til eget bruk', 'En bolig med utleiepotensial', 'En investeringsbolig', 'En fast bolig i Alanya', 'Bare utforsker mulighetene'],
    name: 'Navn',
    contact: 'E-post eller telefon',
    message: 'Melding',
    send: 'Send',
    sending: 'Sender…',
    notice: 'Vi bruker opplysningene dine kun til å svare på henvendelsen din.',
    policy: 'Personvernerklæring',
    errName: 'Skriv inn navnet ditt.',
    errContactEmpty: 'Skriv inn en e-postadresse eller et telefonnummer.',
    errContactBad: 'Kontroller e-postadressen eller telefonnummeret.',
    failed: 'Beklager, henvendelsen kunne ikke sendes. Prøv igjen, eller send e-post til',
    thanks: 'Takk. Henvendelsen din er mottatt.',
  },
  notFound: {
    title: 'Siden finnes ikke | Maresol',
    heading: 'Siden finnes ikke',
    text: 'Siden du lette etter er ikke her.',
    back: 'Tilbake til forsiden',
  },
  policy: {
    title: 'Personvernerklæring | Maresol',
    description: 'Hvordan Maresol, drevet av Skippern Yachts AS, samler inn og bruker personopplysninger som sendes gjennom denne siden.',
    heading: 'Personvernerklæring',
    updated: 'Sist oppdatert: 2. desember 2026',
    rows: [
      { id: 'who', h: 'Hvem vi er', ps: [
        ['Maresol er et varemerke drevet av Skippern Yachts AS (organisasjonsnummer 932 726 874), Pastor Løkens vei 3, 1410 Kolbotn, Norge. Skippern Yachts AS er behandlingsansvarlig for personopplysningene som samles inn gjennom denne siden.'],
        ['E-post: ', MAIL, { br: true }, 'Telefon: ', PHONE],
      ] },
      { id: 'collect', h: 'Hva vi samler inn', ps: [
        ['Du kan besøke denne siden uten å oppgi personopplysninger. Når du sender en henvendelse, mottar vi navnet, e-postadressen eller telefonnummeret og meldingen du skriver inn.'],
        ['Vår leverandør av webhotell registrerer også standard teknisk informasjon, som IP-adressen din og nettleser- og enhetstype, for å holde nettstedet i drift og sikkert.'],
      ] },
      { id: 'use', h: 'Hvordan vi bruker dem', ps: [
        ['Vi bruker opplysningene dine kun til å svare på henvendelsen din og følge den opp, for eksempel for å foreslå boliger eller avtale en visning. Vi legger deg ikke til i et nyhetsbrev og sender deg ikke markedsføring med mindre du ber om det.'],
        ['Vi behandler opplysningene dine fordi du har bedt oss ta kontakt (artikkel 6 nr. 1 bokstav b i GDPR). Vi behandler teknisk informasjon fordi vi har en berettiget interesse i et sikkert og fungerende nettsted (artikkel 6 nr. 1 bokstav f i GDPR).'],
      ] },
      { id: 'share', h: 'Hvem vi deler dem med', parties: [
        ['Memoshome', 'Der det er nødvendig for å svare på henvendelsen din, for eksempel for å avtale visninger i Alanya, deler vi navnet, kontaktopplysningene og meldingen din med vår partner Memoshome i Tyrkia. Tyrkia ligger utenfor Det europeiske økonomiske samarbeidsområdet (EØS). Vi deler kun det henvendelsen krever. Fordi overføringen er nødvendig for å besvare forespørselen din, er den basert på artikkel 49 nr. 1 bokstav b i GDPR.'],
        ['Tjenesteleverandører', 'Vercel Inc. drifter dette nettstedet og Resend leverer e-postene med henvendelser. Begge er basert i USA, behandler data på våre vegne og kun etter våre instrukser, og beskytter overføringer fra EØS gjennom EU–USA Data Privacy Framework og EUs standard personvernbestemmelser (Standard Contractual Clauses). E-postleverandøren vår lagrer også henvendelsene vi mottar.'],
      ], ps: [
        ['Vi selger, bytter eller leier ikke ut personopplysningene dine.'],
      ] },
      { id: 'keep', h: 'Hvor lenge vi beholder dem', ps: [
        ['Vi beholder henvendelsen din så lenge vi er i kontakt med deg, og sletter den 24 måneder etter siste kontakt, med mindre loven krever at vi oppbevarer opplysninger lenger, for eksempel etter et kjøp.'],
      ] },
      { id: 'cookies', h: 'Informasjonskapsler', ps: [
        ['Denne siden bruker ikke informasjonskapsler. Vi teller besøk med Vercel Web Analytics, som fungerer uten informasjonskapsler og ikke identifiserer deg.'],
      ] },
      { id: 'rights', h: 'Dine rettigheter', ps: [
        ['Du kan be om innsyn i personopplysningene vi har om deg, be om at de rettes eller slettes, begrense eller protestere mot hvordan vi bruker dem, eller få en kopi av dem. Skriv til ', MAIL, '.'],
        ['Hvis du mener at vi behandler opplysningene dine feil, kan du klage til Datatilsynet (', DT, ').'],
      ] },
      { id: 'changes', h: 'Endringer', ps: [
        ['Vi kan oppdatere denne erklæringen. Datoen øverst viser når den sist ble endret.'],
      ] },
    ],
  },
}

export const COPY: Record<'en' | 'no', Copy> = { en, no }
