import React, { useState, useEffect, useRef } from "react";
import {
  StyleSheet,
  TextInput,
  View,
  TouchableOpacity,
  Image,
  Animated,
  Modal,
  Text,
  Dimensions,
} from "react-native";
import CALENDAR_ICON from "../../assets/Forms/calendar-icon.png";
import CALENDERBLUE_ICON from "../../assets/Forms/CalenderBlue_icon.png";
import TIME_ICON from "../../assets/Forms/time-svgrepo-com.svg";
import DatePicker from "react-native-modern-datepicker";
import { moderateScale, scale } from "../../res/scaling-utils";
import Toast from "react-native-toast-message";
import { Pressable } from "react-native";

export default function DateInput({
  placeholder,
  onChangeText,
  value,
  selectedDate,
  maximumDate,
  minimumDate,
  filter,
  required = false,
  isDisabled = false,
  mode = "calendar",
  isYatra = false,
  backgroundColor = "#F1F3F6",
}) {
  if (filter) {
    value = value?.replace(/\//g, "-");
    selectedDate = selectedDate?.replace(/\//g, "-");
  }
  const [date, setDate] = useState(isYatra && value ? value : null); // ! It was null before so if it causes any issue, change it back to null
  const [time, setTime] = useState("");

  const [showCalendar, setShowCalendar] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [animatedPlaceholder] = useState(new Animated.Value(0));
  const [inputHeight, setInputHeight] = useState(0);
  const [formattedMinimumDate, setFormattedMinimumDate] = useState(null);
  const [yatraDOBPlaceholder, setYatraDOBPlaceholder] = useState("");
  const inputRef = useRef(null);

  useEffect(() => {
    if (isFocused || value) {
      Animated.timing(animatedPlaceholder, {
        toValue: 1,
        duration: 200,
        useNativeDriver: false,
      }).start();
      setYatraDOBPlaceholder("DD/MM/YYYY");
    } else {
      Animated.timing(animatedPlaceholder, {
        toValue: 0,
        duration: 200,
        useNativeDriver: false,
      }).start();
      setYatraDOBPlaceholder("");
    }
  }, [isFocused, value]);

  // * to update the value of date in real time
  useEffect(() => {
    setDate(value);
  }, [value]);

  const placeholderStyle = {
    position: "absolute",
    left: 16,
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

  const getCurrentDate = () => {
    const today = new Date();
    return today.toISOString().split("T")[0];
  };

  const getChequeMinimumDate = () => {
    const today = new Date();
    today.setDate(today.getDate() - 15);
    return today.toISOString().split("T")[0];
  };

  useEffect(() => {
    if (minimumDate === "currentDate") {
      setFormattedMinimumDate(getCurrentDate());
    } else if (minimumDate === "chequeDate") {
      setFormattedMinimumDate(getChequeMinimumDate());
    } else {
      setFormattedMinimumDate(minimumDate);
    }
  }, [minimumDate]);

  const onDateChange = (selectedDate) => {
    setShowCalendar(false);
    const currentDate = selectedDate
      ? new Date(selectedDate.replace(/\//g, "-"))
      : date;

    const formattedDate = filter
      ? selectedDate.replace(/\//g, "-")
      : currentDate.toISOString().split("T")[0];

    setDate(formattedDate);
    onChangeText(formattedDate);
  };

  const onTimeChange = (selectedTime) => {
    setShowCalendar(false);
    setTime(selectedTime);
    onChangeText(selectedTime);
  };

  const convertManualDateToISO = (input) => {
    const regex = /^(\d{2})\/(\d{2})\/(\d{4})$/;
    const match = input?.match(regex);

    if (!match) return null;

    let [_, day, month, year] = match.map(Number);

    if (day > 31 || month > 12 || year < 1000 || year > 9999) return null;

    return `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(
      2,
      "0"
    )}`;
  };

  const formatISOToManual = (dateString) => {
    if (!dateString) return "";
    const [year, month, day] = dateString.split("-");
    return `${day}/${month}/${year}`;
  };

  const today = new Date();
  const dateString =
    maximumDate === "currentDate" || minimumDate === "chequeDate"
      ? today.toISOString().split("T")[0]
      : null;

  const convertDateToDDMMYYYY = (dateString) => {
    if (!dateString) return "";

    // If already in DD/MM/YYYY format, return as is
    if (/^\d{2}\/\d{2}\/\d{4}$/.test(dateString)) {
      return dateString;
    }

    // If the length is not correct (e.g., incomplete input), return the same
    if (dateString.length < 8 || dateString.length > 10) {
      return dateString;
    }

    if (filter) {
      return dateString.split("-").reverse().join("/");
    }

    const date = new Date(dateString);
    if (isNaN(date.getTime())) return dateString; // Return original if invalid date

    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const year = date.getFullYear();

    return `${day}/${month}/${year}`;
  };

  return (
    <>
      <Pressable
        onPress={() =>
          isYatra
            ? inputRef.current?.focus()
            : mode === "time"
            ? inputRef.current?.focus()
            : setShowCalendar((prev) => !prev)
        }
        style={[
          styles.mainContainer,
          dynamicMainContainerStyle(filter),
          { backgroundColor: backgroundColor },
        ]}
        onLayout={(event) => {
          const { height } = event.nativeEvent.layout;
          setInputHeight(height);
        }}
      >
        <Animated.Text style={placeholderStyle}>
          {placeholder}
          {required ? " *" : ""}
        </Animated.Text>
        {mode === "time" ? (
          <TextInput
            ref={inputRef}
            value={selectedDate ? value : ""}
            onChangeText={(text) => {
              let cleaned = text.replace(/[^0-9]/g, "");

              let formattedTime = "";
              if (cleaned.length <= 2) {
                formattedTime = cleaned;
              } else if (cleaned.length <= 4) {
                formattedTime = `${cleaned.slice(0, 2)}:${cleaned.slice(2)}`;
              } else {
                formattedTime = `${cleaned.slice(0, 2)}:${cleaned.slice(2, 4)}`;
              }

              if (cleaned.length > 4) {
                formattedTime = formattedTime.slice(0, 5);
              }
              onChangeText(formattedTime);
            }}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            editable={true}
            style={{ color: "#000" }}
            maxLength={5}
          />
        ) : isYatra ? (
          <TextInput
            ref={inputRef}
            value={
              date
                ? convertDateToDDMMYYYY(date)
                : value
                ? convertDateToDDMMYYYY(value)
                : ""
            }
            onChangeText={(text) => {
              let cleanedText = text.replace(/[^0-9]/g, "");

              let formattedDate = "";
              if (cleanedText.length <= 2) {
                formattedDate = cleanedText;
              } else if (cleanedText.length <= 4) {
                formattedDate = `${cleanedText.slice(0, 2)}/${cleanedText.slice(
                  2
                )}`;
              } else {
                formattedDate = `${cleanedText.slice(0, 2)}/${cleanedText.slice(
                  2,
                  4
                )}/${cleanedText.slice(4, 8)}`;
              }
              if (cleanedText.length > 8) {
                formattedDate = formattedDate.slice(0, 10);
              }
              if (formattedDate?.length === 10) inputRef?.current?.blur();
              setDate(formattedDate);
              if (formattedDate === "") {
                onChangeText("");
              }
            }}
            onFocus={() => setIsFocused(true)}
            // onBlur={() => {
            //   setIsFocused(false);
            //   const formattedDate = convertManualDateToISO(date);
            //   if (formattedDate) {
            //     const inputDate = new Date(`${formattedDate}T00:00:00+05:30`);
            //     const todayIST = new Date();
            //     todayIST.setUTCHours(
            //       todayIST.getUTCHours() + 5,
            //       todayIST.getUTCMinutes() + 30,
            //       0,
            //       0
            //     );
            //     todayIST.setHours(0, 0, 0, 0); // Midnight for comparison

            //     if (
            //       minimumDate === "currentDate" &&
            //       (inputDate < todayIST || inputDate > todayIST)
            //     ) {
            //       Toast.show({
            //         type: "error",
            //         text1: `Date should be of today (${todayIST.toLocaleDateString()})`,
            //         visibilityTime: 3000,
            //         swipeable: false,
            //         bottomOffset: 100,
            //         position: "bottom",
            //       });
            //       setDate("");
            //       onChangeText("");
            //       return;
            //     }

            //     setDate(formatISOToManual(formattedDate)); // Keep input as DD/MM/YYYY
            //     onChangeText(formattedDate); // Send as YYYY-MM-DD
            //   } else {
            //     Toast.show({
            //       type: "error",
            //       text1: "Please enter a valid date of birth (DD/MM/YYYY)",
            //       visibilityTime: 3000,
            //       swipeable: false,
            //       bottomOffset: 100,
            //       position: "bottom",
            //     });
            //     setDate(""); // Clear invalid input
            //     onChangeText("");
            //   }
            // }}
            // onBlur={() => {
            //   setIsFocused(false);
            //   const formattedDate = convertManualDateToISO(date);

            //   if (formattedDate) {
            //     const inputDate = new Date(`${formattedDate}T00:00:00+05:30`);

            //     // Correct way to get today in IST:
            //     const now = new Date();
            //     const istOffset = 5.5 * 60; // IST offset in minutes
            //     const utc = now.getTime() + now.getTimezoneOffset() * 60000;
            //     const istNow = new Date(utc + istOffset * 60000);

            //     // Midnight in IST
            //     const todayIST = new Date(
            //       istNow.getFullYear(),
            //       istNow.getMonth(),
            //       istNow.getDate()
            //     );

            //     if (
            //       minimumDate === "currentDate" &&
            //       (inputDate < todayIST || inputDate > todayIST)
            //     ) {
            //       Toast.show({
            //         type: "error",
            //         text1: `Date should be of today (${todayIST.toLocaleDateString()})`,
            //         visibilityTime: 3000,
            //         swipeable: false,
            //         bottomOffset: 100,
            //         position: "bottom",
            //       });
            //       setDate("");
            //       onChangeText("");
            //       return;
            //     }

            //     setDate(formatISOToManual(formattedDate)); // DD/MM/YYYY
            //     onChangeText(formattedDate); // YYYY-MM-DD
            //   } else {
            //     Toast.show({
            //       type: "error",
            //       text1: "Please enter a valid date of birth (DD/MM/YYYY)",
            //       visibilityTime: 3000,
            //       swipeable: false,
            //       bottomOffset: 100,
            //       position: "bottom",
            //     });
            //     setDate("");
            //     onChangeText("");
            //   }
            // }}
            onBlur={() => {
              setIsFocused(false);
              const formattedDate = convertManualDateToISO(date);

              if (formattedDate) {
                const inputDate = new Date(`${formattedDate}T00:00:00+05:30`);

                // Correct way to get today in IST:
                const now = new Date();
                const istOffset = 5.5 * 60; // IST offset in minutes
                const utc = now.getTime() + now.getTimezoneOffset() * 60000;
                const istNow = new Date(utc + istOffset * 60000);

                // Midnight in IST
                const todayIST = new Date(
                  istNow.getFullYear(),
                  istNow.getMonth(),
                  istNow.getDate()
                );

                const fifteenDaysAgo = new Date(todayIST);
                fifteenDaysAgo.setDate(todayIST.getDate() - 15);

                if (minimumDate === "currentDate") {
                  if (inputDate < todayIST || inputDate > todayIST) {
                    Toast.show({
                      type: "error",
                      text1: `Date should be today (${todayIST.toLocaleDateString()})`,
                      visibilityTime: 3000,
                      swipeable: false,
                      bottomOffset: 100,
                      position: "bottom",
                    });
                    setDate("");
                    onChangeText("");
                    return;
                  }
                } else if (minimumDate === "chequeDate") {
                  if (inputDate < fifteenDaysAgo || inputDate > todayIST) {
                    Toast.show({
                      type: "error",
                      text1: `Date should be between ${fifteenDaysAgo.toLocaleDateString()} and ${todayIST.toLocaleDateString()}`,
                      visibilityTime: 3000,
                      swipeable: false,
                      bottomOffset: 100,
                      position: "bottom",
                    });
                    setDate("");
                    onChangeText("");
                    return;
                  }
                }

                setDate(formatISOToManual(formattedDate)); // DD/MM/YYYY
                onChangeText(formattedDate); // YYYY-MM-DD
              } else {
                Toast.show({
                  type: "error",
                  text1: "Please enter a valid date (DD/MM/YYYY)",
                  visibilityTime: 3000,
                  swipeable: false,
                  bottomOffset: 100,
                  position: "bottom",
                });
                setDate(""); // Clear invalid input
                onChangeText("");
              }
            }}
            editable={!isDisabled}
            style={{ color: "#000", flex: 1 }}
            keyboardType="numeric"
            maxLength={10}
            placeholder={yatraDOBPlaceholder}
          />
        ) : (
          <TextInput
            // ref={inputRef}
            value={selectedDate ? convertDateToDDMMYYYY(value) : ""}
            onChangeText={onChangeText}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            editable={false}
            style={{ color: "#000" }}
          />
        )}
        <TouchableOpacity
          style={{ padding: 4 }}
          onPress={() => setShowCalendar((prev) => !prev)}
          disabled={isDisabled}
        >
          {filter ? (
            <Image source={CALENDERBLUE_ICON} style={styles.icon} />
          ) : mode === "time" ? (
            <TIME_ICON width={moderateScale(20)} height={moderateScale(20)} />
          ) : (
            <Image source={CALENDAR_ICON} style={styles.icon} />
          )}
        </TouchableOpacity>
      </Pressable>

      {/* Modal for calendar */}
      <Modal
        visible={showCalendar}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setShowCalendar(false)}
      >
        <View style={styles.modalBackground}>
          <View style={styles.modalContent}>
            <DatePicker
              options={{
                backgroundColor: "#fff",
                textHeaderColor: "#C7222A",
                textDefaultColor: "#000",
                selectedTextColor: "#FFF",
                mainColor: "#C7222A",
                textSecondaryColor: "#C7222A",
                borderColor: "#f1f3f6",
                textFontSize: scale(12),
                textHeaderFontSize: scale(17),
              }}
              current={value || null}
              selected={
                !maximumDate ? selectedDate || dateString : selectedDate
              }
              mode={mode}
              minuteInterval={1}
              style={styles.datePickerStyle}
              onDateChange={onDateChange}
              maximumDate={dateString}
              minimumDate={formattedMinimumDate && formattedMinimumDate}
              onTimeChange={onTimeChange}
            />

            {/* Buttons for Clear and Today */}
            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={styles.button}
                onPress={() => {
                  onChangeText("");
                  setShowCalendar(false);
                  setDate(null);
                }}
              >
                <Text style={styles.buttonText}>Clear</Text>
              </TouchableOpacity>
              {/* <TouchableOpacity
                style={styles.button}
                onPress={() => {
                  const today = new Date().toISOString().split("T")[0];
                  onDateChange(today);
                  setShowCalendar(false);
                }}
              >
                <Text style={styles.buttonText}>Today</Text>
              </TouchableOpacity> */}
            </View>
          </View>
        </View>
      </Modal>
    </>
  );
}

// Apply paddingVertical dynamically
const dynamicMainContainerStyle = (filter) => ({
  paddingVertical: filter ? 9 : 12,
});

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: "#F1F3F6",
    borderRadius: 20,
    gap: 8,
    paddingHorizontal: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  icon: {
    width: 18,
    height: 20,
  },
  modalBackground: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0, 0, 0, 0.5)",
  },
  modalContent: {
    backgroundColor: "rgba(0,0,0,0)",
    borderRadius: 16,
    padding: 20,
    width: "90%",
    maxHeight: "80%",
    justifyContent: "center",
  },
  datePickerStyle: {
    borderRadius: 16,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 2, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 14,
    borderWidth: 3,
    borderColor: "#f1f3f6",
  },
  modalButtons: {
    flexDirection: "row",
    justifyContent: "flex-end",
    width: "90%",
    marginLeft: "5%",
    bottom: "13%",
  },
  button: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 8,
    justifyContent: "center",
  },
  buttonText: {
    color: "#C7222A",
    fontSize: 16,
  },
});
