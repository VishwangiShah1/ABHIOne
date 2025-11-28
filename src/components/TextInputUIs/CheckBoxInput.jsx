import React, { useEffect, useState } from "react";
import {
  Image,
  Keyboard,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import Toast from "react-native-toast-message";
import CHECKED_ICON from "../../assets/AllQuotes/Checked.svg";
import { spacingModerateScale, spacingScale } from "../../res/ScaledSheet";
import { moderateScale } from "../../res/scaling-utils";
import { styles } from "./styles/CheckBoxInput.styles";

export default function CheckBoxInput({
  checked,
  setChecked,
  item,
  DOB,
  setDOB,
  showDOB = true,
  isIncrement = false,
  policyType,
  setLatestToast,
  proposerGender,
  imageMapping = {
    "assets/Self.png":
      proposerGender != "F"
        ? require("../../assets/Self.png")
        : require("../../assets/Spouse.png"),
    "assets/Spouse.png":
      proposerGender != "F"
        ? require("../../assets/Spouse.png")
        : require("../../assets/Self.png"),
    "assets/Son.png": require("../../assets/Son.png"),
    "assets/Daughter.png": require("../../assets/Daughter.png"),
    "assets/Father.png": require("../../assets/Father.png"),
    "assets/Mother.png": require("../../assets/Mother.png"),
  },
  handleAddMembers,
}) {
  const [displayDOB, setDisplayDOB] = useState("");
  const [hasReachedTenDigits, setHasReachedTenDigits] = useState(false);

  const showToast = (type, title, message, member, remove = false) => {
    setLatestToast((prev) => {
      if (!checked) {
        return prev.filter((toast) => !(toast.member === member));
      }
      if (remove) {
        return prev.filter((toast) => !(toast.member === member));
      }
      const existingError = prev.find((toast) => toast.member === member);

      if (existingError) {
        return prev.map((toast) =>
          toast.member === member ? { type, title, message, member } : toast
        );
      }

      return [...prev, { type, title, message, member }];
    });

    if (!remove) {
      Toast.show({
        type,
        position: "bottom",
        text1: message,
        text2: message,
        visibilityTime: 3000,
        bottomOffset: 80,
      });
    }
  };

  // const handleDOBChange = (input) => {
  //   const sanitizedInput = input.replace(/[^0-9]/g, "");
  //   let formattedDOB = sanitizedInput;

  //   if (sanitizedInput.length > 1) {
  //     formattedDOB = `${sanitizedInput.slice(0, 2)}/${sanitizedInput.slice(2)}`;
  //   }
  //   if (sanitizedInput.length > 3) {
  //     formattedDOB = `${sanitizedInput.slice(0, 2)}/${sanitizedInput.slice(
  //       2,
  //       4
  //     )}/${sanitizedInput.slice(4, 8)}`;
  //   }

  //   if (formattedDOB.length <= 10) {
  //     setDOB(formattedDOB);
  //   }

  //   if (setLatestToast && policyType) {
  //     if (formattedDOB.length === 10) {
  //       Keyboard.dismiss();
  //       const [day, month, year] = formattedDOB.split("/").map(Number);
  //       const currentYear = new Date().getFullYear();

  //       if (year.toString().length === 4) {
  //         if (year < 1800 || year > currentYear) {
  //           showToast(
  //             "error",
  //             "Invalid Date",
  //             "Please enter a valid date.",
  //             item?.name
  //           );
  //           return;
  //         }

  //         let age = calculateAge(formattedDOB);
  //         const birthDateObj = new Date(year, month - 1, day);
  //         const currentDate = new Date();
  //         let isValid = true;

  //         if (
  //           item?.value?.includes("Son") ||
  //           item?.value?.includes("Daughter")
  //         ) {
  //           let days = age.toString().includes("days") ? parseInt(age) : null;

  //           switch (policyType) {
  //             case "Family Floater":
  //               if (age > 25 || (days !== null && days < 91)) {
  //                 showToast(
  //                   "error",
  //                   "Member Age Error",
  //                   "Member should be less than 25 years and greater than 91 days.",
  //                   item?.name
  //                 );
  //                 isValid = false;
  //               } else {
  //                 showToast(null, "Member Age Error", "", item?.name, true); // Remove error if valid
  //               }
  //               break;

  //             case "Multi Individual":
  //               if ((days !== null && days < 1460) || age < 4 || age > 25) {
  //                 showToast(
  //                   "error",
  //                   "Invalid Age",
  //                   "Member should be less than 25 years and greater than 4 years.",
  //                   item?.name
  //                 );
  //                 isValid = false;
  //               } else {
  //                 showToast(null, "Invalid Age", "", item?.name, true); // Remove error if valid
  //               }
  //               break;

  //             default:
  //               break;
  //           }
  //         } else {
  //           if (birthDateObj.getFullYear() <= currentDate.getFullYear()) {
  //             age = age.toString().includes("days") ? "1" : age;

  //             if (age < 18 || age > 120) {
  //               showToast(
  //                 "error",
  //                 "Invalid Age",
  //                 "Member should be less than 120 years and greater than 18 years.",
  //                 item?.name
  //               );
  //               isValid = false;
  //             } else {
  //               showToast(null, "Invalid Age", "", item?.name, true); // Remove error if valid
  //             }
  //           }
  //         }

  //         // if (isValid) {
  //         //   showToast(
  //         //     "success",
  //         //     "Age Set Successfully",
  //         //     `Member's age: ${age}`,
  //         //     item?.name
  //         //   );
  //         // }
  //       }
  //     }
  //   }
  // };

  const handleDOBChange = (input) => {
    let cleanedText = input.replace(/[^0-9]/g, "");

    let formattedDisplayDOB = "";
    if (cleanedText.length <= 2) {
      formattedDisplayDOB = cleanedText;
    } else if (cleanedText.length <= 4) {
      formattedDisplayDOB = `${cleanedText.slice(0, 2)}/${cleanedText.slice(
        2
      )}`;
    } else {
      formattedDisplayDOB = `${cleanedText.slice(0, 2)}/${cleanedText.slice(
        2,
        4
      )}/${cleanedText.slice(4, 8)}`;
    }

    if (cleanedText.length > 8) {
      formattedDisplayDOB = formattedDisplayDOB.slice(0, 10);
    }

    setDisplayDOB(formattedDisplayDOB);

    if (formattedDisplayDOB.length === 10) {
      setHasReachedTenDigits(true);
      const [dd, mm, yyyy] = formattedDisplayDOB.split("/");
      const backendFormat = `${mm}/${dd}/${yyyy}`;
      setDOB(backendFormat);
    } else {
      setHasReachedTenDigits(false);
    }

    if (hasReachedTenDigits && formattedDisplayDOB.length < 10) {
      setDOB("");
      Toast.show({
        position: "bottom",
        type: "error",
        text1: "Please enter the correct DOB",
        visibilityTime: 3000,
        bottomOffset: 120,
        swipeable: false,
      });
    }

    if (setLatestToast && policyType && formattedDisplayDOB.length === 10) {
      Keyboard.dismiss();
      const [dd, mm, yyyy] = formattedDisplayDOB.split("/").map(Number);
      const currentYear = new Date().getFullYear();

      if (
        yyyy.toString().length === 4 ||
        mm.toString.length === 2 ||
        dd.toString.length === 2
      ) {
        if (
          dd > 31 ||
          dd < 1 ||
          mm < 1 ||
          mm > 12 ||
          yyyy < 1800 ||
          yyyy > currentYear
        ) {
          showToast(
            "error",
            "Invalid Date",
            "Please enter the correct DOB",
            item?.name
          );
          return;
        }

        let age = calculateAge(`${mm}/${dd}/${yyyy}`);
        const birthDateObj = new Date(yyyy, mm - 1, dd);
        const currentDate = new Date();
        let isValid = true;

        if (item?.value?.includes("Son") || item?.value?.includes("Daughter")) {
          let days = age.toString().includes("days") ? parseInt(age) : null;

          switch (policyType) {
            case "Family Floater":
              if (age > 25 || (days !== null && days < 91)) {
                showToast(
                  "error",
                  "Member Age Error",
                  "Member should be less than 25 years and greater than 91 days.",
                  item?.name
                );
                isValid = false;
              } else {
                showToast(null, "Member Age Error", "", item?.name, true);
              }
              break;

            case "Multi Individual":
              if ((days !== null && days < 1460) || age < 4 || age > 25) {
                showToast(
                  "error",
                  "Invalid Age",
                  "Member should be less than 25 years and greater than 4 years.",
                  item?.name
                );
                isValid = false;
              } else {
                showToast(null, "Invalid Age", "", item?.name, true);
              }
              break;

            default:
              break;
          }
        } else {
          if (birthDateObj.getFullYear() <= currentDate.getFullYear()) {
            age = age.toString().includes("days") ? "1" : age;

            if (age < 18 || age > 120) {
              showToast(
                "error",
                "Invalid Age",
                "Member should be less than 120 years and greater than 18 years.",
                item?.name
              );
              isValid = false;
            } else {
              showToast(null, "Invalid Age", "", item?.name, true);
            }
          }
        }
      }
    }
  };

  const handlePress = () => {
    setChecked();
  };

  const calculateAge = (dob) => {
    const [day, month, year] = dob.split("/").map(Number);
    const birthDate = new Date(year, month - 1, day);
    const today = new Date();

    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDifference = today.getMonth() - birthDate.getMonth();

    if (
      monthDifference < 0 ||
      (monthDifference === 0 && today.getDate() < birthDate.getDate())
    ) {
      age--;
    }

    if (age < 1) {
      const diffInMs = today.getTime() - birthDate.getTime();
      const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));
      return `${diffInDays} days`;
    }

    return age;
  };

  useEffect(() => {
    if (!checked) {
      setDOB(null);
      if (setLatestToast && policyType) {
        setLatestToast((prev) =>
          prev.filter((toast) => toast.member !== item?.name)
        );
      }
    }
  }, [checked, item?.name]);

  return (
    <View
      testID="checkboxView"
      accessible={false}
      accessibilityLabel="checkboxView"
      style={[
        styles.memberDetailContainer,
        {
          borderWidth: checked && item.isIncrement ? 1 : null,
          borderColor: checked && item.isIncrement ? "#C7222A" : null,
        },
      ]}
    >
      <TouchableOpacity
        testID="checkboxButton"
        accessible={false}
        accessibilityLabel="checkboxButton"
        style={{
          flexDirection: "row",
          gap: spacingScale.base,
          alignItems: "center",
          flex: 1,
        }}
        onPress={handlePress}
      >
        <TouchableOpacity
          testID="buttonAction"
          accessible={false}
          accessibilityLabel="buttonAction"
          style={[
            styles.checkboxContainer,
            {
              borderColor: checked ? "#2E2E2E" : null,
              borderWidth: checked ? 0 : 2,
              borderRadius: checked ? 0 : spacingModerateScale.s2,
            },
          ]}
          onPress={handlePress}
        >
          {checked && <CHECKED_ICON />}
        </TouchableOpacity>

        <View style={styles.profileImage}>
          <Image
            style={{
              width: spacingModerateScale.m5,
              height: spacingModerateScale.m5,
            }}
            source={imageMapping[item.imagePath]}
          />
        </View>

        <Text style={styles.filterText}>{item.name}</Text>
      </TouchableOpacity>

      {checked && showDOB && (
        <View style={styles.deleteContainer}>
          <TextInput
            placeholder='DOB "dd/mm/yyyy"'
            style={styles.textInputContainer}
            placeholderTextColor={"#797979"}
            value={displayDOB || ""}
            maxLength={10}
            keyboardType="numeric"
            onChangeText={handleDOBChange}
            autoFocus={true}
          />
          {/* Optional: Add a delete icon to clear DOB */}
          {/* <TouchableOpacity onPress={() => setDOB("")}>
            <DELETE_ICON />
          </TouchableOpacity> */}
        </View>
      )}

      {isIncrement && (
        <TouchableOpacity
          style={{
            width: moderateScale(30),
            height: moderateScale(30),
            borderRadius: moderateScale(15),
            backgroundColor: "#C7222A",
            alignItems: "center",
            justifyContent: "center",
          }}
          onPress={handleAddMembers}
        >
          <Text
            style={{
              color: "white",
              fontSize: moderateScale(20),
              fontWeight: "500",
              textAlign: "center",
            }}
          >
            +
          </Text>
        </TouchableOpacity>
      )}
    </View>
  );
}
