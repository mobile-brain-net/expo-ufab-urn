import { DarkTheme, NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { OnePlantScreen } from '../screens/OnePlantScreen';
import { PlantsListScreen } from '../screens/PlantsListScreen';
import { UrnRecordScreen } from '../screens/UrnRecordScreen';
import { UrnShelfScreen } from '../screens/UrnShelfScreen';
import { urnInk } from '../theme/urnInk';

export type UrnStackParamList = {
  UrnShelf: undefined;
  PlantsList: undefined;
  OnePlant: undefined;
  UrnRecord: undefined;
};

const Stack = createNativeStackNavigator<UrnStackParamList>();

const urnTheme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    background: urnInk.field,
    card: urnInk.field,
    primary: urnInk.bronze,
    text: urnInk.mark,
    border: urnInk.bronze,
    notification: urnInk.bronze,
  },
};

export function UrnNavigator() {
  return (
    <NavigationContainer theme={urnTheme}>
      <Stack.Navigator
        initialRouteName="UrnShelf"
        screenOptions={{
          headerStyle: { backgroundColor: urnInk.field },
          headerTintColor: urnInk.mark,
          headerTitleStyle: { fontWeight: '700' },
          headerShadowVisible: false,
          contentStyle: { backgroundColor: urnInk.field },
        }}
      >
        <Stack.Screen
          name="UrnShelf"
          component={UrnShelfScreen}
          options={{ title: 'U.F.A.B urn shelf' }}
        />
        <Stack.Screen name="PlantsList" component={PlantsListScreen} options={{ title: 'Plants' }} />
        <Stack.Screen name="OnePlant" component={OnePlantScreen} options={{ title: 'One plant' }} />
        <Stack.Screen name="UrnRecord" component={UrnRecordScreen} options={{ title: 'Plant record' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
