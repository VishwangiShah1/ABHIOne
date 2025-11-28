import { View, Text, TouchableOpacity, ScrollView } from "react-native";
import React, { useEffect, useState } from "react";
import BIRTHDAY_ICON from "../../../../assets/Dashboard/birthday_icon";
import { LinearGradient } from "expo-linear-gradient";
import { styles } from "./style";
import { useNavigation } from "@react-navigation/native";
import { get } from "lodash";
import { getCustomersBirthdays } from "../../../../pages/Dashboard/DashboardAPI/api";
import { AgentCodeState } from "../../../../../apollo/GlobalState";
import {
  gaEventClickName,
  gaEventName,
} from "../../../../utils/stringConstants";
import { gaCustomEvent } from "../../../../utils/commonFunctions";

export default function BirthdayCard({ birthdayData = [] }) {
  const [birthdayList, setBirthdayList] = useState([]);
  const navigtion = useNavigation();

  const fetchBirthdayData = async () => {
    const payload = {
      agentCode: AgentCodeState(),
      startDate: new Date().toISOString().split("T")[0],
      endDate: new Date().toISOString().split("T")[0],
    };
    try {
      const response = await getCustomersBirthdays(payload);
      setBirthdayList(response);
    } catch (error) {
      console.error("Error fetching birthday data:", error);
    }
  };

  const handleNavigation = () => {
    gaCustomEvent(gaEventName.ImportantTasksViewAllBirthdays, {
      button_type: gaEventClickName.Button,
    });
    fetchBirthdayData();
    navigtion.navigate("BirthdayReminder", { birthdayList: birthdayList });
  };

  return (
    <LinearGradient
      colors={["rgba(248, 194, 10, 0.12)", "rgba(248, 194, 10, 0.03)"]}
      start={{ x: 0.5, y: 0 }}
      end={{ x: 0.5, y: 1 }}
      style={styles.cardContainer}
    >
      <View style={styles.headingContainer}>
        <View style={styles.titleAndIconContainer}>
          <View style={styles.iconContainer}>
            <BIRTHDAY_ICON height={16} width={16} />
          </View>
          <Text style={styles.headingText}>Birthdays</Text>
        </View>
        <TouchableOpacity onPress={handleNavigation}>
          <Text style={styles.viewAllText}>View all</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.notificationDataContainer}>
        <ScrollView nestedScrollEnabled={true}>
          {birthdayData.map((item, index) => (
            <View key={index} style={styles.notificationContainer}>
              <Text style={styles.notificationText}>{item.firstName}</Text>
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
