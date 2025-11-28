import { View, Text, TouchableOpacity } from "react-native";
import React from "react";
import { styles } from "./style";
import GenericInput from "../../TextInputUIs/GenericInput";
import DateInput from "../../TextInputUIs/DateInput";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { moderateScale, verticalScale } from "../../../res/scaling-utils";

export default function AddMoreBill({ value, setFormData, isEditable }) {
  const handleBillChange = (index, fieldName, value) => {
    setFormData((prev) => ({
      ...prev,
      billsArray: {
        ...prev.billsArray,
        value: prev.billsArray.value.map((bill, i) =>
          i === index ? { ...bill, [fieldName]: value } : bill
        ),
      },
    }));
  };
  const handleAddBill = () => {
    setFormData((prev) => ({
      ...prev,
      billsArray: {
        ...prev.billsArray,
        value: [
          ...prev.billsArray.value,
          { billNo: "", billDate: "", billAmount: "" },
        ],
      },
    }));
  };

  const handleRemoveBill = (index) => {
    setFormData((prev) => ({
      ...prev,
      billsArray: {
        ...prev.billsArray,
        value: prev.billsArray.value.filter((_, i) => i !== index),
      },
    }));
  };
  return (
    <View style={styles.container}>
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          marginBottom: value.length != 0 ? verticalScale(16) : 0,
        }}
      >
        <Text style={styles.headerText}>Add more bills</Text>
        <TouchableOpacity
          onPress={() => handleAddBill()}
          style={styles.addIcon}
        >
          <MaterialIcons name="add" size={moderateScale(18)} color="#fff" />
        </TouchableOpacity>
      </View>
      <View style={styles.billList}>
        {value?.map((bill, index) => (
          <View key={index} style={styles.billCard}>
            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
              }}
            >
              <Text style={styles.billText}>Bill {index + 1}</Text>
              <TouchableOpacity onPress={() => handleRemoveBill(index)}>
                <MaterialIcons
                  name="delete"
                  size={moderateScale(20)}
                  color="#c7222a"
                />
              </TouchableOpacity>
            </View>
            <GenericInput
              placeholder={"Bill No."}
              value={bill.billNo}
              onChangeText={(text) => handleBillChange(index, "billNo", text)}
              isEditable={isEditable}
            />
            <DateInput
              placeholder={"Bill Date"}
              value={bill.billDate}
              onChangeText={(text) => handleBillChange(index, "billDate", text)}
              selectedDate={bill.billDate}
              isDisabled={!isEditable}
              isYatra={true}
            />
            <GenericInput
              placeholder={"Bill Amount"}
              value={bill.billAmount}
              onChangeText={(text) =>
                handleBillChange(index, "billAmount", text)
              }
              isEditable={isEditable}
              keyboardType="numeric"
            />
          </View>
        ))}
      </View>
    </View>
  );
}
