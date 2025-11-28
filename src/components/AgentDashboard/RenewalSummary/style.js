import { StyleSheet } from "react-native";
import { moderateScale, verticalScale } from "../../../res/scaling-utils";

export const styles = StyleSheet.create({
  outerContainer: {
    gap: verticalScale(8),
    // borderWidth: 1,
  },
  headingText: {
    fontSize: moderateScale(22),
    fontWeight: "600",
  },
  scrollContent: {
    gap: 12,
  },
});
