import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  optionContainer: {
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    gap: 8,
    backgroundColor: "#FFF",
    borderColor: "#D5D7DE",
    flexDirection: "row",
    position: "relative",
  },
  optionText: {
    fontSize: 16,
    fontWeight: "500",
    lineHeight: 24,
    flex: 1,
  },
  fasterProcessBox: {
    paddingHorizontal: 12,
    paddingTop: 4,
    paddingBottom: 6,
    gap: 3,
    flexDirection: "row",
    borderRadius: 40,
  },
  fasterText: {
    fontSize: 12,
    lineHeight: 13.2,
    fontWeight: "600",
    color: "#854800",
  },
  tooltipContainer: {
    position: "absolute",
    right: 16,
    top: 17.5,
  },
  infoIcon: {
    fontSize: 18,
  },
});
