import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Alert,
  Image,
  Linking,
} from "react-native";
import styles from "./style";
import QRCode from "react-native-qrcode-svg";
import Icon from "react-native-vector-icons/MaterialIcons";
import { LinearGradient } from "expo-linear-gradient";
import SHARE_ICON from "../../../assets/Your_Profile/icon_profile_share.svg";
import { Share } from "react-native";
import * as Clipboard from "expo-clipboard";

const QRCodeComponent = ({ profileQRCode, profileLink }) => {
  const copyToClipboard = async () => {
    await Clipboard.setStringAsync(profileLink || "N/A");
    // Alert.alert("Copied!", "Link copied to clipboard!");
  };
  const handleLinkPress = () => {
    if (profileLink) {
      Linking.openURL(profileLink);
    } else {
      Alert.alert("No Profile Link Available", "Please try again later.");
    }
  };
  const handleSharePress = async () => {
    if (profileLink) {
      try {
        await Share.share({
          message: `Check out my profile: ${profileLink}`, // Customize the message as needed
          url: profileLink, // Use the URL directly for sharing
        });
      } catch (error) {
        console.error("Error sharing the profile link: ", error); // Detailed error logging
        Alert.alert("Error", "Could not share the profile link.");
      }
    } else {
      Alert.alert("No Profile Link Available", "Please try again later.");
    }
  };

  return (
    <View style={styles.container}>
      {/* QR Code Section */}
      <View style={styles.qrCodeWrapper}>
        {profileQRCode ? (
          <Image
            source={{ uri: `data:image/png;base64,${profileQRCode}` }}
            style={{ width: 130, height: 130 }}
            resizeMode="contain"
          />
        ) : (
          <Text style={styles.subtitle}>No QR Code Available</Text>
        )}
      </View>

      {/* Text Section */}
      <View style={styles.textWrapper}>
        <Text style={styles.title}>Your Agent Code</Text>
        <Text style={styles.subtitle}>
          Copy or scan your Agent Code/QR here.
        </Text>
      </View>

      {/* Input Container with Gradient */}
      <LinearGradient
        colors={["#F9FAFB", "#F7F7F8", "#EFF0F1"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.inputContainer}
      >
        <Text style={styles.input} numberOfLines={1} ellipsizeMode="tail">
          {profileLink || "No profile link available"}
        </Text>
        <View style={styles.iconWrapper}>
          <TouchableOpacity onPress={copyToClipboard} style={styles.iconButton}>
            <Icon name="content-copy" size={16} color="#767D93" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconButton} onPress={handleLinkPress}>
            <Icon name="link" size={16} color="#767D93" />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.iconButton}
            onPress={handleSharePress}
          >
            <SHARE_ICON height={16} width={16} />
          </TouchableOpacity>
        </View>
      </LinearGradient>
    </View>
  );
};

export default QRCodeComponent;
