import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import Feather from "@expo/vector-icons/Feather";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import CommonBottomSheet from "../../Modal/BottomSheetModal/BottomSheetModal";
import styles from "./style";

const ProfileOption = ({ openModal, setOpenModal }) => {
  return (
    <CommonBottomSheet props={{ openModal, setOpenModal }}>
      <View style={styles.outerContainer}>
        <TouchableOpacity style={styles.option}>
        <Feather name="edit" size={24} color="#767D93" />          
        <Text style={styles.optionText}>{"Edit Your Profile"}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.option}>
        <MaterialCommunityIcons name="key-star" size={24} color="#767D93" />
        <Text style={styles.optionText}>{"Change Password"}</Text>
        </TouchableOpacity>
      </View>
    </CommonBottomSheet>
  );
};

export default ProfileOption;
