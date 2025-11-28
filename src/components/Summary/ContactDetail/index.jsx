import React from "react";
import { View, Text } from "react-native";
import styles from "./style";

const ContactDetails = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Contact Details</Text>

      <View style={styles.detailsCard}>
        <View style={styles.detailRow}>
          <Text style={styles.label}>Address</Text>
          <Text style={styles.value}>Monocept</Text>
        </View>

        <View style={styles.detailRow}>
          <Text style={styles.label}>Contact</Text>
          <Text style={styles.value}>+91 9717838216</Text>
        </View>

        <View style={styles.detailRow}>
          <Text style={styles.label}>Emergency Contact</Text>
          <Text style={styles.value}>+91 9717838216</Text>
        </View>
      </View>
    </View>
  );
};

export default ContactDetails;
