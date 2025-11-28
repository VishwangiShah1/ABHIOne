import React, { useState, useEffect } from "react";
import { View, Text } from "react-native";
import GenericInput from "../../../components/TextInputUIs/GenericInput";
import { styles } from "./style.js";
import SliderInput from "../../../components/TextInputUIs/Slider/index.jsx";

const SumInsuredSlider = ({ sumInsured, setSumInsured, sumInsuredArray }) => {
  const [value, setValue] = useState(1); // Initial slider position
  const sumInsuredValues = sumInsuredArray
    ? sumInsuredArray
    : [
        { label: "5L", value: 500000 },
        { label: "7L", value: 700000 },
        { label: "10L", value: 1000000 },
        { label: "15L", value: 1500000 },
        { label: "25L", value: 2500000 },
        { label: "50L", value: 5000000 },
        { label: "1Cr", value: 10000000 },
        { label: "2Cr", value: 20000000 },
      ];

  // This function will update the sumInsured value based on slider value
  const handleSumInsuredChange = (sliderValue) => {
    const selectedValue = sumInsuredValues[sliderValue - 1]; // Slider is 1-based, array is 0-based
    setSumInsured(selectedValue.value);
  };

  useEffect(() => {
    // Find the slider index based on the numeric sumInsured value
    const selectedIndex = sumInsuredValues.findIndex(
      (item) => item.value === sumInsured
    );
    if (selectedIndex !== -1) {
      setValue(selectedIndex + 1);
    }
  }, [sumInsured]);

  const displayValue =
    sumInsuredValues.find((item) => item.value === sumInsured)?.label ||
    sumInsuredValues[value - 1].label;

  return (
    <View style={styles.container}>
      <Text style={styles.subHeading}>Sum Insured</Text>

      <GenericInput
        key="sumInsured"
        value={displayValue}
        onChangeText={() => {}} // Disable editing
        type="text"
        isEditable={false}
        style={{ color: "black" }}
        placeholder={"Sum Insured"}
      />

      <SliderInput
        value={value}
        setValue={(newValue) => {
          setValue(newValue);
          handleSumInsuredChange(newValue);
        }}
        sliderValues={sumInsuredValues.map((item) => item.label)}
      />
    </View>
  );
};

export default SumInsuredSlider;
