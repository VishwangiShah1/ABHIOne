import { StyleSheet } from "react-native";
import {
  moderateScale,
  scale,
  verticalScale,
} from "../../../../res/scaling-utils";

export const styles = StyleSheet.create({
  scrollViewContent: {
    paddingBottom: verticalScale(4),
    paddingLeft: scale(2),
    paddingRight: scale(12),
    gap: moderateScale(16),
  },
  selectedAddOnsItemView: {
    paddingVertical: verticalScale(10),
    paddingHorizontal: scale(14),
    borderRadius: moderateScale(12),
    shadowOffset: { width: scale(0), height: verticalScale(2) },
    shadowOpacity: 0.031,
    shadowRadius: 12,
    elevation: 1.5,
    borderWidth: 1,
    borderColor: "#0000000F",
    backgroundColor: "#FFFFFF",
    flexDirection: "row",
    gap: scale(32),
  },
  itemDetails: {
    flexDirection: "row",
    gap: scale(8),
    alignItems: "center",
    width: scale(130),
  },
  itemText: {
    fontSize: moderateScale(12),
    fontWeight: "500",
    lineHeight: verticalScale(16),
    color: "#2E2E2E",
    flex: 1,
    flexWrap: "wrap",
  },
  itemActions: {
    flexDirection: "row",
    gap: scale(16),
    alignItems: "center",
  },
  premiumDetails: {
    gap: verticalScale(4),
  },
  premiumLabel: {
    fontSize: moderateScale(8),
    fontWeight: "300",
    lineHeight: verticalScale(8),
    color: "#2E2E2E",
  },
  premiumValue: {
    fontSize: moderateScale(14),
    fontWeight: "500",
    lineHeight: verticalScale(15.4),
    color: "#C7222A",
  },
  crossIcon: {
    height: verticalScale(18),
    width: scale(18),
  },
});
