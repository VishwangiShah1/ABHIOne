import React, { useRef } from "react";
import { Modal, SafeAreaView, View } from "react-native";
import { WebView } from "react-native-webview";
import { scale, verticalScale } from "../../../res/scaling-utils";
import Header from "../../Header/Header";
import { styles } from "./style";

const ResetPasswordModal = ({
  showResetWebView,
  setShowResetWebView,
  resetPasswordRedirectUrl,
}) => {
  const webViewRef = useRef(null);

  return (
    <Modal
      visible={showResetWebView}
      animationType="slide"
      onRequestClose={() => setShowResetWebView(false)}
    >
      <SafeAreaView style={styles.resetWebView}>
        <View
          style={{
            marginHorizontal: scale(16),
            marginBottom: verticalScale(-10),
          }}
        >
          <Header
            title={"Reset Password"}
            onPress={() => setShowResetWebView(false)}
          />
        </View>
        <WebView
          ref={webViewRef}
          source={{
            uri: resetPasswordRedirectUrl,
          }}
        />
      </SafeAreaView>
    </Modal>
  );
};

export default ResetPasswordModal;
