import { leaveUrnPlant as writeLeave } from './urnShelf';
import type { UrnPlant } from './urnKinds';

export function leaveUrnPlant(plantId: string): UrnPlant | null {
  return writeLeave(plantId);
}
