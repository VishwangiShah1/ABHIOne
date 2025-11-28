import { StyleSheet } from "react-native";
// import { scale } from "react-native-size-matters";
import { spacingVerticalScale } from "../../../res/ScaledSheet";

export const styles = StyleSheet.create({
  mainContainer: {
    paddingHorizontal: 15,
    backgroundColor: "#FFFFFF",
    height: spacingVerticalScale.height_51,
    borderRadius: 16,
    justifyContent: "center",
  },
  textAndIconContainer: {
    flexDirection: "row",
    justifyContent: "space-between",

    alignItems: "center",
  },
  text: {
    fontSize: 12,
    lineHeight: 14.2,
    fontWeight: "600",
    color: "#2E2E2E",
  },
  iconBox: {
    alignSelf: "center",
  },
  iconContainer: { flexDirection: "row", gap: 10 },
});
