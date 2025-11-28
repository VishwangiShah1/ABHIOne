import { StyleSheet } from "react-native";
import {
  moderateScale,
  scale,
  verticalScale,
} from "../../../res/scaling-utils";

export const styles = StyleSheet.create({
  modalContainer: {
    paddingHorizontal: scale(18),
    paddingBottom: verticalScale(20),
    gap: verticalScale(24),
  },
  innerContainer: {
    gap: verticalScale(16),
  },
  header: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontSize: moderateScale(20),
    fontWeight: "600",
    color: "#000",
    alignSelf: "center",
  },
  detailsText: {
    fontSize: moderateScale(14),
  },
  bold: {
    fontWeight: "bold",
  },
  label: {
    fontSize: moderateScale(14),
    flexDirection: "row",
    alignItems: "center",
  },
  radioGroup: {
    flexDirection: "row",
  },
  radioOption: {
    flexDirection: "row",
    alignItems: "center",
    marginRight: scale(20),
  },
  radioCircle: {
    height: scale(20),
    width: scale(20),
    borderRadius: scale(10),
    borderWidth: 2,
    borderColor: "#333",
    alignItems: "center",
    justifyContent: "center",
    marginRight: scale(8),
  },
  selectedCircle: {
    height: scale(10),
    width: scale(10),
    borderRadius: scale(5),
    backgroundColor: "#C63E32",
  },
  checkboxContainer: {
    flexDirection: "row",
    alignItems: "flex-start",
  },
  checkbox: {
    height: scale(20),
    width: scale(20),
    borderRadius: scale(4),
    borderWidth: 2,
    borderColor: "#555",
    marginRight: scale(10),
    alignItems: "center",
    justifyContent: "center",
  },
  checkedBox: {
    height: scale(12),
    width: scale(12),
    backgroundColor: "#C63E32",
  },
  checkboxLabel: {
    flex: 1,
    fontSize: moderateScale(14),
  },
  primaryButton: {
    backgroundColor: "#C63E32",
    padding: scale(16),
    borderRadius: scale(12),
    alignItems: "center",
    // marginBottom: verticalScale(10),
  },
  disabledButton: {
    backgroundColor: "#DADDE6",
  },
  primaryButtonText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: moderateScale(14),
  },
  redButton: {
    backgroundColor: "#C63E32",
    padding: scale(16),
    borderRadius: scale(12),
    alignItems: "center",
  },
  redButtonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: moderateScale(14),
  },
});
