
import Ionicons from '@react-native-vector-icons/ionicons';
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';


const CustomDrawer = ({ navigation }) => {
  return (
    <View style={styles.drawerContainer}>
      <View style={styles.header}>
        <Image
          source={require('../../assets/user-profile-info.png')}
          style={styles.profileImage}
        />
        <Text style={styles.userName}>Praveen Kumar</Text>
      </View>

      <View style={styles.menuItems}>
        <TouchableOpacity
          style={styles.menuItem}
          onPress={() => navigation.navigate('Homepage')}
        >
          <Ionicons name="home-outline" size={22} color="#555" />
          <Text style={styles.menuText}>Home</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.menuItem}
          onPress={() => navigation.navigate('Profile')}
        >
          <Ionicons name="person-outline" size={22} color="#555" />
          <Text style={styles.menuText}>Profile</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.menuItem}
          onPress={() => navigation.navigate('CustomerLoans')}
        >
          <Ionicons name="document-text-outline" size={22} color="#555" />
          <Text style={styles.menuText}>Coffee.in</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  drawerContainer: {
    flex: 1,
    backgroundColor: '#fff',
    paddingVertical: 40,
    paddingHorizontal: 20,
  },
  header: {
    alignItems: 'center',
    marginBottom: 30,
  },
  profileImage: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginBottom: 10,
  },
  userName: {
    fontSize: 18,
    fontWeight: '600',
  },
  menuItems: {
    marginTop: 20,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
  },
  menuText: {
    marginLeft: 10,
    fontSize: 16,
    color: '#555',
  },
});

export default CustomDrawer;
