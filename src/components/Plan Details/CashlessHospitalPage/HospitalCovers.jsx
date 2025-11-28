import { View, Text } from "react-native";
import React from "react";
import { styles } from "./style";

export default function HospitalCovers({
  hospitalIcon,
  heading,
  headingAddress,
  features,
}) {
  return (
    <View style={styles.innerContainer}>
      <View style={styles.headingContainer}>
        {hospitalIcon}
        <View style={{ gap: 6 }}>
          <Text style={styles.heading}>{heading}</Text>
          <Text style={styles.headingAddress}>{headingAddress}</Text>
        </View>
      </View>

      {features.map((feature, index) => (
        <View style={styles.iconTextContainer}>
          {feature.tickIcon}
          <Text style={styles.description}>{feature.desc}</Text>
        </View>
      ))}
    </View>
  );
}
