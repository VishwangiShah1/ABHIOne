import { StyleSheet } from "react-native";
import { scale } from "../../../res/scaling-utils";

export const styles = StyleSheet.create({
  innerContainer: {
    padding: 12,
    gap: 16,
    borderRadius: 16,
    backgroundColor: "#fff",
  },
  headingContainer: {
    gap: 8,
    flexDirection: "row",
    // borderWidth: 1,
    alignItems: "center",
  },
  heading: {
    fontSize: 16,
    lineHeight: 22,
    fontWeight: "600",
    color: "#2E2E2E",
  },
  headingAddress: {
    fontSize: 12,
    lineHeight: 12,
    fontWeight: "400",
    color: "#4c4c4c",
  },

  iconTextContainer: {
    flexDirection: "row",
    alignItems: "center",
    paddingTop: 1,
    paddingBottom: 1,
    gap: 8,
  },
  description: {
    fontSize: 12,
    lineHeight: 16,
    fontWeight: "400",
    flex: 1,
    flexWrap: "wrap",
  },
});
