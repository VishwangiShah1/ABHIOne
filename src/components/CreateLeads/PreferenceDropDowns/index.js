import { View, Text } from "react-native";
import React from "react";
import { styles } from "./styles";
import DROPDOWN_ICON from "../../../assets/LeadsCreation/dropdownBlack_icon.svg";
import { TouchableOpacity } from "react-native";

const PreferenceDropDown = ({
  title,
  dropdownText,
  selectedItems = [],
  handleDropDownPress,
}) => {
  const displayText =
    !selectedItems ||
    (Array.isArray(selectedItems) && selectedItems.length === 0)
      ? "No items selected"
      : Array.isArray(selectedItems)
      ? selectedItems.length > 3
        ? `${selectedItems.slice(0, 3).join(", ")} ...`
        : selectedItems.join(", ")
      : selectedItems;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      <TouchableOpacity
        style={styles.dropDownContainer}
        onPress={handleDropDownPress}
      >
        <Text style={styles.dropDownTitle}>{displayText}</Text>
        <TouchableOpacity
          style={styles.iconContainer}
          onPress={handleDropDownPress}
        >
          <DROPDOWN_ICON />
        </TouchableOpacity>
      </TouchableOpacity>
    </View>
  );
};

export default PreferenceDropDown;
