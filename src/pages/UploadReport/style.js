import { Platform, StyleSheet } from "react-native";
import { moderateScale, scale, verticalScale } from "../../res/scaling-utils";

export const styles = StyleSheet.create({
  SafeAreaView: {
    flex: 1,
    paddingTop: Platform.OS === "ios" ? 0 : verticalScale(14),
    marginHorizontal: scale(16),
  },
  headerWrapper: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  titleText: {
    fontSize: scale(20),
    fontWeight: "500",
  },
  mainContainer: {
    backgroundColor: "#fff",
    paddingHorizontal: scale(16),
    gap: verticalScale(16),
    borderRadius: scale(12),
    paddingVertical: verticalScale(20),
    marginVertical: verticalScale(20),
  },
  radioBtnContainer: {},
  radioContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  radioButtonContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  circle: {
    width: scale(20),
    height: scale(20),
    borderRadius: scale(10),
    borderColor: "#000",
    marginRight: scale(10),
    justifyContent: "center",
    alignItems: "center",
  },

  label: {
    fontSize: scale(16),
  },
  icon: {
    width: scale(16),
    height: scale(16),
  },
  submitBtn: {
    paddingHorizontal: scale(16),
    paddingVertical: verticalScale(10),
    backgroundColor: "#c7222a",
    width: "35%",
    borderRadius: moderateScale(13),
    alignItems: "center",
  },
  submitText: {
    fontSize: moderateScale(16),
    fontWeight: "500",
    color: "#fff",
  },
  disabledBtn: {
    backgroundColor: "#afb3c0",
  },
  disabledText: {
    color: "#fff",
  },
});
