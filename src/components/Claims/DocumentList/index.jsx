import React, { useEffect } from "react";
import { View, Text, TouchableOpacity, Alert, Platform } from "react-native";
import PDF_ICON from "../../../assets/Claims/pdf.svg";
import PDF_DOWNLOAD_ICON from "../../../assets/Claims/pdfDownload_icon.svg";
import { styles } from "./style";
import { LinearGradient } from "expo-linear-gradient";
import * as FileSystem from "expo-file-system";
import * as Sharing from "expo-sharing";
import Toast from "react-native-toast-message";

const DocumentList = ({ claimDocumentData }) => {
  const handleDownload = async (item) => {
    try {
      const { documentName, base64Document, documentType } = item;

      if (!base64Document) {
        Toast.show({
          type: "error",
          position: "bottom",
          text1: "No document data available for download.",
          visibilityTime: 2000,
          bottomOffset: 80,
        });
        return;
      }

      const fileUri = `${FileSystem.documentDirectory}${documentName}`;

      if (Platform.OS === "android") {
        const permissions =
          await FileSystem.StorageAccessFramework.requestDirectoryPermissionsAsync();

        if (permissions.granted) {
          const directoryUri = permissions.directoryUri;

          await FileSystem.StorageAccessFramework.createFileAsync(
            directoryUri,
            documentName,
            documentType || "application/octet-stream"
          )
            .then(async (uri) => {
              await FileSystem.writeAsStringAsync(uri, base64Document, {
                encoding: FileSystem.EncodingType.Base64,
              });

              Toast.show({
                type: "success",
                position: "bottom",
                text1: "File downloaded successfully.",
                visibilityTime: 2000,
                bottomOffset: 80,
              });

              console.log("File saved to storage:", uri);
            })
            .catch((error) => {
              console.error("Error while saving file:", error);
              throw new Error("Failed to save file to storage.");
            });
        } else {
          console.warn("Permission denied. Sharing file instead.");
          await Sharing.shareAsync(fileUri);
        }
      } else {
        await FileSystem.writeAsStringAsync(fileUri, base64Document, {
          encoding: FileSystem.EncodingType.Base64,
        });

        if (await Sharing.isAvailableAsync()) {
          await Sharing.shareAsync(fileUri);
        } else {
          Alert.alert("Download Complete", `File saved as ${documentName}`);
        }
      }
    } catch (error) {
      console.error("Error during document download:", error);
      Toast.show({
        type: "error",
        position: "bottom",
        text1: "An error occurred while downloading the document.",
        visibilityTime: 2000,
        bottomOffset: 80,
      });
    }
  };

  return (
    <View style={styles.container}>
      {!claimDocumentData || claimDocumentData.length === 0 ? (
        <Text style={styles.noDocumentsText}>
          No documents have been uploaded yet.
        </Text>
      ) : (
        claimDocumentData.map((item, index) => {
          const { documentName } = item;

          return (
            <LinearGradient
              key={index}
              colors={["#FFFFFF", "#FFFFFF", "#F4F4F4", "#FBFBFB"]}
              start={{ x: 1, y: 2 }}
              end={{ x: 1, y: 2 }}
              style={styles.item}
            >
              <PDF_ICON />

              <Text style={styles.text}>{documentName}</Text>

              <TouchableOpacity
                style={styles.downloadBackground}
                onPress={() => handleDownload(item)}
              >
                <PDF_DOWNLOAD_ICON width={18} height={18} />
              </TouchableOpacity>
            </LinearGradient>
          );
        })
      )}
    </View>
  );
};

export default DocumentList;
