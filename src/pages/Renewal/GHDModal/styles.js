import { StyleSheet } from "react-native";
import { scale, verticalScale } from "../../../res/scaling-utils";
import { moderateScale } from "react-native-size-matters";

export const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: scale(16),
    paddingBottom: verticalScale(20),
  },

  header: {
    marginBottom: verticalScale(20),
  },
  title: {
    fontSize: moderateScale(20),
    fontWeight: "600",
    color: "#000",
  },
  subtitle: {
    fontSize: moderateScale(15),
    fontWeight: "400",
    color: "#2E2E2E",
    lineHeight: moderateScale(20),
    marginBottom: verticalScale(20),
  },

  memberAndCheckbox: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: verticalScale(10),
    justifyContent: "space-between",
  },
  memberName: {
    fontWeight: "600",
    fontSize: moderateScale(16),
    color: "#000",
    flexWrap: "wrap",
    // borderWidth: 1,
    width: "55%",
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
    height: verticalScale(20),
    width: scale(20),
    borderRadius: moderateScale(10),
    borderWidth: 2,
    borderColor: "#c0392b",
    alignItems: "center",
    justifyContent: "center",
    marginRight: scale(6),
  },
  selectedCircle: {
    height: verticalScale(10),
    width: verticalScale(10),
    borderRadius: moderateScale(5),
    backgroundColor: "#c0392b",
  },
  label: {
    fontSize: moderateScale(14),
    fontWeight: "500",
    color: "#444",
  },
  remarksInput: {
    marginTop: verticalScale(8),
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: moderateScale(10),
    padding: moderateScale(10),
    textAlignVertical: "top",
    backgroundColor: "#f9f9f9",
    fontSize: moderateScale(12),
    color: "#333",
  },
  buttonRow: {
    marginTop: verticalScale(24),
  },
});
