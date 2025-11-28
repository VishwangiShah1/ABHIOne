import React from "react";
import { View } from "react-native";
import { styles } from "./style";
import GenericButton from "../../../../components/ButtonsUIs/GenericButton";
import GenericInput from "../../../../components/TextInputUIs/GenericInput";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import Toast from "react-native-toast-message";
import * as Clipboard from "expo-clipboard";

export default function EditableInfo({ label, value }) {
  const handleCopy = async (value) => {
    try {
      await Clipboard.setStringAsync(value);
      Toast.show({
        type: "success",
        position: "bottom",
        text1: "Text Copied successfully",
        visibilityTime: 2000,
        bottomOffset: 100,
        swipeable: false,
      });
    } catch (error) {
      Toast.show({
        type: "error",
        position: "bottom",
        text1: "Text Coping failed",
        visibilityTime: 2000,
        bottomOffset: 100,
        swipeable: false,
      });
    }
  };
  return (
    <View style={styles.editableInfo}>
      <View style={{ flex: 2 }}>
        <GenericInput
          placeholder={label}
          value={value}
          onChangeText={() => {}}
          isEditable={false}
        />
      </View>
      <GenericButton
        title={
          <MaterialCommunityIcons name="content-copy" size={20} color="white" />
        }
        onPress={() => handleCopy(value)}
        mainContainerStyle={styles.copyLink}
        textStyles={styles.btnText}
        disabledBackgroundColor="#767D93"
      />
    </View>
  );
}
