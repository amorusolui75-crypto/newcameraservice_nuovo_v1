export type ServicePresetId =
  | 'riparazione_preventivo'
  | 'pulizia_full_frame'
  | 'pulizia_apsc'
  | 'diagnosi_report';

export type DeliveryMethod = 'sede' | 'gls';

export interface ServiceCapability {
  number: string;
  title: string;
  description: string;
  details: string[];
  featured?: boolean;
}

export interface PriceListItem {
  id: ServicePresetId;
  title: string;
  subtitle: string;
  priceLabel: string;
  vatNote: string;
}

export interface OpeningHour {
  day: string;
  hours: string;
}

export interface CustomerReview {
  id: string;
  author: string;
  rating: number;
  text: string;
  googleUrl: string;
}

export type FaqCategory =
  | 'tutte'
  | 'codici-errore'
  | 'pulizia-checkup'
  | 'preventivi-garanzia'
  | 'spedizione';

export interface FaqEntry {
  id: string;
  category: Exclude<FaqCategory, 'tutte'>;
  categoryLabel: string;
  code?: string;
  question: string;
  answer: string;
}

export const LAB_ASSETS = {
  heroWorkbench: '/assets/aistudio/home_b13bf653.jpg',
  shopLogo: '/assets/aistudio/logo_header.png',
  opticalElements: '/assets/aistudio/Gemini_Generated_Image_23yunx23yunx23yu_0bfaa1df.jpg',
  storefrontPhoto: '/assets/aistudio/Gemini_Generated_Image_383p31383p31383p_8fa5851a.jpg',
  shippingFormPdf: '/assets/aistudio/modulo_invio_prodotto__8d8c6f04.pdf',
} as const;

export const LAB_CONTACT = {
  businessName: 'New Camera Service',
  owner: 'Luigi Amoruso',
  address: 'Vicolo Cortelunga 8A',
  cityZip: '20834 Nova Milanese (MB)',
  country: 'Italia',
  phoneDisplay: '+39 320 444 3999',
  phoneHref: 'tel:+393204443999',
  whatsappHref: 'https://wa.me/393204443999',
  email: 'info@newcameraservice.it',
  pec: 'newcameraservice@pec.it',
  mapsHref: 'https://maps.app.goo.gl/VUmoVp4WcF2QHmeE8',
} as const;

export const HERO_METRICS = [
  { value: '25+ Anni', label: 'Esperienza tecnica specializzata' },
  { value: '6 Mesi', label: 'Garanzia sulla lavorazione' },
  { value: '100%', label: 'Ricambi originali dedicati' },
  { value: '€ 1.500', label: 'Copertura assicurata GLS' },
] as const;

export const SERVICE_CAPABILITIES: ServiceCapability[] = [
  {
    number: '01.',
    title: 'Corpi Macchina Reflex & Mirrorless EOS R',
    description:
      'Interventi specializzati su tutta la gamma fotografica EOS: sostituzione otturatori, gruppi specchio, schede di alimentazione, connettori, baionette e ripristino elettronico.',
    details: [
      'Ricambi originali per modelli recenti e storici',
      'Verifica completa esposizione, autofocus e stabilizzazione IBIS',
      'Canale di gestione prioritaria per fotografi professionisti',
    ],
    featured: true,
  },
  {
    number: '02.',
    title: 'Obiettivi Serie L, EF, RF & EF-S',
    description:
      'Riparazione di diaframmi bloccati, motori USM e STM, gruppi stabilizzatori IS, ghiere di messa a fuoco e zoom, con ritaratura ottica su banco.',
    details: [
      'Allineamento e centraggio gruppi ottici',
      'Sostituzione gruppi diaframma e moduli stabilizzatori IS',
      'Rimozione condensa, polvere interna e giochi meccanici',
    ],
  },
  {
    number: '03.',
    title: 'Pulizia Sensore, Diagnosi & Checkup',
    description:
      'Pulizia professionale del sensore CMOS per corpi Full Frame e APS-C con controllo mirino, baionetta e verifica elettronica di scatti ed errori registrati.',
    details: [
      'Rimozione sicura di residui e macchie su sensore e filtro IR',
      'Lettura contatore scatti reali e log errori interni',
      'Controllo generale funzionalità corpo macchina',
    ],
  },
];

export const PRICE_LIST: PriceListItem[] = [
  {
    id: 'pulizia_full_frame',
    title: 'Pulizia sensore Full Frame con checkup',
    subtitle:
      'Pulizia ottica del sensore CMOS formato pieno, controllo mirino e verifica funzionale generale.',
    priceLabel: '€ 50,00',
    vatNote: 'IVA inclusa',
  },
  {
    id: 'pulizia_apsc',
    title: 'Pulizia sensore APS-C con checkup',
    subtitle:
      'Pulizia ottica del sensore formato APS-C, ispezione vano specchio/baionetta e controllo funzionalità.',
    priceLabel: '€ 40,00',
    vatNote: 'IVA inclusa',
  },
  {
    id: 'diagnosi_report',
    title: 'Diagnosi con report scatti ed errori',
    subtitle:
      'Analisi elettronica con lettura numero scatti effettivi e storico codici errore interni.',
    priceLabel: '€ 20,00',
    vatNote: 'IVA inclusa',
  },
  {
    id: 'riparazione_preventivo',
    title: 'Riparazione corpi macchina, obiettivi e flash',
    subtitle:
      'Intervento su preventivo con ricambi originali. Si procede senza preavviso fino a € 100,00 salvo diversa indicazione.',
    priceLabel: 'Su preventivo',
    vatNote: 'Ispezione € 30,00 se rifiutato',
  },
];

