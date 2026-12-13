export type UrnPlantKind = 'spear' | 'fan' | 'vine';

export type UrnDryness = 'dust-dry' | 'dry' | 'parched' | 'wet' | 'left-pale';

export type UrnPlant = {
  id: string;
  kind: UrnPlantKind;
  plantName: string;
  dryness: UrnDryness;
};

export type UrnCareRow = {
  id: string;
  plantId: string;
  plantName: string;
  dryness: UrnDryness;
  at: string;
};

export type UrnShelf = {
  plants: UrnPlant[];
  rows: UrnCareRow[];
  focusPlantId: string;
};

export function drynessInWords(dryness: UrnDryness): string {
  if (dryness === 'dust-dry') {
    return 'dust dry';
  }
  if (dryness === 'left-pale') {
    return 'left pale';
  }
  if (dryness === 'wet') {
    return 'wet';
  }
  if (dryness === 'parched') {
    return 'parched';
  }
  return 'dry';
}

export function soilIsDark(dryness: UrnDryness): boolean {
  return dryness === 'wet';
}

export function leafIsLifted(dryness: UrnDryness): boolean {
  return dryness === 'wet';
}

export function seedUrnPlants(): UrnPlant[] {
  return [
    {
      id: 'plant-spear',
      kind: 'spear',
      plantName: 'Spear leaf',
      dryness: 'dust-dry',
    },
    {
      id: 'plant-fan',
      kind: 'fan',
      plantName: 'Fan frond',
      dryness: 'dry',
    },
    {
      id: 'plant-vine',
      kind: 'vine',
      plantName: 'Vine trail',
      dryness: 'parched',
    },
  ];
}

export function seedUrnShelf(): UrnShelf {
  const plants = seedUrnPlants();
  return {
    plants,
    rows: [],
    focusPlantId: plants[0].id,
  };
}
