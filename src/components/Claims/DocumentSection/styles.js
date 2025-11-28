import { StyleSheet } from "react-native";
import {
  moderateScale,
  scale,
  verticalScale,
} from "../../../res/scaling-utils";

export const styles = StyleSheet.create({
  outerContainer: {
    gap: verticalScale(16),
  },
  headingContainer: {
    gap: verticalScale(8),
  },
  uploadDocText: {
    fontSize: moderateScale(16),
    fontWeight: "500",
  },
  instructionText: {
    fontSize: moderateScale(12),
    fontWeight: "500",
    color: "#797979",
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  itemContainer: {
    flexDirection: "row",
    gap: scale(8),
    alignItems: "center",
    width: "48%",
  },
  titleText: {
    fontSize: moderateScale(13),
    fontWeight: "400",
    flexShrink: 1,
  },
});
