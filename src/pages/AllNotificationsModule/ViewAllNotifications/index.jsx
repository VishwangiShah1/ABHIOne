import { Image, Text, View } from "react-native";
import React, { useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import Header from "../../../components/Header/Header";
import { styles } from "./style";
import NavigationsTab from "../../../Tabs/NavigationsTab";
import ActivitiesList from "../../../components/NotificationComponent/NotificationActivity";
import NotificationsList from "../../../components/NotificationComponent/ViewAllNotificationsList/index";
import { StatusBar } from "expo-status-bar";
import { useNavigation } from "@react-navigation/native";

const AllNotifications = () => {
  const [activeTab, setActiveTab] = useState("Notifications");
  const navigation = useNavigation();
  const handleBackNavigation = () => {
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.safeAreaView}>
      <View style={styles.mainContainer}>
        <Header title={"All Notifications"} onPress={handleBackNavigation} />
        <NavigationsTab activeTab={activeTab} setActiveTab={setActiveTab} />
        {activeTab === "Notifications" ? (
          <NotificationsList />
        ) : (
          <ActivitiesList />
        )}
        <StatusBar style="dark" />
      </View>
    </SafeAreaView>
  );
};

export default AllNotifications;
