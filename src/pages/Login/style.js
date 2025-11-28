import { Platform, StyleSheet } from "react-native";
import { moderateScale, scale, verticalScale } from "../../res/scaling-utils";

export const styles = StyleSheet.create({
  safeAreaView: {
    flex: 1,
    paddingTop: Platform.OS === "ios" ? verticalScale(0) : verticalScale(14),
    paddingBottom:
      Platform.OS === "ios" ? verticalScale(-30) : verticalScale(0),
    backgroundColor: "#F7F7F7",
  },
  container: {
    flex: 1,
    marginHorizontal: scale(16),
    paddingTop: verticalScale(30),
  },
  welcomeText: {
    fontWeight: "600",
    fontSize: moderateScale(25),
    lineHeight: verticalScale(28),
  },
  subText: {
    fontWeight: "600",
    fontSize: moderateScale(24),
    lineHeight: verticalScale(28),
  },
  textInput: {
    marginTop: verticalScale(40),
    height: verticalScale(45),
  },
  inputLabel: {
    fontSize: moderateScale(12),
    fontWeight: "500",
    lineHeight: verticalScale(12),
    color: "#979CAE",
  },
  inputOutline: {
    borderRadius: moderateScale(12),
    borderWidth: 1,
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 1,
  },
  errorText: {
    color: "#C7222A",
    fontSize: moderateScale(11),
    fontWeight: "400",
    marginTop: verticalScale(5),
  },
  buttonContainer: {
    flexDirection: "row",
    marginTop: verticalScale(30),
    columnGap: scale(10),
  },
  button: {
    borderRadius: moderateScale(12),
    flex: 1,
    textAlign: "center",
    justifyContent: "center",
  },
  buttonLabel: {
    fontWeight: "500",
    fontSize: moderateScale(16),
    flex: 1,
  },
  resetPassword: {
    alignSelf: "center",
    marginTop: verticalScale(17),
  },
  back: {
    alignSelf: "center",
    marginTop: verticalScale(10),
  },
  resetPasswordText: {
    color: "#C7222A",
    fontWeight: "500",
    fontSize: moderateScale(13),
    lineHeight: verticalScale(16.4),
  },
  resendTitle: {
    fontSize: moderateScale(13),
    fontFamily: "AnekLatin_400Regular",
    lineHeight: verticalScale(16.4),
    color: "#666666",
  },
  timerText: {
    color: "#C7222A",
    fontWeight: "800",
    fontSize: moderateScale(15),
    lineHeight: verticalScale(15.4),
  },
  fullWidthButton: {
    marginTop: verticalScale(20),
    borderRadius: moderateScale(12),
    textAlign: "center",
    justifyContent: "center",
  },
  fullWidthLable: {
    fontWeight: "500",
    fontSize: moderateScale(16),
    flex: 1,
  },
});
