import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { OTPTimerVar } from "../../../apollo/GlobalState";
import { useReactiveVar } from "@apollo/client";
import { fontSize } from "../../res/theme/fonts";

const TimerComponent = () => {
  const otpTimer = useReactiveVar(OTPTimerVar);

  return (
    <View style={styles.container}>
      <Text style={styles.timerText}>
        ⏱️ Resend OTP after {otpTimer} seconds
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: "flex-start",
  },
  timerText: {
    fontSize: fontSize.font12,
    fontWeight: "bold",
    color: "#C7222A",
  },
});

export default TimerComponent;
