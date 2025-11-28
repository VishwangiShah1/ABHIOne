import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  FlatList,
  Alert,
} from "react-native";
import * as DocumentPicker from "expo-document-picker";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import styles from "./style";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import ticketIcon from "../../assets/ticketIcon.png";

const Ticket = () => {
  const [selectedFiles, setSelectedFiles] = useState([]);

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

        const allowedExtensions = ["jpg", "jpeg", "bmp", "png", "pdf"];

        // Extract file extension
        const fileExtension = file.name.split(".").pop().toLowerCase();

        // Validate file extension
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
        const isDuplicate = selectedFiles.some(
          (existingFile) => existingFile.name === file.name
        );
        if (isDuplicate) {
          Alert.alert("Duplicate File", "This file has already been uploaded.");
          return;
        }

        // Validate file size
        const maxSize = 3 * 1024 * 1024;
        if (fileSize > maxSize) {
          Alert.alert(
            "File Size Limit Exceeded",
            "Please select a file up to 3 MB."
          );
          return;
        }

        setSelectedFiles((prevFiles) => [...prevFiles, file]);
      } catch (err) {
        // console.error("Error picking document", err);
      }
    };

    return (
      <TouchableOpacity
        style={styles.uploadContainer}
        onPress={handleDocumentUpload}
        activeOpacity={0.8}
      >
        <View style={styles.uploadContent}>
          <Text style={styles.uploadTitle}>Upload Documents</Text>

          <Text style={styles.uploadSubtitle}>
            JPG/JPEG/BMP/PNG/PDF Files (up to 3 MB)
          </Text>
        </View>
        <View style={styles.uploadButtonWrapper}>
          <TouchableOpacity style={styles.uploadButton}>
            <MaterialIcons name="file-upload" size={24} color="#FFFFFF" />
          </TouchableOpacity>
          <Text style={styles.uploadButtonText}>Upload</Text>
        </View>
      </TouchableOpacity>
    );
  };

  const handleRemoveFile = (index) => {
    setSelectedFiles((prevFiles) => prevFiles.filter((_, i) => i !== index));
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Image source={ticketIcon} />
        <Text style={styles.headerText}>View Tickets</Text>
      </View>

      <TextInput
        style={styles.input}
        placeholder="Title"
        placeholderTextColor="#979CAE"
      />

      <TextInput
        style={styles.input}
        placeholder="Summary"
        placeholderTextColor="#979CAE"
      />

      <Text style={styles.attachmentLabel}>
        Attach Screenshots/Images/Videos
      </Text>

      {selectedFiles.length > 0 ? (
        <FlatList
          data={selectedFiles}
          keyExtractor={(item, index) => index.toString()}
          renderItem={({ item, index }) => (
            <View style={styles.fileCardContainer}>
              <View style={styles.iconWrapper}>
                <MaterialCommunityIcons
                  name="file-pdf-box"
                  size={24}
                  color="#979CAE"
                />
              </View>
              <View style={styles.fileCardContent}>
                <Text style={styles.fileName}>{item.name}</Text>
                <Text style={styles.textType}>{"File Type"}</Text>
              </View>
              <Text style={styles.fileSize}>{item.size}</Text>
              <TouchableOpacity onPress={() => handleRemoveFile(index, false)}>
                <MaterialIcons name="delete" size={24} color="#c7222a" />
              </TouchableOpacity>
            </View>
          )}
        />
      ) : (
        <UploadDocuments />
      )}
    </View>
  );
};

export default Ticket;
