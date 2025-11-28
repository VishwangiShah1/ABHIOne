import React, { useState } from "react";
import { View, Text } from "react-native";
import CommonBottomSheet from "../../Modal/BottomSheetModal/BottomSheetModal";
import { styles } from "./style";
import GenericButton from "../../ButtonsUIs/GenericButton";
import GenericInput from "../GenericInput";

export default function SharePaymentLinkModal(props) {
  const [email, setEmail] = useState("");

  const handleApply = () => {
    // console.log("Entered Email:", email);
    props.setOpenModal(false);
  };

  return (
    <CommonBottomSheet props={{ ...props }}>
      <View style={styles.outerContainer}>
        <Text style={styles.heading}>SHARE PAYMENT LINK</Text>
        <GenericInput
          placeholder={"Email"}
          value={email}
          onChangeText={(text) => setEmail(text)}
        />
        <GenericButton title={"Save and send"} onPress={handleApply} />
      </View>
    </CommonBottomSheet>
  );
}
