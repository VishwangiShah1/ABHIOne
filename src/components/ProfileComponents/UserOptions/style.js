import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  outerContainer: {
    paddingBottom: 40, 
    paddingHorizontal: 20,
    paddingTop: 20,
    gap: 24, 
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
  },
  heading: {
    alignSelf: "center",
    fontSize: 14,
    lineHeight: 16.8,
    fontWeight: "600",
    marginBottom: 16,
  },
  option: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 14,
  },
  optionText: {
    marginLeft: 12,
    fontSize: 14,
    lineHeight: 16.8,
    fontWeight: "500",
    color: "#767D93",
  },
});

export default styles;
