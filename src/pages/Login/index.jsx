import AsyncStorage from "@react-native-async-storage/async-storage";
import { useNavigation } from "@react-navigation/native";
import { useEffect, useRef, useState } from "react";
import {
  Animated,
  Keyboard,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  Vibration,
  View,
} from "react-native";
import { Button, TextInput } from "react-native-paper";
import { SafeAreaView } from "react-native-safe-area-context";
import Toast from "react-native-toast-message";
import { AgentCodeState } from "../../../apollo/GlobalState";
import UpdateAlert from "../../../src/pages/ExpoOTAUpdate/Expo_OTA_Update";
import { maskEmail, maskPhoneNumber } from "../../components/CommonJS/commonJS";
import OTPVerification from "../../components/Login/OtpVerification";
import LoginModal from "../../components/Modal/LoginModal";
import SendOtpModal from "../../components/Modal/OtpModal";
import ResetPasswordModal from "../../components/Modal/RestModal";
import OverlayLoadingComponent from "../../components/OverlayLoadingComponent";
import { scale, verticalScale } from "../../res/scaling-utils";
import LOGIN_SVG from "./../../assets/Login/female-pilates-blogger-shares-fitness-tips.svg";
// import {
//   PERMISSIONS,
//   requestDefaultPermissions,
// } from "./../../utils/Permissions";
import analytics from "@react-native-firebase/analytics";
import Constants from "expo-constants";
import { env } from "../../utils/constants";
import {
  gaEventClickName,
  gaEventName,
  gaScreenViewConstant,
} from "../../utils/stringConstants";
import { SessionIdState, TokenState } from "../../../apollo/GlobalState";
import {
  getcontactdetailsbyagentcode,
  login,
  resetPassword,
  sendOtp,
  validateOtp,
} from "./api";
import { styles } from "./style";
import { gaCustomEvent, gaScreenView } from "../../utils/commonFunctions";

