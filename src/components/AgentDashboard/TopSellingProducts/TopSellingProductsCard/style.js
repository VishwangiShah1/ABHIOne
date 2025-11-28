import { StyleSheet } from "react-native";
import {
  moderateScale,
  scale,
  verticalScale,
} from "../../../../res/scaling-utils";

export const styles = StyleSheet.create({
  cardContainer: {
    paddingHorizontal: scale(12),
    paddingVertical: verticalScale(13),
    gap: moderateScale(17),
    borderWidth: 1,
    borderRadius: moderateScale(16),
    backgroundColor: "#FFFFFF",
    borderColor: "#E6E6E6",
    width: scale(260),
    justifyContent: "space-between",
  },
  cardContent: {
    gap: 13,
  },
  headingContainer: {
    gap: scale(8),
    flexDirection: "row",
    alignItems: "center",
  },
  icon: {
    height: moderateScale(20),
    width: moderateScale(20),
  },

  planName: {
    fontSize: moderateScale(16),
    lineHeight: verticalScale(18),
    fontWeight: "700",
  },

  price: {
    fontSize: moderateScale(14),
    lineHeight: moderateScale(24),
    fontWeight: "600",
    color: "#c7222a",
  },

  preyeat: {
    fontSize: moderateScale(14),
    lineHeight: moderateScale(24),
    fontWeight: "600",
  },

  benefitsContainer: {
    gap: moderateScale(8),
    paddingLeft: scale(8),
  },

  benefitItem: {
    flexDirection: "row",
    gap: moderateScale(10),
    alignItems: "center",
    flexWrap: "wrap",
  },
  coverageText: {
    width: "80%",
  },
  keyFeatureText: {
    fontSize: moderateScale(12),
    lineHeight: verticalScale(16),
    fontWeight: "400",
    color: "#4C4C4C",
    textAlign: "left",
  },
  tipsContainer: {
    paddingVertical: verticalScale(6),
    paddingHorizontal: scale(11),
    borderRadius: moderateScale(38),
    justifyContent: "space-between",
    flexDirection: "row",
    alignItems: "center",
  },

  tipsIcon: {
    height: moderateScale(12),
    width: moderateScale(10),
  },

  tipsText: {
    fontSize: moderateScale(12),
    fontWeight: "400",
    lineHeight: verticalScale(16),
    color: "#808080",
  },

  forward: {
    height: moderateScale(13),
    width: moderateScale(13),
    marginBottom: verticalScale(3),
  },
});
