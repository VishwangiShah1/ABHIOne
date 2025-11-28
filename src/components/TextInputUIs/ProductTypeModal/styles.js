import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  outerContainer: {
    paddingBottom: 32,
    paddingHorizontal: 16,
    paddingTop: 10,
    gap: 18,
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
    // borderWidth: 1,
  },
  heading: {
    alignSelf: "center",
    fontSize: 14,
    lineHeight: 16.8,
    fontWeight: "600",
    // borderWidth: 1,
    // marginBottom: "-5%",
  },
  checkboxContainer: {
    marginTop: 8,
    gap: 12,
    // borderWidth: 1,
  },
  conditionRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingRight: 8,
    paddingLeft: 16,
    gap: 24,
    backgroundColor: "#F1F3F6",
    borderRadius: 8,
  },
  conditionText: {
    fontSize: 16,
    lineHeight: 19.2,
    fontWeight: "400",
    color: "#000",
    width: "85%",
    // borderWidth:1
    paddingLeft: 16,
  },
  PreferencesconditionText: {
    fontSize: 14,
    lineHeight: 16.8,
    fontWeight: "600",
    color: "#2E2E2E",
  },
  cancelbtn: {
    alignSelf: "center",
  },
  cancelText: {
    fontSize: 16,
    lineHeight: 19.2,
    fontWeight: "600",
    color: "#C7222A",
  },
});
