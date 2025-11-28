import React, { useState } from "react";
import { View, Text, TouchableOpacity } from "react-native";
import CommonBottomSheet from "../../Modal/BottomSheetModal/BottomSheetModal";
import { styles } from "./styles";
import GenericCheckBox from "../GenericCheckBox";
import GenericButton from "../../ButtonsUIs/GenericButton";

const ProductTypeModal = (props) => {
  const [selectedProductType, setSelectedProductType] = useState([]);
  // const{ selectedProductType,setSelectedProductType,}=props
  if (!props.isEditableOpen) {
    props.isEditableOpen = false;
  }

  const conditions = [
    { name: "Type A" },
    { name: "Type B" },
    { name: "Type C" },
  ];

  const handleSelectCondition = (condition) => {
    setSelectedProductType((prev) => {
      if (prev.includes(condition)) {
        return prev.filter((item) => item !== condition);
      } else {
        return [...prev, condition];
      }
    });
  };

  const handleApply = () => {
    // Send the selected conditions back to the parent component
    props.updateSelectedConditions(selectedProductType);

    props.setOpenModal(false);
  };

  return (
    <CommonBottomSheet props={{ ...props }}>
      <View style={styles.outerContainer}>
        <Text style={styles.heading}>SELECT PRODUCT TYPE</Text>
        <View style={styles.checkboxContainer}>
          {conditions.map((condition) => (
            <TouchableOpacity
              onPress={() => handleSelectCondition(condition.name)}
              style={[
                styles.conditionRow,
                {
                  backgroundColor: props.isEditableOpen ? "#fff" : "#F1F3F6",
                  paddingLeft: props.isEditableOpen ? 29 : null,
                  gap: props.isEditableOpen ? 0 : 24,
                },
              ]}
              key={condition.name}
            >
              {!props.isEditableOpen && (
                <Text style={styles.conditionText}>{condition.name}</Text>
              )}
              <View style={{ width: 0, backgroundColor: "#F1F3F6" }}>
                <GenericCheckBox
                  item={condition}
                  checked={selectedProductType.includes(condition.name)}
                  setChecked={() => handleSelectCondition(condition.name)}
                  RenderInsideComponent={() => null}
                  type={props.isEditableOpen ? "type3" : "type4"}
                />
              </View>
              {props.isEditableOpen && (
                <Text
                  style={[
                    styles.conditionText,
                    props.isEditableOpen
                      ? styles.PreferencesconditionText
                      : styles.conditionText,
                  ]}
                >
                  {condition.name}
                </Text>
              )}
            </TouchableOpacity>
          ))}
        </View>
        <View style={{ gap: 16 }}>
          <GenericButton title={"Apply"} onPress={handleApply} />

          {/* <TouchableOpacity
            style={styles.cancelbtn}
            onPress={() => props.setOpenModal(false)} // Close modal on cancel
          >
            <Text style={styles.cancelText}>Cancel</Text>
          </TouchableOpacity> */}
        </View>
      </View>
    </CommonBottomSheet>
  );
};

export default ProductTypeModal;
