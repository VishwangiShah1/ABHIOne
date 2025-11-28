import { View, Text, TouchableOpacity } from "react-native";
import React from "react";
import { styles } from "./style"; // Assuming styles are defined here
import UPDATESTATUS_ICON from "../../../../assets/MyLeads/edit.svg";
import DOWNLOAD_ICON from "../../../../assets/BottomTab/icon_download.svg";

export default function QuotesCard({
  QuotesData,
  handleDownload,
  redirectProposalJourney,
}) {
  const {
    proposerName,
    productName,
    proposalNum,
    mobileNumber,
    createdOn,
    quoteNumber,
    selectedPremiumAmount,
  } = QuotesData;

  return (
    <View style={styles.cardContainer}>
      <View>
        <View style={styles.headingContainer}>
          <View style={{ width: "60%" }}>
            <Text style={styles.heading}>{proposerName || "-"}</Text>
          </View>
          <View style={styles.iconContainer}>
            <TouchableOpacity
              style={styles.iconBacground}
              onPress={redirectProposalJourney}
            >
              <UPDATESTATUS_ICON />
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.iconBacground}
              onPress={handleDownload}
            >
              <DOWNLOAD_ICON />
            </TouchableOpacity>
          </View>
        </View>
        <Text style={styles.productText}>{productName || "-"}</Text>
      </View>

      <View style={styles.detailContainer}>
        <View style={styles.childContainer}>
          <View style={styles.child1}>
            <View style={styles.descContainer}>
              <Text style={styles.titleText}>Proposal Number</Text>
              <Text style={styles.subtitleText}>{proposalNum || "-"}</Text>
            </View>

            <View style={styles.descContainer}>
              <Text style={styles.titleText}>Mobile Number</Text>
              <Text style={styles.subtitleText}>
                {mobileNumber ? maskPhoneNumber(mobileNumber) : "-"}
              </Text>
            </View>
          </View>

          <View style={styles.child1}>
            <View style={styles.descContainer}>
              <Text style={styles.titleText}>Created Date</Text>
              <Text style={styles.subtitleText}>
                {createdOn ? formatDate(createdOn) : "-"}
              </Text>
            </View>
            <View style={styles.descContainer}>
              <Text style={styles.titleText}>Quote ID</Text>
              <Text style={styles.subtitleText}>{quoteNumber || "-"}</Text>
            </View>
          </View>

          <View style={styles.child1}>
            <View style={styles.descContainer}>
              <Text style={styles.titleText}>Premium </Text>
              <Text style={styles.subtitleText}>
                {selectedPremiumAmount || "0"}
              </Text>
            </View>
          </View>
        </View>
      </View>
    </View>
  );
}

const maskPhoneNumber = (phone) => {
  return phone ? phone.replace(/(\d{3})(\d{3})(\d{4})/, "$1-$2-$3") : "-";
};

const formatDate = (date) => {
  const formattedDate = new Date(date);
  return `${formattedDate.getDate()}/${
    formattedDate.getMonth() + 1
  }/${formattedDate.getFullYear()}`;
};
