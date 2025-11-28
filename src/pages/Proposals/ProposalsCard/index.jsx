import { View, Text, TouchableOpacity } from "react-native";
import React, { useEffect, useState } from "react";
import { styles } from "./style";
import UPDATESTATUS_ICON from "../../../assets/MyLeads/edit.svg";
import MORE_ICON from "../../../assets/MyLeads/triple_icon.svg";
import SHARE_ICON from "../../../assets/BottomTab/icon_share.svg";
import DOWNLOAD_ICON from "../../../assets/BottomTab/icon_download.svg";
import {
  maskEmail,
  maskPhoneNumber,
} from "../../../components/CommonJS/commonJS";

export default function ProposalsCard({
  ProposalsData,
  handleDownload,
  handleShareOption,
  redirectProposalJourney,
}) {
  const {
    firstName,
    lastName,
    policyType,
    productVarientName,
    proposalNumber,
    proposalStatus,
    mobileNo,
    proposerEmail,
    leadId,
    sumInsured,
    totalPremiumInt,
    policyStartDate,
  } = ProposalsData;

  const formatDate = (dateString) => {
    if (!dateString) return "";
    const date = new Date(dateString);
    return new Intl.DateTimeFormat("en-GB").format(date);
  };

  return (
    <View style={styles.cardContainer}>
      <View>
        <View style={styles.headingContainer}>
          <View style={{ width: "60%" }}>
            <Text style={styles.heading}>
              {firstName} {lastName}
            </Text>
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
            <TouchableOpacity
              style={styles.iconBacground}
              onPress={handleShareOption}
            >
              <SHARE_ICON />
            </TouchableOpacity>
          </View>
        </View>
        <Text style={styles.productText}>{productVarientName || "-"}</Text>
      </View>

      <View style={styles.detailContainer}>
        <View style={styles.childContainer}>
          <View style={styles.child1}>
            <View style={styles.descContainer}>
              <Text style={styles.titleText}>Policy Type</Text>
              <Text style={styles.subtitleText}>{policyType || "-"}</Text>
            </View>
            <View style={styles.descContainer}>
              <Text style={styles.titleText}>Proposal Number</Text>
              <Text style={styles.subtitleText}>{proposalNumber || "-"}</Text>
            </View>
          </View>
          <View style={styles.child1}>
            <View style={styles.descContainer}>
              <Text style={styles.titleText}>Status</Text>
              <Text style={styles.subtitleText}>{proposalStatus || "-"}</Text>
            </View>
            <View style={styles.descContainer}>
              <Text style={styles.titleText}>Contact Info</Text>
              <Text style={styles.subtitleText}>
                {mobileNo ? maskPhoneNumber(mobileNo) : "-"}
              </Text>
              <Text style={styles.subtitleText}>
                {proposerEmail ? maskEmail(proposerEmail) : "-"}
                {/* {proposerEmail} */}
              </Text>
            </View>
          </View>

          <View style={styles.child1}>
            <View style={styles.descContainer}>
              <Text style={styles.titleText}>Created Date</Text>
              <Text style={styles.subtitleText}>
                {policyStartDate ? formatDate(policyStartDate) : "-"}
              </Text>
            </View>
            <View style={styles.descContainer}>
              <Text style={styles.titleText}>Lead ID</Text>
              <Text style={styles.subtitleText}>{leadId || "-"}</Text>
            </View>
          </View>
          <View style={styles.child1}>
            <View style={styles.descContainer}>
              <Text style={styles.titleText}>Sum Insured</Text>
              <Text style={styles.subtitleText}>{sumInsured || "-"}</Text>
            </View>
            <View style={styles.descContainer}>
              <Text style={styles.titleText}>Total Premium</Text>
              <Text style={styles.subtitleText}>{totalPremiumInt || "0"}</Text>
            </View>
          </View>
        </View>
      </View>
    </View>
  );
}
