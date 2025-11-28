import React, { useState } from "react";
import { View, Alert } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import AsyncStorage from "@react-native-async-storage/async-storage";
import styles from "./style";
import Ticket from "../../components/Ticket";
import Header from "../../components/Header/Header";
import GenericButton from "../../components/ButtonsUIs/GenericButton";
import { moderateScale, scale } from "../../res/scaling-utils";
import { useNavigation } from "@react-navigation/native";
import fetchWithEncryption from "../../services/fetchWithEncryption";
import { apisUrls } from "../../utils/constants";
import AesEncryptionService from "../../services/AesEncryptionService";
import * as WebBrowser from "expo-web-browser";
import { AgentCodeState } from "../../../apollo/GlobalState";
import BulkUploadFile from "./BullkUploadFile";

const UploadLead = () => {
  const navigation = useNavigation();
  const [selectedBulkFile, setSelectedBulkFile] = useState([]);

  const handleBackNavigation = () => {
    navigation.goBack();
  };

  const uploadDocument = async (formData) => {
    const token = await AsyncStorage.getItem("token");

    const headers = {
      Authorization: token ? `Bearer ${token}` : "",
      "Content-Type": "multipart/form-data",
    };

    try {
      const response = await fetchWithEncryption(apisUrls.CREAT_BULK_LEAD, {
        method: "POST",
        body: formData,
        headers,
      });
      // console.log("response ----<><<< ", response);
      return response;
    } catch (error) {
      console.error("Upload error:", error.message);
      Alert.alert("Error", error.message || "An unexpected error occurred.");
      throw error;
    }
  };

  const downloadLead = async (url) => {
    await WebBrowser.openBrowserAsync(url);
  };

  function modifyFileName(fileName) {
    const fileExtension = fileName.split(".").pop();

    let baseName = fileName.replace(`.${fileExtension}`, "");

    baseName = baseName.replace(/[^a-zA-Z0-9]/g, "_");
    baseName = baseName.replace(/^_+|_+$/g, "");

    return `${baseName}.${fileExtension}`;
  }

  const handleUpload = async () => {
    if (selectedBulkFile.length === 0) {
      Alert.alert("Error", "Please select a file to upload.");
      return;
    }

    try {
      const formData = new FormData();
      selectedBulkFile.forEach((file, index) => {
        const fileUri = file?.uri;
        const encodedFileName = modifyFileName(file?.name);

        if (!fileUri) {
          Alert.alert(
            "Error",
            `Invalid file selected at index ${index}. Please try again.`
          );
          return;
        }

        formData.append("FormFile", {
          uri: fileUri,
          type: file?.mimeType,
          name: encodedFileName, // Use the encoded file name
        });
      });

      formData.append("CampaignNumber", "6536575");
      formData.append("CampaignName", "casdasda");
      formData.append("AgentCode", AgentCodeState());
      formData.append("requestid", "8757458");

      const response = await uploadDocument(formData);
      let responseData = response?.data;

      if (typeof responseData === "string") {
        try {
          responseData = AesEncryptionService.decrypt(responseData);
        } catch (decryptError) {
          console.error("Decryption error:", decryptError.message);
          Alert.alert(
            "Error",
            "Failed to decrypt server response. Please try again."
          );
          return;
        }
      }

      if (responseData?.status) {
        Alert.alert(
          "Success",
          "All leads uploaded successfully.",
          [
            {
              text: "OK",
              onPress: () => {
                downloadLead(responseData?.url);
              },
            },
          ],
          { cancelable: false }
        );
        setSelectedBulkFile([]);
      } else {
        Alert.alert(
          "Error",
          responseData?.message || "File upload failed. Please try again."
        );
      }
    } catch (error) {
      console.error("File upload error:", error.message);
      Alert.alert("Error", "An error occurred while uploading the file.");
    }
  };

  // console.log("here is the selectedBulkFile", selectedBulkFile);
  return (
    <SafeAreaView style={styles.safeAreaView}>
      <View style={styles.Outercontainer}>
        <Header title={"Upload Bulk File"} onPress={handleBackNavigation} />
        {/* <ScrollView style={styles.ScrollView}> */}
        <BulkUploadFile
          selectedBulkFile={selectedBulkFile}
          setSelectedBulkFile={setSelectedBulkFile}
        />
        {/* </ScrollView> */}

        <View style={styles.FixedButtonContainer}>
          <GenericButton
            title={"Continue"}
            backgroundColor={
              selectedBulkFile.length !== 0 ? "#c7222a" : "#AFB2C0"
            }
            onPress={handleUpload}
          />
        </View>
      </View>
    </SafeAreaView>
  );
};

export default UploadLead;
