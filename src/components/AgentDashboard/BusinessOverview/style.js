import { StyleSheet } from "react-native";
import {
  moderateScale,
  scale,
  verticalScale,
} from "../../../res/scaling-utils";

export const styles = StyleSheet.create({
  mainContainer: {
    // paddingVertical: verticalScale(12),
    gap: verticalScale(8),
    // borderWidth: 1,
  },
  headingAndfilterSection: {
    gap: verticalScale(16),
  },
  headingSection: {
    justifyContent: "space-between",
    flexDirection: "row",
    alignItems: "center",
  },
  headingText: {
    fontSize: moderateScale(22),
    fontWeight: "600",
  },
  detailedMisSection: {
    flexDirection: "row",
    gap: moderateScale(2),
  },
  detailedMisText: {
    fontSize: moderateScale(14),
    lineHeight: moderateScale(24),
    fontWeight: "600",
    color: "#C7222A",
  },
  rightArrowbtn: {
    alignItems: "center",
    height: verticalScale(20),
    width: scale(20),
    justifyContent: "center",

    marginTop: verticalScale(2),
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
    height: verticalScale(36),
    backgroundColor: "#fff",
    gap: moderateScale(4),
    alignItems: "center",
  },
  calendertext: {
    fontSize: moderateScale(14),
    lineHeight: moderateScale(24),
    fontWeight: "400",
  },
  businessOverviewContent: {
    paddingVertical: verticalScale(16),
    paddingHorizontal: scale(16),
    gap: verticalScale(10),
    borderRadius: moderateScale(16),
    backgroundColor: "#FFF",
  },
});
