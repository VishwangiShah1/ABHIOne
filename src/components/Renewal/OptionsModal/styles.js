import { StyleSheet } from "react-native";
import { moderateScale, scale } from "../../../res/scaling-utils";

export const styles = StyleSheet.create({
  outerContainer: {
    paddingBottom: scale(32),
    paddingTop: scale(10),
    // paddingHorizontal: 16,
    gap: scale(18),
    borderTopLeftRadius: scale(40),
    borderTopRightRadius: scale(40),

    paddingLeft: scale(16),
    paddingRight: scale(8),
  },
  heading: {
    alignSelf: "center",
    fontSize: scale(14),
    lineHeight: 16.8,
    fontWeight: "600",
  },
  checkboxContainer: {
    marginTop: scale(8),
    gap: moderateScale(8),
  },
  conditionRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: moderateScale(16),
    backgroundColor: "#F1F3F6",
    borderRadius: scale(16),
    paddingVertical: scale(16),
  },
  conditionText: {
    fontSize: scale(14),
    lineHeight: 19.2,
    fontWeight: "400",
    color: "#000",
  },
  PreferencesconditionText: {
    fontSize: scale(14),
    lineHeight: 16.8,
    fontWeight: "600",
    color: "#2E2E2E",
  },
  cancelbtn: {
    alignSelf: "center",
  },
  cancelText: {
    fontSize: scale(16),
    lineHeight: 19.2,
    fontWeight: "600",
    color: "#C7222A",
  },
  icon: {},
});
