import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { styles } from "./style";

export default function TopScrollButton({ title, isSelected, onPress }) {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={[
        styles.btnContainer,
        isSelected && { backgroundColor: "#C7222A", borderRadius: 8 },
      ]}
    >
      <Text style={[styles.btnText, isSelected && { color: "#FFF" }]}>
        {title}
      </Text>
    </TouchableOpacity>
  );
}
