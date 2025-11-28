import { useFocusEffect } from "@react-navigation/native";
import React, { useCallback, useRef } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { WebView } from "react-native-webview";
import { styles } from "./style.js";

export default function MISWebViewScreen() {
  const webViewRef = useRef(null);

  const handleNavigationStateChange = (navState) => {
    console.log(navState);
    if (navState.url.includes("unwanted-url.com")) {
      webViewRef.current.stopLoading();
      return false;
    }
  };

  useFocusEffect(
    useCallback(() => {
      if (webViewRef.current) {
        webViewRef.current.reload();
      }
    }, [])
  );

  return (
    <SafeAreaView style={styles.safeAreaView}>
      <WebView
        ref={webViewRef}
        source={{
          uri: "https://insights.adityabirlahealth.com/#/signin",
        }}
        style={{ flex: 1 }}
        onNavigationStateChange={handleNavigationStateChange}
      />
    </SafeAreaView>
  );
}
