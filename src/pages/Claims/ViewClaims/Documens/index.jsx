import { View, Text, Alert, TouchableOpacity } from "react-native";
import React, { useEffect, useState } from "react";
import { styles } from "./style";
import UploadFileInstruction from "../../../../components/Claims/DocumentSection";
import DocumentList from "../../../../components/Claims/DocumentList";
import DocumentUploadSection from "../../../../components/Claims/DocumentUploadSection";

import * as DocumentPicker from "expo-document-picker";
import {
  deleteClaimDocument,
  getClaimDocument,
  saveUploadFileDetails,
  UpddateClaimDocument,
} from "../../apis";
import { AgentCodeState } from "../../../../../apollo/GlobalState";
import Loader from "../../../../components/Loader";

export default function Documents({
  claimDocumentData,
  claimDetailData,
  claimNumber,
  setClaimDocument,
}) {
  const [selectedFile, setSelectedFile] = useState([]);
  const [loading, setLoading] = useState(false);

  const claimType = claimDetailData?.claimType;
  const policyNumber = claimDetailData?.policyNumber;

  const fetchClaimDocument = async () => {
    const claimPayload = {
      documentId: "",
      claimNumber: claimNumber,
      policyNumber: policyNumber,
    };
    setLoading(true);
    try {
      const data = await getClaimDocument(claimPayload);
      setClaimDocument(data || []);
    } catch (error) {
      console.error("Error fetching claim documents:", error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDocumentUpload = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({ type: "*/*" });

      if (result.type === "cancel") return;

      const file = result.assets[0];
      let { size: fileSize, name: fileName, mimeType, uri } = file;

      // Modify file name to remove special characters
      fileName = modifyFileName(fileName);

      const fileExtension = fileName.split(".").pop().toLowerCase();
      const allowedExtensions = ["jpg", "jpeg", "bmp", "png", "pdf", "img"];

      if (!allowedExtensions.includes(fileExtension)) {
        Alert.alert(
          "Invalid File Type",
          `Allowed: ${allowedExtensions.join(", ")}`
        );
        return;
      }

      if (
        selectedFile.some((existingFile) => existingFile.fileName === fileName)
      ) {
        Alert.alert("Duplicate File", "This file is already uploaded.");
        return;
      }

      const maxSize = 10 * 1024 * 1024;
      if (fileSize > maxSize) {
        Alert.alert("File Too Large", "Max size is 10MB.");
        return;
      }

      const documentId = Math.random().toString(36).substring(2, 15);

      const newFile = {
        fileName,
        mimeType: mimeType || "application/octet-stream",
        uri,
        fileSize,
        documentId,
        status: "Uploading...",
      };

      setSelectedFile((prevFiles) => [...prevFiles, newFile]);

      const createPayload = (files, policyNumber) => {
        const formData = new FormData();

        files.forEach((file, index) => {
          formData.append(
            `fileDetails[${index}].policyNumber`,
            policyNumber || "DEFAULT_POLICY"
          );
          formData.append(`fileDetails[${index}].labelName`, "Document Label");
          formData.append(
            `fileDetails[${index}].documentName`,
            file.fileName || "UnknownFile"
          );
          formData.append(
            `fileDetails[${index}].documentType`,
            file.mimeType || "application/octet-stream"
          );
          formData.append(`fileDetails[${index}].createdBy`, "User");
          formData.append(`fileDetails[${index}].claimNumber`, "CLAIM_123");
          formData.append(`fileDetails[${index}].memberId`, "MEMBER_001");
          formData.append(`fileDetails[${index}].documentId`, file.documentId);

          // Ensure correct file format
          formData.append(`fileDetails[${index}].file`, {
            uri: file.uri,
            type: file.mimeType || "application/octet-stream",
            name: file.fileName || "upload_file",
          });
        });

        return formData;
      };

      const payload = createPayload([newFile], policyNumber);

      const response = await saveUploadFileDetails(payload);

      if (response && response.isSuccess) {
        setSelectedFile((prevFiles) =>
          prevFiles.map((file) =>
            file.documentId === documentId
              ? { ...file, status: response.message || "Uploaded successfully" }
              : file
          )
        );
        Alert.alert("Success", "File uploaded!");
      } else {
        Alert.alert("Upload Failed", response?.message || "Error occurred.");
      }
    } catch (err) {
      console.error("Upload Error", err);
      Alert.alert("Upload Failed", "An unexpected error occurred.");
    }
  };

  // Function to sanitize file names
  function modifyFileName(fileName) {
    const fileExtension = fileName.split(".").pop();
    let baseName = fileName.replace(`.${fileExtension}`, "");

    baseName = baseName.replace(/[^a-zA-Z0-9]/g, "_");
    baseName = baseName.replace(/^_+|_+$/g, "");

    return `${baseName}.${fileExtension}`;
  }

  const handleRemoveFile = async (index) => {
    const fileToRemove = selectedFile[index];

    const deletePayload = {
      policyNumber: policyNumber,
      documentId: fileToRemove.documentId,
      claimNumber: "",
    };

    try {
      const response = await deleteClaimDocument(deletePayload);

      if (response) {
        console.log("Document deleted successfully.", response);

        setSelectedFile((prevFiles) => prevFiles.filter((_, i) => i !== index));
      } else {
        console.warn("Failed to delete document:", response.message);
        Alert.alert(
          "Error",
          response.message || "Failed to delete the document."
        );
      }
    } catch (error) {
      console.error("Error deleting document:", error.message);
      Alert.alert(
        "Error",
        "An error occurred while deleting the document. Please try again."
      );
    }
  };

  const handleLabelChange = (index, text) => {
    setSelectedFile((prevFiles) =>
      prevFiles.map((file, i) =>
        i === index ? { ...file, label: text } : file
      )
    );
  };

  const handleUpdateClaim = async () => {
    const updateCliamPayload = {
      agentCode: AgentCodeState(),
      claimNumber: claimNumber || "",
      policyNumber: claimDetailData?.policyNumber || "",
      documentsArray: selectedFile.map((file) => ({
        documentId: file.documentId,
        documentName: file.fileName,
        status: file.status || "Pending",
        labelName: file.label || "Label this document",
      })),
    };

    try {
      const response = await UpddateClaimDocument(updateCliamPayload);

      if (response) {
        // console.log("Update claim response: ", response);
        setSelectedFile([]);
        Alert.alert("Update Successful", "Claim updated successfully!");
        return response;
      } else {
        Alert.alert(
          "Update Failed",
          "An error occurred while updating the claim."
        );
      }
    } catch (error) {
      console.log("Error updating claim: ", error.message);
      Alert.alert("Error", "An error occurred while updating the claim.");
    }
  };

  return (
    <View style={styles.outerContainer}>
      <UploadFileInstruction />
      <View style={styles.viewUploadsContainer}>
        <View>
          <Text> View Uploads:</Text>
        </View>
        <View style={{ flex: 1 }}>
          {loading ? (
            <Loader loading={true} text={"updating files"} />
          ) : (
            <DocumentList claimDocumentData={claimDocumentData} />
          )}
        </View>
      </View>
      <View>
        {claimType === "Reimbursement" ? (
          <DocumentUploadSection
            handleDocumentUpload={handleDocumentUpload}
            handleRemoveFile={handleRemoveFile}
            handleLabelChange={handleLabelChange}
            selectedFile={selectedFile}
            setSelectedFile={setSelectedFile}
          />
        ) : null}
      </View>

      <TouchableOpacity
        style={[
          styles.submitBtn,
          selectedFile.length === 0 && styles.disabledBtn,
        ]}
        onPress={() => {
          if (selectedFile.length > 0) {
            handleUpdateClaim();
            fetchClaimDocument();
          }
        }}
        disabled={selectedFile.length === 0}
      >
        <Text
          style={[
            styles.submitText,
            selectedFile.length === 0 && styles.disabledText,
          ]}
        >
          Submit
        </Text>
      </TouchableOpacity>
    </View>
  );
}
