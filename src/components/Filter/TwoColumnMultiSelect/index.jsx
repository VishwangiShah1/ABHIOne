import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import CHECKED_ICON from "../../../assets/AllQuotes/Checked.svg";
import { scale, verticalScale } from "../../../res/scaling-utils";
import { styles } from "./style";

const TwoColumnMultiSelect = ({
  data,
  onSelect,
  selectedValues,
  isEndorsement = false,
}) => {
  const toggleCheckbox = (value) => {
    if (isEndorsement) {
      // New logic for isEndorsement = true (store selectedValues as an array)
      const isSelected = selectedValues.includes(value);
      const updatedValues = isSelected
        ? selectedValues.filter((item) => item !== value)
        : [...selectedValues, value];

      onSelect(updatedValues); // Store as an array
    } else {
      // Original logic (store selectedValues as a comma-separated string)
      const currentValues = selectedValues.split(",").filter((item) => item);
      const isSelected = currentValues.includes(value);
      const updatedValues = isSelected
        ? currentValues.filter((item) => item !== value)
        : [...currentValues, value];

      onSelect(updatedValues.join(",")); // Store as a string
    }
  };

  return (
    <View style={styles.checkboxGrid}>
      {data.map((item, index) => (
        <TouchableOpacity
          key={index}
          style={styles.checkboxContainer}
          onPress={() => toggleCheckbox(item.value)}
        >
          <View
            style={[
              styles.checkbox,
              (isEndorsement
                ? selectedValues.includes(item.value)
                : selectedValues.split(",").includes(item.value)) &&
                styles.checkboxSelected,
            ]}
          >
            {(isEndorsement
              ? selectedValues.includes(item.value)
              : selectedValues.split(",").includes(item.value)) && (
              <CHECKED_ICON width={scale(16)} height={verticalScale(16)} />
            )}
          </View>
          <Text style={styles.optionText}>{item.label}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};

export default TwoColumnMultiSelect;