export default function Login() {
  const navigation = useNavigation();
  const [userName, setUserName] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [openOtpModal, setOpenOtpModal] = useState(false);
  const [contactInfo, setContactInfo] = useState([]);
  const [selectedContact, setSelectedContact] = useState({
    communicationType: "",
    communicationValue: "",
  });
  const shakeAnimation = useRef(new Animated.Value(0)).current;
  const [agentFirstName, setAgentFirstName] = useState(null);
  const [enteredOtp, setEnteredOtp] = useState("");
  const [requestId, setRequestId] = useState(null);
  const [timer, setTimer] = useState(30);
  const [isResendDisabled, setIsResendDisabled] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [showLoginWebView, setShowLoginWebView] = useState(false);
  const [showResetWebView, setShowResetWebView] = useState(false);
  const [loginRedirectUrl, setLoginRedirectUrl] = useState("");
  const [resetPasswordRedirectUrl, setResetPasswordRedirectUrl] = useState("");
  const appVersion = Constants.expoConfig.version;
  useEffect(() => {
    const fetchAgentName = async () => {
      try {
        const name = await AsyncStorage.getItem("AgentFirstName");
        setAgentFirstName(name || "");
      } catch (error) {
        console.error("Error fetching agent name:", error);
        setAgentFirstName("Guest");
      }
    };

    fetchAgentName();
  }, []);

  const triggerShakeAnimation = () => {
    Vibration.vibrate(500);
    Animated.sequence([
      Animated.timing(shakeAnimation, {
        toValue: 10,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(shakeAnimation, {
        toValue: -10,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(shakeAnimation, {
        toValue: 0,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();
  };

  // useEffect(() => {
  //   const requestPermissions = async () => {
  //     const permissionsGranted = await requestDefaultPermissions();
  //     console.log(
  //       "Camera permission granted:" + permissionsGranted[PERMISSIONS.CAMERA]
  //     );
  //     //   console.log(
  //     //     "Location permission granted:" +
  //     //       permissionsGranted[PERMISSIONS.LOCATION]
  //     //   );
  //   };
  //   requestPermissions();
  // }, []);

  const handleLogin = async () => {
    // gaScreenView(gaScreenViewConstant.loginScreen);
    gaCustomEvent(gaEventName.loginButtonClick, {
      button_type: gaEventClickName.Button,
    });
    Keyboard.dismiss();

    if (!userName.trim()) {
      triggerShakeAnimation();
      setErrorMessage("Username is required");
      return;
    }

    try {
      const redirect_url = await login(userName);

      if (redirect_url) {
        setLoginRedirectUrl(redirect_url);
        setShowLoginWebView(true);
        setErrorMessage("");
      } else {
        throw new Error("Redirect URL is missing.");
      }
    } catch (error) {
      triggerShakeAnimation();
      setErrorMessage(error.message);
    }
  };

  const handleRestPassword = async () => {
    // gaScreenView(gaScreenViewConstant.loginScreen);
    gaCustomEvent(gaEventName.ResetPasswordClick, {
      button_type: gaEventClickName.Button,
    });
    Keyboard.dismiss();
    if (!userName.trim()) {
      triggerShakeAnimation();
      setErrorMessage("Username is required");
      return;
    }
    try {
      const redirect_url = await resetPassword(userName);

      if (redirect_url) {
        setResetPasswordRedirectUrl(redirect_url);
        setShowResetWebView(true);
        setErrorMessage("");
      } else {
        throw new Error("Redirect URL is missing.");
      }
    } catch (error) {
      triggerShakeAnimation();
      setErrorMessage(error.message);
    }
  };

  const handleLoginWithOTP = async () => {
    // gaScreenView(gaScreenViewConstant.loginScreen);
    gaCustomEvent(gaEventName.loginWithOtpClick, {
      button_type: gaEventClickName.Button,
    });
    Keyboard.dismiss();
    setIsLoading(true);
    if (!userName.trim()) {
      setIsLoading(false);
      triggerShakeAnimation();
      setErrorMessage("Username is required");
      return;
    }
    setErrorMessage("");
    AgentCodeState(userName);
    const response = await getcontactdetailsbyagentcode();
    if (response.isSuccess) {
      setIsLoading(false);
      setOpenOtpModal(true);
      setContactInfo(response?.data?.contactInfo);
      analytics().logLogin({ method: "ABHI_Login_Screen" });
    } else {
      setIsLoading(false);
      triggerShakeAnimation();
      setErrorMessage(response);
    }
    setIsLoading(false);
  };

  const handleValidateOTP = async () => {
    Keyboard.dismiss();
    setIsLoading(true);
    if (enteredOtp && enteredOtp.length === 6) {
      setErrorMessage("");
      const { communicationType, communicationValue } = selectedContact;
      const isMobile = communicationType === "Mobile";
      const response = await validateOtp(
        isMobile ? communicationValue : "",
        isMobile ? "" : communicationValue,
        enteredOtp,
        requestId
      );
      const sessionId = response?.sessionId;
      const token = response?.token;

      if (sessionId) {
        SessionIdState(sessionId);
        await AsyncStorage.setItem("sessionId", sessionId);
      }
      if (token) {
        TokenState(token);
        await AsyncStorage.setItem("token", token);
      }
      if (response?.isSuccess) {
        setIsLoading(false);
        // gaScreenView(gaScreenViewConstant.loginScreen);
        gaCustomEvent(gaEventName.OtpVerifyClick, {
          button_type: gaEventClickName.Button,
        });
        navigation.reset({
          index: 0,
          routes: [
            {
              name: "BottomTabs",
              params: { teamList: response?.data?.teamList },
            },
          ],
        });
        Toast.show({
          type: "success",
          position: "bottom",
          text1: response?.message,
          text2: "You have successfully logged in.",
          visibilityTime: 3000,
          bottomOffset: 100,
          swipeable: false,
        });
      } else {
        setIsLoading(false);
        triggerShakeAnimation();
        setErrorMessage(response);
      }
    } else {
      setIsLoading(false);
      triggerShakeAnimation();
      setErrorMessage("Please enter valid OTP");
    }
    setIsLoading(false);
  };

  const handleSendOTP = async () => {
    // gaScreenView(gaScreenViewConstant.loginScreen);
    gaCustomEvent(gaEventName.LoginResendClick, {
      button_type: gaEventClickName.Button,
    });
    Keyboard.dismiss();
    setIsLoading(true);
    setIsResendDisabled(true);
    setTimer(30);
    setEnteredOtp("");
    const { communicationType, communicationValue } = selectedContact;
    const isMobile = communicationType === "Mobile";

    const response = await sendOtp(
      isMobile ? communicationValue : "",
      isMobile ? "" : communicationValue
    );
    if (response?.isSuccess) {
      setIsLoading(false);
      setRequestId(response?.data?.requestId);
      Toast.show({
        type: "success",
        position: "bottom",
        text1: `OTP sent to ${
          isMobile
            ? maskPhoneNumber(communicationValue)
            : maskEmail(communicationValue)
        }`,
        visibilityTime: 3000,
        bottomOffset: 100,
        swipeable: false,
      });
    }
    setIsLoading(false);
  };

  useEffect(() => {
    if (selectedContact.communicationValue != "") {
      handleSendOTP();
    }
  }, [selectedContact]);

  useEffect(() => {
    let interval;
    if (isResendDisabled && requestId != null) {
      interval = setInterval(() => {
        setTimer((prev) => {
          if (prev <= 1) {
            clearInterval(interval);
            setIsResendDisabled(false);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isResendDisabled, requestId]);

  const handleBackToLogin = () => {
    // gaScreenView(gaScreenViewConstant.loginScreen);
    gaCustomEvent(gaEventName.BackToLoginClick, {
      button_type: gaEventClickName.Button,
    });
    setSelectedContact({
      communicationType: "",
      communicationValue: "",
    });
    setTimer(30);
    setRequestId(null);
    setEnteredOtp("");
    setContactInfo([]);
    setErrorMessage("");
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
      <SafeAreaView style={styles.safeAreaView}>
        <UpdateAlert />
        <View style={styles.container}>
          <View>
            <Text style={styles.welcomeText}>
              Hi{agentFirstName ? ` ${agentFirstName},` : ","}
            </Text>
            <Text style={styles.subText}>
              Welcome to Aditya Birla Health Insurance!
            </Text>
          </View>

          {requestId === null ? (
            <>
              <TextInput
                label={
                  <Text style={styles.inputLabel}>
                    AgentCode/Email/IRDA License Number
                  </Text>
                }
                value={userName}
                onChangeText={(text) => {
                  setUserName(text);
                  setErrorMessage("");
                }}
                mode="outlined"
                activeOutlineColor="#4C4C4C"
                outlineStyle={[
                  styles.inputOutline,
                  { borderColor: errorMessage ? "#C7222A" : "#F1F3F6" },
                ]}
                style={styles.textInput}
                error={!!errorMessage}
                maxLength={20}
                autoCapitalize="characters"
              />
              {errorMessage ? (
                <Animated.View
                  style={{ transform: [{ translateX: shakeAnimation }] }}
                >
                  <Text style={styles.errorText}>{errorMessage}</Text>
                </Animated.View>
              ) : null}
              <View style={styles.buttonContainer}>
                <Button
                  mode="contained"
                  buttonColor="#C7222A"
                  onPress={handleLogin}
                  style={styles.button}
                  labelStyle={styles.buttonLabel}
                  // disabled={true}
                >
                  Login
                </Button>
                <LoginModal
                  showLoginWebView={showLoginWebView}
                  setShowLoginWebView={setShowLoginWebView}
                  loginRedirectUrl={loginRedirectUrl}
                  userName={userName}
                />
                <Button
                  mode="contained"
                  buttonColor="#C7222A"
                  onPress={handleLoginWithOTP}
                  style={styles.button}
                  labelStyle={styles.buttonLabel}
                >
                  Login with OTP
                </Button>
              </View>
              <TouchableOpacity
                onPress={handleRestPassword}
                style={styles.resetPassword}
                // disabled={true}
              >
                <Text style={styles.resetPasswordText}>Reset Password</Text>
              </TouchableOpacity>
              {
                // ! Remove this block before pushing to production
                <Text
                  style={{
                    position: "absolute",
                    top: 0,
                    alignSelf: "center",
                    color: "grey",
                    fontSize: scale(10),
                  }}
                >
                  v{appVersion}
                </Text>
              }
              <ResetPasswordModal
                showResetWebView={showResetWebView}
                setShowResetWebView={setShowResetWebView}
                resetPasswordRedirectUrl={resetPasswordRedirectUrl}
              />
            </>
          ) : (
            <>
              <OTPVerification
                selectedContact={selectedContact}
                errorMessage={errorMessage}
                shakeAnimation={shakeAnimation}
                setEnteredOtp={setEnteredOtp}
              />
              <Button
                mode="contained"
                buttonColor="#C7222A"
                onPress={handleValidateOTP}
                style={styles.fullWidthButton}
                labelStyle={styles.fullWidthLable}
              >
                Verify & Login
              </Button>
              <TouchableOpacity
                onPress={handleSendOTP}
                style={styles.resetPassword}
                disabled={isResendDisabled}
              >
                {!isResendDisabled ? (
                  <Text style={styles.resetPasswordText}>Resend OTP</Text>
                ) : (
                  <Text style={styles.resendTitle}>
                    Send OTP again in{" "}
                    <Text style={styles.timerText}>{timer}</Text> seconds
                  </Text>
                )}
              </TouchableOpacity>
              <TouchableOpacity onPress={handleBackToLogin} style={styles.back}>
                <Text style={styles.resetPasswordText}>{"<< Back"}</Text>
              </TouchableOpacity>
            </>
          )}
        </View>
        <View>
          <LOGIN_SVG width={"100%"} height={verticalScale(305)} />
        </View>
        <SendOtpModal
          openModal={openOtpModal}
          setOpenModal={setOpenOtpModal}
          contactInfo={contactInfo}
          setSelectedContact={setSelectedContact}
          skipOTP={env === "uat" ? true : false}
        />
        <OverlayLoadingComponent
          isVisible={isLoading}
          errorMessage={"Loading..."}
        />
      </SafeAreaView>
    </TouchableWithoutFeedback>
  );
}
