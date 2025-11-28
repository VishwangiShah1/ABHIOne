import React, { useEffect, useState } from "react";
import { View } from "react-native";
import CustomRadioCard from "../../CardUIs/CustomRadioCard";

const CustomRadio = ({
  name,
  value,
  radioOptions = [],
  formData,
  setFormData,
  premiumLoading,
}) => {
  const [selectedValue, setSelectedValue] = useState(value ?? 2);
  const handleSelect = (premium, tenure) => {
    setFormData((prev) => ({
      ...prev,
      [name]: premium,
      ["tenure"]: tenure,
    }));

    setSelectedValue(premium);
  };

  // ! This useEffect is used to set the default tenure value when the tenure is not selected by the user and the tenure is not present in the form data. It will set the tenure to the first value of the selected premium. This is done to avoid the tenure value to be null. This is a temporary fix and will be removed once the tenure is made mandatory.
  // useEffect(() => {
  //   if (!formData["tenure"] || formData["tenure"]?.length == 0) {
  //     const options = radioOptions?.find(
  //       (option) => option.value == selectedValue
  //     );
  //     setFormData((prev) => ({
  //       ...prev,
  //       ["tenure"]: options?.year[0],
  //     }));
  //   }
  // }, [radioOptions]);

  // ! This useEffect is used to set the selected value when the value is changed from the parent component. This is done to set the selected value when the value is changed from the parent component.
  // useEffect(() => {
  //   if (value) {
  //     setSelectedValue(value);
  //   }
  // }, [value]);

  useEffect(() => {
    const foundOption = radioOptions?.find((option) => option?.value == value);

    if (foundOption) {
      setSelectedValue(value);
    } else if (radioOptions.length > 0) {
      const index = formData?.tenure
        ? Number(formData?.tenure) - 1
        : radioOptions?.length - 1;
      const lastOption = radioOptions[index];
      setSelectedValue(lastOption?.value);
      handleSelect(lastOption?.value, index + 1);
    }
  }, [value, radioOptions]);

  return (
    <View
      testID="customRadioView"
      accessibilityLabel="customRadioView"
      accessible={false}
      style={{
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 16,
      }}
    >
      {radioOptions.map((option, index) => (
        <CustomRadioCard
          index={index}
          onSelect={handleSelect}
          selectedValue={selectedValue}
          option={option}
          recommended={index === radioOptions?.length - 1}
          loading={premiumLoading}
        />
      ))}
    </View>
  );
};

export default CustomRadio;
