import { Platform, StyleSheet } from "react-native";
import { moderateScale, verticalScale } from "../../../../res/scaling-utils";

export const styles = StyleSheet.create({
  safeAreaView: {
    flex: 1,
    paddingTop: Platform.OS === "ios" ? verticalScale(0) : verticalScale(14),
    marginHorizontal: moderateScale(16),
  },
});
