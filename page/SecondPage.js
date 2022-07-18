

import React from 'react';
// import { NativeBaseProvider, HStack, Center } from "native-base";
import { StyleSheet, View, Text, TouchableOpacity, Image } from 'react-native';

import Icon from 'react-native-vector-icons/FontAwesome'
import IconOcticons from 'react-native-vector-icons/Octicons'


import { createMaterialBottomTabNavigator } from '@react-navigation/material-bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';

import AsyncStorage from '@react-native-async-storage/async-storage';



function HomeScreen() {


  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Home!</Text>
    </View>
  );
}

function SettingsScreen() {

  const getData = async () => {
    try {
      const value = await AsyncStorage.getItem('@storage_Key')
      if (value !== null) {
        console.log("🚀 ~ file: App.js ~ line 42 ~ getData ~ value", value)
        // value previously stored
      }
      else {
        console.log("🚀 ~ file: App.js ~ line 42 ~ getData ~ value", value)
      }
    } catch (e) {
      // error reading value
    }
  }

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <TouchableOpacity onPress={getData}><Text>get data</Text></TouchableOpacity>
      <Text>Settings!</Text>
    </View>
  );
}


const Tab = createMaterialBottomTabNavigator();

const SecondPage = () => {

  // const _storeData = async () => {
  //   try {
  //     await AsyncStorage.setItem(
  //       '@MySuperStore:key',
  //       'I like to save it.'
  //     );
  //   } catch (error) {
  //     // Error saving data
  //   }
  // };

  // const _retrieveData = async () => {
  //   try {
  //     const value = await AsyncStorage.getItem('TASKS');
  //     if (value !== null) {
  //       // We have data!!
  //       console.log("🚀 ~ file: App.js ~ line 79 ~ const_retrieveData= ~ value", value)
  //     }
  //   } catch (error) {
  //     // Error retrieving data
  //   }
  // };

  const storeData = async () => {
    try {
      await AsyncStorage.setItem('@storage_Key', "hello asyncStorage")
    } catch (e) {
      // saving error
    }
  }

  return (
    //  <View style={{ alignItems: "center" }}>
    //    <TouchableOpacity>
    //      <View style={{ flexDirection: "column", justifyContent: "center", borderWidth: 1, width: 190, height: 155, borderRadius: 12 }}>

    //        <View style={{ flexDirection: "row", justifyContent: "center" }}>
    //          <Image style={{ width: 120, height: 110 }} source={image2} />
    //        </View>

    //        <View style={{ flexDirection: "row", justifyContent: "space-around" }}>

    //          <View style={{}}>
    //            <Text style={{ fontSize: 17, color: "#5956E9", fontWeight: "bold" }}>
    //              Dummy product
    //            </Text>
    //            <Text style={{ fontSize: 14, fontWeight: "bold" }}>Rs 399</Text>
    //          </View>

    //          <View style={{ justifyContent: "space-evenly", color: "red" }}>
    //            <IconOcticons name="heart-fill" style={{ fontSize: 25, color: "red" }} />
    //          </View>

    //        </View>

    //      </View>
    //    </TouchableOpacity>

    //  </View>
    // 
    // <View style={[styles.container, {
    //   // Try setting `flexDirection` to `"row"`.
    //   flexDirection: "column"
    // }]}>   
    <View>
      <View style={{ flex: 1,backgroundColor: "red" }} >
        <Text>hello</Text>
      </View>
      <View style={{ backgroundColor: "orange" }} >
        <Text>hello</Text>
      </View>
      <View style={{ backgroundColor: "blue" }} >
        <Text>hello</Text>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
});

export default SecondPage;