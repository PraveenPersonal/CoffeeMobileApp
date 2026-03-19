// src/navigation/DrawerNavigator.js
import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';

import BottomTabs from './BottomTabs';
import CustomDrawer from '../components/CustomDrawer/CustomDrawer.js';
import ProfileScreen from '../screens/Profile/ProfileScreen';
import MaterialIcons from '@react-native-vector-icons/material-icons';
import Colors from '../Constants/Colors.js';

const Drawer = createDrawerNavigator();

export default function DrawerNavigator() {
  return (
    <Drawer.Navigator
      drawerContent={(props) => <CustomDrawer {...props} />}
      screenOptions={{
        headerShown: false,
        drawerActiveTintColor: Colors.secondaryTextColor,
        drawerInactiveTintColor: 'gray',
        drawerStyle: { backgroundColor: '#fff', width: 280 },
      }}
    >
      <Drawer.Screen
        name="HomeTabs"
        component={BottomTabs}
        options={{
          drawerIcon: ({ color, size }) => (
            <MaterialIcons name="home" color={color} size={size} />
          ),
          drawerLabel: 'Homepage',
        }}
      />
      <Drawer.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          drawerIcon: ({ color, size }) => (
            <MaterialIcons name="person" color={color} size={size} />
          ),
        }}
      />
    </Drawer.Navigator>
  );
}
