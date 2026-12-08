import { u } from './url';

/**
 * Every photo on the site, in one place. To swap a placeholder for a real photo,
 * drop the file in /public/img and set `src`. Brand rule: black-and-white, unposed.
 * `note` is the art direction shown inside a placeholder until a photo arrives.
 */
export type PhotoSlot = { src?: string; alt: string; note: string; ground?: 'flesh' | 'black' | 'blood' };

const img = (f: string) => u(`/img/${f}`);

export const photos = {
  table:      { src: img('table.jpg'),       alt: 'A chair, a laid table and a dessert in a silver cup, in black and white', note: '' },
  tableCup:   { src: img('table-cup.jpg'),   alt: 'A silver cup of cream and a spoon on a white tablecloth', note: '' },
  tableChair: { src: img('table-chair.jpg'), alt: 'The carved back of a chair in low light', note: '' },
  tableCloth: { src: img('table-cloth.jpg'), alt: 'A spoon resting on a white tablecloth', note: '' },

  marry:      { alt: 'Marry, unposed', note: 'Marry, mid-laugh, unposed', ground: 'flesh' },
  hands:      { alt: 'Two hands close', note: 'two hands, close, slow light', ground: 'black' },
  skin:       { alt: 'Skin in light', note: 'light on skin', ground: 'flesh' },
  city:       { alt: 'Marry in the city', note: 'Marry moving through the city', ground: 'black' },
  room:       { alt: 'The room', note: 'the room: mattress, low light, tea', ground: 'flesh' },
  two:        { alt: 'Two bodies close', note: 'two bodies close, black and white', ground: 'black' },
  ritual:     { alt: 'Ritual', note: 'threshold: a candle, a doorway, a hand', ground: 'blood' },
  performers: { alt: 'Performers in low light', note: 'performers in low light, bodies in motion', ground: 'black' },
} satisfies Record<string, PhotoSlot>;
