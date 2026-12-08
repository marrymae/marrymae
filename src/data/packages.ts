// Every price on the site lives here (the offer settled on 4 December 2026, brand/BRAND.md).
// Change a number once and every page that shows it follows.
// Prices are all-inclusive and the final amount the client pays (no tax wording until confirmed).
// Two columns wherever prices show: Lisbon, and Berlin, London, Paris (the Lisbon price plus Marry's travel and the room).

export interface Price {
  /** Price in Lisbon, in euros. */
  lisbon: number;
  /** Price in Berlin, London or Paris, in euros. null = "by arrangement". */
  abroad: number | null;
}

/** Column headings for every price table. */
export const places = { lisbon: 'Lisbon', abroad: 'Berlin, London, Paris' };

export const oneToOne = {
  /** 3 hours, credited in full if they continue within 14 days; abroad it is an online start. */
  firstSession: { hours: 3, lisbon: 390, abroad: 390 },
  /** 30 hours: ten 3-hour sessions in Lisbon, or four days in person plus online calls. Includes the online library. */
  initiation: { hours: 30, lisbon: 3600, abroad: 4900 },
  /** Only after the initiation's Closing and a gap of a few weeks. */
  deepEndOnePath: { hours: 12, lisbon: 1800, abroad: 2700 },
  deepEndBothPaths: { hours: 24, lisbon: 3400, abroad: 4700 },
  /** Per 3-hour session; abroad by arrangement. */
  extension: { hours: 3, lisbon: 450, abroad: null },
};

export const couplesCoaching = {
  /** 3 hours, credited in full if they continue within 14 days; abroad only when Marry is there anyway. */
  oneOff: { hours: 3, lisbon: 450, abroad: 600 },
  /** Five sessions in Lisbon / the weekend abroad. */
  fiveSessions: { hours: 15, lisbon: 2000, abroad: 2900 },
  /** Ten sessions in Lisbon / four days abroad. Includes the online library. */
  tenSessions: { hours: 30, lisbon: 3750, abroad: 5000 },
};

/** Couples; Marry joins as the third. */
export const threesome = {
  /** 6 hours of contact, hotel included. Paid in full when booking. */
  oneOff: { contactHours: 6, lisbon: 1500, abroad: 1800 },
  /** 13 hours of contact, two hotel stays. */
  journey: { contactHours: 13, lisbon: 2900, abroad: 3400 },
};

/** If they continue within this many days, a first session or one-off counts in full. */
export const creditDays = 14;

/** Instalments never carry a surcharge. */
export const instalments = {
  /** Anything 20 hours or more. */
  twentyHoursOrMore: 6,
  /** Five sessions. */
  fiveSessions: 3,
  /** The threesome one-off is paid in full when booking. */
  threesomeOneOff: 1,
};

export const deepEndPaths = ['Power and the Feral', 'Ritual and the Mystery'];

export const euro = (n: number) =>
  new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(n);
