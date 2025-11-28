import { View, Text, TouchableOpacity } from "react-native";
import React from "react";
import { styles } from "./style";
import PerformanceOverviewProgressbar from "../PerformanceOverviewCard/PerformanceOverviewProgressbar";
import { useNavigation } from "@react-navigation/native";

export default function PerformanceOverviewCardYTD({ item }) {
  const { title, value, date, icon, description } = item;
  const navigation = useNavigation();
  const handleNavigation = () => {
    switch (title) {
      case "Claim Count":
        navigation.navigate("Claim");
        break;
      default:
        navigation.navigate("Customer");
    }
  };

  return (
    <TouchableOpacity
      activeOpacity={1}
      onPress={handleNavigation}
      style={styles.CardContainer}
    >
      <View style={styles.iconAndTitleContainer}>
        <View>{icon}</View>
        <View style={styles.titleContainer}>
          <Text style={styles.titleText}>{title}</Text>
        </View>
      </View>
      <View>
        <Text style={styles.amountText}>{value}</Text>
      </View>
      {(title === "Premium" ||
        title === "Loss Ratio(%)" ||
        title === "Agent Activation") && (
        <View>
          {/* <PerformanceOverviewProgressbar description={description} /> */}
        </View>
      )}
    </TouchableOpacity>
  );
}
