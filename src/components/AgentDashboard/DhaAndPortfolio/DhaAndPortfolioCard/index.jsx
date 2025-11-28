import { View, Text } from "react-native";
import React from "react";
import RUPEE_ICON from "../../../../assets/Dashboard/RUPEE_ICON.svg";
import { styles } from "./style";
import UpSellOffers from "../../UpSellOffers";

export default function DhaAndPortfolioCard({ item }) {
  const { name, amount, Icon, key } = item;
  const formattedAmount =
    key === "totalHealthReturnsAmount" ? `₹${amount}` : amount;
  Data = {
    icon: <RUPEE_ICON />,
    description: "Nudge your users to actively participate to save more",
  };

  return (
    <View style={styles.mainContainer}>
      <View style={styles.cardContainer}>
        <View style={styles.headingContainer}>
          {Icon && <Icon />}
          <View style={styles.headingTextContainer}>
            <Text style={styles.headingText}>{name}</Text>
          </View>
        </View>
        <View>
          <Text style={styles.amountText}>{formattedAmount}</Text>
        </View>
      </View>
      <View>
        <UpSellOffers icon={Data.icon} description={Data.description} />
      </View>
    </View>
  );
}
