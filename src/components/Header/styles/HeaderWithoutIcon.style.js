import { StyleSheet } from "react-native";
import { moderateScale, verticalScale } from "../../../res/scaling-utils";

export const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  leftContainer: {
    flex: 1,
    justifyContent: "flex-start",
  },
  rightContainer: {
    justifyContent: "flex-end",
    alignItems: "center",
  },
  title: {
    fontSize: moderateScale(24),
    fontWeight: "500",
    color: "#000",
  },
});
