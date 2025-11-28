import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Alert,
  ScrollView,
  Platform,
} from "react-native";
import * as DocumentPicker from "expo-document-picker";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import * as FileSystem from "expo-file-system";
import * as Sharing from "expo-sharing";
import styles from "./styles";
import XLSX from "xlsx";

const BulkUploadFile = ({ selectedBulkFile, setSelectedBulkFile }) => {
  // Function to handle downloading sample Excel template
  const handleDownloadExcel = async () => {
    try {
      const data = [
        {
          Reference_Id: "20221020366",
          First_Name: "test",
          Last_Name: "upload",
          Mobile_Number: "9876543219",
          Campaign_No: "20221020366",
          Email: "test@upload.com",
          Lead_Assignee: "5100003",
          Campaign_Name: "Self5100003",
          Bank_Partner: "testBank",
          State: "KERALA",
          DOB: "01/05/2001",
          Family_Construct: null,
          Policy_Type: "Multi Individual",
          Exisiting_Product: "Activ Health",
          CurrentSI: "500000",
          Recommendation1: "Activ One Max",
          Reco1SumAssured: "1000000",
          IMD_Code: "5100003",
          Policy_No: null,
          IMD_Name: "Direct",
          Source: "testsource",
          Sub_Source: "tessubsurce",
        },
      ];

      const worksheet = XLSX.utils.json_to_sheet(data);
      const workbook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(workbook, worksheet, "Sheet1");
      const workbookOutput = XLSX.write(workbook, {
        type: "base64",
        bookType: "xlsx",
      });
      const fileUri = `${FileSystem.documentDirectory}sample_upload.xlsx`;

      if (Platform.OS === "android") {
        const permissions =
          await FileSystem.StorageAccessFramework.requestDirectoryPermissionsAsync();
        if (permissions.granted) {
          const directoryUri = permissions.directoryUri;

          try {
            const fileUri =
              await FileSystem.StorageAccessFramework.createFileAsync(
                directoryUri,
                "sample_upload.xlsx",
                "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
              );

            await FileSystem.writeAsStringAsync(fileUri, workbookOutput, {
              encoding: FileSystem.EncodingType.Base64,
            });
            alert("File downloaded successfully.");
          } catch (error) {
            console.error("Error while saving file:", error);
            alert("Failed to save file to storage.");
          }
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

  // Document upload handler
  const handleDocumentUpload = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({ type: "*/*" });

      if (result.type === "cancel") return;

      const file = result.assets[0];
      const { size: fileSize, name: fileName } = file;
      const allowedExtensions = ["xlsx", "xls", "csv"];

      // Validate file extension
      const fileExtension = fileName.split(".").pop().toLowerCase();
      //   console.log("fileExtension is here ..>", fileExtension);
      if (!allowedExtensions.includes(fileExtension)) {
        Alert.alert(
          "Invalid File Type",
          `Please select a file with the following extensions: ${allowedExtensions.join(
            ", "
          )}`
        );
        return;
      }

      // Check for duplicate files
      if (
        selectedBulkFile.some((existingFile) => existingFile.name === fileName)
      ) {
        Alert.alert("Duplicate File", "This file has already been uploaded.");
        return;
      }

      // Validate file size (max 3MB)
      const maxSize = 3 * 1024 * 1024;
      if (fileSize > maxSize) {
        Alert.alert(
          "File Size Limit Exceeded",
          "Please select a file up to 3 MB."
        );
        return;
      }

      // Add file to state
      setSelectedBulkFile((prevFiles) => [...prevFiles, file]);
    } catch (err) {
      console.error("Error picking document", err);
    }
  };

  // Remove file handler
  const handleRemoveFile = (index) => {
    setSelectedBulkFile((prevFiles) => prevFiles.filter((_, i) => i !== index));
  };

  return (
    <View style={styles.container}>
      {/* Download sample file button */}
      <TouchableOpacity onPress={handleDownloadExcel}>
        <Text style={styles.downloadSample}>
          Click to download sample template file.
        </Text>
      </TouchableOpacity>

      {/* Document Upload Section */}
      <TouchableOpacity
        style={styles.uploadContainer}
        onPress={handleDocumentUpload}
        activeOpacity={0.8}
      >
        <View style={styles.uploadContent}>
          <Text style={styles.uploadTitle}>Upload Documents</Text>
          <Text style={styles.uploadSubtitle}>.xlsx/.xls/.csv Files</Text>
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

      {/* Uploaded Files Section */}
      <View style={{ paddingVertical: 20 }}>
        <Text>Uploads</Text>
      </View>

      {selectedBulkFile.length > 0 && (
        <ScrollView>
          {selectedBulkFile.map((file, index) => (
            <View style={styles.fileCardContainer} key={index}>
              <View style={styles.iconWrapper}>
                <MaterialCommunityIcons
                  name="file-pdf-box"
                  size={24}
                  color="#979CAE"
                />
              </View>
              <View style={styles.fileCardContent}>
                <Text style={styles.fileName}>{file.name}</Text>
                <Text style={styles.textType}>File Type</Text>
              </View>
              <Text style={styles.fileSize}>{file.size}</Text>
              <TouchableOpacity onPress={() => handleRemoveFile(index)}>
                <MaterialIcons name="delete" size={24} color="#c7222a" />
              </TouchableOpacity>
            </View>
          ))}
        </ScrollView>
      )}
    </View>
  );
};

export default BulkUploadFile;
