import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { styles } from "./style";
import CLAIMS_HISTORY_ICON from "../../../../assets/Claims/icon_claimhistory.svg";
import Tracker from "./Tracker";

export default function TrackerComponent({
  claimHistoryData,
  trackerData,
  claimStatus,
}) {
  const [flag, setFlag] = useState(true);

  const formatDate = (dateString) => {
    if (!dateString) return "-";
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString("en-GB").replace(/\//g, "-");
    } catch (error) {
      console.error("Error formatting date:", error);
      return "-";
    }
  };

  const renderItems = () =>
    claimHistoryData.map((item, index) => (
      <View key={index} style={styles.detailContainer}>
        <View style={styles.childContainer}>
          <View style={styles.child1}>
            <View style={styles.descContainer}>
              <Text style={styles.titleText}>Policy No.</Text>
              <Text style={styles.subtitleText}>
                {item.policyNumber || "-"}
              </Text>
            </View>
            <View style={styles.descContainer}>
              <Text style={styles.titleText}>Claim Type</Text>
              <Text style={styles.subtitleText}>{item.claimType || "-"}</Text>
            </View>
          </View>
          <View style={styles.child1}>
            <View style={styles.descContainer}>
              <Text style={styles.titleText}>Claim Status</Text>
              <Text style={styles.subtitleText}>{item.claimStatus || "-"}</Text>
            </View>
            <View style={styles.descContainer}>
              <Text style={styles.titleText}>Created Date</Text>
              <Text style={styles.subtitleText}>
                {item.createdDateTime ? formatDate(item.createdDateTime) : "-"}
              </Text>
            </View>
          </View>
          <View style={styles.child1}>
            <View style={styles.descContainer}>
              <Text style={styles.titleText}>Member ID</Text>
              <Text style={styles.subtitleText}>{item.memberId || "-"}</Text>
            </View>
            <View style={styles.descContainer}>
              <Text style={styles.titleText}>Notes</Text>
              <Text style={styles.subtitleText}>{item.notes || "-"}</Text>
            </View>
          </View>
        </View>
      </View>
    ));

  return (
    <View style={{ gap: 16 }}>
      <Tracker trackerData={trackerData} claimStatus={claimStatus} />
      <TouchableOpacity
        style={styles.historybtnWrapper}
        onPress={() => setFlag(!flag)}
      >
        <CLAIMS_HISTORY_ICON />
        <Text style={styles.claimHistoryText}>Claims History</Text>
      </TouchableOpacity>
      {flag && <View style={styles.listContainer}>{renderItems()}</View>}
    </View>
  );
}
