import { useIsFocused, useNavigation } from "@react-navigation/native";
import React, { useEffect, useState } from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import HeaderWithouIcon from "../../components/Header/HeaderWithouIcon";
import Loader from "../../components/Loader";
import Commission from "../../components/MyPerformanceComponent/Commission";
import UserPerformance from "../../components/ProfileComponents/UserPerfoemance";
import { getAgentPerformanceDetails } from "./MyPerformanceAPI";
import styles from "./style";
import { gaCustomEvent } from "../../utils/commonFunctions";
import { gaEventName } from "../../utils/stringConstants";

export default function CustomerProfile() {
  const navigate = useNavigation();
  const isFocused = useIsFocused();

  const [activeTab, setActiveTab] = useState("Performance");
  const [agentPerformance, setAgentPerformance] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [loadMssg, setLoadMssg] = useState("Loading...");

  const tabs = ["Performance", "Commission"];

  const fetchAgentPerformance = async () => {
    setIsLoading(true);
    try {
      const agentPerformance = await getAgentPerformanceDetails();
      setAgentPerformance(agentPerformance);
    } catch (error) {
      console.log("Error fetching agent performance:", error.message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (isFocused) {
      fetchAgentPerformance();
    }
  }, [isFocused]);

  useEffect(() => {
    if (activeTab === "Performance") {
      gaCustomEvent(gaEventName.MyPerformancePerformanceTabClick);
    } else if (activeTab === "Commission") {
      gaCustomEvent(gaEventName.MyPerformanceCommissionTabClick);
    }
  }, [activeTab]);

  return (
    <SafeAreaView style={styles.safeAreaView}>
      <HeaderWithouIcon style={styles.headerWrapper} title="My Performance" />
      <View style={styles.tabsContainer}>
        {tabs.map((tab, index) => (
          <TouchableOpacity
            key={index}
            style={[styles.tab, activeTab === tab && styles.activeTab]}
            onPress={() => setActiveTab(tab)}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === tab && styles.activeTabText,
              ]}
            >
              {tab}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.content}>
        {isLoading ? (
          <Loader loading={true} text={loadMssg} />
        ) : activeTab === "Performance" ? (
          <UserPerformance
            agentPerformance={agentPerformance}
            showCampaingPerformance={true}
          />
        ) : (
          <Commission />
        )}
      </View>
    </SafeAreaView>
  );
}
