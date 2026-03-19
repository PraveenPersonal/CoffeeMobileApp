import { Image, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import imgCaffemocha from "../../assets/CaffeMocha.png"
import { SafeAreaView } from 'react-native-safe-area-context'
import Header from "../../components/Header/Header.js"


const DetailItem = () => {
  return (
    <SafeAreaView style={styles.container}>
      <Header />
      <View style={styles.imageContainer}>
        <Image
          source={imgCaffemocha}
          style={styles.image}
        />
      </View>
    </SafeAreaView>
  )
}

export default DetailItem

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f",
  },
  header: {
    width: "100%",
    height: "10%",
    backgroundColor: "#fff",
  },
  imageContainer: {
    width: "50%",
    height: "30%",
    resizeMode: "cover",
  },
  image: {
    width: "50%",
    height: "30%",
    resizeMode: "cover",
  }
})