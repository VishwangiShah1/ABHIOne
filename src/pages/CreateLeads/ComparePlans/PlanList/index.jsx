import { View, Text } from "react-native";
import React from "react";
import { styles } from "./style";
import GenericButton from "../../../../components/ButtonsUIs/GenericButton";
import { scale, verticalScale } from "../../../../res/scaling-utils";
import { useNavigation } from "@react-navigation/native";
import ActivFit_icon from "../../../../assets/PlanDetail/ActiveOne_icon.svg";
import { AgentCodeDataVar } from "../../../../../apollo/GlobalState";
import { useReactiveVar } from "@apollo/client";

export default function PlanList({
  icon,
  title,
  cover,
  rupees,
  premium,
  rupeesPerYear,
  handleNavigation,
}) {
  const agentData = useReactiveVar(AgentCodeDataVar);
  const isBuyDisabled = agentData?.disableBuyJourney;
  return (
    <View style={styles.outerContainer}>
      <View style={{ gap: scale(23) }}>
        <View style={styles.titleIconContainer}>
          <ActivFit_icon />
          <View style={{ width: scale(100) }}>
            <Text style={styles.title}>{title}</Text>
          </View>
        </View>

        <View style={styles.coversAndBtn}>
          {premium && (
            <View style={styles.coversContainer}>
              <Text style={styles.covers}>Tenure</Text>
              <Text style={styles.rupees}>3 years</Text>
            </View>
          )}

          {premium && (
            <View style={styles.coversContainer}>
              <Text style={styles.covers}>Premium</Text>
              <Text style={styles.rupees}>₹{premium}</Text>
            </View>
          )}

          <GenericButton
            Comparetitle={"Buy Now"}
            onPress={handleNavigation}
            disabled={isBuyDisabled}
            disabledBackgroundColor="#767D93"
          />
        </View>
      </View>
    </View>
  );
}
