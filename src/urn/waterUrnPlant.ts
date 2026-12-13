import { waterUrnPlant as writeWater } from './urnShelf';
import type { UrnPlant } from './urnKinds';

export function waterUrnPlant(plantId: string): UrnPlant | null {
  return writeWater(plantId);
}