export const OPENING_HOURS: OpeningHour[] = [
  { day: 'Lunedì', hours: '14:00 – 18:00' },
  { day: 'Martedì', hours: '10:00 – 12:00  |  16:00 – 18:00' },
  { day: 'Mercoledì', hours: '10:00 – 12:00  |  16:00 – 18:00' },
  { day: 'Giovedì', hours: '10:00 – 12:00  |  16:00 – 18:00' },
  { day: 'Venerdì', hours: '10:00 – 12:00  |  14:00 – 16:00' },
  { day: 'Sabato – Domenica', hours: 'Chiuso' },
];

export const GENERAL_CONDITIONS: string[] = [
  'La riparazione comporta una garanzia di 6 mesi valida esclusivamente sulla lavorazione eseguita.',
  'Si procede senza preavviso nella riparazione fino a € 100,00 IVA inclusa, salvo diverse indicazioni espresse dal cliente.',
  "Si declina ogni responsabilità sugli apparecchi non ritirati entro un mese dall'avvenuta riparazione.",
  'In caso di mancata accettazione del preventivo verranno addebitati € 30,00 IVA inclusa a titolo di ispezione.',
  'I dati personali vengono trattati nel pieno rispetto del D.Lgs. 196/2003.',
  'Tutti i prezzi indicati si intendono IVA inclusa.',
  'Si declina ogni responsabilità per batterie, schede di memoria e accessori non dichiarati in fase di presa in carico.',
];

export const CUSTOMER_REVIEWS: CustomerReview[] = [
  {
    id: 'luca-bettini',
    author: 'Luca Bettini',
    rating: 5,
    text: "Luigi era il mio uomo di fiducia quando gestiva ancora Camera Service a Milano. Ogni volta che avevo un problema con il corpo macchina o l'obiettivo, era l'unica persona in grado di darmi una risposta e risolvere il problema. Da quando ha aperto il suo centro di riparazione, si è occupato esclusivamente di tutte le attrezzature della mia agenzia. Non vi sto dicendo di affidargli le vostre attrezzature per le riparazioni... ma vi chiedo perché non l'avete ancora fatto!",
    googleUrl: 'https://share.google/BHBrtuSne7JcVItCi',
  },
  {
    id: 'carlo-borlenghi',
    author: 'Carlo Borlenghi',
    rating: 5,
    text: 'Per chi non lo sapesse, ha appena aperto New Camera Service. Il proprietario è Luigi, un tecnico esperto e professionale, e soprattutto sempre gentile e disponibile! Ha sempre i migliori consigli per qualsiasi tipo di riparazione. Lo consiglio a chiunque possieda attrezzatura Canon.',
    googleUrl: 'https://share.google/GKXkwalgCu1r0aKGS',
  },
  {
    id: 'giancarlo-colombo',
    author: 'Giancarlo Colombo',
    rating: 5,
    text: 'Complimenti!! Per tutti gli appassionati di fotografia che utilizzano macchine Canon, vi consiglio questo posto. Luigi proprietario e tecnico veramente capace è in grado di riparare la vostra attrezzatura canon nel minor tempo possibile.',
    googleUrl: 'https://share.google/KbKIb4AzCiDSXt927',
  },
  {
    id: 'sergio-caminata',
    author: 'Sergio Caminata',
    rating: 5,
    text: 'Conosco Luigi da 30 anni, da quando lavorava in Camera Service da Angelo Valcarenghi, ho sempre fatto riparare le mie canon e obiettivi sempre da lui. Grande esperienza, precisione assoluta e gentilissimo!',
    googleUrl: 'https://share.google/C6GWtEjm50xuOka38',
  },
  {
    id: 'marco-zanichelli',
    author: 'Marco Zanichelli',
    rating: 5,
    text: 'Serietà, professionalità, cortesia e riparazioni impeccabili...un riferimento e una certezza per noi professionisti! Grazie',
    googleUrl: 'https://share.google/IDOSjHGDiDIqR44iB',
  },
];

export const FAQ_CATEGORIES: { id: FaqCategory; label: string }[] = [
  { id: 'tutte', label: 'Tutte' },
  { id: 'codici-errore', label: 'Codici Errore' },
  { id: 'pulizia-checkup', label: 'Pulizia & Checkup' },
  { id: 'preventivi-garanzia', label: 'Preventivi & Garanzia' },
  { id: 'spedizione', label: 'Spedizione GLS' },
];

