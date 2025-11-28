import { StyleSheet } from "react-native";
import {
  scale,
  verticalScale,
  moderateScale,
} from "../../../../res/scaling-utils";

export const styles = StyleSheet.create({
  premiumOptionsView: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: moderateScale(8),
    paddingVertical: verticalScale(4),
    paddingHorizontal: scale(16),
    gap: scale(3),
  },
  priceText: {
    fontSize: moderateScale(14),
    lineHeight: verticalScale(24),
    fontWeight: "600",
  },
  asterisk: {
    fontSize: moderateScale(14),
    lineHeight: verticalScale(24),
  },
  durationText: {
    fontSize: moderateScale(14),
    lineHeight: verticalScale(24),
    fontWeight: "600",
  },
  discountText: {
    fontSize: moderateScale(11),
    lineHeight: verticalScale(24),
    fontWeight: "400",
  },
});
