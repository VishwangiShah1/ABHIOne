import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  gradientBorder: {
    padding: 0.5,
    borderRadius: 10,
  },
  innerContainer: {
    gap: 8,
    borderRadius: 9,
    paddingVertical: 6,
    paddingHorizontal: 8,
    backgroundColor: "#fff9e6",
    flexDirection: "row",
  },
  icon: {
    justifyContent: "center",
  },
  description: {
    fontWeight: "400",
    fontSize: 12,
    lineHeight: 16,
    flex: 1,
  },
});