export const FAQ_ENTRIES: FaqEntry[] = [
  {
    id: 'err-01',
    category: 'codici-errore',
    categoryLabel: 'Codici Errore',
    code: 'Err 01',
    question: 'Cosa significa Err 01 (Comunicazione tra fotocamera e obiettivo difettosa)?',
    answer:
      "Indica un'interruzione del dialogo elettronico tra corpo macchina e ottica. Nella maggior parte dei casi dipende dai contatti ossidati sulla baionetta oppure, molto frequentemente su zoom EF/RF molto usati, da un'anomalia interna al gruppo diaframma che richiede controllo in laboratorio.",
  },
  {
    id: 'err-20-30',
    category: 'codici-errore',
    categoryLabel: 'Codici Errore',
    code: 'Err 20 / Err 30',
    question: 'Come intervenire in presenza di Err 20 o Err 30 sul display della fotocamera?',
    answer:
      "Err 20 segnala un'anomalia meccanica legata al gruppo specchio/carica meccanica, mentre Err 30 riguarda il gruppo otturatore (tendine o motore di armamento). È consigliabile spegnere subito la fotocamera e inviarla in laboratorio per evitare danni secondari al sensore.",
  },
  {
    id: 'err-70-80',
    category: 'codici-errore',
    categoryLabel: 'Codici Errore',
    code: 'Err 70 / Err 80',
    question: 'Che guasti segnalano i codici Err 70 ed Err 80?',
    answer:
      'Si riferiscono a malfunzionamenti elettronici interni legati a scheda principale, gestione immagine o circuito di alimentazione. In laboratorio eseguiamo la diagnosi completa dei log interni per individuare il componente interessato prima di procedere.',
  },
  {
    id: 'pulizia-differenza',
    category: 'pulizia-checkup',
    categoryLabel: 'Pulizia & Checkup',
    question: 'Cosa include esattamente la pulizia sensore con checkup (€ 40 APS-C / € 50 Full Frame)?',
    answer:
      'Include la pulizia mirata del sensore con soluzioni e tamponi dedicati in ambiente controllato, la rimozione della polvere nel vano ottico/mirino e un checkup funzionale di base della fotocamera per verificare che non vi siano anomalie evidenti.',
  },
  {
    id: 'diagnosi-scatti',
    category: 'pulizia-checkup',
    categoryLabel: 'Pulizia & Checkup',
    question: 'A cosa serve la diagnosi con report scatti ed errori (€ 20)?',
    answer:
      'Fornisce un riscontro oggettivo sul numero reale di scatti effettuati dal corpo macchina e legge la memoria interna degli errori registrati: è particolarmente utile prima di acquistare o vendere un usato oppure per valutare lo stato di usura dell’otturatore.',
  },
  {
    id: 'soglia-100-e-30',
    category: 'preventivi-garanzia',
    categoryLabel: 'Preventivi & Garanzia',
    question: 'Come funzionano la soglia di € 100 e la quota di ispezione di € 30?',
    answer:
      'Per velocizzare le riparazioni ordinarie, salvo diversa indicazione del cliente, procediamo direttamente fino a € 100,00 IVA inclusa. Se il preventivo supera tale cifra o richiedi un preventivo preventivo e decidi di non accettarlo, viene addebitata la quota di ispezione di € 30,00 IVA inclusa.',
  },
  {
    id: 'garanzia-6-mesi',
    category: 'preventivi-garanzia',
    categoryLabel: 'Preventivi & Garanzia',
    question: 'Qual è la copertura della garanzia dopo la riparazione?',
    answer:
      'Ogni riparazione eseguita presso New Camera Service è coperta da 6 mesi di garanzia limitata esclusivamente alla lavorazione eseguita e ai ricambi originali installati durante l’intervento.',
  },
  {
    id: 'gls-pacco',
    category: 'spedizione',
    categoryLabel: 'Spedizione GLS',
    question: 'Come funziona la spedizione assicurata con corriere GLS (€ 16 a tratta)?',
    answer:
      'Il servizio GLS prevede una tariffa di € 16,00 a tratta per colli fino a 3 kg con copertura assicurativa fino a € 1.500,00. Prima di chiudere il pacco è necessario scaricare, stampare e compilare in stampatello maiuscolo il Modulo Invio Prodotto in Riparazione (PDF) e inserirlo all’interno.',
  },
  {
    id: 'accessori-pacco',
    category: 'spedizione',
    categoryLabel: 'Spedizione GLS',
    question: 'Devo inviare batterie, schede di memoria o cavi insieme alla fotocamera?',
    answer:
      'No, a meno che l’accessorio non sia direttamente collegato al difetto segnalato (es. problema di lettura card o batteria originale specifica). Il laboratorio declina ogni responsabilità per batterie, memory card e accessori non dichiarati al momento della presa in carico.',
  },
];
