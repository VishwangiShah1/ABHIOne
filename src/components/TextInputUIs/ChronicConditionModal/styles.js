import { StyleSheet } from "react-native";
import {
  moderateScale,
  scale,
  verticalScale,
} from "../../../res/scaling-utils";

export const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    gap: moderateScale(27.5),
    padding: moderateScale(24),
    backgroundColor: "#fff",
    minHeight: verticalScale(441),
  },
  tab: {
    padding: moderateScale(8),
    paddingRight: scale(16),
    gap: scale(8),
    borderRadius: moderateScale(16),
    flexDirection: "row",
    alignItems: "center",
  },
  tabText: {
    fontSize: moderateScale(12),
    fontWeight: "600",
    lineHeight: verticalScale(24),
  },
});
