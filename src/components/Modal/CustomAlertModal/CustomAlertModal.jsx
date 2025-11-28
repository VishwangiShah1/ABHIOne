import React from "react";
import { Modal, SafeAreaView } from "react-native";
import { View, Text } from "react-native";
import { styles } from "./style";
import { TouchableOpacity } from "react-native";
import { Button, TextInput } from "react-native-paper";
import { useNavigation } from "@react-navigation/native";
import Toast from "react-native-toast-message";
import { getCpRedirection } from "../../Renewal/apis";
import CommonBottomSheet from "../BottomSheetModal/BottomSheetModal";

const CustomAlertModel = ({ renewalInfoData, ...props }) => {
  const navigation = useNavigation();

  const handleRedirectionURL = async () => {
    const payload = { policyNumber: renewalInfoData?.policyNumber };
    setOpenModal(false);
    try {
      console.log(payload);
      const data = await getCpRedirection(payload);

      if (data) {
        navigation.navigate("ModifyWebviewModel", data);
      }
    } catch (error) {
      //setLoading(false);
      Toast.show({
        type: "error",
        position: "bottom",
        visibilityTime: 2000,
        bottomOffset: 80,
        swipeable: false,
      });
    }
  };
  const generateWebviewUrl = () => {
    handleRedirectionURL();
  };

  return (
    <CommonBottomSheet props={{ ...props }}>
      <View style={styles.modalContainer}>
        <View style={styles.modalContent}>
          <Text style={styles.title}>Auto Debit Confirmation</Text>
          <Text style={styles.message}>
            Dear Customer, You are registered with auto debit facility. If you
            choose to continue now, you will lose a 2.5% discount provided on
            renewal through Auto Debit.
          </Text>

          <View style={styles.buttonContainer}>
            <Button
              mode="contained"
              buttonColor="#C7222A"
              style={styles.button}
              labelStyle={styles.buttonLabel}
              onPress={() => props.setOpenModal(false)}
            >
              Exit
            </Button>
            <Button
              mode="contained"
              buttonColor="#C7222A"
              style={styles.button}
              labelStyle={styles.buttonLabel}
              onPress={generateWebviewUrl}
            >
              Continue
            </Button>
          </View>
        </View>
      </View>
    </CommonBottomSheet>
  );
};

export default CustomAlertModel;
