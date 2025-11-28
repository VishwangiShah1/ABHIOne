import { View, Text, ScrollView } from "react-native";
import React from "react";
import { styles } from "./style";
import NotificationCard from "./NotificationCard";
import BirthdayCard from "./BirthdayCard";
import EventsCard from "./EventsCard";

export default function ImportantTasks({ importantTaskData }) {
  const notificationData = importantTaskData?.notifications;
  const eventData = importantTaskData?.eventDetails;
  const birthdayData = importantTaskData?.birthdayDetails;
  return (
    <View style={styles.outerContainer}>
      <Text style={styles.headingText}>Important Tasks</Text>
      <ScrollView
        horizontal={true}
        contentContainerStyle={{ gap: 12 }}
        showsHorizontalScrollIndicator={false}
      >
        <NotificationCard notificationData={notificationData} />
        <EventsCard eventData={eventData} />
        <BirthdayCard birthdayData={birthdayData} />
      </ScrollView>
    </View>
  );
}
