// Dati usati dalle pagine Privacy in italiano e in inglese: si modificano solo qui.

export const privacy = {
  // Chi è il titolare del trattamento. Per indicare anche il cognome: 'Emanuele Rossi'.
  titolare: 'Emanuele Vezzoli',

  email: 'info@fasorica.org',

  // Dopo quanti mesi dall'ultimo messaggio le email ricevute vengono cancellate.
  mesiEmail: 12,

  // Data dell'ultima modifica della pagina (AAAA-MM-GG).
  aggiornamento: '2026-12-08',
};

/** Data scritta per esteso: «8 dicembre 2026» oppure «8 December 2026». */
export const dataLunga = (iso: string, lingua: 'it' | 'en'): string =>
  new Intl.DateTimeFormat(lingua === 'it' ? 'it-IT' : 'en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(iso));
