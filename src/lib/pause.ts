/** Erster Tag, an dem der Laden nach der Pause wieder geöffnet ist (YYYY-MM-DD). */
export const WIEDER_DA = '2027-02-11';

const heute = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Berlin' }).format(new Date());

/**
 * Stand beim Build. Läuft die Pause danach ab, schaltet das Skript in
 * Winterpause.astro im Browser um – es braucht kein neues Deployment.
 */
export const pauseAktiv = heute < WIEDER_DA;

const datum = new Date(`${WIEDER_DA}T12:00:00Z`);
const format = (options: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat('de-DE', { timeZone: 'Europe/Berlin', ...options }).format(datum);

export const wiederDa = {
  wochentag: format({ weekday: 'long' }),
  tag: format({ day: 'numeric' }),
  monat: format({ month: 'long' }),
  jahr: format({ year: 'numeric' }),
};
