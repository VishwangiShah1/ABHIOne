import { StyleSheet } from "react-native";
import {
  moderateScale,
  scale,
  verticalScale,
} from "../../../res/scaling-utils";

export const styles = StyleSheet.create({
  checkboxGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    rowGap: verticalScale(10),
  },
  checkboxContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    width: "48%", // Two items per row
  },
  checkbox: {
    justifyContent: "center",
    alignItems: "center",
    width: scale(16),
    height: verticalScale(16),
    marginRight: scale(8),
    borderWidth: moderateScale(1),
    borderColor: "#79807D",
    borderRadius: moderateScale(4),
  },
  checkboxSelected: {
    borderColor: "transparent",
  },
  optionText: {
    flex: 1,
    fontWeight: "500",
    fontSize: moderateScale(13),
    lineHeight: verticalScale(17.6),
  },
});
