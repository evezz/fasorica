// Lingue del sito e corrispondenza fra gli indirizzi italiani e inglesi.
export type Lingua = 'it' | 'en';

export const linguaDi = (percorso: string): Lingua =>
  percorso === '/en' || percorso.startsWith('/en/') ? 'en' : 'it';

// Pagine che non stanno nelle cartelle /it/ e /en/ delle lezioni.
export const pagine = {
  home: { it: '/', en: '/en/' },
  chiSono: { it: '/chi-sono/', en: '/en/about/' },
  contatti: { it: '/contatti/', en: '/en/contact/' },
  privacy: { it: '/privacy/', en: '/en/privacy/' },
  lezioni: { it: '/it/lezioni/', en: '/en/lezioni/' },
} as const;

/** Indirizzo della stessa pagina nell'altra lingua. */
export function stessaPaginaIn(percorso: string, lingua: Lingua): string {
  const p = percorso.endsWith('/') ? percorso : `${percorso}/`;
  const fissa = Object.values(pagine).find((v) => v.it === p || v.en === p);
  if (fissa) return fissa[lingua];
  if (/^\/(it|en)\//.test(p)) return p.replace(/^\/(it|en)\//, `/${lingua}/`);
  return pagine.home[lingua];
}

export const menu = {
  it: [
    { nome: 'Contatti', href: pagine.contatti.it },
    { nome: 'Privacy', href: pagine.privacy.it },
    { nome: 'Chi sono', href: pagine.chiSono.it },
  ],
  en: [
    { nome: 'Contact', href: pagine.contatti.en },
    { nome: 'Privacy', href: pagine.privacy.en },
    { nome: 'About', href: pagine.chiSono.en },
  ],
};

/** Per i componenti dentro le lezioni: t('testo italiano', 'english text'). */
export const traduttore = (percorso: string) => (it: string, en: string) => (linguaDi(percorso) === 'en' ? en : it);
