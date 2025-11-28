import { useEffect, useRef, useState } from "react";
import { Alert, Text, TouchableOpacity, View } from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import { OtpInput } from "react-native-otp-entry";
import fetchWithEncryption from "../../../services/fetchWithEncryption";
import { apisUrls, method } from "../../../utils/constants";
import GenericButton from "../../ButtonsUIs/GenericButton";
import CommonBottomSheet from "../../Modal/BottomSheetModal/BottomSheetModal";
import { styles } from "./style";

export default function EndorshmentOTPModule(props) {
  const {
    otpData,
    requestID,
    setOpenModal,
    isGoBackButton,
    isOtpRefresed,
    onVerificationStatusChange,
    openModal,
    handleOTPClick,
  } = props;

  const [otp, setOtp] = useState("");
  const [resendEnabled, setResendEnabled] = useState(false);
  const [timer, setTimer] = useState(30);
  const timerRef = useRef(null);

  const startTimer = () => {
    setTimer(30);
    setResendEnabled(false);

    if (timerRef.current) clearInterval(timerRef.current);

    timerRef.current = setInterval(() => {
      setTimer((prev) => {
        if (prev <= 1) {
          clearInterval(timerRef.current);
          setResendEnabled(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  useEffect(() => {
    if (openModal) {
      startTimer();
    }
    return () => clearInterval(timerRef.current);
  }, [openModal]);

  useEffect(() => {
    if (!isOtpRefresed) {
      setOtp("");
    }
  }, [isOtpRefresed]);

  const handleResend = () => {
    setOtp("");
    startTimer();
    handleOTPClick();
  };

  const handleVerifyOtp = async () => {
    if (timer === 0) {
      Alert.alert("Error", "OTP has expired. Please request a new one.");
      return;
    }
    if (otp.length !== 6) {
      Alert.alert("Error", "Please enter a valid 6-digit OTP.");
      return;
    }

    const bodyData = {
      agentCode: otpData?.agentCode,
      RequestId: requestID,
      OTPNumber: otp,
      emailId: otpData?.EmailId,
      Mobile: otpData?.MobileNumber,
    };

    try {
      const response = await fetchWithEncryption(
        apisUrls.VALIDATE_OTP_ENDORSEMENT,
        {
          method: method.POST,
          body: JSON.stringify(bodyData),
        }
      );
      const parsedResponse =
        typeof response === "string" ? JSON.parse(response) : response;

      if (parsedResponse?.data == "1") {
        setOtp("");
        setOpenModal(false);
        onVerificationStatusChange(true);
      } else {
        onVerificationStatusChange(false);
        Alert.alert("Error", "OTP verification failed. Please try again.");
      }
    } catch (error) {
      Alert.alert("Error", error.message);
    }
  };

  return (
    <CommonBottomSheet props={{ ...props }}>
      <KeyboardAwareScrollView
        contentContainerStyle={{ flexGrow: 1 }}
        enableOnAndroid={true}
        extraScrollHeight={50} // Adjust this value if needed
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.container}>
          <Text style={styles.title}>Verify your account</Text>
          <Text style={styles.subtitle}>
            We’ve sent an OTP on your registered mobile no. or email Id. Please
            enter it here to continue.
          </Text>
          <View style={styles.EnterOTPContainer}>
            <Text style={styles.EnterOTPTxt}>Enter OTP</Text>

            <OtpInput
              numberOfDigits={6}
              onTextChange={setOtp}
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
          </View>

          <View style={{ marginBottom: 30 }}>
            <GenericButton title={"Verify OTP"} onPress={handleVerifyOtp} />
            {resendEnabled ? (
              <TouchableOpacity
                style={styles.resendOtpContainer}
                onPress={handleResend}
              >
                <Text style={styles.resendOtpText}>Resend OTP</Text>
              </TouchableOpacity>
            ) : (
              <View style={styles.resendOtpContainer}>
                <Text style={styles.timerText}>Send OTP again in {timer}s</Text>
              </View>
            )}
          </View>
        </View>
      </KeyboardAwareScrollView>
    </CommonBottomSheet>
  );
}
