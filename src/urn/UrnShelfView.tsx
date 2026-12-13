import { Canvas, Path, Rect } from '@shopify/react-native-skia';
import { StyleSheet, useWindowDimensions, View } from 'react-native';

import { urnInk } from '../theme/urnInk';
import { letterUPath, plantLeafPath, plantSoilTone, soilMoundPath } from './urnPath';
import type { UrnPlant } from './urnKinds';

export const SHELF_HEIGHT = 420;

export type PlantHit = {
  plantId: string;
  x: number;
  y: number;
  size: number;
};

function plantSlots(width: number, height: number): { x: number; y: number }[] {
  const soilY = height - 88;
  const gap = width / 4;
  return [
    { x: gap, y: soilY },
    { x: gap * 2, y: soilY },
    { x: gap * 3, y: soilY },
  ];
}

type Props = {
  plants: readonly UrnPlant[];
  focusPlantId: string;
};

export function UrnShelfView({ plants, focusPlantId }: Props) {
  const { width: screenWidth } = useWindowDimensions();
  const width = Math.max(320, screenWidth);
  const height = SHELF_HEIGHT;
  const slots = plantSlots(width, height);
  const mark = letterUPath(width / 2 - 12, 14, 24);
  const railY = height - 72;

  return (
    <View style={[styles.wrap, { width, height }]}>
      <Canvas style={{ width, height }}>
        <Rect x={0} y={0} width={width} height={height} color={urnInk.field} />
        <Path path={mark} color={urnInk.mark} />
        <Rect x={18} y={railY} width={width - 36} height={10} color={urnInk.bronze} />
        <Rect x={22} y={railY + 10} width={width - 44} height={6} color={urnInk.bronzeDeep} />
        {plants.map((plant, index) => {
          if (plant.id !== focusPlantId) {
            return null;
          }
          const at = slots[index];
          return (
            <Path
              key={`ring-${plant.id}`}
              path={soilMoundPath(at.x, at.y + 6, 46, 28)}
              color={urnInk.bronze}
            />
          );
        })}
        {plants.map((plant, index) => {
          const at = slots[index];
          return (
            <Path
              key={`soil-${plant.id}`}
              path={soilMoundPath(at.x, at.y, 38, 22)}
              color={plantSoilTone(plant) === 'dark' ? urnInk.soilDark : urnInk.soilPale}
            />
          );
        })}
        {plants.map((plant, index) => {
          const at = slots[index];
          return (
            <Path
              key={`leaf-${plant.id}`}
              path={plantLeafPath(plant, at.x, at.y)}
              color={plantSoilTone(plant) === 'dark' ? urnInk.leafLift : urnInk.leafPale}
            />
          );
        })}
      </Canvas>
    </View>
  );
}

export function urnShelfPlantHits(screenWidth: number, plants: readonly UrnPlant[]): PlantHit[] {
  const width = Math.max(320, screenWidth);
  const slots = plantSlots(width, SHELF_HEIGHT);
  return plants.map((plant, index) => ({
    plantId: plant.id,
    x: slots[index].x,
    y: slots[index].y - 40,
    size: 88,
  }));
}

const styles = StyleSheet.create({
  wrap: {
    overflow: 'hidden',
  },
});
