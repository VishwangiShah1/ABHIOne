import { Alert, Text, TouchableOpacity, View } from "react-native";
import React, { useEffect, useState } from "react";
import * as DocumentPicker from "expo-document-picker";
// import * as FileSystem from "expo-file-system"; // not used here
import { styles } from "./style";
import FILE_DELETE from "../../../assets/Forms/icon_delete_red2.svg";
// If you use vector icons, uncomment this and add expo/vector-icons
// import { MaterialIcons } from "@expo/vector-icons";

const FileUpload = ({
  handleUpload,
  control,
  fileName,
  handleUploadDelete,
  value,
}) => {
  const [selectedFile, setSelectedFile] = useState(null);

  const pickDocument = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: "*/*",
      });

      if (result.type === "cancel") {
        console.log("User cancelled the document picker");
        return;
      }

      const file = result.assets?.[0];
      if (!file) return;

      const { name: pickedName, size } = file;
      const allowedExtensions = ["png", "jpg", "jpeg", "pdf"];

      const fileExtension = pickedName.split(".").pop().toLowerCase();
      if (!allowedExtensions.includes(fileExtension)) {
        Alert.alert(
          "Invalid File Type",
          `Please select a file with the following extensions: ${allowedExtensions.join(
            ", "
          )}`
        );
        return;
      }

      if (size == null) {
        Alert.alert(
          "Error",
          "Unable to determine the file size. Please try again."
        );
        return;
      }

      const maxSize = 3 * 1024 * 1024; // 3 MB
      if (size > maxSize) {
        Alert.alert(
          "File Size Limit Exceeded",
          "Please select a file up to 3 MB."
        );
        return;
      }

      setSelectedFile(file);
      handleUpload(file, control);
      console.log("Selected File", file);
    } catch (err) {
      console.error("Error picking document", err);
      Alert.alert("Error", "There was an error picking the document.");
    }
  };

  const removeFile = () => {
    setSelectedFile(null);
    handleUploadDelete(control);
  };

  useEffect(() => {
    if (value != "" && value != null && value != undefined) {
      setSelectedFile({ name: value });
    }
  }, [value]);

  return (
    <View>
      {/* If no file selected -> show upload box */}
      {!selectedFile ? (
        <TouchableOpacity
          style={styles.fileUploadContainer}
          onPress={pickDocument}
        >
          <Text style={styles.uploadText}>Click Here to Upload</Text>
        </TouchableOpacity>
      ) : (
        // If file selected -> show filename row with delete (like web)
        <View style={styles.selectedFileContainer}>
          <Text
            style={styles.selectedFileName}
            numberOfLines={1}
            ellipsizeMode="middle"
          >
            {selectedFile.name}
          </Text>

          <TouchableOpacity onPress={removeFile} style={styles.deleteBtn}>
            {/* If using icons: */}
            {/* <MaterialIcons name="delete" size={20} color="#000" /> */}
            {/* <Text style={styles.deleteText}>🗑️</Text> */}
            <FILE_DELETE />
          </TouchableOpacity>
        </View>
      )}

      <Text style={styles.infoText}>
        File size: max 3mb. Only PNG, JPG, JPEG, PDF are allowed
      </Text>
    </View>
  );
};

export default FileUpload;
