import React, { useEffect, useRef } from 'react';
import {
  View,
  Image,
  StyleSheet,
  Animated,
  StatusBar,
  Text,
  InteractionManager,
} from 'react-native';

const SplashScreen = ({ onFinish }) => {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.8)).current;
  const textScale = useRef(new Animated.Value(0.5)).current;

  useEffect(() => {
    // Animate In
    Animated.sequence([
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.spring(scaleAnim, {
          toValue: 1,
          tension: 10,
          friction: 3,
          useNativeDriver: true,
        }),
      ]),
      Animated.spring(textScale, {
        toValue: 1,
        tension: 40,
        friction: 5,
        useNativeDriver: true,
      }),
    ]).start();

    const timeout = setTimeout(() => {
      // Animate Out
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 0,
          duration: 600,
          useNativeDriver: true,
        }),
        Animated.timing(scaleAnim, {
          toValue: 1.2,
          duration: 600,
          useNativeDriver: true,
        }),
      ]).start(() => {
        // ✅ Wait until interactions are fully done
        InteractionManager.runAfterInteractions(() => {
          onFinish();
        });
      });
    }, 3000);

    return () => clearTimeout(timeout);
  }, []);

  return (
    <View style={styles.container}>
      <StatusBar hidden />
      <Animated.View
        style={[
          styles.content,
          {
            opacity: fadeAnim,
            transform: [{ scale: scaleAnim }],
          },
        ]}>
        <Image
          source={require('../images/Coffee.png')}
          width={100}
          height={100}
          style={styles.logo}
          resizeMode="contain"
        />

        <Animated.Text
          style={[
            styles.mainText,
            { transform: [{ scale: textScale }] },
          ]}>
          Coffee
          <Text style={styles.dot}>.</Text>
          <Text style={styles.inText}>in</Text>
        </Animated.Text>

        <Text style={styles.description}>
          Where every cup tells a story
        </Text>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9ecd5',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    width: '100%',
    height: '100%',
  },
  content: {
    alignItems: 'center',
  },
  logo: {
    width: 250,
    height: 250,
  },
  mainText: {
    fontSize: 46,
    fontWeight: '800',
    color: '#3E2723',
  },
  dot: {
    color: '#D84315',
    fontSize: 52,
  },
  inText: {
    color: '#5D4037',
    fontStyle: 'italic',
    fontWeight: '400',
    fontSize: 40,
  },
  description: {
    fontSize: 16,
    color: '#8D6E63',
    letterSpacing: 1,
    textTransform: 'uppercase',
    fontWeight: '300',
  },
});

export default SplashScreen;
