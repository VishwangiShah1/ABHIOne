import React, { useRef } from "react";
import { Modal, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { WebView } from "react-native-webview";
import { scale, verticalScale } from "../../../res/scaling-utils";
import Header from "../../Header/Header";
import { styles } from "./style";
import { useNavigation, useRoute } from "@react-navigation/native";

const ModifyWebviewModel = () => {
  const webViewRef = useRef(null);
  const navigation = useNavigation();
  const route = useRoute();

  const { url: redirectUrl, redirectionType } = route.params || {};

  console.log("Redirect URL:", redirectUrl);
  console.log("Redirection Type:", redirectionType);

  return (
    <SafeAreaView style={styles.resetWebView}>
      <View style={styles.headerWrapper}>
        <Header
          title={redirectionType || "Renew"}
          onPress={() => {
            navigation.goBack();
          }}
        />
      </View>
      <WebView
        ref={webViewRef}
        source={{
          uri: redirectUrl,
        }}
      />
    </SafeAreaView>
  );
};

export default ModifyWebviewModel;
