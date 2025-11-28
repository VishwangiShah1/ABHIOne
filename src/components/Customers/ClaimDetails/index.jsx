import { View, Text } from "react-native";
import React from "react";
import { styles } from "./style";
import NoData from "../../../pages/Leads/MyLeads/NoDataComponent";
import { scale, verticalScale } from "../../../res/scaling-utils";

export default function ClaimDetails({ claimDetails }) {
  if (!claimDetails.claimDetails || claimDetails.claimDetails.length === 0) {
    return (
      <View
        style={{
          flex: 1,
          padding: 16,
        }}
      >
        <NoData Height={110} />
      </View>
    );
  }
  return (
    <View style={styles.insuredDetailContainer}>
      {claimDetails?.claimDetails?.map((item, index) => (
        <View key={index} style={styles.outerContainer}>
          <View style={styles.detailContainer}>
            <View style={styles.childContainer}>
              <View style={styles.child1}>
                <View style={styles.descContainer}>
                  <Text style={styles.titleText}>Claim Number</Text>
                  <Text style={styles.subtitleText}>
                    {item?.claimNo || "-"}
                  </Text>
                </View>
                <View style={styles.descContainer}>
                  <Text style={styles.titleText}>Member Name</Text>
                  <Text style={styles.subtitleText}>{item?.memberName}</Text>
                </View>
              </View>

              <View style={styles.child1}>
                <View style={styles.descContainer}>
                  <Text style={styles.titleText}>Date</Text>
                  <Text style={styles.subtitleText}>
                    {item?.dateofClaim.split("T")[0] || "-"}
                  </Text>
                </View>
                <View style={styles.descContainer}>
                  <Text style={styles.titleText}>Claim Amount</Text>
                  <Text style={styles.subtitleText}>
                    {item.claimedAmount || "-"}
                  </Text>
                </View>
              </View>

              <View style={styles.child1}>
                <View style={styles.descContainer}>
                  <Text style={styles.titleText}>Approved Amount</Text>
                  <Text style={styles.subtitleText}>
                    {item?.approvedAmount || "-"}
                  </Text>
                </View>
                <View style={styles.descContainer}>
                  <Text style={styles.titleText}>Status</Text>
                  <Text style={styles.subtitleText}>
                    {item?.claimStatus || "-"}
                  </Text>
                </View>
              </View>
            </View>
          </View>
        </View>
      ))}
    </View>
  );
}
