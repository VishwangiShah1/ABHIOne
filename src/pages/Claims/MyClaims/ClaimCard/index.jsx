import { View, Text, TouchableOpacity, Alert, Platform } from "react-native";
import React, { useEffect, useState } from "react";
import { styles } from "./style";
import RENEW_ICON from "../../../../assets/BottomTab/icon_renew.svg";
import DOWNLOAD_ICON from "../../../../assets/BottomTab/icon_download.svg";
import { useNavigation } from "@react-navigation/native";

import XLSX from "xlsx";
import * as FileSystem from "expo-file-system";
import * as Sharing from "expo-sharing";
import { Buffer } from "buffer";
import Toast from "react-native-toast-message";

export default function ClaimCard({ claimData }) {
  const navigation = useNavigation();

  const {
    id,
    claimNumber,
    policyNumber,
    productName,
    coverName,
    memberId,
    memberName,
    memberRelation,
    proposerName,
    requestType,
    claimStatus,
    reportedDateTime,
    hospitalName,
    claimType,
    mobileNumber,
    email,
    dateOfDischarge,
  } = claimData;

  const formatDate = (dateString) => {
    if (!dateString) return "-";
    const date = new Date(dateString);
    return date.toLocaleDateString("en-GB").replace(/\//g, "-");
  };

  const handleDetailView = async () => {
    navigation.navigate("ViewClaims", {
      claimNumber: claimNumber,
      policyNumber: policyNumber,
      id: id,
    });
  };

  const handleDownload = async () => {
    try {
      const data = [
        {
          "Claim ID": id,
          "Claim Number": claimNumber,
          "Policy Number": policyNumber,
          "Product Name": productName,
          "Cover Name": coverName,
          "Member ID": memberId,
          "Member Name": memberName,
          "Member Relation": memberRelation,
          "Proposer Name": proposerName,
          "Request Type": requestType,
          "Claim Status": claimStatus,
          "Reported Date": formatDate(reportedDateTime),
          "Hospital Name": hospitalName,
          "Claim Type": claimType,
          "Mobile Number": mobileNumber,
          Email: email,
          "Date of Discharge": formatDate(dateOfDischarge),
        },
      ];

      const worksheet = XLSX.utils.json_to_sheet(data);
      const workbook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(workbook, worksheet, "Claim Details");

      const excelBuffer = XLSX.write(workbook, {
        type: "array",
        bookType: "xlsx",
      });

      const base64Data = Buffer.from(excelBuffer).toString("base64");
      const fileName = `Claim_${claimNumber}.xlsx`;

      if (Platform.OS === "android") {
        const permissions =
          await FileSystem.StorageAccessFramework.requestDirectoryPermissionsAsync();

        if (permissions.granted) {
          const directoryUri = permissions.directoryUri;
          try {
            const fileUri =
              await FileSystem.StorageAccessFramework.createFileAsync(
                directoryUri,
                fileName,
                "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
              );

            await FileSystem.writeAsStringAsync(fileUri, base64Data, {
              encoding: FileSystem.EncodingType.Base64,
            });

            console.log("File saved to storage:", fileUri);

            Toast.show({
              type: "success",
              position: "bottom",
              text1: "File saved successfully!",
              text2: `Saved at ${fileUri}`,
              visibilityTime: 3000,
              bottomOffset: 120,
              swipeable: false,
            });
          } catch (error) {
            console.error("Error while saving file:", error);
            Alert.alert("Error", "Failed to save file.");
          }
        } else {
          console.warn("Permission denied. Sharing file instead.");
          await Sharing.shareAsync(fileUri);
        }
      } else {
        const fileUri =
          FileSystem.documentDirectory + `Claim_${claimNumber}.xlsx`;

        await FileSystem.writeAsStringAsync(fileUri, base64Data, {
          encoding: FileSystem.EncodingType.Base64,
        });

        await Sharing.shareAsync(fileUri);
      }
    } catch (error) {
      console.error("Error downloading Excel:", error);
      Alert.alert("Error", "Failed to download the file.");
    }
  };

  return (
    <View style={styles.cardContainer}>
      <View style={styles.titleAndIconContainer}>
        <View style={styles.textContainer}>
          <Text style={styles.nameText}>{claimNumber || "N/A"}</Text>
          <Text style={styles.numberText}>{memberId || "N/A"}</Text>
        </View>
        <View style={styles.rowContainer}>
          <TouchableOpacity onPress={handleDetailView}>
            <View style={styles.icons}>
              <RENEW_ICON />
            </View>
          </TouchableOpacity>
          <TouchableOpacity onPress={handleDownload}>
            <View style={styles.icons}>
              <DOWNLOAD_ICON />
            </View>
          </TouchableOpacity>
        </View>
      </View>
      <View style={styles.detailContainer}>
        <View style={styles.childContainer}>
          <View style={styles.child1}>
            <View style={styles.descContainer}>
              <Text style={styles.titleText}>Policy No.</Text>
              <Text style={styles.subtitleText}>{policyNumber || "-"}</Text>
            </View>
            <View style={styles.descContainer}>
              <Text style={styles.titleText}>Product Name</Text>
              <Text style={styles.subtitleText}>{productName || "-"}</Text>
            </View>
          </View>
          <View style={styles.child1}>
            <View style={styles.descContainer}>
              <Text style={styles.titleText}>Contact Info</Text>
              <Text style={styles.subtitleText}>{mobileNumber || "-"}</Text>
              <Text style={styles.subtitleText}>{email || "-"}</Text>
            </View>
            <View style={styles.descContainer}>
              <Text style={styles.titleText}>Raised By</Text>
              <Text style={styles.subtitleText}>{"Agent"}</Text>
            </View>
          </View>
          <View style={styles.child1}>
            <View style={styles.descContainer}>
              <Text style={styles.titleText}>Member Info</Text>
              <Text style={styles.subtitleText}>{memberName || "-"}</Text>
            </View>
            <View style={styles.descContainer}>
              <Text style={styles.titleText}>Claim Type</Text>
              <Text style={styles.subtitleText}>{claimType || "-"}</Text>
            </View>
          </View>
          <View style={styles.child1}>
            <View style={styles.descContainer}>
              <Text style={styles.titleText}>Raised Date</Text>
              <Text style={styles.subtitleText}>
                {reportedDateTime ? formatDate(reportedDateTime) : "-"}
              </Text>
            </View>
            <View style={styles.descContainer}>
              <Text style={styles.titleText}>Status</Text>
              <Text style={styles.subtitleText}>{claimStatus || "-"}</Text>
            </View>
          </View>
        </View>
      </View>
    </View>
  );
}
