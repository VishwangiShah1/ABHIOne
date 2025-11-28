import { StyleSheet } from "react-native";
import {
  spacingModerateScale,
  spacingScale,
  spacingVerticalScale,
} from "../../../res/ScaledSheet.js";
// ../../res/ScaledSheet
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
    height: 20,
    width: 20,

    justifyContent: "center",
    alignItems: "center",
    margin: spacingModerateScale.s3,
    borderWidth: 2,
  },
});
