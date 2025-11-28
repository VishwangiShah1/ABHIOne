import { View, Text } from "react-native";
import React from "react";
import { styles } from "./style";
import NoData from "../../../pages/Leads/MyLeads/NoDataComponent";

export default function ServiceRequest({ serviceRequests }) {
  if (serviceRequests.length === 0) {
    return (
      <View style={{ flex: 1, padding: 16 }}>
        <NoData Height={110} />
      </View>
    );
  }

  return (
    <View style={styles.insuredDetailContainer}>
      {serviceRequests?.map((item, index) => (
        <View key={index} style={styles.outerContainer}>
          <View style={styles.detailContainer}>
            <View style={styles.childContainer}>
              <View style={styles.child1}>
                <View style={styles.descContainer}>
                  <Text style={styles.titleText}>Case Number</Text>
                  <Text style={styles.subtitleText}>
                    {item.caseNumber || "-"}
                  </Text>
                </View>
                <View style={styles.descContainer}>
                  <Text style={styles.titleText}>Member Name</Text>
                  <Text style={styles.subtitleText}>
                    {item.memberName || "-"}
                  </Text>
                </View>
              </View>

              <View style={styles.child1}>
                <View style={styles.descContainer}>
                  <Text style={styles.titleText}>Case Type</Text>
                  <Text style={styles.subtitleText}>
                    {item.caseType || "-"}
                  </Text>
                </View>
                <View style={styles.descContainer}>
                  <Text style={styles.titleText}>Case Subtype</Text>
                  <Text style={styles.subtitleText}>
                    {item.caseSubType || "-"}
                  </Text>
                </View>
              </View>

              <View style={styles.child1}>
                <View style={styles.descContainer}>
                  <Text style={styles.titleText}>Date</Text>
                  <Text style={styles.subtitleText}>
                    {item.requestedOn?.split("T")[0] || "-"}
                  </Text>
                </View>
                <View style={styles.descContainer}>
                  <Text style={styles.titleText}>Status</Text>
                  <Text style={styles.subtitleText}>{"-"}</Text>
                </View>
              </View>
            </View>
          </View>
        </View>
      ))}
    </View>
  );
}
