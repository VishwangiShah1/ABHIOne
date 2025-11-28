import { Platform, StyleSheet } from "react-native";
import { scale, moderateScale, verticalScale } from "../../res/scaling-utils";
import { spacingScale, spacingVerticalScale } from "../../res/ScaledSheet";

export const styles = StyleSheet.create({
  safeAreaView: {
    flex: 1,
    // paddingTop: Platform.OS === "ios" ? verticalScale(0) : verticalScale(14),
    // paddingBottom:
    //   Platform.OS === "ios" ? verticalScale(-30) : verticalScale(0),
    backgroundColor: "#F9F4F0",
    justifyContent: "center",
    alignItems: "center",
  },
  button: {
    marginHorizontal: scale(16),
    borderRadius: moderateScale(12),
    textAlign: "center",
    justifyContent: "center",
  },
  buttonLabel: {
    fontWeight: "500",
    fontSize: moderateScale(16),
  },
});
