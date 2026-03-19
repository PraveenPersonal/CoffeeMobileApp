// src/navigation/BottomTabs.js
import React, { useEffect, useState } from 'react';
import { Image, Keyboard } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Colors from '../Constants/Colors.js';

// Screens
import HomeScreen from '../screens/Home/HomeScreen';
import ProfileScreen from '../screens/Profile/ProfileScreen';
import WistList from '../screens/WistList/WistList';
import CartScreen from '../screens/CartScreen/CartScreen';
import MaterialIcons from '@react-native-vector-icons/material-icons';

const Tab = createBottomTabNavigator();

export default function BottomTabs() {
  const [keyboardVisible, setKeyboardVisible] = useState(false);
  const insets = useSafeAreaInsets();

  useEffect(() => {
    const showSub = Keyboard.addListener('keyboardDidShow', () =>
      setKeyboardVisible(true),
    );
    const hideSub = Keyboard.addListener('keyboardDidHide', () =>
      setKeyboardVisible(false),
    );
    return () => {
      showSub.remove();
      hideSub.remove();
    };
  }, []);

  return (
    <Tab.Navigator
      initialRouteName="Homepage"
      screenOptions={{
        tabBarActiveTintColor: Colors.secondaryTextColor,
        tabBarStyle: {
          backgroundColor: "#C67C4E",
        },
        tabBarStyle: [
          keyboardVisible ? { display: 'none' } : {},
          {
            height: 60 + insets.bottom,
            paddingBottom: insets.bottom > 0 ? insets.bottom : 10,
          },
        ],
        headerShown: false,
      }}
    >
      <Tab.Screen
        name="Homepage"
        component={HomeScreen}
        options={{
          tabBarIcon: ({ color, size, focused }) => (
            <Image
              source={
                focused
                  ? require('../assets/activeHomeScreen.png')
                  : require('../assets/InactiveHomeScreen.png')
              }
              style={{ width: size, height: size, tintColor: color }}
              resizeMode="contain"
            />
          ),
        }}
      />
      <Tab.Screen
        name="Product"
        component={WistList}
        options={{
          tabBarIcon: ({ color, size }) => (
            <MaterialIcons name="verified" size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="Categories"
        component={CartScreen}
        options={{
          tabBarIcon: ({ color, size }) => (
            <MaterialIcons name="account-details" size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          tabBarIcon: ({ color, size, focused }) => (
            <Image
              source={
                focused
                  ? require('../assets/activeProfileScreen.png')
                  : require('../assets/InactiveProfileScreen.png')
              }
              style={{ width: size, height: size, tintColor: color }}
              resizeMode="contain"
            />
          ),
        }}
      />
    </Tab.Navigator>
  );
}
