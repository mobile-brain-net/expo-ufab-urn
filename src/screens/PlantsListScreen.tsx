import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import {
  drynessInWords,
  focusUrnPlant,
  leaveUrnPlant,
  useUrnShelf,
  waterUrnPlant,
} from '../urn';
import type { UrnStackParamList } from '../navigation/UrnNavigator';
import { urnInk } from '../theme/urnInk';

type Props = NativeStackScreenProps<UrnStackParamList, 'PlantsList'>;

export function PlantsListScreen({ navigation }: Props) {
  const insets = useSafeAreaInsets();
  const { plants, focusPlant } = useUrnShelf();

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={{ paddingBottom: insets.bottom + 28, paddingHorizontal: 20, paddingTop: 12 }}
    >
      <Text style={styles.lead}>Plant and dryness in words. The three plants stay on the shelf.</Text>
      {plants.map((plant) => (
        <View key={plant.id} style={styles.row}>
          <Text style={styles.name}>{plant.plantName}</Text>
          <Text style={styles.dry}>{drynessInWords(plant.dryness)}</Text>
          <View style={styles.actions}>
            <Pressable
              accessibilityRole="button"
              onPress={() => waterUrnPlant(plant.id)}
              style={[styles.pick, plant.dryness === 'wet' ? styles.pickOn : styles.pickOff]}
            >
              <Text style={[styles.pickText, plant.dryness === 'wet' ? styles.pickTextOn : styles.pickTextOff]}>
                Water
              </Text>
            </Pressable>
            <Pressable
              accessibilityRole="button"
              onPress={() => leaveUrnPlant(plant.id)}
              style={[styles.pick, plant.dryness === 'left-pale' ? styles.pickOn : styles.pickOff]}
            >
              <Text
                style={[
                  styles.pickText,
                  plant.dryness === 'left-pale' ? styles.pickTextOn : styles.pickTextOff,
                ]}
              >
                Leave
              </Text>
            </Pressable>
            <Pressable
              accessibilityRole="button"
              onPress={() => {
                focusUrnPlant(plant.id);
                navigation.navigate('OnePlant');
              }}
              style={[styles.pick, plant.id === focusPlant.id ? styles.pickOn : styles.pickOff]}
            >
              <Text
                style={[
                  styles.pickText,
                  plant.id === focusPlant.id ? styles.pickTextOn : styles.pickTextOff,
                ]}
              >
                Open
              </Text>
            </Pressable>
          </View>
        </View>
      ))}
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
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
    backgroundColor: urnInk.field,
  },
  lead: {
    color: urnInk.bronze,
    fontSize: 15,
    lineHeight: 21,
    marginBottom: 16,
  },
  row: {
    borderTopWidth: 1,
    borderTopColor: 'rgba(176,141,87,0.4)',
    paddingVertical: 14,
  },
  name: {
    color: urnInk.mark,
    fontSize: 18,
    fontWeight: '700',
  },
  dry: {
    color: urnInk.bronze,
    fontSize: 15,
    marginTop: 4,
  },
  actions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 10,
  },
  pick: {
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderWidth: 1.5,
  },
  pickOn: {
    backgroundColor: urnInk.bronze,
    borderColor: urnInk.bronze,
  },
  pickOff: {
    backgroundColor: 'transparent',
    borderColor: urnInk.bronze,
  },
  pickText: {
    fontSize: 15,
    fontWeight: '700',
  },
  pickTextOn: {
    color: urnInk.field,
  },
  pickTextOff: {
    color: urnInk.mark,
  },
  link: {
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderRadius: 16,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 18,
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
