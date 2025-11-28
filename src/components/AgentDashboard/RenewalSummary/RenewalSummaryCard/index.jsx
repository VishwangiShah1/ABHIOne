import { View, Text, TouchableOpacity } from "react-native";
import React from "react";
import { styles } from "./style";
import { useNavigation } from "@react-navigation/native";
import { gaCustomEvent } from "../../../../utils/commonFunctions";
import {
  gaEventClickName,
  gaEventName,
} from "../../../../utils/stringConstants";

export default function RenewalSummaryCard({ dueRenewalsData }) {
  const navigation = useNavigation();

  const totalRenewals =
    Array.isArray(dueRenewalsData) && dueRenewalsData.length > 0
      ? dueRenewalsData.reduce((sum, item) => sum + item.customerCount, 0)
      : 0;

  return (
    <View style={styles.outerContainer}>
      <View style={styles.titleContainer}>
        <Text style={styles.titleText}>Total Renewal</Text>
        <Text style={styles.titleText}>{totalRenewals}</Text>
      </View>

      {Array.isArray(dueRenewalsData) && dueRenewalsData.length > 0 ? (
        dueRenewalsData.map((item, index) => (
          <TouchableOpacity
            onPress={() => {
              gaCustomEvent(gaEventName.RenewalSummaryRedirection, {
                button_type: gaEventClickName.Button,
                selected_due_status: item?.dueStatus,
              });
              navigation.navigate("Renewal", { dueStatus: item?.dueStatus });
            }}
            style={styles.rowContainer}
            key={index}
            activeOpacity={1}
          >
            <Text style={styles.labelText}>{item.dueStatus}</Text>
            <Text style={styles.valueText}>{item.customerCount}</Text>
          </TouchableOpacity>
        ))
      ) : (
        <Text style={styles.noDataText}>No renewal data available.</Text>
      )}
    </View>
  );
}
