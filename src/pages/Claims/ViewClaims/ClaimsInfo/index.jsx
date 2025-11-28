import { View, Text } from "react-native";
import React from "react";
import { LinearGradient } from "expo-linear-gradient";
import { styles } from "./style";

export default function ClaimsInfo({ claimDetailData }) {
  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    try {
      const [datePart] = dateString.split(" ");
      const [month, day, year] = datePart.split("/");

      return `${day}-${month}-${year}`;
    } catch (error) {
      console.error("Error formatting date:", error.message);
      return "Invalid Date";
    }
  };

  return (
    <View style={{ gap: 16 }}>
      <LinearGradient
        colors={["rgba(244, 251, 255, 0)", "#DBB3F3"]}
        style={styles.gradientBackground}
        start={{ x: 0.5, y: 0.2 }}
        end={{ x: 0.9, y: 0.06 }}
      >
        <Text style={styles.title}>Member and Policy</Text>
        <View style={styles.row}>
          <Text style={styles.keyText}>Member Name:</Text>
          <Text style={[styles.valueText, { color: "#7c2279" }]}>
            {claimDetailData?.memberName || "_"}
          </Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.keyText}>Member ID:</Text>
          <Text style={styles.valueText}>
            {claimDetailData?.memberId || "_"}
          </Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.keyText}>Policy No:</Text>
          <Text style={styles.valueText}>
            {claimDetailData?.policyNumber || "_"}
          </Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.keyText}>Cover Type:</Text>
          <Text style={styles.valueText}>
            {claimDetailData?.productName || "_"}
          </Text>
        </View>
      </LinearGradient>

      <LinearGradient
        colors={["rgba(244, 251, 255, 0)", "#DBB3F3"]}
        style={styles.gradientBackground}
        start={{ x: 0.5, y: 0.2 }}
        end={{ x: 0.9, y: 0.06 }}
      >
        <Text style={styles.title}>Claim Details</Text>
        <View style={styles.row}>
          <Text style={styles.keyText}>Raised By:</Text>
          <Text style={[styles.valueText, { color: "#7c2279" }]}>
            {claimDetailData?.memberRelation === "Self"
              ? "Agent"
              : claimDetailData?.memberRelation || "N/A"}
          </Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.keyText}>Raised On:</Text>
          <Text style={styles.valueText}>
            {claimDetailData?.reportedDateTime
              ? formatDate(claimDetailData?.reportedDateTime)
              : "N/A"}
          </Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.keyText}>Document Recv. Date:</Text>
          <Text style={styles.valueText}>
            {claimDetailData?.reportedDateTime
              ? formatDate(claimDetailData?.reportedDateTime)
              : "N/A"}
          </Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.keyText}>Coverage Name:</Text>
          <Text style={styles.valueText}>
            {claimDetailData?.coverName || "N/A"}
          </Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.keyText}>Hospital Name:</Text>
          <Text style={styles.valueText}>
            {claimDetailData?.hospitalName || "N/A"}
          </Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.keyText}>Date of Recommendation:</Text>
          <Text style={styles.valueText}>
            {claimDetailData?.admissionDate || "N/A"}
          </Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.keyText}>Date of Admission:</Text>
          <Text style={styles.valueText}>
            {claimDetailData?.admissionDate || "N/A"}
          </Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.keyText}>Date of Discharge:</Text>
          <Text style={styles.valueText}>
            {claimDetailData?.dischargeDate || "N/A"}
          </Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.keyText}>Deduction Reason:</Text>
          <Text style={styles.valueText}>
            {claimDetailData?.deductionReason || ""}
          </Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.keyText}>Denial Reason:</Text>
          <Text style={styles.valueText}>
            {claimDetailData?.denialReason || ""}
          </Text>
        </View>
      </LinearGradient>
    </View>
  );
}
