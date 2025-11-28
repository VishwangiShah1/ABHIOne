import { View, Text, TouchableOpacity, ScrollView } from "react-native";
import React from "react";
import EVENTS_DATA from "../../../../assets/Dashboard/event_icon";
import { LinearGradient } from "expo-linear-gradient";
import { styles } from "./style";
import { useNavigation } from "@react-navigation/native";
import { gaCustomEvent } from "../../../../utils/commonFunctions";
import {
  gaEventClickName,
  gaEventName,
} from "../../../../utils/stringConstants";

export default function EventsCard({ eventData = [] }) {
  const navigaiton = useNavigation();

  const formatTo12Hour = (time) => {
    const [hour, minute] = time.split(":");
    const h = parseInt(hour, 10);
    const ampm = h >= 12 ? "PM" : "AM";
    const hour12 = h % 12 || 12;
    return `${hour12}:${minute} ${ampm}`;
  };
  return (
    <LinearGradient
      // colors={["#d7f3f8", "#ebf9fa"]}
      colors={["rgba(99, 91, 255, 0.12)", "rgba(99, 91, 255, 0.03)"]}
      start={{ x: 0.5, y: 0 }}
      end={{ x: 0.5, y: 1 }}
      style={styles.cardContainer}
    >
      {/* <View style={styles.cardContainer}> */}
      <View style={styles.headingContainer}>
        <View style={styles.titleAndIconContainer}>
          <View style={styles.iconContainer}>
            <EVENTS_DATA height={16} width={16} />
          </View>
          <Text style={styles.headingText}>Events</Text>
        </View>
        <TouchableOpacity
          onPress={() => {
            gaCustomEvent(gaEventName.ImportantTasksViewAllEvents, {
              button_type: gaEventClickName.Button,
            });
            navigaiton.navigate("MyCalendar");
          }}
        >
          <Text style={styles.viewAllText}>View all</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.notificationDataContainer}>
        <ScrollView nestedScrollEnabled={true}>
          {eventData.map((item, index) => (
            <View key={index} style={styles.notificationContainer}>
              <Text style={styles.notificationText}>{item.activityTitle}</Text>
              <Text style={styles.notificationText}>
                {item.startTime ? formatTo12Hour(item.startTime) : null}
              </Text>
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
      {/* </View> */}
    </LinearGradient>
  );
}
