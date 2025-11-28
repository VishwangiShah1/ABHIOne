import React, { useState } from "react";
import { View, Text, TouchableOpacity, FlatList } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { apisUrls, method } from "../../../utils/constants";
import fetchWithEncryption from "../../../services/fetchWithEncryption";
import styles from "./style";
import { verticalScale } from "../../../res/scaling-utils";

const NotificationList = ({ notificationsList, allRead }) => {
  const handleNotificationPress = async (id) => {
    try {
      const url = apisUrls.UPDATE_NOTIFICATION(id);

      let response = await fetchWithEncryption(url, {
        method: method.POST,
      });

      if (typeof response === "string") {
        response = JSON.parse(response);
      }

      if (response) {
        console.log(`Notification with ID ${id} marked as read`);
      } else {
        console.error(
          "Error fetching notifications:",
          response?.message || "Unexpected response structure",
          response
        );
      }
    } catch (error) {
      console.error("API Error:", error.message);
    }
  };

  const renderItem = ({ item }) => {
    const isDisabled = allRead || item.isRead;

    return (
      <TouchableOpacity
        onPress={() => handleNotificationPress(item.id)}
        disabled={isDisabled}
      >
        <View style={[styles.card, isDisabled && styles.disabledCard]}>
          <View style={styles.iconContainer}>
            <Ionicons
              name="bulb-outline"
              size={20}
              color={isDisabled ? "#808080" : "#F7A500"}
            />
          </View>
          <View style={styles.textContainer}>
            <Text style={[styles.text, isDisabled && styles.disabledText]}>
              {item.description}
            </Text>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <FlatList
      data={notificationsList}
      keyExtractor={(item) => item.id.toString()}
      renderItem={renderItem}
      ItemSeparatorComponent={() => (
        <View style={{ height: verticalScale(14) }} />
      )}
      showsVerticalScrollIndicator={false}
    />
  );
};

export default NotificationList;
