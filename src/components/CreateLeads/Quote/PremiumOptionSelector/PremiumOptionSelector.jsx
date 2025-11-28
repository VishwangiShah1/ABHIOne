import React, { useEffect } from "react";
import { TouchableOpacity, Text, View } from "react-native";
import {
  scale,
  verticalScale,
  moderateScale,
} from "../../../../res/scaling-utils";
import { styles } from "./PremiumOptionSelector.style";
import { ScrollView } from "react-native-gesture-handler";

export default function PremiumOptionSelector({
  selectedIndex,
  setSelectedIndex,
  options,
}) {
  const shadowStyles = {
    shadowColor: "#5680B3",
    shadowOffset: { width: scale(2), height: verticalScale(2) },
    shadowOpacity: 0.12,
    shadowRadius: 5,
    elevation: 2,
  };

  return (
    <ScrollView
      showsHorizontalScrollIndicator={false}
      horizontal
      contentContainerStyle={{
        paddingVertical: verticalScale(8),
        paddingLeft: scale(2),
        paddingRight: scale(12),
        gap: moderateScale(10),
      }}
    >
      {options?.map((option, index) => (
        <TouchableOpacity
          key={index}
          onPress={() => setSelectedIndex(index)}
          style={[
            styles.premiumOptionsView,
            {
              backgroundColor: selectedIndex === index ? "#FFE7E5" : "#F7F7F7",
              borderWidth: moderateScale(0.8),
              borderColor: selectedIndex === index ? "#FD8A72" : "#ffffff",
            },
            selectedIndex !== index && shadowStyles,
          ]}
        >
          <View style={{ flexDirection: "row", alignItems: "center" }}>
            <Text
              style={[
                styles.priceText,
                { color: selectedIndex === index ? "#C7222A" : "#2E2E2E" },
              ]}
            >
              ₹{Math.round(option.amount)}
              <Text style={styles.asterisk}>*</Text>
            </Text>
            <Text
              style={[
                styles.durationText,
                { color: selectedIndex === index ? "#D99088" : "#767D93" },
              ]}
            >
              {option.duration}
            </Text>
          </View>
          {option.discountPercentage && (
            <View>
              <Text
                style={[
                  styles.discountText,
                  { color: selectedIndex === index ? "#C7222A" : "#845800" },
                ]}
              >
                (
                <Text
                  style={[
                    styles.discountText,
                    { color: "#845800", fontWeight: "500" },
                  ]}
                >
                  {option.discountPercentage}%{" "}
                </Text>
                <Text
                  style={[
                    styles.discountText,
                    { color: selectedIndex === index ? "#C7222A" : "#845800" },
                  ]}
                >
                  <Text style={[styles.discountText, { fontWeight: "400" }]}>
                    Discount:{" "}
                  </Text>
                  ₹{Math.round(option.discountAmount)}
                </Text>
                )
              </Text>
            </View>
          )}
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}
