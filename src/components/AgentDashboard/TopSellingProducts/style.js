import { StyleSheet } from "react-native";
import {
  moderateScale,
  scale,
  verticalScale,
} from "../../../res/scaling-utils";

export const styles = StyleSheet.create({
  topsellingContainer: {
    gap: moderateScale(8),
  },
  //   headerContainer: {
  //     flexDirection: "row",
  //     justifyContent: "space-between",
  //     alignItems: "center",
  //   },
  //   subHeading: {
  //     fontSize: moderateScale(24),
  //     fontWeight: "700",
  //     lineHeight: verticalScale(34),
  //   },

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
    // justifyContent: "space-between",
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

  topSellingText: {
    fontSize: moderateScale(25),
    lineHeight: verticalScale(36),
    fontWeight: "600",
    color: "#000",
    textShadowColor: "#fff",
    textShadowRadius: moderateScale(2),
  },

  dropdownAndCardContainer: {
    gap: moderateScale(10),
  },

  dropdownContainer: {
    flexDirection: "row",
    borderWidth: 1,
    borderColor: "#D3D3D3", // lightGray need to check
    borderRadius: moderateScale(20),
    paddingHorizontal: scale(12),
    paddingVertical: verticalScale(8),
    backgroundColor: "#fff",
    gap: moderateScale(8),
    alignItems: "center",
    width: "50%",
  },

  dropdownText: {
    fontSize: moderateScale(14),
    lineHeight: verticalScale(18),
    fontWeight: "400",
  },

  dropDwonIcon: {
    width: moderateScale(16),
    height: moderateScale(16),
  },
  noDataText: {
    fontSize: 14,
    color: "#999",
    padding: 16,
    textAlign: "center",
  },
});
