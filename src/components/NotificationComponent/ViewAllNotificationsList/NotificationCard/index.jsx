import { View, Text, Image } from "react-native";
import React from "react";
import styles from "./style";

const icons = {
  birthday_reminder: require("../../../../assets/Birthday_Reminder.png"),
  new_lead_assignment: require("../../../../assets/New_Lead_Assignment.png"),
  proposal_payment_failed: require("../../../../assets/Proposal_Payment_Failed.png"),
  htmlmeter_product_release: require("../../../../assets/HTLMeter_Product_Release.png"),
  milestone_reached: require("../../../../assets/Milestone_Reached.png"),
};

const NotificationsCard = ({ item, length }) => {
  const icon = icons[item?.item?.icon] || icons.birthday_reminder; // default icon

  return (
    <View
      style={{
        ...styles.container,
        // marginBottom: item?.item?.id === length ? 210 : null,
      }}
    >
      <View style={styles.cardMainContainer}>
        <View style={styles.cardLogoContainer}>
          <Image source={icon} style={styles.logo} />
        </View>

        <View style={styles.cardDescContainer}>
          <Text style={styles.titleText}>{item?.item?.title}</Text>
          <Text style={styles.dateText}>{item?.item?.date}</Text>
        </View>
      </View>
    </View>
  );
};

export default NotificationsCard;
