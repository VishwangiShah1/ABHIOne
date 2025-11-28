import { View, Text, TouchableOpacity } from "react-native";
import React from "react";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { styles } from "./style";
import { moderateScale, scale } from "../../../../../res/scaling-utils";

export default function DeleteDocumentCard({
  header,
  fileType,
  fileSize,
  fileName,
  onDelete,
  isEditable,
}) {
  return (
    <View style={styles.deleteContainer}>
      <View
        style={{
          flex: 1,
          columnGap: scale(8),
          flexDirection: "row",
          alignItems: "center",
        }}
      >
        <View style={styles.iconWrapper}>
          {fileType === "PDF" ? (
            <MaterialCommunityIcons
              name="file-pdf-box"
              size={24}
              color="#979CAE"
            />
          ) : (
            <MaterialCommunityIcons
              name="file-jpg-box"
              size={24}
              color="#979CAE"
            />
          )}
        </View>
        <View style={styles.textWrapper}>
          <View style={{ flex: 1 }}>
            <Text style={styles.headertext}>{header}</Text>
            <Text style={styles.subHeadertext}>{fileType}</Text>
          </View>
          <View>
            <Text style={styles.fileSizeText}>{fileSize} MB</Text>
          </View>
        </View>
      </View>
      <TouchableOpacity style={styles.deleteButton} onPress={onDelete}>
        <MaterialIcons name="delete" size={moderateScale(24)} color="#C7222A" />
      </TouchableOpacity>
    </View>
  );
}
