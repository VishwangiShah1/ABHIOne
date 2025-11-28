import AsyncStorage from "@react-native-async-storage/async-storage";
import { useIsFocused, useNavigation } from "@react-navigation/native";
import React, { useEffect, useRef, useState } from "react";
import {
  Animated,
  FlatList,
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import {
  AgentCodeDataVar,
  AgentCodeState,
} from "../../../../apollo/GlobalState";
import BADGE_ICON from "../../../assets/Dashboard/badge_icon";
import bell from "../../../assets/Dashboard/AbhiBell.png";
import Dropdown from "../../../assets/Dashboard/AbhiDropdown.png";
import searchIcon from "../../../assets/Dashboard/AbhiSearch.png";
import icon from "../../../assets/Dashboard/AbhiSeller.png";
import Plus from "../../../assets/Dashboard/PlusIcon.png";
import RaiseATicket from "../../../assets/Dashboard/RaiseATicket.png";
// import { fetchNotificationList } from "../../../pages/AllNotificationsModule/apis";
import UpdateAlert from "../../../pages/ExpoOTAUpdate/Expo_OTA_Update";

// import { getAgentProfileDetails } from "../../ProfileComponents/ProfileApiModule/profileApiService";
import ProfileModal from "../../ProfileComponents/ProfileTopViewModal/index";
import { styles } from "./style";
import {
  fetchNotificationList,
  getAgentProfileDetails,
} from "../../../pages/Dashboard/DashboardAPI/api";
import { verticalScale } from "../../../res/scaling-utils";
import { gaCustomEvent, gaScreenView } from "../../../utils/commonFunctions";
import { gaEventClickName, gaEventName } from "../../../utils/stringConstants";

export default function DashboardHeader() {
  const [activeButton, setActiveButton] = useState("RaiseATicket");
  const scrollY = useRef(new Animated.Value(0)).current;
  const navigation = useNavigation();
  const [isprofileModalVisible, setIsProfileModalVisible] = useState(false);
  const [agentDetails, setAgentDetails] = useState(null);
  const [unreadNotificationsCount, setUnreadNotificationsCount] = useState(0);
  const isFocused = useIsFocused();
  const [isLoading, setIsLoading] = useState(false);

  const showProfileModal = () => {
    setIsProfileModalVisible(!isprofileModalVisible);
  };

  useEffect(() => {
    const fetchAgentDetails = async () => {
      const payload = {
        agentCode: AgentCodeState(),
      };
      try {
        setIsLoading(true);
        const response = await getAgentProfileDetails(payload);
        AgentCodeDataVar({ ...AgentCodeDataVar(), ...response });
        AsyncStorage.setItem(
          "AgentFirstName",
          response?.firstName.split(" ")[0]
        );
        setAgentDetails({
          firstName: response?.firstName || "User",
          lastName: response?.lastName || "",
          agentCode: response?.agentCode || "",
          annualClubStatus2: response?.annualClubStatus2 || "",
        });
      } catch (error) {
        console.error("Error fetching agent details:", error);
      } finally {
        setIsLoading(false);
      }
    };
    if (AgentCodeState() != "") {
      fetchAgentDetails();
    }
  }, [AgentCodeState()]);

  useEffect(() => {
    const fetchNotifications = async () => {
      setIsLoading(true);
      const response = await fetchNotificationList();
      const unreadNotificationsCount = response.filter(
        (notification) => notification.isRead === false
      ).length;
      console.log("unreadNotificationsCount", unreadNotificationsCount);
      setUnreadNotificationsCount(unreadNotificationsCount);
      setIsLoading(false);
    };
    if (isFocused) {
      fetchNotifications();
      // Reset scrollY animation to show the header
      Animated.timing(scrollY, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }).start();
    }
  }, [isFocused]);

  const getInitials = (firstName, lastName) => {
    const firstInitial = firstName?.charAt(0).toUpperCase() || "";
    const lastInitial = lastName?.charAt(0).toUpperCase() || "";
    return `${firstInitial}${lastInitial}`;
  };

  // const fullName =
  //   agentDetails?.firstName && agentDetails?.lastName
  //     ? `${agentDetails.firstName} ${agentDetails.lastName}`
  //     : "Ajay";

  const NameInitials = getInitials(
    agentDetails?.firstName,
    agentDetails?.lastName
  );

  const handleButtonClick = (buttonName, screenName) => {
    const sourcePage = "Dashboard";
    setActiveButton(buttonName);
    gaCustomEvent(gaEventName?.[buttonName], {
      button_type: gaEventClickName.Button,
      source_page: sourcePage,
    });
    if (screenName === "UpdateLeads") {
      navigation.navigate(screenName, {
        sourcePage,
      });
    } else {
      navigation.navigate(screenName);
    }
  };

  // Hide and show animation of the header
  const translateY = scrollY.interpolate({
    inputRange: [0, 220],
    outputRange: [0, -220],
    extrapolate: "clamp",
  });

  const getGreetings = () => {
    const currentHour = new Date().getHours();
    if (currentHour < 12) {
      return "Good Morning";
    } else if (currentHour < 17) {
      return "Good Afternoon";
    } else {
      return "Good Evening";
    }
  };

  const truncateName = (name, maxLength = 9) => {
    if (!name) return ""; // Handle undefined or null cases
    return name.length > maxLength
      ? name.substring(0, maxLength - 1) + "..."
      : name;
  };

  return (
    <>
      {/* <Animated.View
        style={[
          styles.maincontainer,
          {
            transform: [{ translateY }],
          },
        ]}
      > */}
      <View style={{ gap: verticalScale(16) }}>
        <UpdateAlert />
        <View style={{ gap: 12 }}>
          <View style={styles.badgeAndNotificationContainer}>
            <View>
              {agentDetails?.annualClubStatus2 ? (
                <View style={styles.badgeContainer}>
                  <BADGE_ICON height={28} width={25} />
                  <Text style={styles.badgeNameStyle}>
                    {agentDetails?.annualClubStatus2}
                  </Text>
                </View>
              ) : null}
            </View>
            <View>
              <View style={styles.mainChild2}>
                <TouchableOpacity
                  style={styles.touchableDropdown}
                  onPress={showProfileModal}
                >
                  <Image source={icon} style={styles.sellerIcon} />
                  <Text style={styles.as}>{NameInitials}</Text>
                  <Image
                    source={Dropdown}
                    style={styles.Dropdown}
                    resizeMode="contain"
                  />
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.notificationContainer}
                  onPress={() => navigation.navigate("NotificationPage")}
                >
                  {unreadNotificationsCount > 0 && (
                    <View style={styles.notificationNum}>
                      <Text style={styles.notificationText}>
                        {unreadNotificationsCount}
                      </Text>
                    </View>
                  )}

                  <Image source={bell} style={styles.notificationBell} />
                </TouchableOpacity>
              </View>
            </View>
          </View>
          <View>
            <Text style={styles.greetingText}>
              {getGreetings()}, {truncateName(agentDetails?.firstName)}
            </Text>
          </View>
        </View>

        <View style={styles.btnContainer}>
          <TouchableOpacity
            style={[styles.raiseATicket, { opacity: 0 }]}
            // onPress={() => navigation.navigate("RaiseTicket")}
            disabled={true}
          >
            {/* <Image
              source={RaiseATicket}
              style={[styles.RaiseATicketIcon, { tintColor: "#C7222A" }]}
            />
            <Text
              style={[
                styles.RaiseATicketFont,
                {
                  color: "#C7222A",
                },
              ]}
            >
              Raise a Ticket
            </Text> */}
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.raiseATicket, { backgroundColor: "#C7222A" }]}
            onPress={() => handleButtonClick("GetQuote", "GetQuotes")}
          >
            <Image source={Plus} style={styles.RaiseATicketIcon} />
            <Text style={[styles.RaiseATicketFont]}>Get Quote</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.raiseATicket, { backgroundColor: "#C7222A" }]}
            // onPress={() => handleButtonClick("CreateLead", "AllQuotes")}
            onPress={() => handleButtonClick("CreateLead", "UpdateLeads")}
          >
            <Image source={Plus} style={styles.RaiseATicketIcon} />
            <Text style={[styles.RaiseATicketFont]}>Create Lead</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={{ height: 56 }}
          onPress={() => navigation.navigate("DashBoardSearch")}
        >
          <View style={styles.searchContainer}>
            <Image source={searchIcon} style={styles.searchIcon} />
            <TextInput
              placeholder="Search here.."
              style={styles.searchHere}
              onPress={() => navigation.navigate("DashBoardSearch")}
            />
          </View>
        </TouchableOpacity>
      </View>
      {/* </Animated.View> */}
      <ProfileModal
        isVisible={isprofileModalVisible}
        toggleModal={showProfileModal}
      />
    </>
  );
}
