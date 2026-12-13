import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { UrnNavigator } from './src/navigation/UrnNavigator';
import { hydrateUrnShelf } from './src/urn/urnShelf';
import { urnInk } from './src/theme/urnInk';

export default function App() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let live = true;
    hydrateUrnShelf().finally(() => {
      if (live) {
        setOpen(true);
      }
    });
    return () => {
      live = false;
    };
  }, []);

  return (
    <GestureHandlerRootView style={styles.root}>
      <SafeAreaProvider>
        <StatusBar style="light" />
        {open ? (
          <UrnNavigator />
        ) : (
          <View style={styles.boot}>
            <ActivityIndicator color={urnInk.bronze} />
          </View>
        )}
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: urnInk.field,
  },
  boot: {
    flex: 1,
    backgroundColor: urnInk.field,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
