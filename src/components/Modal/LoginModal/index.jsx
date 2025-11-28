// LoginModal.js
import React, { useRef, useState } from "react";
import { Modal, SafeAreaView, View } from "react-native";
import { WebView } from "react-native-webview";
import { scale, verticalScale } from "../../../res/scaling-utils";
import Header from "../../Header/Header";
import { styles } from "./style";
import { checkADFSLogin, checkCyberArkLogin } from "../../../pages/Login/api";
import {
  AgentCodeDataVar,
  AgentCodeState,
} from "../../../../apollo/GlobalState";
import { useNavigation } from "@react-navigation/native";
import Toast from "react-native-toast-message";

const LoginModal = ({
  showLoginWebView,
  setShowLoginWebView,
  loginRedirectUrl,
  userName,
}) => {
  const webViewRef = useRef(null);
  const navigation = useNavigation();

  const handleNavigationStateChange = async (navState) => {
    const { url } = navState;

    const showToast = (type, message) => {
      Toast.show({
        type,
        position: "bottom",
        text1: message,
        visibilityTime: 3000,
        bottomOffset: 100,
        swipeable: false,
      });
    };

    const getIdToken = (url) => {
      const urlParts = url.split("#");
      if (urlParts.length <= 1) return null;
      const urlParams = new URLSearchParams(urlParts[1]);
      return urlParams.get("id_token");
    };

    const handleLoginSuccess = (data) => {
      AgentCodeState(data?.agentCode);
      AgentCodeDataVar(data);
      setShowLoginWebView(false);
      navigation.reset({ index: 0, routes: [{ name: "BottomTabs" }] });
      showToast("success", "Successfully Logged In !!");
    };

    const handleLogin = async (authFunction, errorCode) => {
      try {
        const idToken = getIdToken(url);
        if (!idToken) {
          console.error("Failed to extract login token !!");
          return;
        }

        const res = await authFunction(idToken, userName);
        if (res?.data && res?.isSuccess && res?.statusCode === 200) {
          console.log(`${authFunction.name} login successfull !! :`, res.data);
          handleLoginSuccess(res.data);
        } else {
          console.error("Login Failed:", res?.message);
          setShowLoginWebView(false);
          showToast(
            "error",
            `ERR${errorCode} : Some Error Occurred! Please Try Again.`
          );
        }
      } catch (error) {
        console.error("Error processing login:", error);
        setShowLoginWebView(false);
        showToast(
          "error",
          `ERR${errorCode + 1} : Some Error Occurred! Please Try Again.`
        );
      } finally {
        setShowLoginWebView(false);
      }
    };

    if (url.includes("/adfs/loginstatus")) {
      await handleLogin(checkADFSLogin, 101);
    } else if (url.includes("/loginstatus")) {
      await handleLogin(checkCyberArkLogin, 103);
    }
  };

  return (
    <Modal
      visible={showLoginWebView}
      animationType="slide"
      onRequestClose={() => setShowLoginWebView(false)}
    >
      <SafeAreaView style={styles.resetWebView}>
        <View
          style={{
            marginHorizontal: scale(16),
            marginBottom: verticalScale(-10),
          }}
        >
          <Header title={"Login"} onPress={() => setShowLoginWebView(false)} />
        </View>
        <WebView
          ref={webViewRef}
          source={{
            uri: loginRedirectUrl,
          }}
          onNavigationStateChange={handleNavigationStateChange}
        />
      </SafeAreaView>
    </Modal>
  );
};

export default LoginModal;
