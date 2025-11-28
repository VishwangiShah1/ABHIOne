import { StyleSheet } from "react-native";
// import { spacingScale, spacingVerticalScale } from "../../../res/ScaledSheet";
import {
  scale,
  verticalScale,
  moderateScale,
} from "../../../res/scaling-utils";

export const styles = StyleSheet.create({
  cardContainer: {
    borderRadius: moderateScale(16),
    backgroundColor: "#FFFFFF",
    paddingLeft: scale(12),
    paddingTop: verticalScale(16),
    paddingBottom: verticalScale(2), //change to 12, after removing paddingVertical: 10 from GenericInput
    gap: moderateScale(15),
  },
  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
    // borderWidth: 1,
  },
  topRowHeaderView: {
    gap: moderateScale(8),
    flexDirection: "row",
  },
  policyIcon: {
    width: scale(31),
    height: verticalScale(31),
  },
  topRowHeaderText: {
    fontSize: moderateScale(15),
    fontWeight: "600",
    lineHeight: verticalScale(21.6),
    color: "#2E2E2E",
  },
  recommendedView: {
    position: "absolute",
    // top: verticalScale(23),
    bottom: verticalScale(5),
    right: scale(2),
    borderTopLeftRadius: moderateScale(8),
    borderBottomLeftRadius: moderateScale(8),
    backgroundColor: "#1F874C",
    paddingHorizontal: scale(8),
    paddingVertical: verticalScale(2),
    alignItems: "center",
    justifyContent: "center",
    gap: moderateScale(10),
    flexDirection: "row",
  },
  recommendedText: {
    fontSize: moderateScale(12),
    fontWeight: "600",
    lineHeight: verticalScale(14.4),
    color: "#ffffff",
    textAlign: "center",
  },
  planFeaturesView: {
    flex: 1,
    // flexDirection: "row",
    // flexWrap: "wrap",
    gap: moderateScale(8),
    marginRight: scale(12),
  },
  planFeatureItem: {
    // width: "48.5%",
    gap: moderateScale(8),
    alignItems: "center",
    flexDirection: "row",
  },

  // 2 coloumn view
  // planFeaturesView: {
  //   flex: 1,
  //   flexDirection: "row",
  //   flexWrap: "wrap",
  //   gap: moderateScale(8),
  //   marginRight: scale(12),
  // },
  // planFeatureItem: {
  //   width: "48.5%",
  //   gap: moderateScale(8),
  //   alignItems: "center",
  //   flexDirection: "row",
  // },
  planFeatureText: {
    fontSize: moderateScale(11),
    fontWeight: "400",
    lineHeight: verticalScale(13.2),
    color: "#2E2E2E",
  },
  productDetailView: {
    flexDirection: "row",
    gap: moderateScale(4),
    alignItems: "center",
    justifyContent: "center",
    marginRight: scale(12),
  },
  productDetailText: {
    fontSize: moderateScale(14),
    fontWeight: "500",
    lineHeight: verticalScale(16.8),
    color: "#C7222A",
    textAlign: "center",
  },
  selectedAddOnsView: {
    gap: verticalScale(8),
  },
  selectedAddOnsText: {
    fontSize: moderateScale(14),
    fontWeight: "500",
    lineHeight: verticalScale(24),
    color: "#000000",
  },
  selectedAddOnsItemView: {
    paddingVertical: verticalScale(10),
    paddingHorizontal: scale(14),
    borderRadius: moderateScale(12),
    shadowOffset: { width: scale(0), height: verticalScale(2) },
    shadowOpacity: 0.031,
    shadowRadius: 12,
    elevation: 0.5,
    borderWidth: 1,
    borderColor: "#0000000F",
    backgroundColor: "#FFFFFF",
    flexDirection: "row",
    gap: scale(32),
  },
  btmRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: -10, //Remove this, after removing paddingVertical: 10 from GenericInput
    marginRight: scale(12),
  },
  buyBtnContainer: {
    borderRadius: moderateScale(12),
    paddingVertical: verticalScale(8),
    paddingHorizontal: scale(20),
  },
  buyBtnText: {
    fontSize: moderateScale(14),
    fontWeight: "500",
    lineHeight: verticalScale(24),
  },
  cartBtnContainer: {
    borderRadius: moderateScale(12),
    paddingVertical: verticalScale(8),
    paddingHorizontal: scale(20),
  },
  cartBtnText: {
    fontSize: moderateScale(14),
    fontWeight: "500",
    lineHeight: verticalScale(24),
  },
});
