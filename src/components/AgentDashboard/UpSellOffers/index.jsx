import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { LinearGradient } from "expo-linear-gradient";
import { styles } from "./style";

export default function UpSellOffers({ icon, description }) {
  return (
    <LinearGradient
      colors={["#FFDE32", "#FF7A00"]}
      start={{ x: 0, y: 0.5 }}
      end={{ x: 1, y: 0.5 }}
      style={styles.gradientBorder}
    >
      <View style={styles.innerContainer}>
        <View style={styles.icon}>{icon}</View>
        <Text style={styles.description}>{description}</Text>
      </View>
    </LinearGradient>
  );
}
