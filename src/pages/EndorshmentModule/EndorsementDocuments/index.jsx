import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Alert,
  StatusBar,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import styles from "./style";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import * as DocumentPicker from "expo-document-picker";
import Header from "../../../components/Header/Header";
import { apisUrls, method } from "../../../utils/constants";
import fetchWithEncryption from "../../../services/fetchWithEncryption";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import FormProgressHeader from "../../../components/LeadsForm/FormProgressHeader";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { moderateScale, verticalScale } from "../../../res/scaling-utils";
import { useRoute } from "@react-navigation/native";
import GenericButton from "../../../components/ButtonsUIs/GenericButton";
import { AgentCodeState } from "../../../../apollo/GlobalState";
import CommonSuccessModal from "../../../components/Modal/CommonSuccessModal";
import { EndorsementConstants } from "../../../utils/stringConstants";
import Loader from "../../../components/Loader";
import Toast from "react-native-toast-message";
import AsyncStorage from "@react-native-async-storage/async-storage";
import AesEncryptionService from "../../../services/AesEncryptionService";

const EndorsementDocuments = () => {
  const [terms, setTerms] = useState(false);
  const [endorsementRequest, setEndorsementRequest] = useState(null);
  const [selectedFile, setSelectedFile] = useState(null);
  const navigation = useNavigation();
  const route = useRoute();
  const { endorsementRequest: RequestPayload } = route.params || {};
  const { policyDetails: policyDetailsResponse } = route.params || {};
  const [caseId, setCaseId] = useState(null);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [isSubmitRequestLoading, setSubmitRequestLoading] = useState(false);
  const [loadMssg, setLoadMssg] = useState("Loading...");
  const handleBackNavigation = () => {
    navigation.goBack();
  };

  useEffect(() => {
    const getEndorsementRequest = async () => {
      try {
        setEndorsementRequest(RequestPayload);
        // console.log("policydetails", policyDetailsResponse);
      } catch (error) {
        console.error("Error retrieving endorsement request:", error);
      }
    };
    getEndorsementRequest();
  }, []);

  const handleSubmit = () => {
    submitEndorsementRequest();
  };

  const submitEndorsementRequest = async () => {
    try {
      setSubmitRequestLoading(true);
      setLoadMssg("Submitting Request...");

      let response = await fetchWithEncryption(apisUrls.CREATE_ENDORSEMENT, {
        method: method.POST,
        body: JSON.stringify(endorsementRequest),
      });

      if (typeof response === "string") {
        response = JSON.parse(response);
      }

      if (response) {
        const caseIdFromResponse = response?.data?.response?.caseId;
        setCaseId(caseIdFromResponse);

        const DocUploadSuccess = await uploadDocument({
          caseId: caseIdFromResponse,
          selectedFile,
          policyDetailsResponse,
        });

        if (DocUploadSuccess) {
          setShowSuccessModal(true);
          return true;
        } else {
          Alert.alert("Error", "Document upload failed. Please try again.");
          return null;
        }
      } else {
        Alert.alert(
          "Error",
          response?.message || "Failed to submit endorsement."
        );
        return null;
      }
    } catch (error) {
      console.error("API Error:", error.message);
      Alert.alert("Error", error.message);
      return null;
    } finally {
      setSubmitRequestLoading(false);
    }
  };

  const uploadDocument = async ({
    selectedFile,
    caseId,
    policyDetailsResponse,
  }) => {
    try {
      const token = await AsyncStorage.getItem("token");

      const formData = new FormData();
      formData.append("Files", {
        uri: selectedFile.uri,
        type: selectedFile.mimeType,
        name: selectedFile.name,
      });
      formData.append("CaseId", caseId);
      formData.append(
        "ReferenceId",
        policyDetailsResponse?.data?.policyDetails?.qouteId
      );
      formData.append("agentCode", AgentCodeState());

      const response = await fetch(apisUrls.FILE_UPLOAD_OMNI_DOCS, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
        body: formData,
      });

      if (!response.ok) {
        throw new Error(
          `Server responded with status: ${response.status} (${response.statusText})`
        );
      }
      // console.log("Response-------------------------->:", response);
      const responseData = await response.json();
      const decryptedData = AesEncryptionService.decrypt(responseData?.data);

      const status = decryptedData?.data?.uploadResponse[0]?.status;

      if (status === "SUCCESS") {
        console.log("Document uploaded successfully.");
        return true;
      } else {
        console.warn("Upload failed with status:", status);
        Alert.alert("Error", "File upload failed. Please try again.");
        return false;
      }
    } catch (error) {
      console.error("Upload error:", error.message);
      Alert.alert("Error", "Something went wrong during file upload.");
      return false;
    }
  };

  const UploadDocuments = () => {
    const handleDocumentUpload = async () => {
      try {
        const result = await DocumentPicker.getDocumentAsync({
          type: "*/*",
        });

        if (result.type === "cancel") {
          console.log("User cancelled the document picker");
          return;
        }

        const file = result.assets[0];
        const fileSize = file.size;
        const fileType = file.mimeType;

        if (fileSize === undefined) {
          Toast.show({
            position: "bottom",
            type: "error",
            text1: "Unable to determine the file size. Please try again.",
            visibilityTime: 3000,
            bottomOffset: 120,
            swipeable: false,
          });

          return;
        }

        const maxSize = 10 * 1024 * 1024;
        const allowedTypes = [
          "image/jpeg",
          "image/jpg",
          "image/png",
          "application/pdf",
        ];

        if (!allowedTypes.includes(fileType)) {
          Toast.show({
            position: "bottom",
            type: "error",
            text1: "Please select a JPG, JPEG, PNG, or PDF file.",
            text2: "Invalid File Type",
            visibilityTime: 3000,
            bottomOffset: 120,
            swipeable: false,
          });

          return;
        }

        if (fileSize > maxSize) {
          Toast.show({
            position: "bottom",
            type: "error",
            text1: "Please select a file up to 10 MB.",
            text2: `Selected file size: ${fileSize} bytes (Limit: 10MB)`,
            visibilityTime: 3000,
            bottomOffset: 120,
            swipeable: false,
          });
          return;
        }

        setSelectedFile(file);
        console.log("Selected File", file);
      } catch (err) {
        console.log("Error picking document", err);
      }
    };

    return (
      <TouchableOpacity onPress={handleDocumentUpload}>
        <View style={styles.uploadContainer}>
          <View style={styles.uploadContent}>
            <Text style={styles.uploadTitle}>Upload Documents</Text>
            <Text style={styles.uploadSubtitle}>
              JPG/JPEG/PNG/PDF Files(upto 10MB)
            </Text>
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
        </View>
      </TouchableOpacity>
    );
  };

  const handleRemoveFile = () => {
    setSelectedFile(null);
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <View style={{ backgroundColor: "#fff", flex: 1 }}>
        <SafeAreaView style={styles.safeAreaView}>
          <Header
            title={"New endorsement request"}
            onPress={handleBackNavigation}
          />
          <StatusBar barStyle={"dark-content"} />
          <View style={{ gap: moderateScale(16), flex: 1 }}>
            <FormProgressHeader
              currentBarHeader={"Endorsement details"}
              currentBar={1}
              totalBars={2}
            />
            <ScrollView
              showsVerticalScrollIndicator={false}
              contentContainerStyle={{
                gap: moderateScale(20),
                paddingBottom: verticalScale(20),
              }}
            >
              <View style={styles.container}>
                {selectedFile?.name ? (
                  <View style={styles.fileCardContainer}>
                    <View style={styles.iconWrapper}>
                      <MaterialCommunityIcons
                        name="file-pdf-box"
                        size={24}
                        color="#979CAE"
                      />
                    </View>
                    <View style={styles.fileCardContent}>
                      <Text style={styles.fileName}>{selectedFile.name}</Text>
                      <Text style={styles.textType}>{"File Type"}</Text>
                    </View>
                    <Text style={styles.fileSize}>{selectedFile.size}</Text>
                    <TouchableOpacity onPress={handleRemoveFile}>
                      <MaterialIcons name="delete" size={24} color="#E74C3C" />
                    </TouchableOpacity>
                  </View>
                ) : (
                  <UploadDocuments />
                )}
              </View>
            </ScrollView>

            {isSubmitRequestLoading && (
              <View
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  right: 0,
                  bottom: 0,
                  backgroundColor: "rgba(255, 255, 255, 0.8)",
                  justifyContent: "center",
                  alignItems: "center",
                  zIndex: 10,
                }}
              >
                <Loader loading={true} text={loadMssg} />
              </View>
            )}
            <View style={styles.fixedButtonsContainer}>
              <View style={styles.termsRow}>
                <TouchableOpacity
                  style={[styles.checkbox, terms && styles.checkedCheckbox]}
                  onPress={() => setTerms(!terms)}
                >
                  {terms && (
                    <MaterialIcons name="check" size={15} color="white" />
                  )}
                </TouchableOpacity>
                <Text style={styles.termsText}>
                  {EndorsementConstants.ConsentTxt}
                </Text>
              </View>
              <GenericButton
                disabled={!terms || !selectedFile}
                disabledBackgroundColor="#AFB3C0"
                title={"Submit"}
                onPress={handleSubmit}
              />
            </View>
          </View>
          <CommonSuccessModal
            openModal={showSuccessModal}
            setOpenModal={setShowSuccessModal}
            isGoBackButton={true}
            caseId={caseId}
            navigateToBack={true}
            bgColorTrasparent={true}
          />
        </SafeAreaView>
      </View>
    </KeyboardAvoidingView>
  );
};

export default EndorsementDocuments;
