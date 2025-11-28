import React, { useEffect, useState } from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Header from "../../components/Header/Header";
import { useNavigation } from "@react-navigation/native";
import styles from "./style";
import {
  getAgentEscalationMatrixDetails,
  getAgentPerformanceDetails,
  getAgentProfileDetails,
} from "../../components/ProfileComponents/ProfileApiModule/profileApiService";
import ProfileInfo from "../../components/ProfileComponents/ProfileInfo";
import UserPerformance from "../../components/ProfileComponents/UserPerfoemance";
import EscalationMatrix from "../../components/ProfileComponents/EscalationMatrix";
import Loader from "../../components/Loader";
import { gaCustomEvent } from "../../utils/commonFunctions";
import { gaEventName } from "../../utils/stringConstants";

export default function CustomerProfile() {
  const navigate = useNavigation();
  const [activeTab, setActiveTab] = useState("Profile Info");
  const [agentData, setAgentData] = useState({});
  const [agentPerformance, setAgentPerformance] = useState({});
  const [agentEscalationMatrix, setAgentEscalationMatrix] = useState({});
  const [isLoadingProfile, setIsLoadingProfile] = useState(true);
  const [isLoadingPerformance, setIsLoadingPerformance] = useState(true);
  const [isLoadingEscalationMatrix, setIsLoadingEscalationMatrix] =
    useState(true);
  const [loadMssg, setLoadMssg] = useState("Loading...");

  const tabs = ["Profile Info", "Performance", "Escalation Matrix"];

  const handleBackPress = () => {
    navigate.goBack();
  };

  const fetchAgentDetails = async () => {
    setIsLoadingProfile(true);
    try {
      const agentData = await getAgentProfileDetails();
      setAgentData(agentData);
    } catch (error) {
      console.log("Error fetching agent details:", error.message);
    } finally {
      setIsLoadingProfile(false);
    }
  };

  const fetchAgentPerformance = async () => {
    setIsLoadingPerformance(true);
    try {
      const agentPerformance = await getAgentPerformanceDetails();
      setAgentPerformance(agentPerformance);
    } catch (error) {
      console.log("Error fetching agent performance:", error.message);
    } finally {
      setIsLoadingPerformance(false);
    }
  };

  const fetchAgentEscalationMatrix = async () => {
    setIsLoadingEscalationMatrix(true);
    try {
      const agentEscalationMatrix = await getAgentEscalationMatrixDetails();
      setAgentEscalationMatrix(agentEscalationMatrix);
    } catch (error) {
      console.log("Error fetching agent escalation matrix:", error.message);
    } finally {
      setIsLoadingEscalationMatrix(false);
    }
  };

  useEffect(() => {
    if (activeTab === "Profile Info") {
      gaCustomEvent(gaEventName.ProfileInfoTab);
    } else if (activeTab === "Performance") {
      gaCustomEvent(gaEventName.PerformanceTab);
    } else if (activeTab === "Escalation Matrix") {
      gaCustomEvent(gaEventName.EscalationMatrixTab);
    }
  }, [activeTab]);

  useEffect(() => {
    fetchAgentDetails();
    fetchAgentPerformance();
    fetchAgentEscalationMatrix();
  }, []);

  return (
    <SafeAreaView style={styles.safeAreaView}>
      <Header title="Your Profile" onPress={handleBackPress} />

      {/* Tabs Section */}
      <View style={styles.tabsContainer}>
        {tabs.map((tab, index) => (
          <TouchableOpacity
            key={index}
            style={[
              styles.tab,
              activeTab === tab && styles.activeTab, // Highlight active tab
            ]}
            onPress={() => setActiveTab(tab)}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === tab && styles.activeTabText, // Highlight text for active tab
              ]}
            >
              {tab}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Content Section */}
      <View style={styles.content}>
        {isLoadingProfile ||
        isLoadingPerformance ||
        isLoadingEscalationMatrix ? (
          <Loader loading={true} text={loadMssg} />
        ) : activeTab === "Profile Info" ? (
          <ProfileInfo agentData={agentData} />
        ) : activeTab === "Performance" ? (
          <UserPerformance agentPerformance={agentPerformance} />
        ) : (
          <EscalationMatrix agentEscalationMatrix={agentEscalationMatrix} />
        )}
      </View>
    </SafeAreaView>
  );
}
