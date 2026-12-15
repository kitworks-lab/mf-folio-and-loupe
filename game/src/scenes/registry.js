import { bookshopPlate } from './bookshop.js';
import { concoursePlate } from './concourse.js';
import { glasshousePlate } from './glasshouse.js';
import { horologistPlate } from './horologist.js';
import { patisseriePlate } from './patisserie.js';

export const PLATES = Object.freeze([
  horologistPlate,
  concoursePlate,
  glasshousePlate,
  bookshopPlate,
  patisseriePlate,
]);

export function getPlateById(id) {
  return PLATES.find((plate) => plate.id === id) || PLATES[0];
}

export function getPlateIndexById(id) {
  const idx = PLATES.findIndex((plate) => plate.id === id);
  return idx >= 0 ? idx : 0;
}
