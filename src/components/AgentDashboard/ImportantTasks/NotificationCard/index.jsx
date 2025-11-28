import { View, Text, TouchableOpacity, ScrollView } from "react-native";
import React from "react";
import NOTIFICATION_ICON from "../../../../assets/Dashboard/notificationWhite_icon";
import { LinearGradient } from "expo-linear-gradient";
import { styles } from "./style";
import { useNavigation } from "@react-navigation/native";
import {
  gaEventClickName,
  gaEventName,
} from "../../../../utils/stringConstants";
import { gaCustomEvent } from "../../../../utils/commonFunctions";

export default function NotificationCard({ notificationData = [] }) {
  const navigation = useNavigation();
  return (
    <LinearGradient
      // colors={["#d7f3f8", "#ebf9fa"]}
      colors={["rgba(22, 205, 199, 0.12)", "rgba(22, 205, 199, 0.03)"]}
      start={{ x: 0.5, y: 0 }}
      end={{ x: 0.5, y: 1 }}
      // style={{ flex: 1 }}
      style={styles.cardContainer}
    >
      <View style={styles.headingContainer}>
        <View style={styles.titleAndIconContainer}>
          <View style={styles.iconContainer}>
            <NOTIFICATION_ICON height={16} width={16} />
          </View>
          <Text style={styles.headingText}>Notifications</Text>
        </View>
        <TouchableOpacity
          onPress={() => {
            gaCustomEvent(gaEventName.ImportantTasksViewAllNotifications, {
              button_type: gaEventClickName.Button,
            });
            navigation.navigate("NotificationPage");
          }}
        >
          <Text style={styles.viewAllText}>View all</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.notificationDataContainer}>
        <ScrollView nestedScrollEnabled={true}>
          {notificationData?.map((item, index) => (
            <View key={index} style={styles.notificationContainer}>
              <Text style={styles.notificationText}>{item.description}</Text>
            </View>
          ))}
        </ScrollView>
      </View>
      <LinearGradient
        colors={["rgba(255, 255, 255, 0.35)", "rgba(255, 255, 255, 0)"]}
        start={{ x: 0, y: 0.5 }}
        end={{ x: 1, y: 0.5 }}
        style={styles.glowEffect}
      />
      <LinearGradient
        colors={["rgba(255, 255, 255, 0.35)", "rgba(255, 255, 255, 0)"]}
        start={{ x: 0, y: 0.5 }}
        end={{ x: 1, y: 0.5 }}
        style={styles.smallGlow}
      />
    </LinearGradient>
  );
}
