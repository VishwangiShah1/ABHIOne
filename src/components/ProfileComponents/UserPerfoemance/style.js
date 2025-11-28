import { StyleSheet } from "react-native";
import { scale, verticalScale, moderateScale } from "react-native-size-matters";

const styles = StyleSheet.create({
  gradientBackground: {
    borderRadius: moderateScale(16),
    backgroundColor: "white",
  },
  container: {
    backgroundColor: "#fff",
    borderRadius: moderateScale(16),
    height: 45,
    justifyContent: "center",
  },
  headingContainer: {
    flexDirection: "row",
  },
  btnContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    gap: scale(10),
    width: "45%",
  },
  activeBtn: {
    backgroundColor: "#c7222a",
  },
  activeText: {
    color: "white",
    fontWeight: "500",
    fontSize: moderateScale(14),
  },
  btnText: {
    color: "#000",
    fontWeight: "500",
    fontSize: moderateScale(14),
  },
  btnBackground: {
    paddingHorizontal: scale(8),
    paddingVertical: verticalScale(5),
    borderRadius: moderateScale(16),
    backgroundColor: "#fff",
  },
  textContainer: {
    flexWrap: "wrap",
    width: "52%",
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontSize: moderateScale(18),
    fontWeight: "600",
    paddingHorizontal: scale(12),
    paddingVertical: verticalScale(8),
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: scale(12),
    paddingVertical: verticalScale(8),
  },
  keyText: {
    fontSize: moderateScale(13),
    fontWeight: "500",
    color: "#4c4c4c",
    width: "70%",
  },
  valueText: {
    fontSize: moderateScale(13),
    color: "#4c4c4c",
    fontWeight: "400",
    flexWrap: "wrap",
  },
  errorText: {
    fontSize: moderateScale(14),
    textAlign: "center",
  },
});

export default styles;
