import React, { useState, useRef, useEffect } from "react";
import { View, Text, Animated, TouchableWithoutFeedback } from "react-native";
import { styles } from "./style";

export default function ProductType({
  setOpenProductType,
  selectedProductType,
  openProductType,
}) {
  const animatedValue = useRef(new Animated.Value(0)).current;
  const isProductTypeSelected = selectedProductType.length > 0;

  useEffect(() => {
    Animated.timing(animatedValue, {
      toValue: isProductTypeSelected ? 1 : 0, 
      duration: 200,
      useNativeDriver: false,
    }).start();
  }, [isProductTypeSelected]);

  const handlePress = () => {
    setOpenProductType(!openProductType);
  };

  const animatedTextStyle = {
    position: "absolute", 
    top: animatedValue.interpolate({
      inputRange: [0, 1],
      outputRange: [0, -29],
    }),
    fontSize: animatedValue.interpolate({
      inputRange: [0, 1],
      outputRange: [14, 12], 
    }),
    fontWeight: animatedValue.interpolate({
      inputRange: [0, 1],
      outputRange: ["600", "400"], 
    }),
    lineHeight: animatedValue.interpolate({
      inputRange: [0, 1],
      outputRange: [16.8, 13.2], 
    }),
  };

  return (
    <TouchableWithoutFeedback onPress={handlePress}>
      <View style={styles.mainContainer}>
        <View style={styles.textContainer}>
          {/* Primary Text with animated styles */}
          <Animated.Text style={[styles.animatedText, animatedTextStyle]}>
            Select product type
          </Animated.Text>

          {/* Show selected product types */}
          {isProductTypeSelected && (
            <Text style={styles.animatedText}>
              {selectedProductType.join(", ")}
            </Text>
          )}
        </View>
      </View>
    </TouchableWithoutFeedback>
  );
}
