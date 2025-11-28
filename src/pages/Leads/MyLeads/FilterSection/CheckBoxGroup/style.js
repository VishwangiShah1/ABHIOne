import { StyleSheet } from "react-native";
import { scale, verticalScale } from "../../../../../res/scaling-utils";

export const styles = StyleSheet.create({
  titleText: {
    fontSize: scale(16),
    fontWeight: "500",
    marginBottom: verticalScale(10),
  },
  checkboxContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  columnContainer: {
    flex: 1,
    paddingLeft: scale(25),
  },
  checkboxItem: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 5,
    // borderWidth: 1,
  },
  optionName: {
    fontSize: scale(12),
    fontWeight: "400",
  },
});
