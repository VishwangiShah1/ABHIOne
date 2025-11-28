import { StyleSheet } from "react-native";
import { moderateScale } from "react-native-size-matters";
import {
  moderateVerticalScale,
  scale,
  verticalScale,
} from "../../../res/scaling-utils";

export const styles = StyleSheet.create({
  mainContainer: {
    gap: moderateScale(8),
    // borderWidth: 1,
  },
  headingAndDropdown: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  heading: {
    fontSize: moderateScale(21),
    fontWeight: "600",
    lineHeight: moderateScale(28),
  },
  tips: {
    padding: moderateScale(8),
    backgroundColor: "#FFF4CE63",
    gap: moderateScale(8),
    borderRadius: moderateScale(4),
    flexDirection: "row",
  },
  tipsText: {
    fontSize: moderateScale(13),
    lineHeight: moderateScale(14.3),
    fontWeight: "400",
    color: "#2e2e2e",
    marginRight: scale(22),
  },
  outerCalenderView: {
    width: "35%",
  },
  timeFrame: {
    flexDirection: "row",
    gap: moderateScale(8),
    alignItems: "center",
  },
  calender: {
    flexDirection: "row",
    borderWidth: moderateScale(1),
    borderColor: "#e6e6e6",
    borderRadius: moderateScale(20),
    paddingHorizontal: scale(12),
    paddingVertical: verticalScale(4),
    backgroundColor: "#fff",
    gap: moderateScale(4),
    alignItems: "center",
  },
  calendertext: {
    fontSize: moderateScale(14),
    lineHeight: moderateScale(24),
    fontWeight: "400",
  },
  calenderIcon: {
    width: moderateScale(20),
    height: moderateScale(20),
  },
  detailedMis: {
    paddingVertical: verticalScale(4),
    paddingHorizontal: scale(10),
    borderWidth: moderateVerticalScale(1),
    borderRadius: moderateScale(8),
    borderColor: "#C7222A",
  },
  detailedMisText: {
    fontSize: moderateScale(12),
    lineHeight: moderateScale(22),
    fontWeight: "600",
    color: "#C7222A",
  },
  dropdownIcon: {
    width: moderateScale(6.67),
    height: moderateScale(4.44),
    color: "#000",
  },
});
