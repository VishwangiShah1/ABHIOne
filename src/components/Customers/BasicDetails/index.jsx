import { View, Text, StyleSheet } from "react-native";
import React from "react";
import { styles } from "./style";
import Loader from "../../Loader";
import NoData from "../../../pages/Leads/MyLeads/NoDataComponent";
export default function BasicDetails({ basicDetails, isLoading }) {
  if (!basicDetails || basicDetails.length === 0) {
    return (
      <View style={{ flex: 1, padding: 16 }}>
        <NoData Height={110} />
      </View>
    );
  }
  if (isLoading) {
    return <Loader loading={isLoading} text="Loading..." />;
  }
  return (
    <View style={styles.outerContainer}>
      <View style={styles.detailContainer}>
        <View style={styles.childContainer}>
          <View style={styles.child1}>
            <View style={styles.descContainer}>
              <Text style={styles.titleText}>Policy Number</Text>
              <Text style={styles.subtitleText}>
                {basicDetails.policyNo || "-"}
              </Text>
            </View>
            <View style={styles.descContainer}>
              <Text style={styles.titleText}>Term</Text>
              <Text style={styles.subtitleText}>
                {basicDetails.policyTerm || "-"}
              </Text>
            </View>
          </View>
          <View style={styles.child1}>
            <View style={styles.descContainer}>
              <Text style={styles.titleText}>Start Date</Text>
              <Text style={styles.subtitleText}>
                {basicDetails.policyStartDate || "-"}
              </Text>
            </View>
            <View style={styles.descContainer}>
              <Text style={styles.titleText}>Renewal Date</Text>
              <Text style={styles.subtitleText}>
                {basicDetails.renewalDate || "-"}
              </Text>
            </View>
          </View>
          <View style={styles.child1}>
            <View style={styles.descContainer}>
              <Text style={styles.titleText}>End Date</Text>
              <Text style={styles.subtitleText}>
                {basicDetails.policyEndDate || "-"}
              </Text>
            </View>
            <View style={styles.descContainer}>
              <Text style={styles.titleText}>Intermediary Name</Text>
              <Text style={styles.subtitleText}>
                {basicDetails.intermediaryName || "-"}
              </Text>
            </View>
          </View>
          <View style={styles.child1}>
            <View style={styles.descContainer}>
              <Text style={styles.titleText}>Intermediary Code</Text>
              <Text style={styles.subtitleText}>
                {basicDetails.intermediaryID || "-"}
              </Text>
            </View>
            <View style={styles.descContainer}>
              <Text style={styles.titleText}>Branch</Text>
              <Text style={styles.subtitleText}>
                {basicDetails.branchofficename || "-"}
              </Text>
            </View>
          </View>
          <View style={styles.child1}>
            <View style={styles.descContainer}>
              <Text style={styles.titleText}>Email</Text>
              <Text style={styles.subtitleText}>
                {basicDetails.emailID || "-"}
              </Text>
            </View>
            <View style={styles.descContainer}>
              <Text style={styles.titleText}>Mobile Number</Text>
              <Text style={styles.subtitleText}>
                {basicDetails.mobileNo || "-"}
              </Text>
            </View>
          </View>
        </View>
      </View>
    </View>
  );
}
