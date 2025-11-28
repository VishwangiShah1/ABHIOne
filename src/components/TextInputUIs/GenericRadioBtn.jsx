import { View } from "react-native";
import React from "react";
import { TouchableOpacity } from "react-native";
import RADIOBTN_ICON from "../../assets/LeadsCreation/RadioIcon.svg";

import {
  spacingModerateScale,
  spacingScale,
  spacingVerticalScale,
} from "../../res/ScaledSheet";
import colors from "../../res/theme/colors";
import { styles } from "./styles/GenericRadiobtn.styles";

export default function GenericRadioBtn({
  isChecked,
  setChecked,
  item,
  RenderInsideComponent,
  type,
  disabled = false,
  borderColor = null,
  width = "100%",
}) {
  const handlePress = () => {
    if (!disabled && !isChecked) {
      setChecked(item.name);
    }
  };

  return (
    <TouchableOpacity
      onPress={handlePress}
      style={[
        styles.checkBoxCard,
        {
          paddingVertical:
            type === "type1" || type === "type2" || type === "type4"
              ? spacingVerticalScale.m1
              : type === "type5"
              ? spacingVerticalScale.m2
              : 0,
          paddingHorizontal:
            type === "type1" || type === "type5"
              ? 16
              : type === "type2"
              ? 12
              : type === "type4"
              ? 8
              : 0,

          backgroundColor:
            type === "type4" ? "#F1F3F6" : type === "type6" ? null : "#FFFFFF",
          borderColor:
            type === "type2" || type === "type5"
              ? isChecked
                ? colors.primaryColors.vibrantRed
                : "#D5D7DE"
              : null,
          borderWidth: type === "type2" || type === "type5" ? 1 : null,
          opacity: disabled ? 0.4 : 1,
        },
      ]}
      disabled={disabled}
    >
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          gap: spacingScale.base,
          width: width,
        }}
      >
        {/* Checkbox */}
        <View
          style={[
            styles.checkboxContainer,
            {
              borderColor:
                type === "type5" && borderColor
                  ? borderColor
                  : isChecked
                  ? "#C7222A"
                  : type === "type3" || type === "type4" || type === "type6"
                  ? "#2E2E2E"
                  : type === "type2"
                  ? "#C2D1D9"
                  : colors.primaryColors.vibrantRed,
              borderWidth: isChecked ? 0 : 2,
              borderRadius: 12,
            },
          ]}
        >
          {isChecked && <RADIOBTN_ICON />}
        </View>

        {/* Render text or component */}
        <RenderInsideComponent item={item} />
      </View>
    </TouchableOpacity>
  );
}
