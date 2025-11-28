import { Platform, StyleSheet } from "react-native";
import { spacingScale } from "../../../res/ScaledSheet";
import { verticalScale } from "../../../res/scaling-utils";

export const styles = StyleSheet.create({
  safeAreaView: {
    flex: 1,
    paddingTop: Platform.OS === "ios" ? 0 : verticalScale(14),
    marginHorizontal: spacingScale.m3,
  },
});
