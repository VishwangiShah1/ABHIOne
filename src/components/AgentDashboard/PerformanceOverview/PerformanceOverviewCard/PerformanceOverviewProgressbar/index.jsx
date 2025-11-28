import { View, Text } from "react-native";
import React from "react";
import { styles } from "./style";

export default function PerformanceOverviewProgressbar({ description }) {
  if (description === undefined) {
    return null;
  }

  return (
    <View style={styles.descriptionContainer}>
      <View>
        <Text style={styles.descriptionText}>{description}</Text>
      </View>
      <View style={styles.progressBarContainer}>
        <View style={styles.progressBarFill}></View>
      </View>
    </View>
  );
}
