import { View, Text, TouchableOpacity, Alert } from "react-native";
// import React from "react";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { styles } from "./style";
import { moderateScale, scale } from "../../../../../res/scaling-utils";
import * as ImagePicker from "expo-image-picker";
import React, { useEffect, useState } from "react";

export default function UploadDocumentCard({
  header,
  onUpload,
  isEditable,
  onCapture,
}) {
  const openCamera = async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();

    if (status !== "granted") {
      Alert.alert("Permission Denied", "Allow camera access to take photos.");
      return;
    }

    let result = await ImagePicker.launchCameraAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.canceled) {
      onCapture(result.assets[0].uri);
    }
  };

  return (
    <TouchableOpacity
      style={styles.uploadContainer}
      onPress={isEditable ? onUpload : null}
      disabled={!isEditable}
      activeOpacity={0.8}
    >
      <View style={styles.uploadContent}>
        <Text style={styles.uploadTitle}>{header}</Text>
        <Text style={styles.uploadSubtitle}>
          {"JPG/JPEG/BMP/PNG/PDF Files"}
          {"\n(up to 10MB)"}
        </Text>
      </View>
      <View style={{ columnGap: scale(16), flexDirection: "row" }}>
        <View style={styles.uploadButtonWrapper}>
          <TouchableOpacity
            style={styles.uploadButton}
            onPress={openCamera}
            disabled={!isEditable}
          >
            <MaterialIcons
              name="camera-alt"
              size={moderateScale(24)}
              color="#FFFFFF"
            />
          </TouchableOpacity>
          <Text style={styles.uploadButtonText}>Camera</Text>
        </View>
        <View style={styles.uploadButtonWrapper}>
          <TouchableOpacity
            style={styles.uploadButton}
            onPress={isEditable ? onUpload : null}
            disabled={!isEditable}
          >
            <MaterialIcons
              name="file-upload"
              size={moderateScale(24)}
              color="#FFFFFF"
            />
          </TouchableOpacity>
          <Text style={styles.uploadButtonText}>Upload</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}
