import { StyleSheet } from "react-native";
import {
  moderateScale,
  moderateVerticalScale,
  scale,
  verticalScale,
} from "../../../res/scaling-utils";
import colors from "../../../res/theme/colors";
import { fontSize, fontWeight } from "../../../res/theme/fonts";

export const styles = StyleSheet.create({
  question: {
    fontSize: fontSize.font14,
    fontWeight: fontWeight.weight400,
    lineHeight: verticalScale(14),
    color: colors.primaryColors.darkGray,
  },
  selectBtnContainer: {
    borderRadius: moderateScale(18),
    paddingVertical: verticalScale(8),
    paddingHorizontal: scale(20),
    width: scale(95),
    // height: verticalScale(50)
  },
  selectBtnText: {
    fontSize: moderateVerticalScale(14),
    fontWeight: "500",
    lineHeight: verticalScale(24),
  },
  buttonContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    gap: moderateScale(14),
  },
  validKeysText: {
    fontSize: fontSize.font14,
    fontWeight: fontWeight.weight700,
    color: "#333",
    // marginTop: 4,
    textTransform: "capitalize",
  },
});
