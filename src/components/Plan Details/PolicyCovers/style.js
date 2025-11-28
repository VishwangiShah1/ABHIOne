import { StyleSheet } from "react-native";
import { scale } from "../../../res/scaling-utils";

export const styles = StyleSheet.create({
  mainContainer: {
    padding: 12,
    borderRadius: 16,
    gap: 8,
    backgroundColor: "#FFF",
    flexDirection: "row",
    alignItems: "center",
    // Shadow for iOS
    shadowColor: "#D5D7DE",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    // Shadow for Android
    elevation: 3,
  },
  title: {
    fontSize: 16,
    lineHeight: 22,
    fontWeight: "500",
    width: scale(110),
  },
});
