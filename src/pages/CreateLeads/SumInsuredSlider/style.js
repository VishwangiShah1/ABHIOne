import { StyleSheet } from "react-native";
import { fontSize, fontWeight, lineHeight } from "../../../res/theme/fonts";
import colors from "../../../res/theme/colors";
import {
  borderRadius,
  spacing,
  shadowOpacityElevation,
  ShadowRadius,
} from "../../../res/dimension";

export const styles = StyleSheet.create({
  subHeading: {
    fontWeight: fontWeight.weight600,
    fontSize: fontSize.font14,
    lineHeight: lineHeight.lineHeight16dot4,
    color: "#0A6A34",
  },
  container: {
    alignItems: "stretch",
    justifyContent: "center",
    // marginVertical: 50,
    marginBottom: 35,
    gap: 16,
  },
});
