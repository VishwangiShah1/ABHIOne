import { View, Text, TouchableOpacity } from "react-native";
import React from "react";
import { styles } from "./style";
import GenericCheckBox from "../../../../../components/TextInputUIs/GenericCheckBox";

export default function CheckBoxGroup({
  title,
  items,
  selectedItems,
  onItemSelect,
}) {
  return (
    <>
      <Text style={styles.titleText}>{title}</Text>
      <View style={styles.checkboxContainer}>
        {/* Left Column */}
        <View style={styles.columnContainer}>
          {items
            ?.slice(0, Math.ceil(items.length / 2)) // First half of the data
            .map((item) => (
              <TouchableOpacity
                onPress={() => onItemSelect(item.value)} // Toggle checkbox when clicking the container
                key={item.value}
                style={styles.checkboxItem}
              >
                <View>
                  <GenericCheckBox
                    item={item}
                    checked={selectedItems?.includes(item.value)}
                    setChecked={() => onItemSelect(item.value)}
                    RenderInsideComponent={() => null} // Checkbox only
                    type={"type3.1"}
                  />
                </View>
                <Text style={styles.optionName}>{item.name}</Text>
              </TouchableOpacity>
            ))}
        </View>

        {/* Right Column */}
        <View style={styles.columnContainer}>
          {items
            .slice(Math.ceil(items.length / 2)) // Second half of the data
            .map((item) => (
              <TouchableOpacity
                onPress={() => onItemSelect(item.value)} // Toggle checkbox when clicking the container
                key={item.value}
                style={styles.checkboxItem}
              >
                <View>
                  <GenericCheckBox
                    item={item}
                    checked={selectedItems?.includes(item.value)}
                    setChecked={() => onItemSelect(item.value)}
                    RenderInsideComponent={() => null} // Checkbox only
                    type={"type3.1"}
                  />
                </View>
                <Text style={styles.optionName}>{item.name}</Text>
              </TouchableOpacity>
            ))}
        </View>
      </View>
    </>
  );
}
