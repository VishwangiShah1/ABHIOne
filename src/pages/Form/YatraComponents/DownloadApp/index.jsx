import React from "react";
import { Image, Linking, TouchableOpacity, View } from "react-native";
import { styles } from "./style";
import App_Store_Icon from "../../../../assets/apple_icon.png";
import Play_Store_Icon from "../../../../assets/playstore_icon.png";

export default function DownloadApp({ image }) {
  const openAppStore = () => {
    const appStoreUrl = "https://apps.apple.com/"; // Replace with your App Store link
    Linking.openURL(appStoreUrl).catch((err) =>
      console.error("Failed to open App Store link:", err)
    );
  };

  const openPlayStore = () => {
    const playStoreUrl = "https://play.google.com/store/apps"; // Replace with your Play Store link
    Linking.openURL(playStoreUrl).catch((err) =>
      console.error("Failed to open Play Store link:", err)
    );
  };
  return (
    <View style={styles.DownloadAppMainView}>
      <View style={{ position: "relative", width: "100%" }}>
        <Image source={image} style={styles.Mobile_Banner_Image} />

        <View style={styles.ButtonsOverlayContainer}>
          <TouchableOpacity style={styles.StoreButton} onPress={openPlayStore}>
            <Image source={Play_Store_Icon} style={styles.StoreIcon} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.StoreButton} onPress={openAppStore}>
            <Image source={App_Store_Icon} style={styles.StoreIcon} />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}
