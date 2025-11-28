import React, { useState } from "react";
import { View, Text, StyleSheet } from "react-native";
import { Slider } from "@miblanchard/react-native-slider";
import { styles } from "./style.js";

const SliderInput = ({ value, setValue, sliderValues }) => {
  const markComponent = (index) => {
    return (
      <>
        <View style={[styles.dot]} />
        <Text style={[styles.labels]}>{sliderValues[index]}</Text>
      </>
    );
  };

  return (
    <Slider
      value={value}
      onValueChange={(value) => setValue(value)}
      minimumValue={1}
      maximumValue={sliderValues.length}
      step={1}
      minimumTrackTintColor="#F7A500"
      maximumTrackTintColor="#EEEEEF"
      thumbTintColor="#FFFFFF"
      trackStyle={styles.track}
      thumbStyle={styles.thumb}
      trackMarks={sliderValues.map((_, index) => index + 1)}
      renderTrackMarkComponent={(index) => markComponent(index)}
      animateTransitions={true}
      style={styles.slider}
    />
  );
};

export default SliderInput;
