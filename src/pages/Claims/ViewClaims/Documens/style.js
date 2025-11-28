import { StyleSheet } from "react-native";
import {
  moderateScale,
  scale,
  verticalScale,
} from "../../../../res/scaling-utils";

export const styles = StyleSheet.create({
  outerContainer: {
    gap: verticalScale(16),
    // borderWidth: 1,
  },
  viewUploadsContainer: {
    gap: 12,
  },
  submitBtn: {
    paddingHorizontal: scale(12),
    paddingVertical: verticalScale(10),
    backgroundColor: "#c7222a",
    width: "40%",
    borderRadius: moderateScale(13),
    alignItems: "center",
  },
  submitText: {
    fontSize: moderateScale(16),
    fontWeight: "500",
    color: "#fff",
  },
  disabledBtn: {
    backgroundColor: "#afb3c0",
    opacity: 0.6,
  },
  disabledText: {
    color: "#fff",
  },
});
