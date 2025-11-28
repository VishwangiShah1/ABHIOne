import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Modal,
  Pressable,
  Image,
  Platform,
} from "react-native";
import PLUS_ICON from "../assets/PLUS_ICON.svg";
import MINUS_ICON from "../assets/MINUS_ICON.svg";
import { fontSize, fontWeight, lineHeight } from "../res/theme/fonts";
import colors from "../res/theme/colors";
import {
  borderRadius,
  spacing,
  shadowOpacityElevation,
  ShadowRadius,
} from "../res/dimension";
import { useNavigation } from "@react-navigation/native";
import { gaCustomEvent, gaScreenView } from "../utils/commonFunctions";
import { gaEventClickName, gaEventName } from "../utils/stringConstants";

const ChatButton = ({ activeRouteName }) => {
  const navigation = useNavigation();

  const [isOpen, setIsOpen] = useState(false);
  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const handleOverlayPress = () => {
    setIsOpen(false);
  };
  return (
    <>
      {isOpen && (
        <>
          <Pressable style={styles.overlay} onPress={handleOverlayPress} />
          <View style={styles.fabMenu}>
            <TouchableOpacity
              style={styles.fabOption}
              onPress={() => {
                navigation.navigate("GetQuotes");
                gaCustomEvent(gaEventName.GetQuoteFromFAB, {
                  button_type: gaEventClickName.Button,
                });
              }}
            >
              <Text style={styles.fabText}>+ Get Quote</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.fabOption}
              onPress={() => {
                navigation.navigate("UpdateLeads");
                gaCustomEvent(gaEventName.CreateLeadFromFAB, {
                  button_type: gaEventClickName.Button,
                });
              }}
            >
              <Text style={styles.fabText}>+ Create Lead</Text>
            </TouchableOpacity>
          </View>
        </>
      )}
      <TouchableOpacity style={styles.fab} onPress={toggleMenu}>
        {!isOpen ? <PLUS_ICON /> : <MINUS_ICON />}
      </TouchableOpacity>
    </>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(255, 255, 255, 0.7)",
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 1,
  },
  fab: {
    position: "absolute",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    bottom: Platform.OS == "ios" ? 98 : 78,
    right: 10,
    width: 48,
    height: 48,
    borderRadius: borderRadius.borderRadius50,
    elevation: shadowOpacityElevation.elevation2,
    shadowColor: "#000",
    backgroundColor: colors.primaryColors.vibrantRed,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: ShadowRadius.shadowRadius3,
    marginRight: spacing.space_10,
    overflow: "hidden",
    zIndex: 3,
  },
  fabMenu: {
    padding: spacing.space_m3,
    position: "absolute",
    bottom: Platform.OS == "ios" ? 140 : 120,
    gap: spacing.space_s2,
    right: 10,
    zIndex: 2,
  },
  fabOption: {
    padding: spacing.space_m1,
    paddingHorizontal: spacing.space_m2,
    borderRadius: borderRadius.borderRadius8,
    backgroundColor: colors.primaryColors.vibrantRed,
    elevation: shadowOpacityElevation.elevation2,
    zIndex: 2,
  },
  fabText: {
    fontSize: fontSize.font13,
    lineHeight: lineHeight.lineHeight16,
    fontWeight: fontWeight.weight500,
    color: colors.primaryColors.white,
    textAlign: "center",
  },
});

export default ChatButton;
