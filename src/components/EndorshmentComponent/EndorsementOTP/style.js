import { StyleSheet } from "react-native";
import {
  moderateScale,
  scale,
  verticalScale,
} from "../../../res/scaling-utils";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: scale(20),
    justifyContent: "center",
  },
  title: {
    fontSize: scale(20),
    fontWeight: "600",
    marginBottom: verticalScale(30),
    textAlign: "center",
    color: "#202428",
  },
  subtitle: {
    fontSize: scale(14),
    color: "#6c757d",
    marginBottom: verticalScale(25),
  },
  EnterOTPContainer: {
    gap: verticalScale(16),
    marginBottom: verticalScale(20),
  },
  EnterOTPTxt: {
    fontSize: moderateScale(16),
    fontWeight: "500",
    color: "#202428",
  },
  otpContainer: {
    flexDirection: "row",
    gap: scale(8),
  },
  otpInput: {
    width: scale(40),
    height: verticalScale(40),
    borderWidth: 0.8,
    borderColor: "lightgrey",
    backgroundColor: "#fff",
    borderRadius: moderateScale(8),
    padding: moderateScale(8),
  },
  pinCodeText: {
    fontSize: moderateScale(20),
    textAlign: "center",
    fontFamily: "AnekLatin_400Regular",
  },
  focusStick: {
    height: verticalScale(20),
    backgroundColor: "#C7222A",
  },
  activeOtpInput: {
    borderColor: "#C7222A",
    color: "#C7222A",
  },
  inactiveOtpInput: {
    borderColor: "#DBDBDB",
  },
  resendContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: verticalScale(20),
  },
  resendText: {
    fontSize: scale(14),
    color: "#6c757d",
  },
  resendButton: {
    fontSize: scale(16),
    color: "#706C6C",
    marginLeft: scale(5),
  },
  timerText: {
    fontSize: scale(15),
    color: "#6c757d",
    // marginLeft: scale(5),
  },
  cancelButton: {
    fontSize: scale(16),
    color: "#C7222A",
    fontWeight: "600",
    textAlign: "center",
    marginBottom: verticalScale(30),
  },
  resendOtpContainer: {
    justifyContent: "center",
    alignItems: "center",
    // borderWidth: 1,
    paddingVertical: verticalScale(8),
  },
  resendOtpText: {
    color: "#C7222A",
    fontSize: scale(15),
    fontWeight: "500",
  },
});
