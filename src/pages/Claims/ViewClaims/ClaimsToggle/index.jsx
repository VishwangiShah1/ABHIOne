import React, { useEffect, useState } from "react";
import { View, Text, TouchableOpacity } from "react-native";
import styles from "./style";
import ClaimsInfo from "../ClaimsInfo";
import TrackerComponent from "../TrackerComponent";
import Documents from "../Documens";

export default function ClaimsToggle({
  claimDetailData,
  claimHistoryData,
  claimDocumentData,
  claimNumber,
  setClaimDocument,
  trackerData,
  claimStatus,
}) {
  const [activeTab, setActiveTab] = useState("Claims Info");
  const Tabs = ["Claims Info", "Documents", "Tracker"];

  const requestType = claimDetailData?.requestType;
  const policyNumber = claimDetailData?.policyNumber;

  return (
    <View style={styles.OuterSection}>
      <View style={styles.tabsContainer}>
        {Tabs.map((tab, index) => (
          <TouchableOpacity
            key={index}
            style={[styles.tab, activeTab === tab && styles.activeTab]}
            onPress={() => setActiveTab(tab)}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === tab && styles.activeTabText,
              ]}
            >
              {tab}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.content}>
        {activeTab === "Claims Info" ? (
          <ClaimsInfo claimDetailData={claimDetailData} />
        ) : activeTab === "Documents" ? (
          <Documents
            claimDocumentData={claimDocumentData}
            claimDetailData={claimDetailData}
            claimNumber={claimNumber}
            policyNumber={policyNumber}
            setClaimDocument={setClaimDocument}
          />
        ) : (
          <TrackerComponent
            claimHistoryData={claimHistoryData}
            trackerData={trackerData}
            claimStatus={claimStatus}
          />
        )}
      </View>
    </View>
  );
}
