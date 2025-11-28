import React, { useEffect, useRef, useState } from "react";
import {
  Animated,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import Tooltip from "react-native-walkthrough-tooltip";
import { scale, verticalScale } from "../../res/scaling-utils";

export default function GenericInput({
  name,
  placeholder,
  onChangeText,
  value,
  type,
  isEditable = true,
  required = false,
  multiline = false,
  keyboardType = "default",
  maxLength,
  secureTextEntry,
  toolTipMessage = "",
  validators = [],
  setValidationMessages = () => {},
  onBlur = null,
}) {
  if (typeof value == "number") {
    value = String(value);
  }

  const [isFocused, setIsFocused] = useState(false);
  const [animatedPlaceholder] = useState(new Animated.Value(value ? 1 : 0));
  const [inputHeight, setInputHeight] = useState(0);
  const inputRef = useRef(null);
  const [tooltipVisible, setTooltipVisible] = useState(false);

  const fullPlaceholderText = placeholder;
  const displayPlaceholderText = `${placeholder}${required ? " *" : ""}`;

  const isLongPlaceholder = placeholder?.length > 40;
  const derivedToolTipMessage = isLongPlaceholder ? placeholder : null;

  const finalToolTipMessage = toolTipMessage || derivedToolTipMessage;

  useEffect(() => {
    if (isFocused || value) {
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
  }, [isFocused, value]);

  const handleTextChange = (text) => {
    if (placeholder === "PAN Card Number") {
      onChangeText(text.toUpperCase().slice(0, 10));
    } else if (placeholder === "Age") {
      const numericText = text.replace(/[^0-9]/g, "");
      onChangeText(numericText.slice(0, 3));
    } else {
      onChangeText(text);
    }
  };

  const validateInput = () => {
    let errorMessage = false;

    for (const validator of validators) {
      if (validator?.validatorName === "required" && !value?.trim()) {
        errorMessage = validator.message;
        break;
      }

      if (
        validator?.validatorName === "pattern" &&
        validator?.pattern &&
        !new RegExp(validator.pattern).test(value) &&
        value !== ""
      ) {
        errorMessage = validator.message;
        break;
      }
    }

    if (errorMessage) {
      setValidationMessages((prevMessages) => ({
        ...prevMessages,
        [name]: errorMessage ? { message: errorMessage } : false,
      }));
    }
  };

  const placeholderStyle = {
    position: "absolute",
    left: 16,
    right: 34,
    top: animatedPlaceholder.interpolate({
      inputRange: [0, 1],
      outputRange: [inputHeight / 2 - 10, -9],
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

  return (
    <Pressable
      onPress={() => inputRef.current?.focus()}
      style={styles.mainContainer}
      testID="TextInput"
      accessible={false}
      accessibilityLabel="TextInput"
      onLayout={(event) => {
        const { height } = event.nativeEvent.layout;
        setInputHeight(height);
      }}
    >
      <Animated.Text
        numberOfLines={1}
        ellipsizeMode="tail"
        style={placeholderStyle}
      >
        {displayPlaceholderText}
      </Animated.Text>

      <TextInput
        ref={inputRef}
        style={[
          styles.input,
          { fontWeight: placeholder === "Relation" ? "700" : "normal" },
        ]}
        placeholderTextColor={"transparent"}
        value={value}
        testID="TextInputValue"
        accessible={true}
        accessibilityLabel="TextInputValue"
        onChangeText={handleTextChange}
        onFocus={() => setIsFocused(true)}
        onBlur={() => {
          setIsFocused(false);
          validateInput();
          if (onBlur) {
            onBlur();
          }
        }}
        editable={isEditable}
        secureTextEntry={secureTextEntry}
        keyboardType={
          ["PAN Card Number"].includes(placeholder)
            ? "default"
            : ["Age", "Mobile Number", "Pincode", "No. of Kids"].includes(
                placeholder
              ) || ["mobile", "number", "pincode", "phonenumber"].includes(type)
            ? "numeric"
            : keyboardType
        }
        autoCapitalize={
          placeholder === "PAN Card Number" ? "characters" : "none"
        }
        maxLength={
          placeholder === "PAN Card Number"
            ? 10
            : placeholder === "Age"
            ? 3
            : ["Mobile Number"].includes(placeholder) || type === "mobile"
            ? 10
            : ["Pincode"].includes(placeholder) || type === "pincode"
            ? 6
            : type === "phonenumber"
            ? 10
            : !isNaN(Number(maxLength))
            ? Number(maxLength)
            : maxLength
        }
        multiline={multiline}
      />
      {finalToolTipMessage && (
        <View style={styles.tooltipContainer}>
          <Tooltip
            isVisible={tooltipVisible}
            content={
              <Text style={{ color: "#000", fontSize: 12 }}>
                {finalToolTipMessage}
              </Text>
            }
            placement="top"
            onClose={() => setTooltipVisible(false)}
            disableShadow={true}
          >
            <TouchableOpacity onPress={() => setTooltipVisible(true)}>
              <Text style={styles.infoIcon}>ⓘ</Text>
            </TouchableOpacity>
          </Tooltip>
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  mainContainer: {
    backgroundColor: "#F1F3F6",
    borderRadius: 20,
    paddingVertical: Platform.OS === "android" ? 12 : 16,
    paddingHorizontal: 16,
    position: "relative",
  },
  input: {
    color: "#000",
  },
  tooltipContainer: {
    position: "absolute",
    right: scale(16),
    top: verticalScale(16),
  },
});
