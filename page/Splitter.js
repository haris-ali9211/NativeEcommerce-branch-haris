import { Center } from "native-base";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

const Flex = () => {
    return (
        <View style={styles.container}>
            <View style={styles.centered } >
                <View >
                    <Text style={{fontSize: 42, fontWeight: "bold", margin: -10}}>
                        E Commerce
                    </Text>
                    <Text style={{fontSize: 42, fontWeight: "bold", margin: -10}}>
                        App
                    </Text>
                </View>
            </View>
            <View style={{ height: "40%", backgroundColor: "white" }} >
                <View style={{borderRadius: 22}}>
                    <Text>
                        Login
                    </Text>
                </View>
            </View>
            <View style={{ height: "35%", backgroundColor: "green" }} >
                <Text>
                    hel1o 01
                </Text>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        // flex: 1,
        // padding: 20,
        display: "flex",
        flexDirection: "column",
        height: "100%",
        backgroundColor: "blue"
    },
    centered: {
        // flex: 1,
        height: "25%", 
        backgroundColor: "#3498DB" ,
        justifyContent: "center",
        alignItems: "center",
    },
});

export default Flex;