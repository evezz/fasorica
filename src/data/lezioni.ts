// Elenco delle lezioni. Per aggiungere o spostare una lezione basta modificare questo file.
// "slug" è il percorso della pagina dentro src/content/docs/it/ (senza estensione):
// quando crei quel file, la lezione diventa automaticamente cliccabile.

export type Livello = 'superiori' | 'universita';

export interface Lezione {
  titolo: string;
  slug: string;
  descrizione: string;
  livello: Livello[];
}

export interface Argomento {
  titolo: string;
  descrizione: string;
  lezioni: Lezione[];
}

const S: Livello[] = ['superiori'];
const U: Livello[] = ['universita'];
const SU: Livello[] = ['superiori', 'universita'];

export const argomenti: Argomento[] = [
  {
    titolo: 'Fondamenti',
    descrizione: 'Grandezze e leggi di base per la risoluzione dei circuiti.',
    lezioni: [
      { titolo: 'Tensione, corrente e potenza', slug: 'fondamenti/grandezze-elettriche', descrizione: 'Cosa sono, come si misurano e convenzioni.', livello: S },
      { titolo: 'Legge di Ohm', slug: 'fondamenti/legge-di-ohm', descrizione: 'Il legame tra tensione, resistenza e corrente.', livello: S },
      { titolo: 'Resistenze in serie e in parallelo', slug: 'fondamenti/serie-parallelo', descrizione: 'Resistenza equivalente e partitori.', livello: S },
      { titolo: 'Leggi di Kirchhoff', slug: 'fondamenti/kirchhoff', descrizione: 'Strumenti per la risoluzione di circuiti.', livello: S },
      { titolo: 'Principio di Sovrapposizione degli Effetti', slug: 'fondamenti/pse', descrizione: 'Risoluzione di circuiti con più generatori.', livello: S },
      { titolo: 'Teoremi di Thevenin e Norton', slug: 'fondamenti/thevenin-norton', descrizione: 'Ridurre una rete complessa a un generatore equivalente.', livello: S },
      { titolo: 'Esercizi sui fondamenti', slug: 'fondamenti/esercizi', descrizione: 'Esercizi svolti.', livello: SU},
    ],
  },
  {
    titolo: 'Componenti reattivi e transitori',
    descrizione: 'Condensatori e induttori, e come evolvono i circuiti nel tempo.',
    lezioni: [
      { titolo: 'Il condensatore', slug: 'transitori/condensatore', descrizione: 'Principio fisico e legge.', livello: SU },
      { titolo: "L'induttore", slug: 'transitori/induttore', descrizione: 'Principio fisico e legge.', livello: SU },
      { titolo: 'Transitori RC e RL', slug: 'transitori/rc-rl', descrizione: 'Costante di tempo e risposta di un circuito del primo ordine.', livello: SU },
      { titolo: 'Circuiti RLC', slug: 'transitori/rlc', descrizione: 'Smorzamento e oscillazioni nei circuiti del secondo ordine.', livello: U },
      { titolo: 'Esercizi sui transitori', slug: 'transitori/esercizi', descrizione: 'Esercizi svolti.', livello: SU},
    ],
  },
  {
    titolo: 'Corrente alternata e fasori',
    descrizione: 'Il regime sinusoidale e il metodo simbolico che lo semplifica.',
    lezioni: [
      { titolo: 'Segnali sinusoidali', slug: 'fasori/segnali-sinusoidali', descrizione: 'Introduzione e grandezze identificative.', livello: SU },
      { titolo: "Numeri complessi per l'elettrotecnica", slug: 'fasori/numeri-complessi', descrizione: 'Forma cartesiana e polare.', livello: SU },
      { titolo: 'I fasori', slug: 'fasori/fasori', descrizione: 'Rappresentazione di una sinusoide con un numero complesso.', livello: SU },
      { titolo: 'Impedenza e ammettenza', slug: 'fasori/impedenza', descrizione: 'La legge di Ohm in alternata.', livello: SU },
      { titolo: 'Potenza e rifasamento', slug: 'fasori/potenza-rifasamento', descrizione: 'Potenza attiva, reattiva ed apparente.', livello: SU },
      { titolo: 'Esercizi sui fasori', slug: 'fasori/esercizi', descrizione: 'Esercizi svolti.', livello: SU},
    ],
  },
  {
    titolo: 'Risposta in frequenza e filtri passivi',
    descrizione: 'Come un circuito risponde al variare della frequenza.',
    lezioni: [
      { titolo: 'Filtri passivi RC', slug: 'frequenza/filtri-rc', descrizione: 'Passa-basso e passa-alto, frequenza di taglio.', livello: SU },
      { titolo: 'Funzione di trasferimento', slug: 'frequenza/funzione-di-trasferimento', descrizione: 'Poli, zeri e comportamento in frequenza.', livello: U },
      { titolo: 'Diagramma di Bode', slug: 'frequenza/bode', descrizione: 'Tracciare modulo e fase partendo da un circuito.', livello: U },
      { titolo: 'Esercizi su filtri e Bode', slug: 'frequenza/esercizi', descrizione: 'Esercizi svolti.', livello: SU},
    ],
  },
  {
    titolo: 'Diodi e transistor',
    descrizione: 'I componenti a semiconduttore e le loro prime applicazioni.',
    lezioni: [
      { titolo: 'Giunzione PN', slug: 'semiconduttori/giunzione-pn', descrizione: 'Motivazioni e principio fisico.', livello: SU },
      { titolo: 'Diodo e raddrizzatori', slug: 'semiconduttori/diodo-raddrizzatori', descrizione: 'Caratteristica, modelli del diodo e applicazioni.', livello: SU },
      { titolo: 'Transistor BJT', slug: 'semiconduttori/bjt', descrizione: 'Motivazioni e principio fisico.', livello: U },
      { titolo: 'Transistor MOSFET', slug: 'semiconduttori/mosfet', descrizione: 'Motivazioni e principio fisico.', livello: U },
      { titolo: 'Esercizi sui diodi', slug: 'semiconduttori/esercizi', descrizione: 'Esercizi svolti.', livello: SU},
      { titolo: 'Esercizi sul BJT', slug: 'semiconduttori/esercizi-bjt', descrizione: 'Esercizi svolti.', livello: SU},
      { titolo: 'Esercizi sul MOSFET', slug: 'semiconduttori/esercizi-mosfet', descrizione: 'Esercizi svolti.', livello: SU},
    ],
  },
  {
    titolo: 'Amplificatori operazionali',
    descrizione: "L'operazionale ideale e le configurazioni fondamentali.",
    lezioni: [
      { titolo: 'Amplificatore operazionale ideale', slug: 'operazionali/ideale', descrizione: 'Motivazioni, ipotesi di idealità e configurazioni base.', livello: SU },
      { titolo: 'Integratore, derivatore e filtri attivi', slug: 'operazionali/filtri', descrizione: 'Applicazioni con calcolo del guadagno.', livello: U },
      { titolo: 'Non idealità degli operazionali', slug: 'operazionali/non-ideali', descrizione: 'Principio fisico.', livello: U },
      { titolo: 'Esercizi sugli operazionali', slug: 'operazionali/esercizi', descrizione: 'Esercizi svolti.', livello: SU},
    ],
  },
  {
    titolo: 'Elettronica digitale',
    descrizione: 'Dai numeri binari alle reti logiche.',
    lezioni: [
      { titolo: 'Sistemi di numerazione', slug: 'digitale/numerazione', descrizione: 'Binario, esadecimale e conversioni.', livello: S },
      { titolo: 'Algebra di Boole e porte logiche', slug: 'digitale/boole-porte', descrizione: 'Operatori, tabelle di verità e semplificazioni.', livello: SU },
      { titolo: 'Mappe di Karnaugh', slug: 'digitale/karnaugh', descrizione: 'Minimizzare le funzioni logiche in modo grafico.', livello: SU },
      { titolo: 'Flip-flop e contatori', slug: 'digitale/flip-flop-contatori', descrizione: 'Elementi di memoria e reti sequenziali.', livello: SU },
      { titolo: 'Esercizi di elettronica digitale', slug: 'digitale/esercizi', descrizione: 'Esercizi svolti.', livello: SU},
    ],
  },
];