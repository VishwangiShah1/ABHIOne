import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import colors from "../../../res/theme/colors";
import { fontSize, fontWeight, lineHeight } from "../../../res/theme/fonts";

const CustomRadioCard = ({
  index,
  onSelect,
  selectedValue,
  option = {},
  recommended,
  loading,
}) => {
  const hasData = option?.year && option?.value >= 0;

  return (
    <TouchableOpacity
      testID="customRadioBtn"
      accessibilityLabel="customRadioBtn"
      accessible={false}
      style={[
        styles.radioCard,
        option.value && selectedValue == option?.value && styles.selectedCard,
      ]}
      onPress={() => {
        if (loading) return;
        onSelect(option?.value, option?.year[0]);
      }}
      disabled={!selectedValue}
    >
      {!loading && hasData ? (
        <>
          {recommended && (
            <LinearGradient
              colors={["#FFC46B", "#FF9900"]}
              start={{ x: 0, y: 0.5 }}
              end={{ x: 1, y: 0.5 }}
              style={styles.ribbon}
            >
              <Text style={styles.ribbonText}>Recommended</Text>
            </LinearGradient>
          )}

          <Text
            style={[
              styles.tenureText,
              { color: selectedValue == option.value ? "#c7222a" : "#000" },
            ]}
          >{`${option.year}`}</Text>
          <Text style={styles.premiumText}>{`₹ ${option.value || 0}`}</Text>
          {option.discount && (
            <Text style={styles.discountText}>{option.discount}</Text>
          )}
        </>
      ) : (
        <View
          style={{
            flex: 1,
            height: 70,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <ActivityIndicator color={"#C7222A"} />
        </View>
      )}
    </TouchableOpacity>
  );
};

export default CustomRadioCard;

const styles = StyleSheet.create({
  radioCard: {
    overflow: "hidden",
    width: "100%",
    gap: 6,
    borderRadius: 12,
    alignItems: "center",
    paddingVertical: 10,
    backgroundColor: "#F7F7F7",
  },
  selectedCard: {
    borderColor: colors.primaryColors.vibrantRed,
    borderWidth: 2,
    backgroundColor: "white",
  },
  tenureText: {
    fontSize: fontSize.font20,
    fontWeight: fontWeight.weight600,
    lineHeight: lineHeight.lineHeight22dot4,
  },
  premiumText: {
    fontSize: fontSize.font32,
    fontWeight: fontWeight.weight700,
    lineHeight: lineHeight.lineHeight35,
  },
  discountText: {
    fontSize: fontSize.font16,
    fontWeight: fontWeight.weight700,
    lineHeight: lineHeight.lineHeight17dot6,
    color: colors.primaryColors.green,
  },
  ribbon: {
    position: "absolute",
    zIndex: 999,
    top: 25,
    left: -25,
    paddingVertical: 2,
    paddingHorizontal: 20,
    transform: [{ rotate: "-45deg" }],
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  ribbonText: {
    color: "#fff",
    fontSize: 10,
    lineHeight: 12,
    fontWeight: "bold",
    textAlign: "left",
  },
});
