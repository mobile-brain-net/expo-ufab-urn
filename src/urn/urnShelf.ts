import AsyncStorage from '@react-native-async-storage/async-storage';

import {
  seedUrnPlants,
  seedUrnShelf,
  type UrnCareRow,
  type UrnDryness,
  type UrnPlant,
  type UrnShelf,
} from './urnKinds';

const STORAGE_KEY = 'ufab.urn.shelf.v1';

type UrnSnapshot = {
  ready: boolean;
  shelf: UrnShelf;
};

type Listener = () => void;

let shelf: UrnShelf = seedUrnShelf();
let ready = false;
let snapshot: UrnSnapshot = { ready, shelf };
const listeners = new Set<Listener>();
let hydratePromise: Promise<void> | null = null;
let writeChain: Promise<void> = Promise.resolve();

function commit(next: UrnShelf, isReady: boolean) {
  shelf = next;
  ready = isReady;
  snapshot = { ready, shelf };
  listeners.forEach((listener) => listener());
}

function persist() {
  const payload = JSON.stringify(shelf);
  writeChain = writeChain
    .then(() => AsyncStorage.setItem(STORAGE_KEY, payload))
    .then(() => undefined)
    .catch(() => undefined);
}

function makeRowId(): string {
  return `care-${Date.now().toString(36)}-${Math.floor(Math.random() * 1e6).toString(36)}`;
}

function isDryness(value: unknown): value is UrnDryness {
  return (
    value === 'dust-dry' ||
    value === 'dry' ||
    value === 'parched' ||
    value === 'wet' ||
    value === 'left-pale'
  );
}

function normalizePlant(entry: unknown, fallback: UrnPlant): UrnPlant {
  if (!entry || typeof entry !== 'object') {
    return fallback;
  }
  const row = entry as Partial<UrnPlant>;
  if (!isDryness(row.dryness)) {
    return fallback;
  }
  return {
    ...fallback,
    dryness: row.dryness,
  };
}

function normalizeShelf(value: unknown): UrnShelf {
  const seeded = seedUrnShelf();
  if (!value || typeof value !== 'object') {
    return seeded;
  }
  const raw = value as Partial<UrnShelf>;
  const plants = seedUrnPlants().map((fallback) => {
    const found = Array.isArray(raw.plants)
      ? raw.plants.find((item) => item && typeof item === 'object' && (item as UrnPlant).id === fallback.id)
      : undefined;
    return normalizePlant(found, fallback);
  });

  const rows: UrnCareRow[] = [];
  if (Array.isArray(raw.rows)) {
    for (const entry of raw.rows) {
      if (!entry || typeof entry !== 'object') {
        continue;
      }
      const row = entry as Partial<UrnCareRow>;
      if (
        typeof row.id !== 'string' ||
        typeof row.plantId !== 'string' ||
        typeof row.plantName !== 'string' ||
        typeof row.at !== 'string' ||
        !isDryness(row.dryness)
      ) {
        continue;
      }
      rows.push({
        id: row.id,
        plantId: row.plantId,
        plantName: row.plantName,
        dryness: row.dryness,
        at: row.at,
      });
    }
  }

  const focusPlantId =
    typeof raw.focusPlantId === 'string' && plants.some((plant) => plant.id === raw.focusPlantId)
      ? raw.focusPlantId
      : plants[0].id;

  return { plants, rows, focusPlantId };
}

export function subscribeUrnShelf(listener: Listener): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function getUrnSnapshot(): UrnSnapshot {
  return snapshot;
}

export function hydrateUrnShelf(): Promise<void> {
  if (!hydratePromise) {
    hydratePromise = loadUrnShelf();
  }
  return hydratePromise;
}

async function loadUrnShelf(): Promise<void> {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    if (!raw) {
      commit(seedUrnShelf(), true);
      persist();
      return;
    }
    commit(normalizeShelf(JSON.parse(raw) as unknown), true);
  } catch {
    commit(seedUrnShelf(), true);
  }
}

function writePlantDryness(plantId: string, dryness: UrnDryness): UrnPlant | null {
  const plant = shelf.plants.find((row) => row.id === plantId);
  if (!plant) {
    return null;
  }
  if (plant.dryness === dryness) {
    return plant;
  }
  const nextPlant: UrnPlant = { ...plant, dryness };
  const row: UrnCareRow = {
    id: makeRowId(),
    plantId: plant.id,
    plantName: plant.plantName,
    dryness,
    at: new Date().toISOString(),
  };
  commit(
    {
      plants: shelf.plants.map((item) => (item.id === plantId ? nextPlant : item)),
      rows: [row, ...shelf.rows],
      focusPlantId: plantId,
    },
    ready,
  );
  persist();
  return nextPlant;
}

/** Water this plant: soil goes dark and the leaf lifts. */
export function waterUrnPlant(plantId: string): UrnPlant | null {
  return writePlantDryness(plantId, 'wet');
}

/** Leave this plant: it stays pale. */
export function leaveUrnPlant(plantId: string): UrnPlant | null {
  return writePlantDryness(plantId, 'left-pale');
}

export function focusUrnPlant(plantId: string): void {
  if (!shelf.plants.some((plant) => plant.id === plantId)) {
    return;
  }
  if (shelf.focusPlantId === plantId) {
    return;
  }
  commit({ ...shelf, focusPlantId: plantId }, ready);
  persist();
}
