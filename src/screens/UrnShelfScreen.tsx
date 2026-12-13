import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Pressable, ScrollView, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import {
  drynessInWords,
  focusUrnPlant,
  leaveUrnPlant,
  UrnShelfView,
  urnShelfPlantHits,
  useUrnShelf,
  waterUrnPlant,
} from '../urn';
import type { UrnStackParamList } from '../navigation/UrnNavigator';
import { urnInk } from '../theme/urnInk';

type Props = NativeStackScreenProps<UrnStackParamList, 'UrnShelf'>;

export function UrnShelfScreen({ navigation }: Props) {
  const insets = useSafeAreaInsets();
  const { width: screenWidth } = useWindowDimensions();
  const { plants, focusPlant } = useUrnShelf();
  const hits = urnShelfPlantHits(screenWidth, plants);
  const wetCount = plants.filter((plant) => plant.dryness === 'wet').length;
  const paleCount = plants.filter((plant) => plant.dryness !== 'wet').length;

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={{ paddingBottom: insets.bottom + 28 }}
    >
      <View>
        <UrnShelfView plants={plants} focusPlantId={focusPlant.id} />
        {hits.map((hit) => {
          const plant = plants.find((row) => row.id === hit.plantId);
          if (!plant) {
            return null;
          }
          return (
            <Pressable
              key={hit.plantId}
              accessibilityRole="button"
              accessibilityLabel={`${plant.plantName}, ${drynessInWords(plant.dryness)}`}
              onPress={() => focusUrnPlant(plant.id)}
              style={[
                styles.hit,
                {
                  left: hit.x - hit.size / 2,
                  top: hit.y - hit.size / 2,
                  width: hit.size,
                  height: hit.size,
                },
              ]}
            />
          );
        })}
      </View>

      <View style={styles.content}>
        <Text style={styles.count}>
          {wetCount} wet · {paleCount} pale
        </Text>
        <Text style={styles.notice}>
          Three plants at three dryness levels. Water one: soil goes dark and the leaf lifts. Leave
          one: it stays pale.
        </Text>
        <Text style={styles.hint}>Tap a plant on the shelf, then water it or leave it.</Text>
        <Text style={styles.focus}>
          {focusPlant.plantName} · {drynessInWords(focusPlant.dryness)}
        </Text>

        <Pressable
          accessibilityRole="button"
          onPress={() => waterUrnPlant(focusPlant.id)}
          style={styles.fill}
        >
          <Text style={styles.fillLabel}>Water this plant</Text>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          onPress={() => leaveUrnPlant(focusPlant.id)}
          style={styles.ghost}
        >
          <Text style={styles.ghostLabel}>Leave this plant</Text>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          onPress={() => navigation.navigate('PlantsList')}
          style={styles.link}
        >
          <Text style={styles.linkLabel}>Open plants list</Text>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          onPress={() => navigation.navigate('OnePlant')}
          style={styles.link}
        >
          <Text style={styles.linkLabel}>Open one plant</Text>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          onPress={() => navigation.navigate('UrnRecord')}
          style={styles.record}
        >
          <Text style={styles.recordLabel}>Open plant record</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
    backgroundColor: urnInk.field,
  },
  hit: {
    position: 'absolute',
  },
  content: {
    paddingHorizontal: 20,
  },
  count: {
    color: urnInk.mark,
    fontSize: 22,
    fontWeight: '700',
    textAlign: 'center',
    marginTop: 4,
  },
  notice: {
    color: urnInk.bronze,
    fontSize: 15,
    lineHeight: 21,
    textAlign: 'center',
    marginTop: 8,
  },
  hint: {
    color: urnInk.mark,
    fontSize: 13,
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 10,
    opacity: 0.8,
  },
  focus: {
    color: urnInk.mark,
    fontSize: 16,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 16,
  },
  fill: {
    backgroundColor: urnInk.bronze,
    borderRadius: 16,
    paddingVertical: 14,
    alignItems: 'center',
    marginBottom: 10,
  },
  fillLabel: {
    color: urnInk.field,
    fontSize: 16,
    fontWeight: '700',
  },
  ghost: {
    borderColor: urnInk.mark,
    borderWidth: 1.5,
    borderRadius: 16,
    paddingVertical: 14,
    alignItems: 'center',
    marginBottom: 14,
  },
  ghostLabel: {
    color: urnInk.mark,
    fontSize: 16,
    fontWeight: '700',
  },
  link: {
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderRadius: 16,
    paddingVertical: 14,
    alignItems: 'center',
    marginBottom: 10,
  },
  linkLabel: {
    color: urnInk.mark,
    fontSize: 16,
    fontWeight: '700',
  },
  record: {
    borderColor: urnInk.bronze,
    borderWidth: 1.5,
    borderRadius: 16,
    paddingVertical: 14,
    alignItems: 'center',
  },
  recordLabel: {
    color: urnInk.mark,
    fontSize: 16,
    fontWeight: '700',
  },
});
