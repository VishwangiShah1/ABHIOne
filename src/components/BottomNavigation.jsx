// BottomNavigation.js

import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import React, { useCallback, useEffect, useState } from "react";
import {
  Animated,
  Keyboard,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import DASHBOARD_ICON_SELECTED from "../assets/BottomTab/DASHBOARD_ICON_SELECTED.svg";
import DASHBOARD_ICON from "../assets/BottomTab/Dashboard_icon.svg";
import ENDORSEMENT_ICON from "../assets/BottomTab/ENDORSEMENT_ICON.svg";
import ENDORSEMENT_ICON_SELECTED from "../assets/BottomTab/ENDORSEMENT_ICON_SELECTED.svg";
import MORE_ICON_SELECTED from "../assets/BottomTab/MORE_ICON_SELECTED.svg";
import MORE_ICON from "../assets/BottomTab/More_icon.svg";
import MY_LEADS_ICON from "../assets/BottomTab/Myleads_icon.svg";
import MY_LEADS_ICON_SELECTED from "../assets/BottomTab/Myleads_selected.svg";
import PRODUCT_ICON_SELECTED from "../assets/BottomTab/PRODUCT_ICON_SELECTED.svg";
import PRODUCT_ICON from "../assets/BottomTab/Product_icon.svg";
import RENEWALS_ICON from "../assets/BottomTab/Renewals_icon.svg";
import CLAIMS_ICON from "../assets/BottomTab/claim_icon.svg";
import CLAIMS_ICON_SELECTED from "../assets/BottomTab/claim_icon_selected.svg";
import CUSTOMERS_ICON from "../assets/BottomTab/customers_icon.svg";
import CUSTOMERS_ICON_SELECTED from "../assets/BottomTab/customers_icon_selected.svg";
import MYPERFORMANCE_ICON from "../assets/BottomTab/performance_icon.svg";
import MYPERFORMANCE_ICON_SELECTED from "../assets/BottomTab/performance_icon_selected.svg";
import PROPOSALS_ICON from "../assets/BottomTab/proposal_Icon.svg";
import PROPOSALS_ICON_SELECTED from "../assets/BottomTab/proposal_icon_selected.svg";
import RENEWALS_ICON_SELECTED from "../assets/BottomTab/renewable_icon_selected.svg";
import UPLOADREPORTS from "../assets/BottomTab/uploadreports_icon.svg";
// import DashBoardScreens from "../pages/DashBoardScreens";
import EndorsementTab from "../pages/EndorshmentModule/EndorshmentTab";
import MyLeads from "../pages/Leads/MyLeads";
import MyPerformance from "../pages/MyPerformance";
import ProductList from "../pages/ProductList";
import { moderateScale, scale, verticalScale } from "../res/scaling-utils";
import ChatButton from "./ChatButton";

import AARAMBH from "../assets/BottomTab/Aarambh_Portal.svg";
import AARAMBH_SELECTED from "../assets/BottomTab/Aarambh_Portal_Selected.svg";
import MIS from "../assets/BottomTab/MIS.svg";
import MIS_SELECTED from "../assets/BottomTab/MIS_Selected.svg";
import MARKETING_HUB from "../assets/BottomTab/Marketing_Hub.svg";
import MARKETING_HUB_SELECTED from "../assets/BottomTab/Marketing_Hub_Selected.svg";
import EVENTS from "../assets/BottomTab/events.svg";
import EVENTS_ICON_SELECTED from "../assets/BottomTab/events_selected.svg";
// import LANGUAGE_ICON_SELECTED from "../assets/BottomTab/language_Icon_Selected.svg";
// import LANGUAGE_ICON from "../assets/BottomTab/language_Icon.svg";
// import LESSICON_SELECTED from "../assets/BottomTab/lessIcon_Selected.svg";
// import LESSICON from "../assets/BottomTab/lessIcon.svg";
import LSQ from "../assets/BottomTab/LSQ.svg";
import LSQ_SELECTED from "../assets/BottomTab/LSQ_Selected.svg";
import SERVICE_REQUEST from "../assets/BottomTab/Service_Request.svg";
import SERVICE_REQUEST_SELECTED from "../assets/BottomTab/Service_Request_Selected.svg";
import MyCalendar from "../pages/CalendarEvents/CalenderModule";
import MyClaims from "../pages/Claims/MyClaims";
import Customers from "../pages/Customers";
import ProposalsQuotesToggle from "../pages/Proposals/ProposalsQuotesToggle";
import AarambhWebViewScreen from "../pages/RedirectingBSTabs/AarambhWebViewScreen";
import MISWebViewScreen from "../pages/RedirectingBSTabs/MISWebViewScreen";
import MarketingHubMainPage from "../pages/RedirectingBSTabs/MarketingHubMainPage";
import SalesProWebViewScreen from "../pages/RedirectingBSTabs/SalesProWebViewScreen";
import ServiceRequestWebViewScreen from "../pages/RedirectingBSTabs/ServiceRequestWebViewScreen";
import Renewal from "../pages/Renewal";
import RenewalDetails from "../pages/RenewalDetails";
import UploadReport from "../pages/UploadReport";
import BottomNavigationModal from "./BottomNavigationModal";
import Dashboard from "../pages/Dashboard";
import DashBoardScreen from "../pages/Dashboard";
import DashBoardScreens from "../pages/DashBoardScreens";

const Tab = createBottomTabNavigator();

const tabs = (isFocused) => [
  {
    name: "Dashboard",
    icon: isFocused ? (
      <DASHBOARD_ICON_SELECTED
        height={moderateScale(24)}
        width={moderateScale(24)}
      />
    ) : (
      <DASHBOARD_ICON height={moderateScale(24)} width={moderateScale(24)} />
    ),
    label: "Dashboard",
  },
  {
    name: "Product",
    icon: isFocused ? (
      <PRODUCT_ICON_SELECTED
        height={moderateScale(24)}
        width={moderateScale(24)}
      />
    ) : (
      <PRODUCT_ICON height={moderateScale(24)} width={moderateScale(24)} />
    ),
    label: "Product",
  },
  {
    name: "Endorsement",
    icon: isFocused ? (
      <ENDORSEMENT_ICON_SELECTED
        height={moderateScale(24)}
        width={moderateScale(24)}
      />
    ) : (
      <ENDORSEMENT_ICON height={moderateScale(24)} width={moderateScale(24)} />
    ),
    label: "Endorsement",
  },
  {
    name: "More",
    icon: isFocused ? (
      <MORE_ICON_SELECTED
        height={moderateScale(24)}
        width={moderateScale(24)}
      />
    ) : (
      <MORE_ICON height={moderateScale(24)} width={moderateScale(24)} />
    ),
    label: "More",
  },
  {
    name: "Claim",
    icon: isFocused ? (
      <CLAIMS_ICON_SELECTED
        height={moderateScale(34)}
        width={moderateScale(34)}
      />
    ) : (
      <CLAIMS_ICON height={moderateScale(34)} width={moderateScale(34)} />
    ),
    label: "Claim",
  },
  {
    name: "MyLead",
    icon: isFocused ? (
      <MY_LEADS_ICON_SELECTED
        height={moderateScale(24)}
        width={moderateScale(24)}
      />
    ) : (
      <MY_LEADS_ICON height={moderateScale(24)} width={moderateScale(24)} />
    ),
    label: "MyLead",
  },
  {
    name: "Renewal",
    icon: isFocused ? (
      <RENEWALS_ICON_SELECTED
        height={moderateScale(34)}
        width={moderateScale(34)}
      />
    ) : (
      <RENEWALS_ICON height={moderateScale(34)} width={moderateScale(34)} />
    ),
    label: "Renewal",
  },
  {
    name: "Customer",
    icon: isFocused ? (
      <CUSTOMERS_ICON_SELECTED
        height={moderateScale(34)}
        width={moderateScale(34)}
      />
    ) : (
      <CUSTOMERS_ICON height={moderateScale(34)} width={moderateScale(34)} />
    ),
    label: "Customer",
  },
  {
    name: "Proposals",
    icon: isFocused ? (
      <PROPOSALS_ICON_SELECTED
        height={moderateScale(24)}
        width={moderateScale(24)}
      />
    ) : (
      <PROPOSALS_ICON height={moderateScale(24)} width={moderateScale(24)} />
    ),
    label: "Proposals",
  },
  {
    name: "MyPerformance",
    icon: isFocused ? (
      <MYPERFORMANCE_ICON_SELECTED
        height={moderateScale(24)}
        width={moderateScale(24)}
      />
    ) : (
      <MYPERFORMANCE_ICON
        height={moderateScale(24)}
        width={moderateScale(24)}
      />
    ),
    label: "MyPerformance",
  },
  {
    name: "UploadReport",
    icon: isFocused ? (
      <UPLOADREPORTS height={moderateScale(24)} width={moderateScale(24)} />
    ) : (
      <UPLOADREPORTS height={moderateScale(24)} width={moderateScale(24)} />
    ),
    label: "UploadReport",
  },
  {
    name: "Sales Pro",
    icon: isFocused ? (
      <LSQ_SELECTED height={moderateScale(30)} width={moderateScale(30)} />
    ) : (
      <LSQ height={moderateScale(30)} width={moderateScale(30)} />
    ),
    label: "Sales Pro",
  },
  {
    name: "MIS",
    icon: isFocused ? (
      <MIS_SELECTED height={moderateScale(30)} width={moderateScale(30)} />
    ) : (
      <MIS height={moderateScale(30)} width={moderateScale(30)} />
    ),
    label: "MIS",
  },
  {
    name: "Aarambh",
    icon: isFocused ? (
      <AARAMBH_SELECTED height={moderateScale(30)} width={moderateScale(30)} />
    ) : (
      <AARAMBH height={moderateScale(30)} width={moderateScale(30)} />
    ),
    label: "Aarambh",
  },
  {
    name: "Service Request",
    icon: isFocused ? (
      <SERVICE_REQUEST_SELECTED
        height={moderateScale(24)}
        width={moderateScale(24)}
      />
    ) : (
      <SERVICE_REQUEST height={moderateScale(30)} width={moderateScale(30)} />
    ),
    label: "Service Request",
  },
  {
    name: "Marketing Hub",
    icon: isFocused ? (
      <MARKETING_HUB_SELECTED
        height={moderateScale(30)}
        width={moderateScale(30)}
      />
    ) : (
      <MARKETING_HUB height={moderateScale(30)} width={moderateScale(30)} />
    ),
    label: "Marketing Hub",
  },

  {
    name: "Events",
    icon: isFocused ? (
      <EVENTS_ICON_SELECTED
        height={moderateScale(30)}
        width={moderateScale(30)}
      />
    ) : (
      <EVENTS height={moderateScale(30)} width={moderateScale(30)} />
    ),
    label: "Events",
  },
];

const BottomNavigation = ({ route }) => {
  const [isKeyboardVisible, setKeyboardVisible] = useState(false);
  const [focusedTab, setFocusedTab] = useState(null);
  const [selectedTab, setSelectedTab] = useState(null);
  const [isMoreModalVisible, setIsMoreModalVisible] = useState(false);
  const showMoreModal = () => {
    setIsMoreModalVisible((prev) => !prev);
  };

  const initialRouteName = route?.params?.screen || "Dashboard";
  const { teamList } = route.params ?? {};

  useEffect(() => {
    const keyboardShowListener = Keyboard.addListener("keyboardDidShow", () => {
      setKeyboardVisible(true);
    });
    const keyboardHideListener = Keyboard.addListener("keyboardDidHide", () => {
      setKeyboardVisible(false);
    });

    return () => {
      keyboardShowListener.remove();
      keyboardHideListener.remove();
    };
  }, []);

  const CustomTabBar = ({ state, descriptors, navigation }) => {
    const activeRouteName = state.routes[state.index].name;
    const visibleTabs = state.routes.slice(0, 3); // Show only the first 3 tabs

    const isMoreSelected = !["Dashboard", "Product", "Endorsement"].includes(
      activeRouteName
    );

    useEffect(() => {
      setSelectedTab(activeRouteName);
    }, [activeRouteName]);

    useEffect(() => {
      if (focusedTab && !isMoreModalVisible) {
        navigation.navigate(focusedTab);
        setFocusedTab(null);
      }
    }, [focusedTab, isMoreModalVisible]);

    return (
      <>
        <View style={styles.mainView}>
          <View style={styles.bottomNavigation}>
            {visibleTabs.map((route, index) => {
              const { options } = descriptors[route.key];
              const label = options.tabBarLabel || route.name;
              const isFocused = state.index === index;

              const tabInfo = tabs(isFocused).find(
                (tab) => tab.name === route.name
              );
              const icon = tabInfo?.icon;

              const onPress = useCallback(() => {
                navigation.navigate(route.name);
              }, [navigation, route.name]);

              return (
                <TouchableOpacity
                  key={route.key}
                  style={styles.navigationButton}
                  onPress={onPress}
                  activeOpacity={0.8}
                >
                  <View
                    style={[
                      styles.indicator,
                      {
                        backgroundColor: isFocused ? "#C7222A" : "transparent",
                      },
                    ]}
                  />
                  <Animated.View
                    style={[
                      styles.iconContainer,
                      {
                        transform: [{ scale: isFocused ? 1.03 : 1 }],
                      },
                    ]}
                  >
                    {icon}
                  </Animated.View>
                  <Text
                    style={[
                      styles.buttonText,
                      { color: isFocused ? "#C7222A" : "#797979" },
                    ]}
                  >
                    {label}
                  </Text>
                </TouchableOpacity>
              );
            })}

            <TouchableOpacity
              style={styles.navigationButton}
              onPress={() => setIsMoreModalVisible(true)}
              activeOpacity={0.8}
            >
              <View
                style={[
                  styles.indicator,
                  {
                    backgroundColor: isMoreSelected ? "#C7222A" : "transparent",
                  },
                ]}
              />
              <Animated.View
                style={[
                  styles.iconContainer,
                  {
                    transform: [{ scale: isMoreSelected ? 1.03 : 1 }],
                  },
                ]}
              >
                {isMoreSelected
                  ? tabs(true).find((tab) => tab.name === "More")?.icon
                  : tabs(false).find((tab) => tab.name === "More")?.icon}
              </Animated.View>
              <Text
                style={[
                  styles.buttonText,
                  { color: isMoreSelected ? "#C7222A" : "#797979" },
                ]}
              >
                More
              </Text>
            </TouchableOpacity>
          </View>
        </View>
        {activeRouteName === "Dashboard" && <ChatButton />}
      </>
    );
  };

  return (
    <>
      <Tab.Navigator
        initialRouteName={initialRouteName}
        tabBar={(props) => !isKeyboardVisible && <CustomTabBar {...props} />}
        screenOptions={{
          headerShown: false,
          tabBarHideOnKeyboard: true,
          keyboardHidesTabBar: true,
        }}
      >
        {/* <Tab.Screen name="Dashboard" component={DashBoardScreens} /> */}
        <Tab.Screen
          name="Dashboard"
          component={DashBoardScreen}
          initialParams={{ teamList }}
        />
        <Tab.Screen name="Product" component={ProductList} />
        <Tab.Screen name="Endorsement" component={EndorsementTab} />
        <Tab.Screen name="Claim" component={MyClaims} />
        <Tab.Screen name="MyLead" component={MyLeads} />
        <Tab.Screen name="Renewal" component={Renewal} />
        <Tab.Screen name="Customer" component={Customers} />
        <Tab.Screen name="Proposals" component={ProposalsQuotesToggle} />
        <Tab.Screen name="MyPerformance" component={MyPerformance} />
        <Tab.Screen name="UploadReport" component={UploadReport} />
        <Tab.Screen name="Sales Pro" component={SalesProWebViewScreen} />
        <Tab.Screen name="MIS" component={MISWebViewScreen} />
        <Tab.Screen name="Aarambh" component={AarambhWebViewScreen} />
        <Tab.Screen
          name="Service Request"
          component={ServiceRequestWebViewScreen}
        />
        <Tab.Screen name="Marketing Hub" component={MarketingHubMainPage} />
        <Tab.Screen name="Events" component={MyCalendar} />
      </Tab.Navigator>
      {isMoreModalVisible && (
        <BottomNavigationModal
          isVisible={isMoreModalVisible}
          toggleModal={showMoreModal}
          focusedTab={focusedTab}
          setFocusedTab={setFocusedTab}
          selectedTab={selectedTab}
          setSelectedTab={setSelectedTab}
        />
      )}
    </>
  );
};

export const styles = StyleSheet.create({
  mainView: {
    backgroundColor: "white",
    height: Platform.OS === "ios" ? verticalScale(70) : verticalScale(60),
  },
  bottomNavigation: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    backgroundColor: "white",
    height: verticalScale(60),
    borderTopWidth: moderateScale(1),
    borderTopColor: "#e6e6e6",
    paddingHorizontal: scale(10),
    paddingVertical: verticalScale(10),
  },
  navigationButton: {
    alignItems: "center",
    paddingVertical: verticalScale(5),
  },
  iconContainer: {
    width: scale(24),
    height: verticalScale(24),
    justifyContent: "center",
    alignItems: "center",
    marginBottom: verticalScale(4),
  },
  buttonText: {
    fontSize: moderateScale(13),
    fontWeight: "500",
    lineHeight: verticalScale(14.3),
    letterSpacing: moderateScale(0.01),
    textAlign: "center",
  },
  indicator: {
    position: "absolute",
    width: scale(51),
    height: verticalScale(2.4),
    borderBottomRightRadius: moderateScale(8),
    borderBottomLeftRadius: moderateScale(8),
    marginTop: verticalScale(-4),
    marginBottom: verticalScale(10),
  },
});

export default BottomNavigation;
