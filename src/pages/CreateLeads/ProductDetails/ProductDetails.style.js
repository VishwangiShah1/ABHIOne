import { StyleSheet } from "react-native";
import { spacingScale, spacingVerticalScale } from "../../../res/ScaledSheet";
import { fontSize, fontWeight, lineHeight } from "../../../res/theme/fonts";
import { verticalScale } from "../../../res/scaling-utils";
import colors from "../../../res/theme/colors";

export const styles = StyleSheet.create({
  safeAreaView: {
    flex: 1,
    paddingTop: spacingVerticalScale.space_14,
    marginHorizontal: spacingScale.m3,
  },
  mainContainer: {
    gap: 20,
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
  divider: {
    borderWidth: 1,
    borderColor: colors.primaryColors.white,
  },

  tabsGridContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },

  tabCard: {
    backgroundColor: colors.primaryColors.white,
    paddingHorizontal: 15,
    paddingVertical: 18.5,
    borderRadius: 16,
    flexDirection: "row",
    width: "48%",
    justifyContent: "space-between",
    alignItems: "center",
    // borderWidth: 1,
  },

  cardText: {
    fontWeight: fontWeight.weight600,
    fontSize: fontSize.font14,
    // lineHeight: lineHeight.lineHeight14dot4,
    // backgroundColor: "red",
    alignItems: "center",
  },
  cardIcon: {
    // lineHeight: lineHeight.lineHeight14dot4,
    // fontWeight: fontWeight.weight700,
    // color: colors.primaryColors.vibrantRed
    // width: 9.87,
    // height: 5.68,
  },
  benefitsContainer: {
    gap: 24,
    padding: 8,
  },
  benefitsHeader: {
    flexDirection: "row",
    gap: 8,
    alignItems: "center",
  },
  benefitsHeaderIcon: {
    width: 20,
    height: 20,
    resizeMode: "contain",
  },
  benefitsHeaderText: {
    fontWeight: fontWeight.weight600,
    fontSize: fontSize.font18,
    lineHeight: lineHeight.lineHeight21dot6,
    color: colors.primaryColors.darkGray,
  },
  benefits: {
    gap: 4,
  },
  benefitsPointsHeaderContainer: {
    gap: 4,
    flexDirection: "row",
  },
  benefitsPointsHeaderIcon: {
    width: 20,
    height: 20,
    // resizeMode: "contain",
  },
  benefitsPointsHeaderText: {
    fontWeight: fontWeight.weight600,
    fontSize: fontSize.font14,
    lineHeight: lineHeight.lineHeight16dot8,
    color: colors.primaryColors.naturalGray,
  },
  benefitsPointsDescription: {
    fontWeight: fontWeight.weight600,
    fontSize: fontSize.font12,
    lineHeight: lineHeight.lineHeight14dot4,
    color: colors.primaryColors.grayBlue,
  },
  downloadTitle: {
    fontSize: 14,
    fontWeight: "600",
    lineHeight: 16.8,
    color: "#767D93",
  },
});
