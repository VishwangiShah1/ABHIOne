import { StyleSheet } from "react-native";
import { moderateScale, scale, verticalScale } from "../../res/scaling-utils";

export const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: scale(4.8),
  },
  button: {
    width: scale(32),
    height: verticalScale(32),
    alignItems: "center",
    justifyContent: "center",
    borderWidth: scale(1),
    borderRadius: moderateScale(5),
    borderColor: "#d3d3d3",
    backgroundColor: "#f8f9fa",
  },
  buttonText: {
    fontSize: moderateScale(14),
    lineHeight: verticalScale(16.8),
    color: "#333",
    fontWeight: "500",
  },
  disabledButton: {
    borderColor: "#e0e0e0",
    backgroundColor: "#f0f0f0",
  },
  pageContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  pageButton: {
    width: scale(32),
    height: verticalScale(32),
    justifyContent: "center",
    alignItems: "center",
    borderWidth: scale(1),
    borderColor: "#d3d3d3",
    borderRadius: moderateScale(5),
    backgroundColor: "#f8f9fa",
  },
  pageButtonText: {
    fontSize: moderateScale(14),
    lineHeight: verticalScale(16.8),
    color: "#333",
    fontWeight: "600",
  },
  activePageButton: {
    backgroundColor: "#c7222a",
    borderColor: "#c7222a",
  },
  activePageButtonText: {
    color: "#fff",
    fontWeight: "600",
  },
});
