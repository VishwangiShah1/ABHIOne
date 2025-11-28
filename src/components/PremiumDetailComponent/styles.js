import { StyleSheet } from "react-native";
import { moderateScale, scale, verticalScale } from "../../res/scaling-utils";

export const styles = StyleSheet.create({
  outerContainer: {
    paddingHorizontal: scale(12),
    paddingVertical: verticalScale(8),
    borderWidth: 1,
    borderColor: "#EB9FA9",
    borderRadius: moderateScale(16),
    // marginBottom: verticalScale(12),
    marginTop: verticalScale(12),
  },
  rowContainer: {
    flexDirection: "row",
    width: "100%",
    justifyContent: "space-between",
  },
  leftContainer: {
    width: "48%",
    paddingRight: scale(8),
  },
  iconWithText: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 6,
  },

  rightContainer: {
    width: "48%",
    alignItems: "flex-end",
    justifyContent: "center",
  },
  productNameText: {
    fontSize: moderateScale(14),
    fontWeight: "600",
    color: "#000",
  },
  proposalText: {
    fontSize: moderateScale(12),
    fontWeight: "600",
    color: "#AFB3C0",
    marginBottom: 2,
  },
  proposalNumText: {
    fontSize: moderateScale(12),
    fontWeight: "700",
    color: "#797979",
  },
  premiumText: {
    fontSize: moderateScale(12),
    fontWeight: "600",
    color: "#AFB3C0",
    textAlign: "right",
    marginBottom: 2,
  },
  totalPremium: {
    fontSize: moderateScale(16),
    fontWeight: "500",
    color: "#c7222a",
    textAlign: "right",
  },
});
