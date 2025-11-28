import { View, Text, ScrollView } from "react-native";
import React from "react";
import { styles } from "./styles";
import { LinearGradient } from "expo-linear-gradient";

export default function EscalationMatrix({ agentEscalationMatrix }) {
  const escalationMatrixData = agentEscalationMatrix || [];

  if (
    !agentEscalationMatrix ||
    Object.keys(agentEscalationMatrix).length === 0
  ) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>
          We regret to inform you that no escalation matrix details are
          available at this time.
        </Text>
      </View>
    );
  }

  return (
    <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false}>
      {escalationMatrixData.length > 0 &&
        escalationMatrixData.map((item, index) => (
          <View key={index} style={{ marginBottom: 16 }}>
            <LinearGradient
              colors={["#FFFFFF", "#DBB3F3"]}
              style={styles.gradientBackground}
              start={{ x: 0.7, y: 0.9 }}
              end={{ x: 1.2, y: 0.02 }}
            >
              <Text style={styles.level}>{item.level}</Text>
              <View style={styles.row}>
                <Text style={styles.label}>First Name :</Text>
                <Text style={styles.firstNameValue}>
                  {item.firstName || ""}
                </Text>
              </View>
              <View style={styles.row}>
                <Text style={styles.label}>Last Name :</Text>
                <Text style={styles.value}>{item.lastName || ""}</Text>
              </View>
              <View style={styles.row}>
                <Text style={styles.label}>Email Id :</Text>
                <Text style={styles.value}>{item.emailId || ""}</Text>
              </View>
              <View style={styles.row}>
                <Text style={styles.label}>Mobile Number:</Text>
                <Text style={styles.value}>{item.mobileNumber || ""}</Text>
              </View>
            </LinearGradient>
          </View>
        ))}
    </ScrollView>
  );
}
