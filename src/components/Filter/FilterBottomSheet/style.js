import { StyleSheet } from "react-native";
import {
  moderateScale,
  scale,
  verticalScale,
} from "../../../res/scaling-utils";

export const styles = StyleSheet.create({
  filterContainer: {
    paddingHorizontal: scale(16),
    paddingTop: verticalScale(8),
    gap: verticalScale(24),
    minHeight: verticalScale(350),
  },
  filterHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  headerText: {
    fontWeight: "600",
    lineHeight: verticalScale(28),
    fontSize: moderateScale(22),
  },
  footerContainer: {
    flexDirection: "row",
    gap: scale(12),
    paddingTop: verticalScale(24),
    marginBottom: verticalScale(40),
  },
  buttonContainer: {
    borderRadius: moderateScale(8),
  },
});
