import { View, Text, FlatList } from "react-native";
import React from "react";
import { styles } from "./style";
import DhaAndPortfolioCard from "./DhaAndPortfolioCard";
import DHA_ICON from "../../../assets/Dashboard/DHA_ICON.svg";
import HR_ICON from "../../../assets/Dashboard/HR_ICON.svg";

// Convert camelCase to Title Case
const formatKeyToTitle = (key) => {
  return key
    .replace(/([A-Z])/g, " $1")
    .replace(/^./, (str) => str.toUpperCase());
};

// Map specific keys to icons
const iconMap = {
  totalAssessments: DHA_ICON,
  totalHealthReturnsAmount: HR_ICON,
};

export default function DhaAndPortfolio({ dhaAndHrPortfolio = [] }) {
  const rawData =
    (dhaAndHrPortfolio.length > 0 && dhaAndHrPortfolio?.[0]) || {};

  const portfolioData = Object.entries(rawData)
    .filter(
      ([key]) =>
        key === "totalAssessments" || key === "totalHealthReturnsAmount"
    )
    .map(([key, value]) => ({
      name: formatKeyToTitle(key),
      amount: value,
      Icon: iconMap[key],
      key,
    }));

  return (
    <View style={styles.outerContainer}>
      <View style={styles.headingContainer}>
        <Text style={styles.headingText}>DHA & Portfolio</Text>
      </View>
      <FlatList
        data={portfolioData}
        keyExtractor={(item) => item.key}
        horizontal
        renderItem={({ item }) => <DhaAndPortfolioCard item={item} />}
        contentContainerStyle={{ gap: 12 }}
        showsHorizontalScrollIndicator={false}
      />
    </View>
  );
}
