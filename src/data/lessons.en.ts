// Titoli e descrizioni in inglese dell'elenco in lezioni.ts.
// Capitoli: la chiave è la cartella. Lezioni: la chiave è lo "slug".
// Se manca una voce, nell'indice inglese compare il testo italiano.

type Voce = [titolo: string, descrizione: string];

export const capitoli: Record<string, Voce> = {
  fondamenti: ['Fundamentals', 'The basic quantities and laws for solving circuits.'],
  transitori: ['Reactive components and transients', 'Capacitors and inductors, and how circuits evolve over time.'],
  fasori: ['Alternating current and phasors', 'Sinusoidal steady state and the symbolic method that simplifies it.'],
  frequenza: ['Frequency response and passive filters', 'How a circuit responds as the frequency changes.'],
  semiconduttori: ['Diodes and transistors', 'Semiconductor components and their first applications.'],
  operazionali: ['Operational amplifiers', 'The op-amp and its main circuits.'],
  digitale: ['Digital electronics', 'From binary numbers to logic networks.'],
};

export const lezioni: Record<string, Voce> = {
  'fondamenti/grandezze-elettriche': ['Voltage, current and power', 'What they are, how they are measured, and sign conventions.'],
  'fondamenti/legge-di-ohm': ['Ohm’s law', 'The link between voltage, resistance and current.'],
  'fondamenti/serie-parallelo': ['Resistors in series and parallel', 'Equivalent resistance and dividers.'],
  'fondamenti/kirchhoff': ['Kirchhoff’s laws', 'Tools for solving circuits.'],
  'fondamenti/pse': ['Superposition principle', 'Solving circuits with several sources.'],
  'fondamenti/thevenin-norton': ['Thévenin and Norton theorems', 'Reducing a complex network to an equivalent source.'],
  'fondamenti/esercizi': ['Fundamentals exercises', 'Worked exercises.'],
  'transitori/condensatore': ['The capacitor', 'Physical principle and law.'],
  'transitori/induttore': ['The inductor', 'Physical principle and law.'],
  'transitori/rc-rl': ['RC and RL transients', 'Time constant and response of a first-order circuit.'],
  'transitori/rlc': ['RLC circuits', 'Damping and oscillations in second-order circuits.'],
  'transitori/esercizi': ['Transient exercises', 'Worked exercises.'],
  'fasori/segnali-sinusoidali': ['Sinusoidal signals', 'Introduction and defining quantities.'],
  'fasori/numeri-complessi': ['Complex numbers for circuit analysis', 'Rectangular and polar form.'],
  'fasori/fasori': ['Phasors', 'Representing a sinusoid with a complex number.'],
  'fasori/impedenza': ['Impedance and admittance', 'Ohm’s law in alternating current.'],
  'fasori/potenza-rifasamento': ['Power and power factor correction', 'Real, reactive and apparent power.'],
  'fasori/esercizi': ['Phasor exercises', 'Worked exercises.'],
  'frequenza/filtri-rc': ['Passive RC filters', 'Low-pass and high-pass, cutoff frequency.'],
  'frequenza/funzione-di-trasferimento': ['Transfer function', 'Poles, zeros and frequency behaviour.'],
  'frequenza/bode': ['Bode plot', 'Drawing magnitude and phase starting from a circuit.'],
  'frequenza/esercizi': ['Filter and Bode exercises', 'Worked exercises.'],
  'semiconduttori/giunzione-pn': ['PN junction', 'Motivation and physical principle.'],
  'semiconduttori/diodo-raddrizzatori': ['Diode and rectifiers', 'Characteristic, diode models and applications.'],
  'semiconduttori/bjt': ['BJT transistor', 'Motivation and physical principle.'],
  'semiconduttori/mosfet': ['MOSFET transistor', 'Motivation and physical principle.'],
  'semiconduttori/esercizi': ['Diode exercises', 'Worked exercises.'],
  'semiconduttori/esercizi-bjt': ['BJT exercises', 'Worked exercises.'],
  'semiconduttori/esercizi-mosfet': ['MOSFET exercises', 'Worked exercises.'],
  'operazionali/ideale': ['The ideal operational amplifier', 'Motivation, ideal assumptions and basic configurations.'],
  'operazionali/filtri': ['Integrator, differentiator and active filters', 'Applications with gain calculations.'],
  'operazionali/non-ideali': ['Op-amp non-idealities', 'Physical principle.'],
  'operazionali/esercizi': ['Op-amp exercises', 'Worked exercises.'],
  'digitale/numerazione': ['Number systems', 'Binary, hexadecimal and conversions.'],
  'digitale/boole-porte': ['Boolean algebra and logic gates', 'Operators, truth tables and simplification.'],
  'digitale/karnaugh': ['Karnaugh maps', 'Minimising logic functions graphically.'],
  'digitale/flip-flop-contatori': ['Flip-flops and counters', 'Memory elements and sequential networks.'],
  'digitale/esercizi': ['Digital electronics exercises', 'Worked exercises.'],
};
