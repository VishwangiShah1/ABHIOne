import React, { useEffect, useRef, useState } from "react";
import {
  Animated,
  Modal,
  Platform,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import { moderateScale, verticalScale } from "../../res/scaling-utils";
import styles from "./style";

import { AgentCodeDataVar } from "../../../apollo/GlobalState";
import AARAMBH from "../../assets/BottomTab/Aarambh_Portal.svg";
import AARAMBH_SELECTED from "../../assets/BottomTab/Aarambh_Portal_Selected.svg";
import DASHBOARD_ICON_SELECTED from "../../assets/BottomTab/DASHBOARD_ICON_SELECTED.svg";
import DASHBOARD_ICON from "../../assets/BottomTab/Dashboard_icon.svg";
import ENDORSEMENT_ICON from "../../assets/BottomTab/ENDORSEMENT_ICON.svg";
import ENDORSEMENT_ICON_SELECTED from "../../assets/BottomTab/ENDORSEMENT_ICON_SELECTED.svg";
import LSQ from "../../assets/BottomTab/LSQ.svg";
import LSQ_SELECTED from "../../assets/BottomTab/LSQ_Selected.svg";
import MIS from "../../assets/BottomTab/MIS.svg";
import MIS_SELECTED from "../../assets/BottomTab/MIS_Selected.svg";
import MORE_ICON_SELECTED from "../../assets/BottomTab/MORE_ICON_SELECTED.svg";
import MARKETING_HUB from "../../assets/BottomTab/Marketing_Hub.svg";
import MARKETING_HUB_SELECTED from "../../assets/BottomTab/Marketing_Hub_Selected.svg";
import SERVICE_REQUEST from "../../assets/BottomTab/Service_Request.svg";
import SERVICE_REQUEST_SELECTED from "../../assets/BottomTab/Service_Request_Selected.svg";
// import LANGUAGE_ICON_SELECTED from "../../assets/BottomTab/language_Icon_Selected.svg";
// import LANGUAGE_ICON from "../../assets/BottomTab/language_Icon.svg";
import MY_LEADS_ICON from "../../assets/BottomTab/Myleads_icon.svg";
import MY_LEADS_ICON_SELECTED from "../../assets/BottomTab/Myleads_selected.svg";
import PRODUCT_ICON_SELECTED from "../../assets/BottomTab/PRODUCT_ICON_SELECTED.svg";
import PRODUCT_ICON from "../../assets/BottomTab/Product_icon.svg";
import RENEWALS_ICON from "../../assets/BottomTab/Renewals_icon.svg";
import CLAIMS_ICON from "../../assets/BottomTab/claim_icon.svg";
import CLAIMS_ICON_SELECTED from "../../assets/BottomTab/claim_icon_selected.svg";
import CUSTOMERS_ICON from "../../assets/BottomTab/customers_icon.svg";
import CUSTOMERS_ICON_SELECTED from "../../assets/BottomTab/customers_icon_selected.svg";
import EVENTS from "../../assets/BottomTab/events.svg";
import EVENTS_ICON_SELECTED from "../../assets/BottomTab/events_selected.svg";
import LESSICON from "../../assets/BottomTab/lessIcon.svg";
import MYPERFORMANCE_ICON from "../../assets/BottomTab/performance_icon.svg";
import MYPERFORMANCE_ICON_SELECTED from "../../assets/BottomTab/performance_icon_selected.svg";
import PROPOSALS_ICON from "../../assets/BottomTab/proposal_Icon.svg";
import PROPOSALS_ICON_SELECTED from "../../assets/BottomTab/proposal_icon_selected.svg";
import RENEWALS_ICON_SELECTED from "../../assets/BottomTab/renewable_icon_selected.svg";
import UPLOADREPORTS from "../../assets/BottomTab/uploadreports_icon.svg";
const BottomNavigationModal = ({
  isVisible,
  toggleModal,
  focusedTab,
  setFocusedTab,
  selectedTab,
  setSelectedTab,
}) => {
  const slideAnim = useRef(new Animated.Value(300)).current;
  const [showModal, setShowModal] = useState(isVisible);
  const isChannelAgency = AgentCodeDataVar();

  const rowHeight =
    Platform.OS === "ios" ? verticalScale(70) : verticalScale(65);
  const baseHeight =
    Platform.OS === "ios" ? verticalScale(70) : verticalScale(85);

  const tabs = [
    {
      name: "Dashboard",
      label: "Dashboard",
      icon: (
        <DASHBOARD_ICON height={moderateScale(24)} width={moderateScale(24)} />
      ),
      selectedIcon: (
        <DASHBOARD_ICON_SELECTED
          height={moderateScale(24)}
          width={moderateScale(24)}
        />
      ),
    },
    {
      name: "Product",
      label: "Product",
      icon: (
        <PRODUCT_ICON height={moderateScale(24)} width={moderateScale(24)} />
      ),
      selectedIcon: (
        <PRODUCT_ICON_SELECTED
          height={moderateScale(24)}
          width={moderateScale(24)}
        />
      ),
    },
    {
      name: "Endorsement",
      label: "Endorsement",
      icon: (
        <ENDORSEMENT_ICON
          height={moderateScale(24)}
          width={moderateScale(24)}
        />
      ),
      selectedIcon: (
        <ENDORSEMENT_ICON_SELECTED
          height={moderateScale(24)}
          width={moderateScale(24)}
        />
      ),
    },
    {
      name: "More",
      label: "Less",
      icon: <LESSICON height={moderateScale(34)} width={moderateScale(34)} />,
      selectedIcon: (
        <MORE_ICON_SELECTED
          height={moderateScale(24)}
          width={moderateScale(24)}
        />
      ),
    },
    {
      name: "Claim",
      label: "Claim",
      icon: (
        <CLAIMS_ICON height={moderateScale(34)} width={moderateScale(34)} />
      ),
      selectedIcon: (
        <CLAIMS_ICON_SELECTED
          height={moderateScale(34)}
          width={moderateScale(34)}
        />
      ),
    },
    {
      name: "MyLead",
      label: "MyLead",
      icon: (
        <MY_LEADS_ICON height={moderateScale(24)} width={moderateScale(24)} />
      ),
      selectedIcon: (
        <MY_LEADS_ICON_SELECTED
          height={moderateScale(24)}
          width={moderateScale(24)}
        />
      ),
    },
    {
      name: "Renewal",
      label: "Renewal",
      icon: (
        <RENEWALS_ICON height={moderateScale(30)} width={moderateScale(30)} />
      ),
      selectedIcon: (
        <RENEWALS_ICON_SELECTED
          height={moderateScale(30)}
          width={moderateScale(30)}
        />
      ),
    },
    {
      name: "Customer",
      label: "Customer",
      icon: (
        <CUSTOMERS_ICON height={moderateScale(30)} width={moderateScale(30)} />
      ),
      selectedIcon: (
        <CUSTOMERS_ICON_SELECTED
          height={moderateScale(30)}
          width={moderateScale(30)}
        />
      ),
    },
    {
      name: "Proposals",
      label: "Proposals",
      icon: (
        <PROPOSALS_ICON height={moderateScale(24)} width={moderateScale(24)} />
      ),
      selectedIcon: (
        <PROPOSALS_ICON_SELECTED
          height={moderateScale(24)}
          width={moderateScale(24)}
        />
      ),
    },
    {
      name: "MyPerformance",
      label: "My\nPerformance",
      icon: (
        <MYPERFORMANCE_ICON
          height={moderateScale(24)}
          width={moderateScale(24)}
        />
      ),
      selectedIcon: (
        <MYPERFORMANCE_ICON_SELECTED
          height={moderateScale(24)}
          width={moderateScale(24)}
        />
      ),
    },
    {
      name: "UploadReport",
      label: "Upload\nReport",
      icon: (
        <UPLOADREPORTS height={moderateScale(24)} width={moderateScale(24)} />
      ),
      selectedIcon: (
        <UPLOADREPORTS height={moderateScale(24)} width={moderateScale(24)} />
      ),
    },
    {
      name: "Sales Pro",
      label: "Sales Pro",
      icon: <LSQ height={moderateScale(30)} width={moderateScale(30)} />,
      selectedIcon: (
        <LSQ_SELECTED height={moderateScale(30)} width={moderateScale(30)} />
      ),
    },
    {
      name: "MIS",
      label: "MIS",
      icon: <MIS height={moderateScale(30)} width={moderateScale(30)} />,
      selectedIcon: (
        <MIS_SELECTED height={moderateScale(30)} width={moderateScale(30)} />
      ),
    },
    {
      name: "Aarambh",
      label: "Aarambh",
      icon: <AARAMBH height={moderateScale(30)} width={moderateScale(30)} />,
      selectedIcon: (
        <AARAMBH_SELECTED
          height={moderateScale(30)}
          width={moderateScale(30)}
        />
      ),
    },
    {
      name: "Service Request",
      label: "Service Request",
      icon: (
        <SERVICE_REQUEST height={moderateScale(30)} width={moderateScale(30)} />
      ),
      selectedIcon: (
        <SERVICE_REQUEST_SELECTED
          height={moderateScale(30)}
          width={moderateScale(30)}
        />
      ),
    },
    {
      name: "Marketing Hub",
      label: "Marketing Hub",
      icon: (
        <MARKETING_HUB height={moderateScale(30)} width={moderateScale(30)} />
      ),
      selectedIcon: (
        <MARKETING_HUB_SELECTED
          height={moderateScale(30)}
          width={moderateScale(30)}
        />
      ),
    },

    {
      name: "Events",
      label: "Events",
      icon: <EVENTS height={moderateScale(28)} width={moderateScale(28)} />,
      selectedIcon: (
        <EVENTS_ICON_SELECTED
          height={moderateScale(28)}
          width={moderateScale(28)}
        />
      ),
    },
  ];

  const filteredTabs = tabs.filter((tab) => {
    if (tab.name === "Sales Pro") {
      return isChannelAgency?.channel !== "AGENCY";
    }
    if (tab.name === "MyPerformance") {
      return isChannelAgency?.channel === "AGENCY";
    }
    return true;
  });

  const modalHeight = Math.min(
    rowHeight * Math.ceil((filteredTabs?.length || 0) / 4) + baseHeight,
    Platform.OS === "ios" ? moderateScale(450) : moderateScale(400)
  );

  useEffect(() => {
    if (isVisible) {
      setShowModal(true);
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }).start();
    } else {
      Animated.timing(slideAnim, {
        toValue: modalHeight,
        duration: 450,
        useNativeDriver: true,
      }).start(() => {
        setShowModal(false);
      });
    }
  }, [isVisible]);

  const handleTabPress = (tabName) => {
    if (tabName === "More") {
      Animated.timing(slideAnim, {
        toValue: modalHeight,
        duration: 450,
        useNativeDriver: true,
      }).start(() => {
        toggleModal();
        setShowModal(false);
      });
    } else {
      setFocusedTab(tabName);
      setSelectedTab(tabName);
      toggleModal();
      setShowModal(false);
    }
  };

  const handleOverlayPress = () => {
    Animated.timing(slideAnim, {
      toValue: modalHeight,
      duration: 450,
      useNativeDriver: true,
    }).start(() => {
      toggleModal();
      setShowModal(false);
    });
  };

  return (
    <Modal
      visible={showModal}
      transparent={true}
      animationType="none"
      statusBarTranslucent={true}
      onRequestClose={handleOverlayPress}
      testID="Modal"
      accessibilityLabel="Modal"
      accessible={false}
    >
      <TouchableWithoutFeedback
        testID="action"
        accessibilityLabel="action"
        accessible={false}
        onPress={handleOverlayPress}
      >
        <View
          testID="actionView"
          accessibilityLabel="actionView"
          accessible={false}
          style={styles.modalOverlay}
        >
          <Animated.View
            style={[
              styles.modalContent,
              { height: modalHeight },
              { transform: [{ translateY: slideAnim }] },
            ]}
          >
            <View
              testID="actionViewItems"
              accessibilityLabel="actionViewItems"
              accessible={false}
              style={styles.container}
            >
              {Array.from({ length: Math.ceil(filteredTabs.length / 4) }).map(
                (_, rowIndex) => (
                  <View style={styles.row} key={rowIndex}>
                    {filteredTabs
                      .slice(rowIndex * 4, rowIndex * 4 + 4)
                      .map((tab) => (
                        <TouchableOpacity
                          key={tab.name}
                          style={styles.tab}
                          onPress={() => handleTabPress(tab.name)}
                          activeOpacity={0.8}
                          // disabled={tab.name === "Events" ? true : false}
                        >
                          <Animated.View
                            testID="icon"
                            accessibilityLabel="icon"
                            accessible={false}
                            style={[
                              styles.iconContainer,
                              {
                                transform: [
                                  {
                                    scale: selectedTab === tab.name ? 1.03 : 1,
                                  },
                                ],
                              },
                            ]}
                          >
                            {selectedTab === tab.name
                              ? tab.selectedIcon
                              : tab.icon}
                          </Animated.View>
                          <Text
                            testID="text"
                            accessibilityLabel="text"
                            accessible={false}
                            style={[
                              styles.label,
                              {
                                color:
                                  selectedTab === tab.name
                                    ? "#C7222A"
                                    : "#797979",
                              },
                            ]}
                          >
                            {tab.label}
                          </Text>
                        </TouchableOpacity>
                      ))}
                  </View>
                )
              )}
            </View>
          </Animated.View>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
};

export default BottomNavigationModal;
