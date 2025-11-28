import { StyleSheet } from "react-native";
import {
  moderateScale,
  scale,
  verticalScale,
} from "../../../res/scaling-utils";
import { spacingModerateScale, spacingScale } from "../../../res/ScaledSheet";
import { fontSize, fontWeight, lineHeight } from "../../../res/theme/fonts";
import colors from "../../../res/theme/colors";
import { borderRadius } from "../../../res/dimension";

export const styles = StyleSheet.create({
  mainContainer: {
    gap: moderateScale(16),
    padding: spacingModerateScale.m5,
  },
  productInfo: {
    gap: spacingModerateScale.m3,
  },
  heading: {
    lineHeight: verticalScale(24),
    fontWeight: fontWeight.weight600,
    fontSize: fontSize.font24,
    color: colors.primaryColors.black,
  },
  membersConfigurationText: {
    lineHeight: moderateScale(24),
    fontWeight: fontWeight.weight400,
    fontSize: fontSize.font16,
  },
  infoLeftContainer: {
    gap: scale(4),
    flex: 2,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 4,
    // backgroundColor: "red",
  },
  infoRightContainer: {
    // flex: 1,
  },
  productHeadingText: {
    fontSize: moderateScale(18),
    fontWeight: "700",
    lineHeight: verticalScale(19.8),
    color: "#4c4c4c",
  },
  productHeading2: {
    fontWeight: fontWeight.weight300,
    fontSize: moderateScale(12),
    lineHeight: verticalScale(16),
    color: colors.primaryColors.naturalGray,
  },
  productHeading3: {
    lineHeight: 11,
    fontWeight: fontWeight.weight300,
    fontSize: fontSize.font10,
    color: colors.primaryColors.lightgrey,
  },
  subHeading: {
    lineHeight: 24,
    fontWeight: fontWeight.weight500,
    fontSize: fontSize.font18,
  },
  priceTextLarge: {
    lineHeight: verticalScale(15),
    fontWeight: fontWeight.weight500,
    fontSize: moderateScale(14),
    color: colors.primaryColors.vibrantRed,
    textAlign: "right",
  },
  produstDescription: {
    lineHeight: 16,
    fontWeight: fontWeight.weight300,
    fontSize: fontSize.font12,
    color: colors.primaryColors.lightgrey,
  },
  icon: {
    width: scale(28),
    height: verticalScale(28),
    resizeMode: "contain",
  },
  titleContainer: {
    display: "flex",
    flexDirection: "row",
    gap: spacingModerateScale.base,
  },
  addCoverContainer: {
    gap: spacingModerateScale.m3,
  },
  checkboxContentContainer: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderWidth: 1,
    paddingVertical: verticalScale(10),
    paddingLeft: scale(10),
    paddingRight: scale(14),
    borderRadius: moderateScale(12),
    shadowOffset: { width: scale(0), height: verticalScale(2) },
    shadowOpacity: 0.031,
    shadowRadius: 12,
    elevation: 1.5,
    borderWidth: 1,
    borderColor: "#0000000F",
    backgroundColor: "#FFFFFF",
    gap: scale(32),
  },
  mainTitle: {
    fontWeight: "400",
    fontSize: moderateScale(14),
    lineHeight: verticalScale(18),
    color: "#2E2E2E",
  },
  rightContainer: {},
  price: {
    textAlign: "right",
  },
  // productFeaturesContainer: {
  //   gap: spacingModerateScale.base,
  //   paddingLeft: spacingModerateScale.s2,
  // },

  applyButtonContainer: {
    paddingHorizontal: spacingModerateScale.m5,
    paddingTop: spacingModerateScale.m3,
    paddingBottom: spacingModerateScale.l1,
  },
  headingContainer: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  premiumPriceContainer: {
    display: "flex",
    flexDirection: "row",
    // backgroundColor: "red"
  },
  premiumTitle: {
    fontWeight: fontWeight.weight400,
    fontSize: fontSize.font14,
    lineHeight: lineHeight.lineHeight16dot8,
    textAlign: "right",
    color: colors.primaryColors.grayBlue,
  },
  premiumText: {
    fontWeight: fontWeight.weight700,
    fontSize: fontSize.font24,
    lineHeight: 28.8,
    color: colors.primaryColors.naturalGray,
  },
  premiumTenureText: {
    fontWeight: fontWeight.weight400,
    fontSize: fontSize.font14,
    lineHeight: verticalScale(23),
    color: colors.primaryColors.naturalGray,
  },
  card: {
    backgroundColor: colors.primaryColors.white,
    borderRadius: borderRadius.borderRadius12,
    padding: scale(16),
    paddingTop: verticalScale(14),
    gap: verticalScale(10),
  },
  premiumOptionsView: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: moderateScale(8),
    paddingVertical: verticalScale(5),
    paddingHorizontal: scale(12),
  },
  removeButton: {
    alignItems: "center",
    borderRadius: moderateScale(8),
    paddingVertical: verticalScale(2),
    paddingHorizontal: moderateScale(16),
    backgroundColor: "#FFE7E5",
  },
  priceText: {
    fontSize: fontSize.font16,
    lineHeight: verticalScale(24),
    fontWeight: fontWeight.weight500,
  },
  removeButtonText: {
    fontSize: fontSize.font12,
    lineHeight: 24,
    fontWeight: fontWeight.weight400,
    color: "#C7222A",
  },
  productHeading: {
    fontWeight: fontWeight.weight700,
    fontSize: fontSize.font18,
    lineHeight: lineHeight.lineHeight19dot8,
    color: colors.primaryColors.darkGray,
  },
  productName: {
    fontSize: fontSize.font14,
    lineHeight: verticalScale(15.4),
    fontWeight: fontWeight.weight500,
    color: colors.primaryColors.vibrantRed,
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
  planFeatureText: {
    fontSize: moderateScale(12),
    fontWeight: "400",
    lineHeight: verticalScale(18),
    color: "#4c4c4c",
  },
  productFinalPremiumText: {
    fontSize: moderateScale(20),
    fontWeight: "600",
    lineHeight: verticalScale(24),
  },
  productFinalPremiumText2: {
    fontSize: moderateScale(14),
    fontWeight: "400",
    lineHeight: verticalScale(16),
    color: "#2E2E2E",
  },
  premiumOptionsView2: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: moderateScale(8),
    paddingVertical: verticalScale(4),
    paddingHorizontal: scale(16),
    gap: scale(8),
    backgroundColor: "#FFE7E5",
    borderWidth: moderateScale(0.8),
    borderColor: "#FD8A72",
    shadowColor: "#5680B3",
    shadowOffset: {
      width: scale(2),
      height: verticalScale(2),
    },
    shadowOpacity: 0.12,
    shadowRadius: 10,
    elevation: 3,
  },
  priceText2: {
    fontSize: moderateScale(14),
    lineHeight: verticalScale(24),
    fontWeight: "600",
    color: "#C7222A",
  },
  asterisk2: {
    fontSize: moderateScale(14),
    lineHeight: verticalScale(24),
  },
  durationText: {
    fontSize: moderateScale(14),
    lineHeight: verticalScale(24),
    fontWeight: "600",
    color: "#D99088",
  },
  discountText: {
    fontSize: moderateScale(12),
    lineHeight: verticalScale(24),
    fontWeight: "500",
    color: "#845800",
  },
  selectedAddOnsView: {
    maxHeight: verticalScale(120),
  },
  selectedAddOnsText: {
    fontSize: moderateScale(14),
    fontWeight: "500",
    lineHeight: verticalScale(24),
    color: "#000000",
  },
});
