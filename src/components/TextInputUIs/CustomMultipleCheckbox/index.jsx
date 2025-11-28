import React, { useState, useRef, useEffect } from "react";
import { View, Text, Animated, Dimensions } from "react-native";
import { MultiSelect } from "react-native-element-dropdown";
import { styles } from "./style";

const screenHeight = Dimensions.get("window").height;

export default function CustomMultipleCheckbox({
  value,
  label,
  options,
  handleChangeupdate,
  scrollOffset,
  required = false,
}) {
  // console.log("value-------->>>>>>>>>", value);
  const animatedPlaceholder = useRef(new Animated.Value(0)).current;
  const dropdownRef = useRef(null);
  const [remainingHeight, setRemainingHeight] = useState(0);
  const [isFocused, setIsFocused] = useState(false);
  const [dropDownHeight, setDropDownHeight] = useState(
    options?.length > 10 ? 300 : 180
  );

  const calculateRemainingHeight = () => {
    if (dropdownRef.current) {
      dropdownRef.current.measureInWindow((x, y, width, height) => {
        const dropdownBottom = y + height;
        setRemainingHeight(Math.max(screenHeight - dropdownBottom, 0));
      });
    }
  };

  useEffect(() => {
    calculateRemainingHeight();
  }, [scrollOffset]);

  const handleFocus = () => {
    setIsFocused(true);
    calculateRemainingHeight();
    Animated.timing(animatedPlaceholder, {
      toValue: 1,
      duration: 200,
      useNativeDriver: false,
    }).start();
  };

  const handleBlur = () => {
    setIsFocused(false);
    if (!Object.values(value).includes(true)) {
      Animated.timing(animatedPlaceholder, {
        toValue: 0,
        duration: 200,
        useNativeDriver: false,
      }).start();
    }
  };
  useEffect(() => {
    if (typeof value === "object" && value !== null) {
      const hasSelection = Object.values(value).some((selected) => selected);
      if (hasSelection) {
        Animated.timing(animatedPlaceholder, {
          toValue: 1,
          duration: 200,
          useNativeDriver: false,
        }).start();
      }
    }
  }, [value]);

  const placeholderStyle = {
    position: "absolute",
    left: 16,
    top: animatedPlaceholder.interpolate({
      inputRange: [0, 1],
      outputRange: [16, -9],
    }),
    fontSize: animatedPlaceholder.interpolate({
      inputRange: [0, 1],
      outputRange: [14, 12],
    }),
    color: animatedPlaceholder.interpolate({
      inputRange: [0, 1],
      outputRange: ["#979CAE", "#2E2E2E"],
    }),
    fontWeight: animatedPlaceholder.interpolate({
      inputRange: [0, 1],
      outputRange: ["600", "400"],
    }),
  };

  const handleSelection = (values) => {
    if (values.length > 3) return;
    const updatedSelection = options.reduce(
      (acc, option) => ({
        ...acc,
        [option.value]: values.includes(option.value),
      }),
      {}
    );
    // console.log("updatedSelection", updatedSelection);
    handleChangeupdate(updatedSelection);
  };

  const selectedValuesText = () => {
    if (typeof value === "object" && value !== null) {
      const selectedKeys = Object.keys(value).filter((key) => value[key]);
      // if(selectedKeys){
      //   handleBlur()
      // }
      return selectedKeys
        .map((val) => options.find((opt) => opt.value === val)?.name)
        .join(", ");
    }
    return "";
  };

  return (
    <View style={styles.container} ref={dropdownRef}>
      <Animated.Text style={placeholderStyle}>
        {label === "" ? "Choose.." : label} {required ? "*" : ""}
      </Animated.Text>
      <MultiSelect
        placeholder={selectedValuesText()}
        data={options}
        labelField="name"
        valueField="value"
        value={
          typeof value === "object" && value !== null
            ? Object.keys(value).filter((key) => value[key])
            : []
        }
        onChange={handleSelection}
        onFocus={handleFocus}
        onBlur={handleBlur}
        selectedStyle={styles.hiddenSelectedStyle}
        containerStyle={[styles.dropdownContainer]}
        itemContainerStyle={{ borderRadius: 20 }}
        dropdownPosition={remainingHeight < dropDownHeight ? "top" : "bottom"}
      />
    </View>
  );
}
