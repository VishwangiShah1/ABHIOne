import { View, Text } from "react-native";
import React from "react";
import { styles } from "./style";
import UMBERELLA_ICON from "../../../assets/PlanDetail/umbrella.svg";

export default function PolicyCovers({ title, icon }) {
  return (
    <View style={styles.mainContainer}>
      {icon}
      <Text style={styles.title}>{title}</Text>
    </View>
  );
}
