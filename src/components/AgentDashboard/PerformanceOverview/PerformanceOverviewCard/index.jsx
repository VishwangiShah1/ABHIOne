import { View, Text, TouchableOpacity } from "react-native";
import React from "react";
import { styles } from "./style";
import PerformanceOverviewProgressbar from "./PerformanceOverviewProgressbar";
import { useNavigation } from "@react-navigation/native";
import { useReactiveVar } from "@apollo/client";
import { AgentCodeDataVar } from "../../../../../apollo/GlobalState";

export default function PerformanceOverviewCard({ item }) {
  const agentData = useReactiveVar(AgentCodeDataVar);
  const teamList = agentData?.teamList || [];

  const { title, value, icon, description } = item;
  const navigation = useNavigation();

  const handleNavigation = () => {
    if (title === "Policies Sold" || title === "Premium") {
      navigation.navigate("Customer");
    }
  };

  const shouldRenderCard =
    teamList?.length > 0 ||
    (title !== "Agent Activation" && title !== "Agent Recruitment");

  return (
    <>
      {shouldRenderCard && (
        <TouchableOpacity
          activeOpacity={1}
          onPress={handleNavigation}
          style={styles.CardContainer}
        >
          <View style={styles.iconAndTitleContainer}>
            <View>{icon}</View>
            <View style={styles.titleContainer}>
              <Text style={styles.titleText}>{title}</Text>
            </View>
          </View>
          <View>
            <Text style={styles.amountText}>{value}</Text>
          </View>
          {(title === "Premium" ||
            title === "Loss Ratio(%)" ||
            title === "Agent Activation") && (
            <View>
              {/* <PerformanceOverviewProgressbar description={description} /> */}
            </View>
          )}
        </TouchableOpacity>
      )}
    </>
  );
}
