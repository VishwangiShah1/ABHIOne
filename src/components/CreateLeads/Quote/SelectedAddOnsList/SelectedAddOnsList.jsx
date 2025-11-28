import React from "react";
import { View, ScrollView, Text, TouchableOpacity } from "react-native";
import { styles } from "./SelectedAddOnsList.style";

//icons
import CROSS_ICON from "../../../../assets/PlanDetail/cross.svg";
import AID_ICON from "../../../../assets/PlanDetail/AID_ICON.svg";

const SelectedAddOnsItemView = ({
  item,
  removeAddons,
  ableToRemoveAddons = true,
}) => {
  return (
    <View style={styles.selectedAddOnsItemView}>
      <View style={styles.itemDetails}>
        <AID_ICON />
        <Text numberOfLines={2} style={styles.itemText}>
          {item?.coverName}
        </Text>
      </View>
      <View style={styles.itemActions}>
        {ableToRemoveAddons && (
          <TouchableOpacity onPress={() => removeAddons(item)}>
            <CROSS_ICON
              height={styles.crossIcon.height}
              width={styles.crossIcon.width}
            />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

export default function SelectedAddOnsList({
  selectedAddOns,
  removeAddons,
  ableToRemoveAddons = true,
}) {
  return (
    <ScrollView
      showsHorizontalScrollIndicator={false}
      horizontal
      contentContainerStyle={styles.scrollViewContent}
    >
      {selectedAddOns.map((item, index) => (
        <SelectedAddOnsItemView
          key={index}
          item={item}
          removeAddons={removeAddons} // Pass the function to the child component
          ableToRemoveAddons={ableToRemoveAddons}
        />
      ))}
    </ScrollView>
  );
}
