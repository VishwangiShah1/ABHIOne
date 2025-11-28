import { useNavigation, useRoute } from "@react-navigation/native";
import { useEffect, useState } from "react";
import { View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { WebView } from "react-native-webview";
import { KYCStatus } from "../../../../../apollo/GlobalState"; // Ensure this is properly updated somewhere
import { styles } from "./style";

const KYCWebView = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const kycUrl = route.params?.kycUrl;

  const initialKYCStatus = KYCStatus();
  console.log("Initial KYC Status:", initialKYCStatus);

  const [kycSuccess, setKycSuccess] = useState(false);
  useEffect(() => {
    const checkKYCStatus = () => {
      const currentStatus = KYCStatus();
      console.log("Current KYC Status:", currentStatus);

      if (!initialKYCStatus && currentStatus) {
        console.log("KYC Successful, closing WebView...");
        setKycSuccess(true);
      }
    };

    // const interval = setInterval(checkKYCStatus, 1000);

    // return () => clearInterval(interval);
  }, [initialKYCStatus]);

  useEffect(() => {
    if (kycSuccess) {
      navigation.goBack();
    }
  }, [kycSuccess]);

  return (
    <SafeAreaView style={styles.safeAreaView}>
      {kycUrl ? <WebView source={{ uri: kycUrl }} /> : <View />}
    </SafeAreaView>
  );
};

export default KYCWebView;
