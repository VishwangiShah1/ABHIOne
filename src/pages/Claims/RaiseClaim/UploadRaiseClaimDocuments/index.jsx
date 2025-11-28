import { View, Text } from "react-native";
import React from "react";
import { styles } from "./style";
import UploadDocumentCard from "./UploadDocumentCard";
import DeleteDocumentCard from "./DeleteDocumentCard";
import { verticalScale } from "../../../../res/scaling-utils";
import * as DocumentPicker from "expo-document-picker";
import Toast from "react-native-toast-message";
import { deleteClaimDocument, saveUploadFileDetails } from "../../apis";

export default function UploadRaiseClaimDocuments({
  value,
  formData,
  setFormData,
  isEditable,
  setIsLoading,
}) {
  const handleUploadDocument = async (index, image) => {
    try {
      let file;
      if (image) {
        file = {
          uri: image,
          name: `captured_image_${Date.now()}.jpg`,
          size: 0,
          mimeType: "image/jpeg",
        };
      } else {
        const result = await DocumentPicker.getDocumentAsync({
          type: ["image/*", "application/pdf"],
          copyToCacheDirectory: false,
          multiple: false,
        });

        if (!result.assets || result.assets.length === 0) {
          console.log("No file selected");
          return;
        }

        file = result.assets[0];
      }

      let { size: fileSize, name: fileName, mimeType, uri } = file;

      if (value.some((doc) => doc.documentName === fileName)) {
        Toast.show({
          position: "bottom",
          type: "error",
          text1: "Duplicate File",
          text2: "This file has already been uploaded",
          visibilityTime: 3000,
          bottomOffset: 120,
          swipeable: false,
        });
        return;
      }

      if (fileSize > 10 * 1024 * 1024) {
        const fileSizeMB = (fileSize / (1024 * 1024)).toFixed(2);
        Toast.show({
          position: "bottom",
          type: "error",
          text1: `File too large (${fileSizeMB} MB)`,
          text2: `Selected file size: ${fileSizeMB} MB (Limit: 10MB)`,
          visibilityTime: 3000,
          bottomOffset: 120,
          swipeable: false,
        });
        return;
      }

      const fileExtension = fileName.split(".").pop().toUpperCase();
      const fileSizeMB = (fileSize / (1024 * 1024)).toFixed(2);

      updateDocumentState(index, {
        status: "uploading",
        documentName: fileName,
        fileType: fileExtension,
        fileSize: fileSizeMB,
      });

      const documentId = Math.random().toString(36).substring(2, 15);
      const newFile = {
        fileName,
        mimeType: mimeType || "application/octet-stream",
        uri,
        fileSize,
        documentId,
        status: "Uploading...",
      };

      const createPayload = (files, policyNumbers, docType) => {
        const formData = new FormData();
        files.forEach((file, index) => {
          formData.append(`fileDetails[${index}].documentId`, file.documentId);
          formData.append(
            `fileDetails[${index}].policyNumber`,
            String(policyNumbers || "DEFAULT_POLICY")
          );
          formData.append(`fileDetails[${index}].documentType`, docType);
          formData.append(`fileDetails[${index}].documentName`, file.fileName);
          formData.append(`fileDetails[${index}].file`, {
            uri: file.uri,
            type: file.mimeType || "application/octet-stream",
            name: file.fileName || "upload_file",
          });
        });

        return formData;
      };

      const docType = formData?.documentsArray?.value?.[index]?.labelName;
      const policyNumbers = formData?.policyNumber?.value;

      const payload = createPayload([newFile], policyNumbers, docType);

      setIsLoading(true);
      const uploadResponse = await saveUploadFileDetails(payload);
      setIsLoading(false);

      updateDocumentState(index, {
        documentId: documentId,
        status: "success",
      });

      Toast.show({
        type: "success",
        position: "bottom",
        bottomOffset: 120,
        swipeable: false,
        text1: `${fileName} Uploaded !!`,
      });
    } catch (error) {
      updateDocumentState(index, {
        status: "error",
        documentName: "Upload failed",
      });
      console.error("Upload error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteDocument = async (index) => {
    updateDocumentState(index, {
      documentId: "",
      documentName: "",
      status: "",
      fileType: "",
      fileSize: "",
    });

    const deletePayload = {
      policyNumber: formData?.policyNumber?.value,
      documentId: value[index]?.documentId,
      documentType: value[index]?.labelName,
    };

    try {
      const response = await deleteClaimDocument(deletePayload);

      if (response) {
        console.log("Document deleted successfully.", response);
        updateDocumentState(index, {
          documentId: "",
          documentName: "",
          status: "",
          fileType: "",
          fileSize: "",
        });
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

  const updateDocumentState = (index, updates) => {
    // console.log("updating callled", updates);
    setFormData((prev) => ({
      ...prev,
      documentsArray: {
        ...prev.documentsArray,
        value: prev.documentsArray.value.map((document, i) =>
          i === index ? { ...document, ...updates } : document
        ),
      },
    }));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.instructionText}>
        Upload the required documents below. Supported formats: .png, .jpg, .pdf
        (Max 10MB per file)
      </Text>

      <View style={{ gap: verticalScale(16) }}>
        {value?.map((document, index) => (
          <View key={document?.labelName} style={styles.documentCard}>
            {document?.status === "success" ? (
              <DeleteDocumentCard
                header={document?.labelName}
                fileType={document?.fileType}
                fileSize={document?.fileSize}
                fileName={document?.documentName}
                onDelete={() => handleDeleteDocument(index)}
                isEditable={isEditable}
              />
            ) : (
              <UploadDocumentCard
                header={document?.labelName}
                onUpload={() => handleUploadDocument(index)}
                onCapture={(image) => handleUploadDocument(index, image)}
                isEditable={isEditable}
              />
            )}
          </View>
        ))}
      </View>
    </View>
  );
}
