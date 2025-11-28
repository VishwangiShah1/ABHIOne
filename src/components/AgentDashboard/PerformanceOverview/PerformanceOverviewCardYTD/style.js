import { StyleSheet } from "react-native";
import {
  moderateScale,
  scale,
  verticalScale,
} from "../../../../res/scaling-utils";

export const styles = StyleSheet.create({
  CardContainer: {
    borderWidth: 1,
    padding: moderateScale(16),
    borderRadius: moderateScale(16),
    gap: moderateScale(10),
    borderColor: "#E6E6E6",
    backgroundColor: "#fff",
    // elevation: 4,
    width: scale(160),
    // height: verticalScale(200),
  },
  iconAndTitleContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: moderateScale(8),
    // width: scale(208),
    // borderWidth: 1,
  },
  titleContainer: {
    // flexWrap: "wrap",
    // borderWidth: 1,
    // width: scale(170),
  },
  titleText: {
    fontSize: moderateScale(15),
    fontWeight: "600",
    // lineHeight: moderateScale(20),
    color: "#000",
    flexWrap: "wrap",
  },
  amountText: {
    fontSize: moderateScale(24),
    fontWeight: "700",
    lineHeight: moderateScale(28),
    color: "#000",
  },
});
