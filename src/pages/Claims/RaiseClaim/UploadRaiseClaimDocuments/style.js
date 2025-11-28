import { StyleSheet } from "react-native";
import {
  moderateScale,
  scale,
  verticalScale,
} from "../../../../res/scaling-utils";
export const styles = StyleSheet.create({
  documentCard: {
    // borderWidth: 1,
  },
  instructionText: {
    marginBottom: verticalScale(16),
    fontSize: moderateScale(12),
    lineHeight: verticalScale(13.2),
    fontWeight: "500",
    color: "#797979",
  },
});
