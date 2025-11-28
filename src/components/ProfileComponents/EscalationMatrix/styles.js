import { StyleSheet } from "react-native";
import { moderateScale, verticalScale } from "../../../res/scaling-utils";

export const styles = StyleSheet.create({
  container: {
    backgroundColor: "#fff",
    padding: moderateScale(16),
    borderRadius: moderateScale(10),
  },
  errorText: {
    fontSize: moderateScale(14),
    textAlign: "center",
  },
  gradientBackground: {
    padding: 16,
    borderRadius: moderateScale(16),
    backgroundColor: "white",
  },
  level: {
    fontSize: 16,
    fontWeight: "500",
    marginBottom: verticalScale(8),
    color: "#db6565",
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: verticalScale(5),
  },
  firstNameValue: {
    fontWeight: "400",
    color: "#7c2279",
  },
  label: {
    fontWeight: "400",
    color: "#4c4c4c",
  },
  value: {
    maxWidth: "60%",
    flexWrap: "wrap",
    color: "#2e2e2e",
    flex: 1,
    textAlign: "right",
  },
});
