import { View, Text } from "react-native";
import React from "react";
import { styles } from "./style";
import RIGHTARROW from "../../../assets/LeadsCreation/RightArrow.svg";
import { TouchableOpacity } from "react-native";

export default function BirthdayReminderCard({ name, handlepressShareWishes }) {
  return (
    <View style={styles.BirthdayReminderCard}>
      <View>
        <Text style={styles.nameText}>{name}</Text>
      </View>
      <TouchableOpacity
        style={styles.sendStatusContainer}
        onPress={handlepressShareWishes}
      >
        <Text style={styles.shareWishesText}>Share wishes.</Text>
        <View style={styles.rightArrowContainer}>
          <RIGHTARROW width={10} height={10} />
        </View>
      </TouchableOpacity>
    </View>
  );
}
