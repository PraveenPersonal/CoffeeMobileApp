import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import DrawerNavigator from './DrawerNavigator';
import HomeScreen from '../screens/Home/HomeScreen';
import Onboarding from '../screens/Onboarding.js';
import DetailItem from "../screens/DetailItem/DetailItem.js"

const Stack = createStackNavigator();

export default function RootNavigator({ initialRoute }) {
  return (
    <Stack.Navigator
      initialRouteName={initialRoute}
      screenOptions={{ headerShown: false }}
    >
      <Stack.Screen name="Onboarding" component={Onboarding} />
      <Stack.Screen name="DrawerNavigator" component={DrawerNavigator} />
      <Stack.Screen name="DetailItem" component={DetailItem} />

    </Stack.Navigator>
  );
}
