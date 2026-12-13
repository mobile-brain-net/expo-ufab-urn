import { Skia } from '@shopify/react-native-skia';

import { leafIsLifted, soilIsDark, type UrnPlant } from './urnKinds';

export type BuiltUrnPath = ReturnType<ReturnType<typeof Skia.PathBuilder.Make>['build']>;

export function urnPath(draw: (builder: ReturnType<typeof Skia.PathBuilder.Make>) => void): BuiltUrnPath {
  const builder = Skia.PathBuilder.Make();
  draw(builder);
  return builder.build();
}

export function letterUPath(x: number, y: number, size: number): BuiltUrnPath {
  const sx = (u: number) => x + (u / 100) * size;
  const sy = (u: number) => y + (u / 100) * size;
  return urnPath((b) => {
    b.moveTo(sx(12), sy(8));
    b.lineTo(sx(32), sy(8));
    b.lineTo(sx(32), sy(62));
    b.quadTo(sx(32), sy(86), sx(50), sy(86));
    b.quadTo(sx(68), sy(86), sx(68), sy(62));
    b.lineTo(sx(68), sy(8));
    b.lineTo(sx(88), sy(8));
    b.lineTo(sx(88), sy(64));
    b.quadTo(sx(88), sy(98), sx(50), sy(98));
    b.quadTo(sx(12), sy(98), sx(12), sy(64));
    b.close();
  });
}

export function soilMoundPath(cx: number, cy: number, rx: number, ry: number): BuiltUrnPath {
  return urnPath((b) => {
    b.moveTo(cx - rx, cy);
    b.quadTo(cx - rx * 0.7, cy - ry, cx, cy - ry);
    b.quadTo(cx + rx * 0.7, cy - ry, cx + rx, cy);
    b.quadTo(cx, cy + ry * 0.55, cx - rx, cy);
    b.close();
  });
}

function spearLeavesPath(cx: number, soilY: number, lift: boolean): BuiltUrnPath {
  const tip = lift ? soilY - 118 : soilY - 72;
  const lean = lift ? 18 : 28;
  return urnPath((b) => {
    b.moveTo(cx, soilY - 8);
    b.lineTo(cx - 7, tip + 18);
    b.lineTo(cx, tip);
    b.lineTo(cx + 7, tip + 18);
    b.close();
    b.moveTo(cx, soilY - 8);
    b.lineTo(cx - lean, tip + 28);
    b.lineTo(cx - lean + 8, tip + 8);
    b.lineTo(cx - 4, soilY - 18);
    b.close();
    b.moveTo(cx, soilY - 8);
    b.lineTo(cx + lean, tip + 28);
    b.lineTo(cx + lean - 8, tip + 8);
    b.lineTo(cx + 4, soilY - 18);
    b.close();
    b.moveTo(cx, soilY - 6);
    b.lineTo(cx - lean * 0.55, tip + 42);
    b.lineTo(cx - lean * 0.4, tip + 24);
    b.close();
    b.moveTo(cx, soilY - 6);
    b.lineTo(cx + lean * 0.55, tip + 42);
    b.lineTo(cx + lean * 0.4, tip + 24);
    b.close();
  });
}

function fanLeavesPath(cx: number, soilY: number, lift: boolean): BuiltUrnPath {
  const top = lift ? soilY - 108 : soilY - 64;
  const spread = lift ? 42 : 54;
  return urnPath((b) => {
    b.moveTo(cx, soilY - 6);
    b.quadTo(cx - spread, soilY - 48, cx - 8, top);
    b.quadTo(cx, soilY - 36, cx, soilY - 6);
    b.close();
    b.moveTo(cx, soilY - 6);
    b.quadTo(cx, soilY - 70, cx + 6, top - 6);
    b.quadTo(cx + 14, soilY - 40, cx, soilY - 6);
    b.close();
    b.moveTo(cx, soilY - 6);
    b.quadTo(cx + spread, soilY - 48, cx + 8, top);
    b.quadTo(cx, soilY - 36, cx, soilY - 6);
    b.close();
  });
}

function vineLeavesPath(cx: number, soilY: number, lift: boolean): BuiltUrnPath {
  const hang = lift ? -96 : -48;
  const droop = lift ? 8 : 36;
  return urnPath((b) => {
    b.moveTo(cx, soilY - 8);
    b.quadTo(cx + 18, soilY + hang * 0.35, cx + 6, soilY + hang);
    b.quadTo(cx - 10, soilY + hang + droop, cx, soilY - 8);
    b.close();
    b.moveTo(cx + 4, soilY + hang * 0.4);
    b.quadTo(cx + 28, soilY + hang * 0.5, cx + 22, soilY + hang * 0.2);
    b.quadTo(cx + 8, soilY + hang * 0.3, cx + 4, soilY + hang * 0.4);
    b.close();
    b.moveTo(cx + 2, soilY + hang * 0.7);
    b.quadTo(cx - 24, soilY + hang * 0.75, cx - 16, soilY + hang * 0.45);
    b.quadTo(cx - 2, soilY + hang * 0.55, cx + 2, soilY + hang * 0.7);
    b.close();
    b.moveTo(cx + 4, soilY + hang);
    b.quadTo(cx + 26, soilY + hang + droop * 0.4, cx + 14, soilY + hang + 6);
    b.quadTo(cx + 2, soilY + hang + 4, cx + 4, soilY + hang);
    b.close();
  });
}

export function plantLeafPath(plant: UrnPlant, cx: number, soilY: number): BuiltUrnPath {
  const lift = leafIsLifted(plant.dryness);
  if (plant.kind === 'spear') {
    return spearLeavesPath(cx, soilY, lift);
  }
  if (plant.kind === 'fan') {
    return fanLeavesPath(cx, soilY, lift);
  }
  return vineLeavesPath(cx, soilY, lift);
}

export function plantSoilTone(plant: UrnPlant): 'pale' | 'dark' {
  return soilIsDark(plant.dryness) ? 'dark' : 'pale';
}
