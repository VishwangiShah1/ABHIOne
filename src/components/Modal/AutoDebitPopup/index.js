import React from "react";
import { Modal, SafeAreaView } from "react-native";
import { View, Text } from "react-native";
import { styles } from "./style";
import { TouchableOpacity } from "react-native";
import { Button, TextInput } from "react-native-paper";
import { useNavigation } from "@react-navigation/native";
import Toast from "react-native-toast-message";
import { getCpRedirection, getRenewalInfo } from "../../Renewal/apis";
import CommonBottomSheet from "../BottomSheetModal/BottomSheetModal";
import GenericButton from "../../ButtonsUIs/GenericButton";

const AutoDebitPopup = ({ renewalInfoData, ...props }) => {
  const navigation = useNavigation();

  const gethandelRenewalInfo = async () => {
    props.setOpenModal(false);
    const payload = { policyNumber: renewalInfoData?.data?.policyNumber };
    try {
      //setLoading(true);
      console.log(payload);
      //const data = await getRenewalInfo(payload);
      //setLoading(false);
      console.log("info  22", renewalInfoData?.data);
      navigation.navigate("RenewalDetails", renewalInfoData);
    } catch (error) {
      //setLoading(false);
      console.log(error?.message, "error");
    } finally {
    }
  };

  return (
    <CommonBottomSheet props={{ ...props }}>
      <View style={styles.modalContainer}>
        <Text style={styles.title}>Auto Debit Confirmation</Text>
        <Text style={styles.message}>
          Dear Customer, You are registered with auto debit facility. If you
          choose to continue now, you will lose a 2.5% discount provided on
          renewal through Auto Debit.
        </Text>

        <GenericButton title={"Continue"} onPress={gethandelRenewalInfo} />
      </View>
    </CommonBottomSheet>
  );
};

export default AutoDebitPopup;
