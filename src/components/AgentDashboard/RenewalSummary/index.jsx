import { View, Text, ScrollView } from "react-native";
import React from "react";
import { styles } from "./style";
import GaugeChart from "./GaugeChart";
import RenewalSummaryCard from "./RenewalSummaryCard";

export default function RenewalSummary({
  persistencyPercentageData = [],
  dueRenewalsData = [],
}) {
  const percentageData =
    persistencyPercentageData.length > 0
      ? persistencyPercentageData[0]?.persistencyPercentage || 0
      : 0;

  return (
    <View style={styles.outerContainer}>
      <View style={styles.headingContainer}>
        <Text style={styles.headingText}>Renewal Summary</Text>
      </View>
      {/* Horizontal Scroll View */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <GaugeChart percentageData={percentageData} />
        <RenewalSummaryCard dueRenewalsData={dueRenewalsData} />
      </ScrollView>
    </View>
  );
}
