import React from "react";
import { View, Text } from "react-native";
import styles from "./style";

const PolicySummary = ({ members, policy, premium, cover, tenure }) => {
  // console.log(members, "Hello MEMBERSS");

  const formattedMembers = () => {
    let result = [];
    let kidCount = 0;

    Object.keys(members).forEach((key) => {
      if (members[key]) {
        if (key.startsWith("Son") || key.startsWith("Daughter")) {
          kidCount++; // Increment count for each son or daughter
        } else {
          // Format keys like "Self" or "Spouse"
          result.push(key.charAt(0).toUpperCase() + key.slice(1));
        }
      }
    });

    // Add "Kid <count>" if there are any kids
    if (kidCount > 0) {
      result.push(`Kid ${kidCount}`);
    }

    return result.join(", ");
  };
  return (
    <View style={styles.policySummaryContainer}>
      {/* Policy Summary Header */}
      <View style={styles.policySummaryHeader}>
        <Text style={styles.sectionTitle}>Policy summary</Text>
      </View>

      {/* Policy Details */}
      <View style={styles.policyExtraDetails}>
        <View style={styles.policyDetailItem}>
          <Text style={styles.policyLabel}>Members</Text>
          <Text style={styles.policyValue}>{formattedMembers()}</Text>
        </View>
        <View style={styles.policyDetailItem}>
          <Text style={styles.policyLabel}>Policy</Text>
          <Text style={styles.policyValue}>{policy}</Text>
        </View>
        <View style={styles.policyDetailItem}>
          <Text style={styles.policyLabel}>Premium</Text>
          <Text style={styles.policyValue}>
            {premium ? premium : "₹7,562/yr"}
          </Text>
        </View>
        <View style={styles.policyDetailItem}>
          <Text style={styles.policyLabel}>Cover</Text>
          <Text style={styles.policyValue}>{cover ? cover : "₹10 lacs"}</Text>
        </View>
        <View style={styles.policyDetailItem}>
          <Text style={styles.policyLabel}>Tenure</Text>
          <Text style={styles.policyValue}>{tenure ? tenure : "2 years"}</Text>
        </View>
      </View>

      {/* Add-ons */}
      <View style={styles.addonsContainer}>
        <Text style={styles.addonLabel}>Add ons</Text>
        <View style={styles.chipContainer}>
          <View style={styles.chip}>
            <Text style={styles.chipText}>Vaccine Cover</Text>
          </View>
          <View style={styles.chip}>
            <Text style={styles.chipText}>Tele-OPD Consultation</Text>
          </View>
        </View>
      </View>
    </View>
  );
};

export default PolicySummary;
