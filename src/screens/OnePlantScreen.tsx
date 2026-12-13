import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Pressable, ScrollView, StyleSheet, Text } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { drynessInWords, leaveUrnPlant, OneUrnPlantView, useUrnShelf, waterUrnPlant } from '../urn';
import type { UrnStackParamList } from '../navigation/UrnNavigator';
import { urnInk } from '../theme/urnInk';

type Props = NativeStackScreenProps<UrnStackParamList, 'OnePlant'>;

export function OnePlantScreen({ navigation }: Props) {
  const insets = useSafeAreaInsets();
  const { focusPlant } = useUrnShelf();
  const dry = drynessInWords(focusPlant.dryness);
  const lead =
    focusPlant.dryness === 'wet'
      ? `${focusPlant.plantName} is wet. The soil is dark and the leaf is lifted.`
      : `${focusPlant.plantName} is ${dry}. The soil stays pale and the leaf hangs.`;

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={{ paddingBottom: insets.bottom + 28 }}
    >
      <OneUrnPlantView plant={focusPlant} />
      <Text style={styles.lead}>{lead}</Text>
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
    textAlign: 'center',
    paddingHorizontal: 20,
    marginTop: 8,
    marginBottom: 18,
  },
  fill: {
    backgroundColor: urnInk.bronze,
    borderRadius: 16,
    paddingVertical: 14,
    alignItems: 'center',
    marginHorizontal: 20,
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
    marginHorizontal: 20,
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
    marginHorizontal: 20,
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
    marginHorizontal: 20,
  },
  recordLabel: {
    color: urnInk.mark,
    fontSize: 16,
    fontWeight: '700',
  },
});
