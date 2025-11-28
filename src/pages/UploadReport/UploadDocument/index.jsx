import React, { useState } from "react";
import { View, Text, TouchableOpacity, Alert, Platform } from "react-native";
import * as DocumentPicker from "expo-document-picker";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import * as FileSystem from "expo-file-system";
import * as Sharing from "expo-sharing";
import XLSX from "xlsx";
import styles from "./style";
import data from "./data.json";

const UploadDocument = ({
  selectedDocument,
  setSelectedDocument,
  selectedOption,
}) => {
  const handleDownloadExcel = async () => {
    try {
      let fileName = "";
      let workbook = XLSX.utils.book_new();
      const fileType =
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";

      if (selectedOption === "performance") {
        fileName = "Final_Sheet_Performance_View.xlsx";

        const annualClubSheet = XLSX.utils.json_to_sheet(data.annualClubData);
        XLSX.utils.book_append_sheet(workbook, annualClubSheet, "Annual Club");

        const performanceSheet = XLSX.utils.json_to_sheet(data.performanceData);
        XLSX.utils.book_append_sheet(
          workbook,
          performanceSheet,
          "Campaign Performance"
        );
      } else {
        fileName = "Detailed_View.xlsx";

        const detailsSheet = XLSX.utils.json_to_sheet(data.detailsData);
        XLSX.utils.book_append_sheet(workbook, detailsSheet, "Detailed View");
      }

      const workbookOutput = XLSX.write(workbook, {
        type: "base64",
        bookType: "xlsx",
      });

      const fileUri = `${FileSystem.documentDirectory}${fileName}`;

      if (Platform.OS === "android") {
        const permissions =
          await FileSystem.StorageAccessFramework.requestDirectoryPermissionsAsync();
        if (permissions.granted) {
          const directoryUri = permissions.directoryUri;

          await FileSystem.StorageAccessFramework.createFileAsync(
            directoryUri,
            fileName,
            fileType
          )
            .then(async (uri) => {
              await FileSystem.writeAsStringAsync(uri, workbookOutput, {
                encoding: FileSystem.EncodingType.Base64,
              });
              alert("File downloaded successfully.");
            })
            .catch((error) => {
              console.error("Error while saving file:", error);
              throw new Error("Failed to save file to storage.");
            });
        } else {
          console.warn("Permission denied. Sharing file instead.");
          // await Sharing.shareAsync(fileUri);
        }
      } else {
        await FileSystem.writeAsStringAsync(fileUri, workbookOutput, {
          encoding: FileSystem.EncodingType.Base64,
        });

        if (await Sharing.isAvailableAsync()) {
          await Sharing.shareAsync(fileUri);
        } else {
          alert("Sharing is not available on this device.");
        }
      }
    } catch (error) {
      console.error("Error generating Excel file:", error);
      alert("An error occurred while generating the Excel file.");
    }
  };

  const handleDocumentUpload = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: [
          "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
          "application/vnd.ms-excel",
          "text/csv",
        ],
      });

      if (result.type === "cancel") return;

      const file = result.assets[0];
      const { size: fileSize, name: fileName, mimeType } = file;
      const allowedExtensions = ["xlsx", "xls", "csv"];
      const allowedMimeTypes = [
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        "application/vnd.ms-excel",
        "text/csv",
      ];

      const fileExtension = fileName.split(".").pop().toLowerCase();
      if (
        !allowedExtensions.includes(fileExtension) ||
        !allowedMimeTypes.includes(mimeType)
      ) {
        Alert.alert(
          "Invalid File Type",
          `Allowed extensions: ${allowedExtensions.join(", ")}`
        );
        return;
      }

      const maxSize = 5 * 1024 * 1024;
      if (fileSize > maxSize) {
        Alert.alert(
          "File Size Limit Exceeded",
          "Please select a file up to 5 MB."
        );
        return;
      }

      setSelectedDocument(file);
    } catch (err) {
      console.error("Error picking document", err);
    }
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.demoDownload}
        onPress={handleDownloadExcel}
      >
        <Text style={styles.demoDownloadText}>
          Download sample template file
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.uploadContainer}
        onPress={handleDocumentUpload}
        activeOpacity={0.8}
      >
        <View style={styles.uploadContent}>
          <Text style={styles.uploadTitle}>Upload Documents</Text>
          <Text style={styles.uploadSubtitle}>xlsx, xls, csv Files</Text>
          <Text>{selectedDocument ? selectedDocument.name : null}</Text>
        </View>
        <View style={styles.uploadButtonWrapper}>
          <TouchableOpacity
            style={styles.uploadButton}
            onPress={handleDocumentUpload}
          >
            <MaterialIcons name="file-upload" size={24} color="#FFFFFF" />
          </TouchableOpacity>
          <Text style={styles.uploadButtonText}>Upload</Text>
        </View>
      </TouchableOpacity>
    </View>
  );
};

export default UploadDocument;
