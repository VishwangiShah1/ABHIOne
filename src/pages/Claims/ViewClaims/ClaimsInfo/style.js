import { StyleSheet } from "react-native";
import {
  moderateScale,
  scale,
  verticalScale,
} from "../../../../res/scaling-utils";

export const styles = StyleSheet.create({
  gradientBackground: {
    borderRadius: moderateScale(16),
    backgroundColor: "#FFF",
    paddingVertical: verticalScale(8),
  },
  container: {
    backgroundColor: "#fff",
    borderRadius: moderateScale(16),
  },
  title: {
    fontSize: moderateScale(18),
    fontWeight: "600",
    paddingHorizontal: scale(12),
    paddingVertical: verticalScale(8),
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: scale(12),
    paddingVertical: verticalScale(8),
  },
  keyText: {
    fontSize: moderateScale(13),
    fontWeight: "500",
    color: "#4c4c4c",
    width: "60%",
  },
  valueText: {
    fontSize: moderateScale(13),
    color: "#4c4c4c",
    fontWeight: "400",
    width: "40%",
    flexWrap: "wrap",
    textAlign: "right",
  },
});
