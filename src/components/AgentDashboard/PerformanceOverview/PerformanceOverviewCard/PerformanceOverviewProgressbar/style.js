import { StyleSheet } from "react-native";
import {
  moderateScale,
  scale,
  verticalScale,
} from "../../../../../res/scaling-utils";

export const styles = StyleSheet.create({
  descriptionContainer: {
    paddingVertical: verticalScale(8),
    gap: verticalScale(3),

    width: "100%",
    borderRadius: moderateScale(16),
  },
  descriptionText: {
    fontSize: moderateScale(11),
    fowntWeight: "500",
    lineHeight: moderateScale(12),
    color: "#242424",
  },
  progressBarContainer: {
    width: "100%",
    // height: 8,
    paddingVertical: verticalScale(3),
    backgroundColor: "#E7FCF4",
    borderRadius: 16,
  },
  progressBarFill: {
    // height: "100%",
    paddingVertical: verticalScale(4),
    width: "70%",
    backgroundColor: "#1F874C",
    borderRadius: 4,
  },
});
