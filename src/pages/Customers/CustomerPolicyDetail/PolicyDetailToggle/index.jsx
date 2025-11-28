import React, { useEffect, useState } from "react";
import { View, Text, TouchableOpacity, ScrollView } from "react-native";
import styles from "./style";
import { scale } from "../../../../res/scaling-utils";
import BasicDetails from "../../../../components/Customers/BasicDetails";
import InsuredDetails from "../../../../components/Customers/InsuredDetails";
import ClaimDetails from "../../../../components/Customers/ClaimDetails";
import ServiceRequest from "../../../../components/Customers/ServiceRequest";

export default function PolicyDetailToggle({
  basicDetails,
  insuredDetails,
  claimDetails,
  serviceRequests,
  isLoading,
}) {
  const [activeTab, setActiveTab] = useState("Basic Details");
  const Tabs = [
    "Basic Details",
    "Insured Details",
    "Claim Details",
    "Service Requests",
  ];

  return (
    <View style={styles.OuterSection}>
      <View style={styles.tabsContainer}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.tabsScrollContainer}
        >
          {Tabs.map((tab, index) => (
            <TouchableOpacity
              key={index}
              style={[
                styles.tab,
                activeTab === tab && styles.activeTab,
                { marginRight: scale(5) },
              ]}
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
        </ScrollView>
      </View>

      <View style={styles.content}>
        {activeTab === "Basic Details" ? (
          <BasicDetails basicDetails={basicDetails} isLoading={isLoading} />
        ) : activeTab === "Insured Details" ? (
          <InsuredDetails insuredDetails={insuredDetails} />
        ) : activeTab === "Claim Details" ? (
          <ClaimDetails claimDetails={claimDetails} />
        ) : (
          <ServiceRequest serviceRequests={serviceRequests} />
        )}
      </View>
    </View>
  );
}
