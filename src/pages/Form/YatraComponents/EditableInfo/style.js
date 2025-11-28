import { StyleSheet } from "react-native";
import {
  moderateScale,
  scale,
  verticalScale,
} from "../../../../res/scaling-utils";

export const styles = StyleSheet.create({
  editableInfo: {
    display: "flex",
    flexDirection: "row",
    width: "100%",
    gap: 15,
    alignItems: "center",
  },
  copyLink: {
    borderRadius: moderateScale(12),
    paddingVertical: verticalScale(8),
    paddingHorizontal: scale(20),
    flex: 1,
  },
  btnText: {
    fontSize: moderateScale(14),
    fontWeight: "500",
    lineHeight: verticalScale(24),
  },
});
