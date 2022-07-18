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

import AsyncStorage from '@react-native-async-storage/async-storage';

import SecondPage from './page/SecondPage'
import Splitter from './page/Splitter'

import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

const Tab = createMaterialBottomTabNavigator();


function Home() {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Home!</Text>
    </View>
  );
}

function Favourites() {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Favourites!</Text>
    </View>
  );
}

function Notification() {


  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Notification!</Text>
    </View>
  );
}

function Orders() {


  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Orders!</Text>
    </View>
  );
}

const App = () => {


  return (
    <NavigationContainer>
      <Tab.Navigator
        initialRouteName='Home'
        screenOptions={({ route }) => ({
          tabBarIcon: ({ focused, color, size }) => {
            let iconName;
            let rn = route.name;
            if (rn === 'Home') {
              iconName = focused ? 'home' : 'home-outline';
            }
            else if (rn === 'Favourites') {
              iconName = focused ? 'heart' : 'heart-outline';
            }
            else if (rn === 'Notification') {
              iconName = focused ? 'bell' : 'bell-outline';
            }
            else if (rn === 'Orders') {
              iconName = focused ? 'view-list' : 'view-list-outline';
            }
            return (
              <MaterialCommunityIcons name={iconName} size={size} color='#5A56E9' />
            )
          },
          headerShown: false,
          tabBarHideOnKeyboard: true,

        })}

      >
        <Tab.Screen name="Home" component={Home} options={{
          tabBarLabel: () => (
            <Text style={{ color: "#5A56E9", fontSize: 12, flexDirection: "column" }}>Home</Text>
          ),
          tabBarStyle: {

          }
        }} />
        <Tab.Screen name="Favourites" component={Favourites} options={{
          tabBarLabel: () => (
            <Text style={{ color: "#5A56E9", fontSize: 12 }}>Favourites</Text>
          )
        }} />
        <Tab.Screen name="Notification" component={Notification} options={{
          tabBarLabel: () => (
            <Text style={{ color: "#5A56E9", fontSize: 12 }}>Notification</Text>
          )
        }} />
        <Tab.Screen name="Orders" component={Orders} options={{
          tabBarLabel: () => (
            <Text style={{ color: "#5A56E9", fontSize: 12 }}>Orders</Text>
          )
        }} />
      </Tab.Navigator>

    </NavigationContainer>
  )
}

// const styles = StyleSheet.create({
//   bottom: {
//     // position: 'absolute',
//     bottom: 12,
//     paddingTop: 12,
//     flexDirection: "row",
//     flexWrap: "wrap",
//     justifyContent: 'space-around',
//     width: "100%",
//     borderTopWidth: 4,
//     borderTopColor: "#5956E9"
//   },
//   center: {
//     flexDirection: "column",
//     justifyContent: "center",
//     // alignItems: "center"
//   },
//   feature1: {
//     flexDirection: "row",
//     justifyContent: "space-around",
//     width: "45%",
//     height: 80,
//     borderWidth: 3,
//     borderColor: "#5956E9",
//     borderRadius: 16,

//   },
//   feature2: {
//     flexDirection: "row",
//     justifyContent: "space-around",
//     width: "45%",
//     height: 80,
//     borderWidth: 3,
//     borderColor: "#5956E9",
//     borderRadius: 16
//   },
//   cardDesc: {
//     paddingHorizontal: 10
//   },
//   ProdCard: {
//     alignItems: 'center',
//     justifyContent: 'space-around',
//     backgroundColor: 'white',
//     borderRadius: 8,
//     borderRadius: 10,
//     elevation: 20,
//     shadowColor: '#52006A',
//     width: 180,
//     height: 270,

//   },
//   imgContainer: {
//     borderBottomWidth: 1,
//     borderColor: '#ACACAC',
//     width: '90%',
//     alignItems: 'center'
//   },
//   cardImg: {
//     width: 120,
//     height: 120,

//   },
//   cardTitle: {
//     fontWeight: '500',
//     fontSize: 15,
//     flexWrap: 'wrap',
//   },
//   cardPrice: {
//     fontSize: 20,
//     fontWeight: 'bold',
//     color: '#8480C3',
//     marginTop: 5
//   },
//   ratingIcon: {
//     color: "#FFCC4C",
//     fontSize: 15,
//   },
//   rating: {
//     color: "#E3A500",
//   },
//   cardBotm: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     marginTop: 5,
//     marginBottom: 8
//   },
//   favIcon: {
//     color: '#FB2F53',
//     fontSize: 17,
//     fontWeight: '800',
//     marginTop: 1.5
//   }
// });

export default App;