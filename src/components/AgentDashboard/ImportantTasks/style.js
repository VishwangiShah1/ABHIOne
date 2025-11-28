import { StyleSheet } from "react-native";
import { moderateScale, verticalScale } from "../../../res/scaling-utils";

export const styles = StyleSheet.create({
  outerContainer: {
    // paddingVertical: verticalScale(12),
    gap: verticalScale(8),
  },
  headingText: {
    fontSize: moderateScale(22),
    fontWeight: "600",
  },
});
