import React, { useEffect, useRef, useState } from "react";
import { Animated, Dimensions, Pressable, Text, View } from "react-native";
import { Dropdown } from "react-native-element-dropdown";
import { verticalScale } from "react-native-size-matters";
import { scale } from "../../../res/scaling-utils";
import { styles } from "./style";

const DropdownComponent = ({
  label,
  onValueChange,
  options,
  selectedValue,
  scrollOffset,
  hidePlaceHolder,
  required = false,
  profileInfo,
  isDisabled = false,
  myperformance = false,
}) => {
  const convertToNumberIfPossible = (value) => {
    if (
      value === "" ||
      value === null ||
      value === undefined ||
      (Array.isArray(value) && value.length === 0) ||
      (typeof value === "object" &&
        !Array.isArray(value) &&
        Object.keys(value).length === 0)
    ) {
      return value;
    }

    const numericValue = Number(value);

    return isNaN(numericValue) || typeof options[0]?.value === "string"
      ? value
      : numericValue;
  };
  selectedValue = convertToNumberIfPossible(selectedValue);

  const [remainingHeight, setRemainingHeight] = useState(0);
  const [isFocused, setIsFocused] = useState(false);
  const [values, setValues] = useState([]);
  const [animatedPlaceholder] = useState(
    new Animated.Value(selectedValue ? 1 : 0)
  );
  const dropdownRef = useRef(null);
  const windowHeight = Dimensions.get("window").height;
  const inputRef = useRef(null);

  const calculateRemainingHeight = () => {
    dropdownRef.current?.measureInWindow((x, y, width, height) => {
      const dropdownBottom = y + height;

      const calculatedRemainingHeight = windowHeight - dropdownBottom;
      setRemainingHeight(Math.max(calculatedRemainingHeight, 0));
    });
  };

  useEffect(() => {
    calculateRemainingHeight();
  }, [isFocused]);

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

  useEffect(() => {
    if (isFocused || selectedValue) {
      Animated.timing(animatedPlaceholder, {
        toValue: 1,
        duration: 200,
        useNativeDriver: false,
      }).start();
    } else {
      Animated.timing(animatedPlaceholder, {
        toValue: 0,
        duration: 200,
        useNativeDriver: false,
      }).start();
    }
  }, [isFocused, selectedValue]);
  const [dropDownHeight, setDropDownHeight] = useState(
    options?.length > 10 ? 300 : 180
  );
  useEffect(() => {
    const handleData = (data) => {
      let parsedData;

      if (typeof data === "string") {
        try {
          parsedData = JSON.parse(data);
        } catch (error) {
          parsedData = data;
        }
      } else {
        parsedData = data;
      }

      return parsedData;
    };
    const valuesData = handleData(selectedValue);
    setValues(valuesData);
  }, [selectedValue]);

  return (
    <Pressable
      onPress={() => inputRef.current.open()}
      ref={dropdownRef}
      testID="dropdown"
      accessible={false}
      accessibilityLabel="dropdown"
      style={[
        styles.container,
        // { borderWidth: hidePlaceHolder ? 1 : null },
        { height: hidePlaceHolder ? scale(35) : null },
        { height: myperformance ? verticalScale(31) : null },
        { borderWidth: myperformance ? 1 : null },
        { borderColor: myperformance ? "#e6e6e6" : null },
        // { borderColor: hidePlaceHolder ? "#e6e6e6" : null },
        { justifyContent: hidePlaceHolder ? "center" : null },
        { backgroundColor: hidePlaceHolder ? "#fff" : "#f1f3f6" },
        { backgroundColor: myperformance ? "#fff" : "#f1f3f6" },
        { borderRadius: profileInfo ? 10 : 20 },
        { justifyContent: profileInfo ? "center" : "center" },
        // { backgroundColor: profileInfo ? "#f9fafb" : "#f1f3f6" },
      ]}
    >
      {!hidePlaceHolder && (
        <Animated.Text style={placeholderStyle}>
          {label === "" ? "Choose.." : label}
          {required ? " *" : ""}
        </Animated.Text>
      )}

      <Dropdown
        ref={inputRef}
        disable={isDisabled}
        search={options?.length >= 10}
        searchPlaceholder="Search.."
        inputSearchStyle={{ borderRadius: 20, paddingLeft: 6 }}
        keyboardAvoiding={true}
        style={[
          styles.dropdown,
          { paddingHorizontal: myperformance ? 10 : 16 },
          { fontSize: myperformance ? 13 : 14 },
        ]}
        placeholderStyle={{ fontSize: 14, color: "#797979" }}
        selectedTextStyle={[
          styles.selectedTextStyle,
          { color: "#000" },
          { fontSize: myperformance ? 13 : 14 },
          { fontWeight: hidePlaceHolder ? "600" : null },
        ]}
        iconStyle={styles.iconStyle}
        iconColor="#000"
        containerStyle={[
          styles.containerStyle,
          hidePlaceHolder && { width: 110 },
        ]}
        data={options || []}
        maxHeight={options?.length > 10 ? 480 : 180}
        labelField="name"
        valueField={"value"}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        placeholder={null}
        value={values?.value || selectedValue}
        dropdownPosition={remainingHeight < dropDownHeight ? "top" : "bottom"}
        inverted={false}
        autoScroll={false}
        onChange={(item) => {
          if ("id" in item) {
            const { _index, ...rest } = item;
            onValueChange(JSON.stringify(rest));
          } else {
            onValueChange(item.value);
          }
          setIsFocused(false);
        }}
        itemContainerStyle={{
          borderRadius: 20,
          // borderWidth: 1,
          height: profileInfo ? 40 : null,
          justifyContent: profileInfo ? "center" : null,
        }}
        // testID="actual-dropdown"
        // accessible={true}
        // accessibilityLabel="actual-dropdown"
        renderItem={(item) => {
          const isSelected = selectedValue === item.value;
          const encodedId = encodeURIComponent(item.value);
          return (
            <View
              // testID={`dropdown-option-${encodedId}`}
              // accessible={true}
              // accessibilityLabel={`dropdown-option-${encodedId}`}
              style={[
                styles.itemContainer,
                { height: hidePlaceHolder ? 40 : 60 },
              ]}
            >
              <Text
                // testID={`dropdown-text-${encodedId}`}
                // accessible={true}
                // accessibilityLabel={`dropdown-text-${encodedId}`}
                style={[
                  styles.itemText,
                  { fontSize: hidePlaceHolder ? 12 : 14 },
                ]}
              >
                {item.name}
              </Text>
            </View>
          );
        }}
      />
    </Pressable>
  );
};

export default DropdownComponent;
