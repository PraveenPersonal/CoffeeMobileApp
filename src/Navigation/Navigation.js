import React, { useEffect, useState } from 'react';
import { View, ActivityIndicator, StatusBar, Text, TouchableOpacity } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import AsyncStorage from '@react-native-async-storage/async-storage';


import RootNavigator from "../Navigation/RootNavigator.js"

import Colors from "../Constants/Colors.js"

export default function Navigation() {
  const [loading, setLoading] = useState(true);
  const [initialRoute, setInitialRoute] = useState(null);
  const [isConnected, setIsConnected] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const token = await AsyncStorage.getItem('token');
        if (token) {
          setInitialRoute('DrawerNavigator');
        } else {
          setInitialRoute('Onboarding'); // default for now
        }
      } catch (e) {
        setInitialRoute('Onboarding');
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, []);

  if (loading || !initialRoute) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#000" />
      </View>
    );
  }

  if (!isConnected) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#fff' }}>
        <StatusBar backgroundColor={Colors.primaryTextColor} barStyle="light-content" />
        <Text style={{ fontSize: 20, fontWeight: 'bold', marginBottom: 10 }}>No Internet Connection</Text>
        <Text style={{ fontSize: 16, marginBottom: 20 }}>Please check your network and try again.</Text>
        <TouchableOpacity style={{ backgroundColor: '#f44336', padding: 10, borderRadius: 8 }}>
          <Text style={{ color: '#fff', fontWeight: 'bold' }}>Try Again</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <NavigationContainer>
        <RootNavigator initialRoute={initialRoute} />
      </NavigationContainer>
    </GestureHandlerRootView>
  );
}
