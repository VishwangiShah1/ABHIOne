import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Alert,
  ScrollView,
  TextInput,
} from "react-native";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";

import styles from "./style";

import PENCIL_ICON from "../../../assets/Claims/icon_pencil_blue.svg";
import CHECK_CIRCLE_ICON from "../../../assets/Claims/icon_check_circle.svg";
import DELETE_ICON from "../../../assets/Claims/delete.svg";
import RESTART_ICON from "../../../assets/Claims/restart.svg";
import ERROR_ICON from "../../../assets/Claims/error_icon.svg";

const DocumentUploadSection = ({
  handleDocumentUpload,
  handleRemoveFile,
  handleLabelChange,
  selectedFile,
  setSelectedFile,
}) => {
  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.uploadContainer}
        onPress={handleDocumentUpload}
        activeOpacity={0.8}
      >
        <View style={styles.uploadContent}>
          <Text style={styles.uploadTitle}>Upload Documents</Text>
          <Text style={styles.uploadSubtitle}>
            JPG/JPEG/BMP/PNG/PDF Files (up to 10MB)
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
      </TouchableOpacity>

      <View style={{ paddingVertical: 20 }}>
        <Text>Uploaded Documents</Text>
      </View>

      {selectedFile.length > 0 && (
        <View style={{ gap: 16 }}>
          {selectedFile.map((file, index) => (
            <View key={index} style={{ gap: 8 }}>
              <View style={styles.labelAndSuccessContainer}>
                <View>
                  <View style={styles.labels}>
                    <PENCIL_ICON />
                    <TextInput
                      placeholder="Label this document"
                      placeholderTextColor={"#062662"}
                      onChangeText={(text) => handleLabelChange(index, text)}
                    />
                  </View>
                </View>
              </View>
              <View style={styles.fileCardContainer}>
                <View style={styles.iconWrapper}>
                  <MaterialCommunityIcons
                    name="file-pdf-box"
                    size={24}
                    color="#979CAE"
                  />
                </View>
                <View style={styles.fileCardContent}>
                  <Text style={styles.fileName}>{file?.fileName}</Text>
                  <Text style={styles.textType}>File Type</Text>
                </View>
                <Text style={styles.fileSize}>{file.fileSize}</Text>
                <TouchableOpacity onPress={() => handleRemoveFile(index)}>
                  <MaterialIcons name="delete" size={24} color="#c7222a" />
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </View>
      )}
    </View>
  );
};

export default DocumentUploadSection;
