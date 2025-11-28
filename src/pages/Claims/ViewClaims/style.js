import { Platform, StyleSheet } from "react-native";
import { scale, verticalScale } from "../../../res/scaling-utils";

export const styles = StyleSheet.create({
  safeAreaView: {
    flex: 1,
    paddingTop: Platform.OS === "ios" ? verticalScale(0) : verticalScale(14),
    marginHorizontal: scale(16),
    paddingBottom: verticalScale(-30),
  },
  headerWrapper: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  mainContainer: {
    flex: 1,
    borderRadius: 16,
    paddingBottom: 20,
    gap: verticalScale(16),
    paddingBottom: verticalScale(40),
  },
});
