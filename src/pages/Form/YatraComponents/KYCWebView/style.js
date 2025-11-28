import { Platform, StyleSheet } from "react-native";
import { verticalScale } from "../../../../res/scaling-utils";

export const styles = StyleSheet.create({
  safeAreaView: {
    flex: 1,
    paddingTop: Platform.OS === "ios" ? verticalScale(0) : verticalScale(14),
    paddingBottom: verticalScale(0),
    backgroundColor: "#F7F7F7",
  },
});
