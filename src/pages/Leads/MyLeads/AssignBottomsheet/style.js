import { StyleSheet } from "react-native";
import { scale } from "../../../../res/scaling-utils";

export const styles = StyleSheet.create({
  Outercontainer: {
    // borderWidth: 1,
    gap: 24,
    paddingBottom: 32,
    paddingHorizontal: scale(16),
  },
  headingContainer: {
    // borderWidth: 1,
    alignItems: "center",
  },
  btncontainer: {
    // alignItems: "center",
    justifyContent: "center",
  },
  headingText: {
    fontSize: scale(14),
    lineHeight: 16.8,
    fontWeight: "600",
  },
  cancelbtn: {
    fontSize: 16,
    fontWeight: "600",
    lineHeight: 19.8,
  },
});
