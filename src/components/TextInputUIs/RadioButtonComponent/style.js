import { StyleSheet } from "react-native";
import { fontSize, fontWeight } from "../../../res/theme/fonts";

export const styles = StyleSheet.create({
  radioButtonHeader: {
    fontSize: fontSize.font12,
    fontWeight: fontWeight.weight600,
  },
  radioButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingTop: 6,
    paddingRight: 15,
    paddingBottom: 4,
  },
  radioButtonsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
  },
  policyText: {
    fontSize: 14,
    lineHeight: 16.8,
    fontWeight: "600",
  },
});
