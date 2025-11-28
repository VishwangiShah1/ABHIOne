import { StyleSheet } from "react-native";
import { fontSize, fontWeight, lineHeight } from "../../../res/theme/fonts";
import colors from "../../../res/theme/colors";
import { borderRadius, sizeWithoutScale } from "../../../res/dimension";

export const styles = StyleSheet.create({
  track: {
    height: sizeWithoutScale.height10,
    borderRadius: borderRadius.borderRadius4,
  },
  thumb: {
    width: 23,
    height: 23,
    borderRadius: borderRadius.borderRadius20,
    borderColor: "#C7222A",
    borderWidth: 3,
  },
  slider: {
    width: 400,
  },
  dot: {
    width: 5,
    height: 5,
    borderRadius: borderRadius.borderRadius5_5,
    backgroundColor: colors.primaryColors.lightgrey,
  },
  labels: {
    position: "absolute",
    top: 28,
    width: sizeWithoutScale.width44,
    fontSize: fontSize.font10,
    lineHeight: lineHeight.lineHeight15dot4,
    fontWeight: fontWeight.weight600,
    color: colors.primaryColors.lightgrey,
  },
});
