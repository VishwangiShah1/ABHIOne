import { StyleSheet } from "react-native";
import { fontSize, fontWeight, lineHeight } from "../../../res/theme/fonts";
import colors from "../../../res/theme/colors";
import { spacingModerateScale, spacingScale } from "../../../res/ScaledSheet";
import {
  moderateScale,
  scale,
  verticalScale,
} from "../../../res/scaling-utils";

export const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    gap: spacingModerateScale.l1,
    padding: spacingModerateScale.m5,
    backgroundColor: "#f4f4f4",
  },
  productInfo: {
    gap: spacingModerateScale.m3,
  },
  infoLeftContainer: {
    gap: spacingModerateScale.s2,
    flex: 1,
  },
  infoLeftContainerRight: {
    gap: spacingModerateScale.s2,
    flex: 1 / 1.5,
    // marginLeft:
    alignItems: "flex-end",
  },
  infoRightContainer: {
    flex: 1,
  },
  productHeading: {
    fontWeight: fontWeight.weight500,
    fontSize: fontSize.font16,
    lineHeight: lineHeight.lineHeight16,
  },
  productHeading2: {
    fontWeight: fontWeight.weight300,
    fontSize: fontSize.font12,
    lineHeight: lineHeight.lineHeight13dot2,
    color: colors.primaryColors.naturalGray,
  },
  productHeading3: {
    lineHeight: 11,
    fontWeight: fontWeight.weight300,
    fontSize: fontSize.font10,
    color: colors.primaryColors.lightgrey,
  },
  productHeading4: {
    fontSize: moderateScale(22),
    fontWeight: "500",
    lineHeight: verticalScale(24.2),
    color: "#C7222A",
  },
  productFeaturesText: {
    fontWeight: fontWeight.weight400,
    fontSize: fontSize.font12,
    lineHeight: lineHeight.lineHeight18,
    color: colors.primaryColors.darkGray,
  },
  subHeading: {
    lineHeight: 24,
    fontWeight: fontWeight.weight500,
    fontSize: fontSize.font18,
  },
  priceTextLarge: {
    lineHeight: 24.2,
    fontWeight: fontWeight.weight500,
    fontSize: fontSize.font22,
    color: colors.primaryColors.vibrantRed,
    textAlign: "right",
  },
  icon: {
    width: spacingScale.l4,
    height: spacingScale.l4,
    resizeMode: "contain",
  },
  titleContainer: {
    display: "flex",
    flexDirection: "row",
    gap: spacingModerateScale.base,
  },
  addCoverContainer: {
    gap: verticalScale(16),
  },
  checkboxContentContainer: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    width: "86%",
    alignItems: "center",
  },
  mainTitle: {
    fontWeight: fontWeight.weight600,
    fontSize: fontSize.font16,
    lineHeight: lineHeight.lineHeight17dot6,
  },
  rightContainer: {
    paddingTop: verticalScale(5),
  },
  price: {
    textAlign: "right",
  },
  productFeaturesContainer: {
    gap: spacingModerateScale.base,
    paddingLeft: spacingModerateScale.s2,
  },
  productFeature: {
    gap: spacingModerateScale.base,
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
  },
  bulletpointsIcon: {
    width: spacingModerateScale.m3,
    height: spacingModerateScale.m3,
    resizeMode: "contain",
  },
  planFeaturesView: {
    flex: 1,
    // flexDirection: "row",
    // flexWrap: "wrap",
    gap: moderateScale(8),
    // marginRight: scale(12),
  },
  planFeatureItem: {
    // width: "48.5%",
    // borderWidth: 1,
    gap: moderateScale(8),
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
  },
  planFeatureText: {
    fontSize: moderateScale(12),
    fontWeight: "400",
    lineHeight: verticalScale(18),
    color: "#4c4c4c",
  },
  premiumOptionsView: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: moderateScale(8),
    paddingVertical: verticalScale(5),
    paddingHorizontal: scale(12),
  },
  priceText: {
    fontSize: fontSize.font16,
    lineHeight: verticalScale(24),
    fontWeight: fontWeight.weight500,
  },
  bottomSheetContainer: {
    paddingVertical: 20,
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  bottomSheetHeading: {
    fontSize: 22,
    fontWeight: "600",
    lineHeight: 24.2,
    // alignSelf: "center",
    // borderWidth: 1,
  },
  bottomSheetFormSection: {
    marginTop: 7,
  },
  bottomSheetDoneBtnContainer: {
    // flexDirection: "row",
    // justifyContent: "flex-end",
    marginHorizontal: 20,
    marginVertical: 8,
  },
  smallBtnContainer: {
    borderRadius: moderateScale(12),
    paddingVertical: verticalScale(6),
    paddingHorizontal: scale(30),
  },
  btnText: {
    fontSize: moderateScale(14),
    fontWeight: "500",
    lineHeight: verticalScale(24),
  },
  errorText: {
    color: "#C7222A",
    fontSize: 12,
    marginTop: 4,
    paddingHorizontal: 16,
  },
});
