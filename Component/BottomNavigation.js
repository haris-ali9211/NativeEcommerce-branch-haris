import React from 'react';
import { StyleSheet, View, Text, ScrollView } from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome'
import IconOcticons from 'react-native-vector-icons/Octicons'

const BottomNavigation = () => {
    return (
        <ScrollView>
            <View style={styles.bottom}>
                <View style={{ flexDirection: "column", alignItems: "center" }}>
                    <IconOcticons name="home" style={{ fontSize: 32, color: "#5956E9" }} />
                    <Text style={{ color: "#5956E9" }}>Home</Text>
                </View>
                <View style={{ flexDirection: "column", alignItems: "center" }}>
                    <IconOcticons name="heart" style={{ fontSize: 32 }} />
                    <Text>Favorite</Text>
                </View>
                <View style={{ flexDirection: "column", alignItems: "center" }}>
                    <IconOcticons name="bell" style={{ fontSize: 32 }} />
                    <Text>Notification</Text>
                </View>
                <View style={{ flexDirection: "column", alignItems: "center" }}>
                    <Icon name="user-o" style={{ fontSize: 32 }} />
                    <Text>User</Text>
                </View>
            </View>

        </ScrollView>
    )
}

const styles = StyleSheet.create({
    bottom: {
        position: 'absolute',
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
    
      }
})

export default BottomNavigation;