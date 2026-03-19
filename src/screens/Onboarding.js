import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { useNavigation } from '@react-navigation/native';

const Onboarding = () => {
  const navigation = useNavigation();
  return (
    <View style={styles.container}>
      <Image
        source={require('../assets/Onboarding.png')}
        style={styles.Onboardingimage}
        resizeMode="contain"
      />
      <View
        style={{
          width: '100%',
          position: 'relative',
          bottom: 250,
          paddingHorizontal: 20,
          // backgroundColor:"#f5f5f5",
          alignItems: 'center',
          textAlign: 'center',
          gap: 30,
        }}
      >
        <Text style={{ fontSize: 34, fontWeight: 'bold', color: '#fff' }}>
          Fall in Love with Coffee in Blissful Delight!
        </Text>
        <Text
          style={{
            fontSize: 16,
            color: '#555',
            marginTop: 10,
            textAlign: 'center',
          }}
        >
          Welcome to our cozy coffee corner, where every cup is a delightful for
          you.
        </Text>
        <Pressable
          onPress={() => navigation.navigate('DrawerNavigator')}
          style={{
            color: '#fff',
            width: '80%',
            backgroundColor: '#C67C4E',
            padding: 15,
            borderRadius: 8,
            marginTop: 20,
            alignItems: 'center',
          }}
        >
          <Text style={{ color: '#fff', fontWeight: 'bold', fontSize: 18 }}>
            Get Started
          </Text>
        </Pressable>
      </View>
    </View>
  );
};

export default Onboarding;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: '100%',
    height: '100%',
    overflow: 'visible',
    backgroundColor: '#000',
  },
  Onboardingimage: {
    width: '100%',
    height: '100%',
    marginTop: -100,
    backgroundColor: '#000',
  },
});
