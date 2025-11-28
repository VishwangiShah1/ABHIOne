import { StyleSheet } from "react-native";
import {
  moderateScale,
  scale,
  verticalScale,
} from "../../../../res/scaling-utils";

export const styles = StyleSheet.create({
  mainContainer: {
    paddingVertical: verticalScale(16),
    paddingHorizontal: scale(22),
    backgroundColor: "#fff",
    borderRadius: moderateScale(16),
    borderWidth: 1,
    borderColor: "#E6E6E6",
    width: scale(248),
    justifyContent: "space-between",
    gap: verticalScale(12),
  },
  cardContainer: {
    width: scale(204),
    // borderWidth: 1,
    gap: verticalScale(14),
  },
  headingContainer: {
    gap: scale(18),
    flexDirection: "row",
    alignItems: "center",
    width: scale(204),
  },
  headingTextContainer: {
    width: "70%",
  },
  headingText: {
    fontSize: moderateScale(18),
    fontWeight: "600",
    lineHeight: moderateScale(24),
    color: "#2E2E2E",
    flexWrap: "wrap",
  },
  amountText: {
    fontSize: moderateScale(22),
    fontWeight: "700",
    color: "#000",
    lineHeight: moderateScale(30),
  },
});
