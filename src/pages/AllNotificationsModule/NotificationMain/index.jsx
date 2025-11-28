import { useNavigation } from "@react-navigation/native";
import React, { useEffect, useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
// import GenericButton from "../../../components/ButtonsUIs/GenericButton";
import Header from "../../../components/Header/Header";
import Loader from "../../../components/Loader";
import NotificationList from "../../../components/NotificationComponent/NotificationMainListing/index";
import { fetchNotificationList, markAllNotificationsAsRead } from "../apis";
import NoData from "./../../../pages/Leads/MyLeads/NoDataComponent/index";
import styles from "./style";
import NoDataFoundPage from "../../../components/noDataFound/NoDataFoundPage";

const NotificationPage = () => {
  const [notificationsList, setNotificationsList] = useState([]);
  const [allRead, setAllRead] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const navigation = useNavigation();

  const handleBackNavigation = () => {
    navigation.goBack();
  };

  const unreadNotificationsCount = notificationsList.filter(
    (notification) => !notification.isRead
  ).length;

  useEffect(() => {
    const fetchNotifications = async () => {
      try {
        setIsLoading(true);
        const response = await fetchNotificationList();
        setNotificationsList(response);
      } catch (error) {
        console.error("Error fetching notifications:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchNotifications();
  }, []);

  const handleMarkAsReadAll = async () => {
    setIsLoading(true);
    const response = await markAllNotificationsAsRead();
    if (response) {
      setAllRead(true);
      setNotificationsList((prevList) =>
        prevList.map((notification) => ({
          ...notification,
          isRead: true,
        }))
      );
    }
    setIsLoading(false);
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <SafeAreaView style={styles.safeAreaView}>
        {/* Header is always visible */}
        <Header
          title={`Notifications ${
            unreadNotificationsCount > 0 ? `(${unreadNotificationsCount})` : ""
          }`}
          onPress={handleBackNavigation}
          rightButton={
            <TouchableOpacity
              style={[
                styles.rightButton,
                notificationsList.length === 0 && styles.disabledButton,
              ]}
              onPress={handleMarkAsReadAll}
              disabled={notificationsList.length === 0}
            >
              <Text
                style={[
                  styles.MarkAsReadAllText,
                  notificationsList.length === 0 && styles.disabledText,
                ]}
              >
                Mark as Read All
              </Text>
            </TouchableOpacity>
          }
        />

        {/* Loader for notifications */}
        {isLoading ? (
          <Loader loading={true} text="Loading notifications..." />
        ) : notificationsList.length == 0 ? (
          <View style={styles.noDataContainer}>
            <NoDataFoundPage />
          </View>
        ) : (
          <>
            <View style={styles.mainContainer}>
              <NotificationList
                notificationsList={notificationsList}
                allRead={allRead}
              />
            </View>
            {/* <GenericButton
              title="View All Notifications"
              mainContainerStyle={styles.ViewAllBtnContainer}
              textStyles={styles.viewBtnText}
              disabledBackgroundColor="#767D93"
              onPress={() => navigation.navigate("Home")}
            /> */}
          </>
        )}
      </SafeAreaView>
    </KeyboardAvoidingView>
  );
};

export default NotificationPage;
