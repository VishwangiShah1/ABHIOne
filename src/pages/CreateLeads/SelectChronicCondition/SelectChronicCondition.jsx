import React, { useState, useRef, useEffect } from "react";
import { View, Text, Animated, TouchableWithoutFeedback } from "react-native";
import { styles } from "./SelectChronicCondition.style";

export default function SelectChronicCondition({
  setOpenChronicCondition,
  selectedConditions,
  openChronicConditon,
  disabled = false,
}) {
  const animatedValue = useRef(new Animated.Value(0)).current;
  const isConditionSelected = selectedConditions?.length > 0;

  useEffect(() => {
    Animated.timing(animatedValue, {
      toValue: isConditionSelected ? 1 : 0,
      duration: 200,
      useNativeDriver: false,
    }).start();
  }, [isConditionSelected]);

  const handlePress = () => {
    setOpenChronicCondition(!openChronicConditon);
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
    <TouchableWithoutFeedback onPress={handlePress} disabled={disabled}>
      <View style={[styles.mainContainer, { opacity: disabled ? 0.5 : 1 }]}>
        <View style={styles.textContainer}>
          <Animated.Text style={[styles.animatedText, animatedTextStyle]}>
            Any chronic conditions?
          </Animated.Text>

          {isConditionSelected && (
            <Text style={styles.animatedText}>{selectedConditions}</Text>
          )}
        </View>
      </View>
    </TouchableWithoutFeedback>
  );
}
