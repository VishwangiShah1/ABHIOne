import React, { useState } from "react";
import {
  Modal,
  View,
  Text,
  Pressable,
  TextInput,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { styles } from "./styles";
import GenericInput from "../../../components/TextInputUIs/GenericInput";
import DateInput from "../../../components/TextInputUIs/DateInput";

const OfflineFields = ({
  offlinePaymentType,
  policyDetailsRenewal,
  chequeNumber,
  setChequeNumber,
  chequeDate,
  setChequeDate,
  offlineIfscCode,
  setOfflineIfscCode,
}) => {
  console.log("1188", offlineIfscCode);

  const handleChequeNumber = (text) => {
    console.log("26sdvsdf", text);
    setChequeNumber(text);
  };

  const handleChequeDate = (text) => {
    setChequeDate(text);
  };

  const handleIfscCode = (text) => {
    setOfflineIfscCode(text);
  };

  return (
    <View>
      <View style={styles.cardContainerNomineeChild}>
        <GenericInput
          placeholder={"Total Amount"}
          value={policyDetailsRenewal?.data?.totalPremium}
          isEditable={false}
        />
      </View>
      <View style={styles.cardContainerNomineeChild}>
        <GenericInput
          placeholder={offlinePaymentType + " Number"}
          value={chequeNumber}
          onChangeText={handleChequeNumber}
          isEditable={true}
          required
        />
      </View>
      <View style={styles.cardContainerNomineeChild}>
        <DateInput
          placeholder={offlinePaymentType + " Date"}
          value={chequeDate}
          onChangeText={(date) => handleChequeDate(date)}
          selectedDate={chequeDate}
          filter={true}
          minimumDate="chequeDate"
          maximumDate=""
          isYatra={false}
        />
        {/* <GenericInput
          placeholder={offlinePaymentType + " Date"}
          value={chequeDate}
          onChangeText={handleChequeDate}
          isEditable={true}
          required
        /> */}
      </View>
      <View style={styles.cardContainerNomineeChild}>
        <GenericInput
          placeholder={"IFSC Code"}
          value={offlineIfscCode}
          onChangeText={(text) => handleIfscCode(text)}
          isEditable={true}
          required
        />
      </View>
      <View style={styles.cardContainerNomineeChild}>
        <GenericInput
          placeholder={"Bank Name"}
          value={policyDetailsRenewal?.data?.bankDetails?.bank_name}
          isEditable={false}
        />
      </View>
    </View>
  );
};

export default OfflineFields;
