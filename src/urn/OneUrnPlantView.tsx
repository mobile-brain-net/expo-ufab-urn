import { Canvas, Path, Rect } from '@shopify/react-native-skia';
import { StyleSheet, useWindowDimensions, View } from 'react-native';

import { urnInk } from '../theme/urnInk';
import { letterUPath, plantLeafPath, plantSoilTone, soilMoundPath } from './urnPath';
import type { UrnPlant } from './urnKinds';

export const ONE_PLANT_HEIGHT = 460;

type Props = {
  plant: UrnPlant;
};

export function OneUrnPlantView({ plant }: Props) {
  const { width: screenWidth } = useWindowDimensions();
  const width = Math.max(320, screenWidth);
  const height = ONE_PLANT_HEIGHT;
  const cx = width / 2;
  const soilY = height - 96;
  const mark = letterUPath(width / 2 - 14, 16, 28);
  const soil = soilMoundPath(cx, soilY, 72, 40);
  const leaf = plantLeafPath(plant, cx, soilY);
  const soilColor = plantSoilTone(plant) === 'dark' ? urnInk.soilDark : urnInk.soilPale;
  const leafColor = plantSoilTone(plant) === 'dark' ? urnInk.leafLift : urnInk.leafPale;

  return (
    <View style={[styles.wrap, { width, height }]}>
      <Canvas style={{ width, height }}>
        <Rect x={0} y={0} width={width} height={height} color={urnInk.field} />
        <Path path={mark} color={urnInk.mark} />
        <Rect x={width / 2 - 90} y={soilY + 8} width={180} height={12} color={urnInk.bronze} />
        <Path path={soil} color={soilColor} />
        <Path path={leaf} color={leafColor} />
      </Canvas>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    overflow: 'hidden',
  },
});
