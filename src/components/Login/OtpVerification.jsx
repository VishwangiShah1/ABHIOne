import React from "react";
import { StyleSheet, Text, View, Animated } from "react-native";
import { OtpInput } from "react-native-otp-entry";
import { moderateScale, scale, verticalScale } from "../../res/scaling-utils";
import { maskEmail, maskPhoneNumber } from "../CommonJS/commonJS";

const OTPVerification = ({
  selectedContact,
  errorMessage,
  shakeAnimation,
  setEnteredOtp,
}) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        The OTP has been sent to{" "}
        {selectedContact.communicationType === "Mobile"
          ? maskPhoneNumber(selectedContact.communicationValue)
          : selectedContact.communicationType === "Email"
          ? maskEmail(selectedContact.communicationValue)
          : selectedContact.communicationValue}
      </Text>
      <OtpInput
        numberOfDigits={6}
        onTextChange={setEnteredOtp}
        focusColor="#C7222A"
        focusStickBlinkingDuration={500}
        secureTextEntry
        theme={{
          containerStyle: styles.otpContainer,
          pinCodeContainerStyle: styles.otpInput,
          pinCodeTextStyle: styles.pinCodeText,
          focusStickStyle: styles.focusStick,
        }}
      />
      {errorMessage ? (
        <Animated.View style={{ transform: [{ translateX: shakeAnimation }] }}>
          <Text style={styles.errorText}>{errorMessage}</Text>
        </Animated.View>
      ) : null}
    </View>
  );
};

export default OTPVerification;

const styles = StyleSheet.create({
  container: {
    marginTop: verticalScale(40),
    gap: verticalScale(8),
  },
  title: {
    fontSize: moderateScale(13),
    lineHeight: verticalScale(16.4),
    color: "#2E2E2E",
    fontFamily: "AnekLatin_400Regular",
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
  errorText: {
    color: "#C7222A",
    fontSize: moderateScale(14),
    lineHeight: verticalScale(15),
    fontFamily: "AnekLatin_400Regular",
    marginTop: verticalScale(5),
  },
});
