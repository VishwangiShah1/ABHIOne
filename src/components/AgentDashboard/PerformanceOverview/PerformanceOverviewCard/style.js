import { StyleSheet } from "react-native";
import { moderateScale, scale } from "../../../../res/scaling-utils";

export const styles = StyleSheet.create({
  CardContainer: {
    borderWidth: 1,
    padding: moderateScale(12),
    borderRadius: moderateScale(16),
    gap: moderateScale(10),
    borderColor: "#E6E6E6",
    backgroundColor: "#fff",
    // elevation: 4,
    width: scale(160),
  },
  iconAndTitleContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: moderateScale(8),
    width: scale(118),
    // borderWidth: 1,
  },
  titleContainer: {
    // flexWrap: "wrap",
    // borderWidth: 1,
    width: scale(86),
  },
  titleText: {
    fontSize: moderateScale(13),
    fontWeight: "600",
    // lineHeight: moderateScale(20),
    color: "#000",
    flexWrap: "wrap",
  },
  amountText: {
    fontSize: moderateScale(22),
    fontWeight: "600",
    lineHeight: moderateScale(24),
    color: "#000",
  },
});
