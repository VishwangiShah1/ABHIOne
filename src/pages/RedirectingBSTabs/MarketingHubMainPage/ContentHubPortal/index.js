import { useFocusEffect, useNavigation } from "@react-navigation/native";
import React, { useCallback, useRef } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { WebView } from "react-native-webview";
import Header from "../../../../components/Header/Header";
import { styles } from "./style.js";

export default function ContentHubPortalWVS() {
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
      <Header title={"Content Hub Portal"} onPress={handleBackNavigation} />
      <WebView
        ref={webViewRef}
        source={{
          uri: "https://abhimarketingcontenthub.com/contenthub/index.php/home/index",
        }}
        style={{ flex: 1 }}
        onNavigationStateChange={handleNavigationStateChange}
      />
    </SafeAreaView>
  );
}
