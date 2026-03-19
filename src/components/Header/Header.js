import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Icon from 'react-native-vector-icons/MaterialIcons';

const Header = () => {
  return (
    <View style={styles.header}>
      <Icon name="arrow-back-ios-new" size={24} />
      <Text>Header</Text>
    </View>
  )
}

export default Header

const styles = StyleSheet.create({
  header: {
    width: "100%",
    height: "10%",
    backgroundColor: "#fff",
  },
})

