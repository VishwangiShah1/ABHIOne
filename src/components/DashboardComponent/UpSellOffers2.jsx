import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { LinearGradient } from "expo-linear-gradient";

export default function UpSellOffers2({ icon, description }) {
  return (
      <View style={styles.innerContainer}>
        <View style={styles.icon}>{icon}</View>
        <Text style={styles.description}>{description}</Text>
      </View>
  );
}

const styles = StyleSheet.create({
  gradientBorder: {
    padding: 0.5,
    borderRadius: 10,
  },
  innerContainer: {
    gap: 10,
    borderRadius: 30,
    paddingVertical: 5,
    paddingHorizontal: 16,
    backgroundColor: "#fff9e6",
    flexDirection: "row",
    // justifyContent: "space-between",
  },
  icon: {
    justifyContent: "center",
  },
  description: {
    fontWeight: "300",
    fontSize: 12,
    lineHeight: 24,
    flex: 1,
  },
});
