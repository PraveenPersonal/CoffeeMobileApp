
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  StatusBar,
  ScrollView,
  TextInput,
  Image,
  TouchableOpacity,
  Pressable,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import { useNavigation } from '@react-navigation/native';

const coffeeData = [
  { id: 1, name: 'Caffe Mocha', subtitle: 'Deep Foam', price: '$ 4.53', image: require('../../images/mocha.png') },
  { id: 2, name: 'Flat White', subtitle: 'Espresso', price: '$ 3.53', image: require('../../images/flatwhite.png') },
  { id: 3, name: 'Caffe Mocha', subtitle: 'Deep Foam', price: '$ 4.53', image: require('../../images/mocha.png') },
  { id: 4, name: 'Flat White', subtitle: 'Espresso', price: '$ 3.53', image: require('../../images/flatwhite.png') },
];

const HomeScreen = () => {
  const [activeCategory, setActiveCategory] = useState('All Coffee');

  const navigation = useNavigation();

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#000" />
      {/* HEADER */}
      <LinearGradient colors={['#000', '#333']} style={styles.header}>
        <Text style={styles.locationLabel}>Location</Text>
        <Text style={styles.locationText}>
          Bilzen, Tanjungbalai ▼
        </Text>
        {/* Search Row */}
        <View style={styles.searchRow}>
          <View style={styles.searchBox}>
            <TextInput
              placeholder="Search coffee"
              placeholderTextColor="#aaa"
              style={styles.searchInput}
            />
          </View>
          <TouchableOpacity style={styles.filterBtn}>
            <Text style={{ color: 'white' }}>≡</Text>
          </TouchableOpacity>
        </View>
      </LinearGradient>
      {/* PROMO CARD */}
      <View style={styles.promoCard}>
        <Image
          source={require('../../images/Banner.png')}
          style={styles.promoImage}
          resizeMode="cover"
        />
        <View style={styles.promoContent}>
          <Text style={styles.promoBadge}>Promo</Text>
          <Text style={styles.promoText}>
            Buy one get{"\n"}one FREE
          </Text>
        </View>
      </View>
      {/* CATEGORY */}
      <View style={styles.categoryRow}>
        <TouchableOpacity
          style={[styles.categoryBtn, activeCategory === 'All Coffee' && styles.activeCategory]}
          onPress={() => setActiveCategory('All Coffee')}
        >
          <Text style={[styles.categoryText, activeCategory === 'All Coffee' && styles.activeCategoryText]}>All Coffee</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.categoryBtn, activeCategory === 'Machiato' && styles.activeCategory]}
          onPress={() => setActiveCategory('Machiato')}
        >
          <Text style={[styles.categoryText, activeCategory === 'Machiato' && styles.activeCategoryText]}>Machiato</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.categoryBtn, activeCategory === 'Latte' && styles.activeCategory]}
          onPress={() => setActiveCategory('Latte')}
        >
          <Text style={[styles.categoryText, activeCategory === 'Latte' && styles.activeCategoryText]}>Latte</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.categoryBtn, activeCategory === 'Americano' && styles.activeCategory]}
          onPress={() => setActiveCategory('Americano')}
        >
          <Text style={[styles.categoryText, activeCategory === 'Americano' && styles.activeCategoryText]}>Americano</Text>
        </TouchableOpacity>
      </View>
      <ScrollView showsVerticalScrollIndicator={false} >
        {/* COFFEE LIST */}
        <Pressable onPress={() => navigation.navigate('DetailItem')}>
          <View style={styles.cardContainer}>
            {coffeeData.map(item => (
              <View key={item.id} style={styles.card}>
                <Image source={item.image} style={styles.coffeeImage} />
                <Text style={styles.coffeeName}>{item.name}</Text>
                <Text style={styles.coffeeSub}>{item.subtitle}</Text>
                <View style={styles.priceRow}>
                  <Text style={styles.price}>{item.price}</Text>
                  <TouchableOpacity style={styles.addBtn}>
                    <Text style={{ color: 'white', fontSize: 18 }}>+</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))}
          </View>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    marginBottom: -25,
  },

  header: {
    padding: 20,
    height: 250,
  },

  locationLabel: {
    color: '#aaa',
    fontSize: 14,
  },

  locationText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
    marginTop: 5,
  },

  searchRow: {
    flexDirection: 'row',
    marginTop: 20,
    alignItems: 'center',
  },

  searchBox: {
    flex: 1,
    backgroundColor: '#444',
    borderRadius: 12,
    paddingHorizontal: 15,
  },

  searchInput: {
    color: 'white',
    height: 50,
  },

  filterBtn: {
    marginLeft: 10,
    backgroundColor: '#C67C4E',
    width: 50,
    height: 50,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },

  promoCard: {
    marginTop: -60,
    marginHorizontal: 20,
    height: 150,
    borderRadius: 20,
    overflow: 'hidden',
  },

  promoImage: {
    width: '100%',
    height: '100%',
    position: 'absolute',
  },

  promoContent: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
  },

  promoBadge: {
    backgroundColor: '#FF4C4C',
    color: 'white',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
    alignSelf: 'flex-start',
    marginBottom: 10,
    overflow: 'hidden',
  },

  promoText: {
    fontSize: 22,
    fontWeight: 'bold',
    color: 'white',
  },

  categoryRow: {
    flexDirection: 'row',
    marginTop: 20,
    marginHorizontal: 10,
    alignItems: 'center',
    paddingVertical: 10,
    flexWrap: 'wrap',
  },

  categoryBtn: {
    paddingHorizontal: 15,
    paddingVertical: 6,
    borderRadius: 20,
    marginRight: 10,
    marginBottom: 10,
  },

  activeCategory: {
    backgroundColor: '#C67C4E',
  },

  categoryText: {
    color: '#555',
  },

  activeCategoryText: {
    color: 'white',
  },

  cardContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginHorizontal: 20,
    marginTop: 20,
  },

  card: {
    backgroundColor: 'white',
    width: '48%',
    borderRadius: 20,
    padding: 10,
    marginBottom: 20,
  },

  coffeeImage: {
    width: '100%',
    height: 120,
    borderRadius: 15,
  },

  coffeeName: {
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 10,
  },

  coffeeSub: {
    fontSize: 13,
    color: '#888',
  },

  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
  },

  price: {
    fontSize: 16,
    fontWeight: 'bold',
  },

  addBtn: {
    backgroundColor: '#C67C4E',
    width: 35,
    height: 35,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
});