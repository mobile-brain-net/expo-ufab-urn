import { useSyncExternalStore } from 'react';

import { getUrnSnapshot, subscribeUrnShelf } from './urnShelf';
import type { UrnPlant } from './urnKinds';

export function useUrnShelf(): {
  ready: boolean;
  plants: readonly UrnPlant[];
  rows: ReturnType<typeof getUrnSnapshot>['shelf']['rows'];
  focusPlant: UrnPlant;
} {
  const snapshot = useSyncExternalStore(subscribeUrnShelf, getUrnSnapshot, getUrnSnapshot);
  const focusPlant =
    snapshot.shelf.plants.find((plant) => plant.id === snapshot.shelf.focusPlantId) ??
    snapshot.shelf.plants[0];

  return {
    ready: snapshot.ready,
    plants: snapshot.shelf.plants,
    rows: snapshot.shelf.rows,
    focusPlant,
  };
}
