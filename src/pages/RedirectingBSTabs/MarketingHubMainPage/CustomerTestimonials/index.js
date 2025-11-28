import { useFocusEffect, useNavigation } from "@react-navigation/native";
import React, { useCallback, useRef } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { WebView } from "react-native-webview";
import Header from "../../../../components/Header/Header";
import { styles } from "./style.js";

export default function CustomerTestimonialsWVS() {
  const webViewRef = useRef(null);
  const navigation = useNavigation();

  const handleNavigationStateChange = (navState) => {
    console.log(navState);
    if (navState.url.includes("unwanted-url.com")) {
      webViewRef.current.stopLoading();
      return false;
    }
  };
  const handleBackNavigation = () => {
    navigation.goBack();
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
      <Header title={"Customer Testimonials"} onPress={handleBackNavigation} />
      <WebView
        ref={webViewRef}
        source={{
          uri: "https://www.youtube.com/playlist?list=PLfHGRTdw3O3Pp0O3pJKDciMJlqHuPoS3m",
        }}
        style={{ flex: 1 }}
        onNavigationStateChange={handleNavigationStateChange}
      />
    </SafeAreaView>
  );
}
