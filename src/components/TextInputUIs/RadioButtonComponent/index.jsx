import React, { useEffect, useState } from "react";
import { Text, View } from "react-native";
import { styles } from "./style";
import GenericRadioBtn from "../GenericRadioBtn";

const RadioButtonComponent = ({
  placeholder,
  value,
  onValueChange,
  radioOptions,
  name,
  handleValueChange = () => {},
  required = false,
  type = null,
}) => {
  const [selectedValue, setSelectedValue] = useState(value);
  const [hasRun, setHasRun] = useState(false);

  useEffect(() => {
    if (hasRun) return;

    const selectedOption = radioOptions?.find((option) => option?.selected);

    if (value?.value) {
      setSelectedValue(value?.value);
      setHasRun(true);
    } else if (value) {
      setSelectedValue(value);
      setHasRun(true);
    } else if (selectedOption) {
      handleValueChange(name, selectedOption?.value);
      setSelectedValue(selectedOption?.value);
      setHasRun(true);
    }
  }, [value]);

  const onRadioChange = (key) => {
    let selectedRadioObj = radioOptions.find((item) => item.name == key);
    //   console.log(selectedRadioObj);
    setSelectedValue(selectedRadioObj.value);
    handleValueChange(name, selectedRadioObj?.value);
    if (
      name == "isPep" ||
      name == "isChronicCare" ||
      name.includes("hospiCash")
    ) {
      onValueChange(selectedRadioObj?.value);
    } else {
      onValueChange(selectedRadioObj);
    }
  };

  // useEffect(() => {
  //   selectedValue ?? console.log("selectedddddd: ", selectedValue);
  // }, [selectedValue]);

  return (
    <View style={{ gap: 5 }}>
      <Text style={styles.radioButtonHeader}>
        {placeholder} {required ? "*" : ""}
      </Text>
      {/* <RadioButton.Group onValueChange={onRadioChange} value={value}>
            <View style={styles.radioButtonsContainer}>
            {radioOptions.map((item) => (
                <View style={styles.radioButton}>
                    <RadioButton value={item.value}/>
                    <Text>{item.label}</Text>
                </View>
            ))}
            </View>
            </RadioButton.Group> */}
      <View style={styles.radioButtonsContainer}>
        {radioOptions?.map((item) => (
          <View style={styles.radioButton}>
            <GenericRadioBtn
              isChecked={selectedValue === item.value}
              setChecked={onRadioChange}
              item={item}
              RenderInsideComponent={({ item }) => (
                <Text style={styles.policyText}>{item.label}</Text>
              )}
              type={type ?? "type3"}
              width="auto"
            />
          </View>
        ))}
      </View>
    </View>
  );
};

export default RadioButtonComponent;
