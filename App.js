/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 * @flow strict-local
 */

import React from 'react';
// import { NativeBaseProvider, HStack, Center } from "native-base";
import { StyleSheet, View, Text, TouchableOpacity, Image } from 'react-native';

import Icon from 'react-native-vector-icons/FontAwesome'
import IconOcticons from 'react-native-vector-icons/Octicons'

import image from './Image/image-removebg-preview.png'

import { createMaterialBottomTabNavigator } from '@react-navigation/material-bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';
import image2 from './Image/Apple-Airpods-Transparent-PNG.png'


function HomeScreen() {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Home!</Text>
    </View>
  );
}

function SettingsScreen() {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Settings!</Text>
    </View>
  );
}

function hello() {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>hello!</Text>
    </View>
  );
}

function world() {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>world!</Text>
    </View>
  );
}

const Tab = createMaterialBottomTabNavigator();

const App = () => {
  return (
    <View style={{ alignItems: "center" }}>
      <TouchableOpacity>
        <View style={{ flexDirection: "column", justifyContent: "center", borderWidth: 1, width: 190, height: 155, borderRadius: 12 }}>

          <View style={{ flexDirection: "row", justifyContent: "center" }}>
            <Image style={{ width: 120, height: 110 }} source={image2} />
          </View>

          <View style={{ flexDirection: "row", justifyContent: "space-around" }}>

            <View style={{}}>
              <Text style={{ fontSize: 17, color: "#5956E9", fontWeight: "bold" }}>
                Dummy product
              </Text>
              <Text style={{ fontSize: 14, fontWeight: "bold" }}>Rs 399</Text>
            </View>

            <View style={{ justifyContent: "space-evenly", color: "red" }}>
              <IconOcticons name="heart-fill" style={{ fontSize: 25, color: "red" }} />
            </View>

          </View>

        </View>
      </TouchableOpacity>

    </View>

  )
}

const styles = StyleSheet.create({
  bottom: {
    // position: 'absolute',
    bottom: 12,
    paddingTop: 12,
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: 'space-around',
    width: "100%",
    borderTopWidth: 4,
    borderTopColor: "#5956E9"
  },
  center: {
    flexDirection: "column",
    justifyContent: "center",
    // alignItems: "center"
  },
  feature1: {
    flexDirection: "row",
    justifyContent: "space-around",
    width: "45%",
    height: 80,
    borderWidth: 3,
    borderColor: "#5956E9",
    borderRadius: 16,

  },
  feature2: {
    flexDirection: "row",
    justifyContent: "space-around",
    width: "45%",
    height: 80,
    borderWidth: 3,
    borderColor: "#5956E9",
    borderRadius: 16
  },
  cardDesc: {
    paddingHorizontal: 10
  },
  ProdCard: {
    alignItems: 'center',
    justifyContent: 'space-around',
    backgroundColor: 'white',
    borderRadius: 8,
    borderRadius: 10,
    elevation: 20,
    shadowColor: '#52006A',
    width: 180,
    height: 270,

  },
  imgContainer: {
    borderBottomWidth: 1,
    borderColor: '#ACACAC',
    width: '90%',
    alignItems: 'center'
  },
  cardImg: {
    width: 120,
    height: 120,

  },
  cardTitle: {
    fontWeight: '500',
    fontSize: 15,
    flexWrap: 'wrap',
  },
  cardPrice: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#8480C3',
    marginTop: 5
  },
  ratingIcon: {
    color: "#FFCC4C",
    fontSize: 15,
  },
  rating: {
    color: "#E3A500",
  },
  cardBotm: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 5,
    marginBottom: 8
  },
  favIcon: {
    color: '#FB2F53',
    fontSize: 17,
    fontWeight: '800',
    marginTop: 1.5
  }
});

export default App;
