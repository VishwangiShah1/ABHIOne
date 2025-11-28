import { StyleSheet } from "react-native";
import {
  spacingModerateScale,
  spacingScale,
  spacingVerticalScale,
} from "../../../res/ScaledSheet";

export const styles = StyleSheet.create({
  checkBoxCard: {
    justifyContent: "space-between",
    paddingHorizontal: spacingScale.m3,
    paddingVertical: spacingVerticalScale.base,
    gap: spacingModerateScale.base,
    borderRadius: spacingModerateScale.m1,
    flexDirection: "row",
    alignItems: "center",
  },
  checkboxContainer: {
    margin: spacingModerateScale.s3,
    height: spacingVerticalScale.space_18,
    width: spacingScale.space_18,

    // borderColor: "#2E2E2E",
    justifyContent: "center",
    alignItems: "center",
  },
});
