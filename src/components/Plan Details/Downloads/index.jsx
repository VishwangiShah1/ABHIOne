import { View, Text, TouchableOpacity } from "react-native";
import React from "react";
import { styles } from "./style";
import EYE_Icon from "../../../assets/PlanDetail/Eye_Icon.svg";
import SHARE_ICON from "../../../assets/PlanDetail/Share_Icon.svg";
import DOWNLOAD_ICON from "../../../assets/PlanDetail/Download_Icon.svg";

export default function Downloads({ title }) {
  return (
    <View style={styles.mainContainer}>
      <View style={styles.textAndIconContainer}>
        <Text style={styles.text}>{title}</Text>
        <View style={styles.iconContainer}>
          <TouchableOpacity style={styles.iconBox}>
            <EYE_Icon />
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconBox}>
            <DOWNLOAD_ICON />
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconBox}>
            <SHARE_ICON />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}
