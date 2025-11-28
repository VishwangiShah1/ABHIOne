import { Text, View } from "react-native";
import React, { useEffect, useState } from "react";
import { styles } from "./PersonalDetails.style";
import GenericInput from "../../../components/TextInputUIs/GenericInput";
import DropdownComponent from "../../../components/TextInputUIs/Dropdown";

export default function PersonalDetails({
  personalDetailsData,
  setPersonalDetailsData,
  pincodeData = null,
  validationErrors = null,
}) {
  const handleInputChange = (key, value) => {
    setPersonalDetailsData(key, value);
  };

  const [dropDownOptions, setDropDownOptions] = useState([]);

  // JSON Data to map fields
  const inputFields = [
    {
      placeholder: "Enter name of proposer",
      key: "proposerName",
      type: "text",
    },
    {
      placeholder: "Enter mobile no. of proposer",
      key: "mobileNumber",
      type: "mobile",
    },
    {
      placeholder: "Enter pin code of proposer *",
      key: "proposerPincode",
      type: "pincode",
    },
    // {
    //   placeholder: "Zone",
    //   key: "zone",
    //   type: "option",
    //   options: dropDownOptions || [],
    // },
    {
      placeholder: "Select Gender *",
      key: "proposerGender",
      type: "option",
      options: [
        { value: "M", name: "Male" },
        { value: "F", name: "Female" },
        { value: "A", name: "Other Male" },
        { value: "B", name: "Other Female" },
      ],
    },
  ];

  const romanToNumber = (roman) => {
    const romanMap = {
      I: 1,
      II: 2,
      III: 3,
      IV: 4,
      V: 5,
      VI: 6,
      VII: 7,
      VIII: 8,
      IX: 9,
    };
    return romanMap[roman] || 0;
  };

  const generateZoneArray = (zone) => {
    const romanNumeral = zone.replace("Zone ", "");

    const zoneNumber = romanToNumber(romanNumeral);

    const numberToRoman = (num) => {
      const romanNumerals = [
        "I",
        "II",
        "III",
        "IV",
        "V",
        "VI",
        "VII",
        "VIII",
        "IX",
      ];
      return romanNumerals[num - 1];
    };

    const zonesArray = [];
    for (let i = 1; i <= zoneNumber; i++) {
      zonesArray.push({
        id: `Zone ${numberToRoman(i)}`,
        value: `Zone ${numberToRoman(i)}`,
        name: `Zone ${numberToRoman(i)}`,
      });
    }

    return zonesArray;
  };

  useEffect(() => {
    if (pincodeData?.zone) {
      const zones = generateZoneArray(pincodeData?.zone);
      setDropDownOptions(zones);
    } else {
      setDropDownOptions([]);
    }
  }, [pincodeData]);

  return (
    <View style={styles.mainContainer}>
      <Text style={styles.subHeading}>Personal details</Text>
      {inputFields.map((field) => (
        <>
          {field.type === "option" ? (
            field.key === "zone" && pincodeData ? (
              <DropdownComponent
                key={field.key}
                label={field.placeholder}
                options={field?.options}
                selectedValue={pincodeData?.zone}
                onValueChange={(value) => {
                  const zone = JSON.parse(value);
                  handleInputChange(field.key, zone?.value);
                }}
              />
            ) : (
              <DropdownComponent
                key={field.key}
                label={field.placeholder}
                options={field?.options}
                selectedValue={personalDetailsData[field.key]}
                onValueChange={(value) => handleInputChange(field.key, value)}
              />
            )
          ) : (
            <GenericInput
              key={field.key}
              placeholder={field.placeholder}
              value={personalDetailsData[field.key]}
              onChangeText={(value) => handleInputChange(field.key, value)}
              type={field.type}
            />
          )}
          {validationErrors[field?.key] && (
            <Text
              style={{
                color: "#c7222A",
                fontSize: 12,
                paddingLeft: 16,
                marginTop: -16,
              }}
            >
              {validationErrors[field?.key]}
            </Text>
          )}
        </>
      ))}
      {/* {pincodeData && (
        <DropdownComponent
          label={"Zone"}
          options={dropDownOptions}
          selectedValue={pincodeData?.zone}
          onValueChange={() => console.log("Zone value change")}
        />
      )} */}
    </View>
  );
}
