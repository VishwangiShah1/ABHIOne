import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  outerContainer: {
    paddingVertical: 18,
    paddingHorizontal: 24,
    gap: 16,
    backgroundColor: "#FFF",
    borderRadius: 16,
  },
  innerContainer: {
    paddingHorizontal: 16,
    gap: 40,
  },
  step: {
    fontSize: 16,
    lineHeight: 24,
    fontWeight: "500",
    color: "#F7A500",
  },
  heading: {
    fontSize: 19,
    fontWeight: "600",
    lineHeight: 25,
    color: "#4C4C4C",
  },
  desc: {
    fontSize: 16,
    lineHeight: 24,
    fontWeight: "400",
    color: "#797979",
  },
  notifyUs: {
    paddingVertical: 4,
    gap: 5,
    flexDirection: "row",
    alignItems: "center",
    // borderWidth: 1,
  },
  notifyText: {
    fontSize: 16,
    lineHeight: 18,
    fontWeight: "500",
    color: "#C7222A",
  },
});
