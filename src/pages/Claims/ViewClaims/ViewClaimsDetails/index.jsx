import { View, Text, TouchableOpacity } from "react-native";
import React from "react";
import { styles } from "./style";
import RECTANGLE_ICON from "../../../../assets/Claims/Rectangle_icon.svg";
import WARNING_ICON from "../../../../assets/Claims/warning_icon.svg";
import { scale, verticalScale } from "../../../../res/scaling-utils";

export default function ViewClaimsDetails({ claimDetailData }) {
  return (
    <View style={styles.outerContainer}>
      <View style={styles.innerContainer}>
        <View style={{ gap: 8 }}>
          <Text style={styles.headerText}>
            {claimDetailData?.claimType || "-"}
          </Text>
          <View style={styles.nameAndPolicyContainer}>
            <Text style={styles.memberName}>
              {claimDetailData?.memberName || "-"}
            </Text>
            <Text style={styles.policyNumber}>
              {claimDetailData?.policyNumber || "-"}
            </Text>
          </View>
          <Text style={styles.productName}>
            {claimDetailData?.productName || "-"}
          </Text>

          <View
            style={[
              styles.statusBadge,
              {
                backgroundColor:
                  claimDetailData?.claimStatus === "Pending" ||
                  claimDetailData?.claimStatus === "Under deficiency"
                    ? "rgba(211, 69, 40, 0.14)"
                    : "rgba(31, 135, 76, 0.14)",
              },
            ]}
          >
            <Text
              style={[
                styles.statusText,
                {
                  color:
                    claimDetailData?.claimStatus === "Pending" ||
                    claimDetailData?.claimStatus === "Under deficiency"
                      ? "rgba(211, 69, 40, 1)"
                      : "rgba(31, 135, 76, 1)",
                },
              ]}
            >
              {claimDetailData?.claimStatus}
            </Text>
          </View>
        </View>
        <View style={styles.iconContainer}>
          <RECTANGLE_ICON height={verticalScale(100)} width={scale(100)} />
        </View>
      </View>

      <View style={styles.row}>
        <View style={styles.amountContainer}>
          <Text style={styles.titleText}>Claim Amount</Text>
          <Text style={styles.amountText}>
            {claimDetailData?.claimedAmount &&
            claimDetailData.claimedAmount >= 1
              ? `₹${claimDetailData.claimedAmount}`
              : "-"}
          </Text>
        </View>
        <View style={styles.amountContainer}>
          <Text style={styles.titleText}>Approved Amount</Text>
          <Text style={styles.amountText}>
            {claimDetailData?.approvedAmount &&
            claimDetailData.approvedAmount >= 1
              ? `₹${claimDetailData.approvedAmount}`
              : "-"}
          </Text>
        </View>
      </View>
      {claimDetailData?.claimStatus === "Under deficiency" && (
        <View style={styles.deficiencyContainer}>
          <View style={styles.warningIconContainer}>
            <WARNING_ICON />
            <Text style={styles.warningText}>Under Deficiency</Text>
          </View>
          <Text style={styles.descriptionText}>
            Kindly provide Aadhaar card and doctor’s prescription
          </Text>
          <TouchableOpacity style={styles.uploadButton}>
            <Text style={styles.uploadButtonText}>Upload Documents</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}
