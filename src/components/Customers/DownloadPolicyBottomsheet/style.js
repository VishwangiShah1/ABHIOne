import { StyleSheet } from "react-native";
import { scale, verticalScale } from "../../../res/scaling-utils";

export const styles = StyleSheet.create({
  container: {
    paddingHorizontal: scale(16),
    paddingBottom: verticalScale(16),
  },
  checkboxContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: verticalScale(10),
  },
});
