import React, { useState } from "react";
import { TouchableOpacity, View } from "react-native";
import CHECKED_ICON from "../../assets/AllQuotes/Checked.svg";
import {
  spacingModerateScale,
  spacingScale,
  spacingVerticalScale,
} from "../../res/ScaledSheet";
import colors from "../../res/theme/colors";
import { styles } from "./styles/GenericCheckBox.styles";
import Toast from "react-native-toast-message";

export default function ProposerCheckBox({
  checked,
  setChecked,
  item,
  RenderInsideComponent,
  type,
  disabled = false,
  borderColor = null,
  coverPayload = null,
  formData,
  setFormData,
}) {
  const [marked, setMarked] = useState(!!checked);

  const handlePress = () => {
    let exitCode = false;
    const newMarkedState = !marked;
    if (coverPayload) {
      if (["accident", "accidentPlus"].includes(coverPayload?.name)) {
        formData.insuredMemberDetails.forEach((memberData) => {
          if (memberData?.relation === coverPayload?.member) {
            if (coverPayload?.member !== "Self" && newMarkedState == true) {
              if (
                memberData.annualIncome != "" &&
                Number(memberData.annualIncome) >= 8334
              ) {
              } else {
                if (!formData?.[coverPayload?.name]?.[item?.name]?.["Self"]) {
                  Toast.show({
                    type: "error",
                    position: "bottom",
                    text1:
                      "Please contact branch office to login policies where Proposer doesn’t want to be covered in PA",
                    visibilityTime: 2000,
                    bottomOffset: 100,
                    swipeable: false,
                  });
                  exitCode = true;
                }
                let selfCheckboxObj = formData?.[coverPayload?.name]?.[
                  item?.name
                ]?.["Self"]?.find((fields) =>
                  fields.hasOwnProperty(coverPayload?.coreControl?.name)
                );
                if (
                  selfCheckboxObj &&
                  selfCheckboxObj[coverPayload?.coreControl?.name] == false
                ) {
                  Toast.show({
                    type: "error",
                    position: "bottom",
                    text1: "Please Select the Proposer",
                    visibilityTime: 2000,
                    bottomOffset: 100,
                    swipeable: false,
                  });
                  exitCode = true;
                }
              }
            } else if (
              coverPayload?.member === "Self" &&
              newMarkedState == false
            ) {
              formData.insuredMemberDetails.forEach((memberData) => {
                if (memberData?.relation != "Self") {
                  if (memberData?.annualIncome != "") {
                  } else {
                    setFormData((prev) => {
                      return {
                        ...prev,
                        [coverPayload?.name]: {
                          ...prev[coverPayload?.name],
                          [item?.name]: {
                            ...prev[coverPayload?.name][item?.name],
                            [memberData?.relation]: prev[coverPayload?.name][
                              item?.name
                            ]?.[memberData?.relation]?.map((field) => {
                              if (
                                field.hasOwnProperty(
                                  coverPayload?.coreControl?.name
                                )
                              ) {
                                return {
                                  ...field,
                                  [coverPayload?.coreControl?.name]: false,
                                };
                              }
                              return field;
                            }),
                          },
                        },
                      };
                    });
                  }
                }
              });
            }
          }
        });
      }
    }
    if (exitCode) return;
    setMarked(newMarkedState);

    if (item.name) {
      setChecked({ name: item?.name, marked: !marked });
    } else {
      setChecked((prev) => !prev);
    }
  };

  //   useEffect(() => {
  //     setMarked(checked);
  //   }, [checked]);

  return (
    <TouchableOpacity
      testID="checkboxBtn"
      accessible={false}
      accessibilityLabel="checkboxBtn"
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
          // opacity: disabled ? 0.4 : 1,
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
          testID="checkboxView"
          accessible={false}
          accessibilityLabel="checkboxView"
          style={[
            styles.checkboxContainer,
            {
              borderColor:
                type === "type5" && borderColor
                  ? borderColor
                  : marked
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
              borderWidth: marked
                ? 0
                : type === "type2" || type === "type2.1" || type === "type3.1"
                ? 1
                : type === "type5" || type === "type6"
                ? 2
                : 3,
              borderRadius: marked ? 0 : spacingModerateScale.s2,
              opacity: disabled && type === "type6" && !marked ? 0.3 : 1,
            },
          ]}
        >
          {marked && <CHECKED_ICON opacity={disabled ? 0.5 : 1} />}
        </View>

        {/* Text or Custom Component */}
        <RenderInsideComponent item={item} />
      </View>
    </TouchableOpacity>
  );
}
