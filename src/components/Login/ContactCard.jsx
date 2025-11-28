import {
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import React from "react";
import { moderateScale, scale, verticalScale } from "../../res/scaling-utils";
import { maskEmail, maskPhoneNumber } from "../CommonJS/commonJS";

const ContactCard = ({
  communicationType,
  communicationValue,
  handlePress,
}) => {
  return (
    <View style={styles.container}>
      <TouchableOpacity
        onPress={() => handlePress(communicationType, communicationValue)}
        style={styles.cardButton}
      >
        <Text style={styles.titles}>
          {communicationType === "Mobile"
            ? maskPhoneNumber(communicationValue)
            : communicationType === "Email"
            ? maskEmail(communicationValue)
            : communicationValue}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: "78%",
  },
  cardButton: {
    paddingVertical: verticalScale(10),
    paddingHorizontal: scale(16),
    borderRadius: moderateScale(16),
    backgroundColor: "#fff",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.01,
    shadowRadius: 16,
    elevation: 0.5,
  },

  titles: {
    fontSize: moderateScale(14),
    lineHeight: verticalScale(16.8),
    fontWeight: "600",
    color: "#2E2E2E",
  },
});

export default ContactCard;
