import { View, Text } from "react-native";
import React from "react";
import GOLDENCHECK_ICON from "../../../assets/PlanDetail/GOLDEN_CHECK_ICON.svg";
import GREENTICK_ICON from "../../../assets/PlanDetail/greenTick_Icon.svg";
import { styles } from "./style";
// import { styles } from

export default function KeyFeatures({ keyFeatureDesc, iconType }) {
  return (
    <View style={styles.container}>
      {iconType === "goldenTick" ? <GOLDENCHECK_ICON /> : <GREENTICK_ICON />}

      <Text style={styles.description}> {keyFeatureDesc}</Text>
    </View>
  );
}
