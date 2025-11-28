import React, { useEffect, useState } from "react";
import { TouchableOpacity, View } from "react-native";
import CHECKED_ICON from "../../assets/AllQuotes/Checked.svg";
import {
  spacingModerateScale,
  spacingScale,
  spacingVerticalScale,
} from "../../res/ScaledSheet";
import colors from "../../res/theme/colors";
import { styles } from "./styles/GenericCheckBox.styles";

export default function GenericCheckBox({
  checked,
  setChecked,
  item,
  RenderInsideComponent,
  type,
  disabled = false,
  borderColor = null,
}) {
  const [marked, setMarked] = useState(false);

  const handlePress = () => {
    const newMarkedState = !marked;
    setMarked(newMarkedState);

    if (item.name) {
      setChecked({ name: item?.name, marked: marked });
    } else {
      setChecked((prev) => !prev);
    }
  };

  useEffect(() => {
    setMarked(checked);
  }, [checked]);

  return (
    <TouchableOpacity
      testID="genericboxBtn"
      accessibilityLabel="genericboxBtn"
      accessible={false}
      onPress={handlePress}
      disabled={disabled}
      style={[
        styles.checkBoxCard,
        {
          paddingVertical:
            type === "type1" ||
            type === "type2" ||
            type === "type2.1" ||
            type === "type4" ||
            type === "type4.1" ||
            type === "type6"
              ? spacingVerticalScale.m1
              : type === "type5"
              ? spacingVerticalScale.m2
              : 0,
          paddingLeft:
            type === "type1"
              ? 16
              : type === "type2" || type === "type2.1"
              ? 12
              : type === "type4" || type === "type4.1" || type === "type5"
              ? 16
              : 0,
          paddingRight:
            type === "type1" || type === "type5"
              ? 16
              : type === "type2" || type === "type2.1"
              ? 18
              : type === "type4" || type === "type4.1" || type === "type6"
              ? 8
              : 0,
          backgroundColor:
            type === "type4" || type === "type4.1"
              ? "#F1F3F6"
              : type !== "type6"
              ? "#FFFFFF"
              : null,
          borderColor:
            type === "type2" || type === "type2.1" || type === "type5"
              ? marked
                ? colors.primaryColors.vibrantRed
                : "#D5D7DE"
              : null,
          borderWidth:
            type === "type2" || type === "type2.1" || type === "type5"
              ? 1
              : null,
          opacity: disabled ? 0.4 : 1,
        },
      ]}
    >
      <View
        style={{
          flexDirection:
            type === "type3" ||
            type === "type3.1" ||
            type === "type4" ||
            type === "type5"
              ? "row-reverse"
              : "row",
          gap: spacingScale.base,
          alignItems: type === "type2" ? "null" : "center",
          width: "100%",
          justifyContent: "space-between",
          flex: 1,
        }}
      >
        {/* Checkbox with Icon */}
        <View
          style={[
            styles.checkboxContainer,
            {
              borderColor:
                type === "type5" && borderColor
                  ? borderColor
                  : marked || checked
                  ? "#2E2E2E"
                  : type === "type3" ||
                    type === "type3.1" ||
                    type === "type4" ||
                    type === "type4.1" ||
                    type === "type6"
                  ? "#2E2E2E"
                  : type === "type2" || type === "type2.1"
                  ? "#C2D1D9"
                  : colors.primaryColors.vibrantRed,
              borderWidth:
                marked || checked
                  ? 0
                  : type === "type2" || type === "type2.1" || type === "type3.1"
                  ? 1
                  : type === "type5" || type === "type6"
                  ? 2
                  : 3,
              borderRadius: marked || checked ? 0 : spacingModerateScale.s2,
            },
          ]}
        >
          {(marked || checked) && <CHECKED_ICON />}
        </View>

        {/* Text or Custom Component */}
        <RenderInsideComponent item={item} />
      </View>
    </TouchableOpacity>
  );
}
