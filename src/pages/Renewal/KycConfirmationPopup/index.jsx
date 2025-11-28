import React, { useState } from "react";
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Pressable,
  CheckBox,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { styles } from "./style";
import CommonBottomSheet from "../../../components/Modal/BottomSheetModal/BottomSheetModal";
import GenericButton from "../../../components/ButtonsUIs/GenericButton";
import GenericCheckBox from "../../../components/TextInputUIs/GenericCheckBox";

const KYCConfirmationModal = ({
  renewalInfoData,
  setShowKycModel,
  ...props
}) => {
  const [isPEP, setIsPEP] = useState("no");
  const [confirm, setConfirm] = useState(false);

  console.log("18sdcvsdv", renewalInfoData);

  const updateKycModel = () => {
    //setShowKycModel(true);
    props.setOpenModal(false);
  };

  const CheckBoxAddtinal = () => {
    return (
      <Text style={styles.checkboxLabel}>
        I confirm that my existing KYC details are correct and to the best of my
        knowledge.
      </Text>
    );
  };

  return (
    <CommonBottomSheet props={{ ...props }}>
      <View style={styles.modalContainer}>
        <View style={styles.header}>
          <Text style={styles.title}>KYC Confirmation</Text>
        </View>

        <View style={styles.innerContainer}>
          <Text style={styles.detailsText}>
            Your KYC details are{" "}
            <Text style={styles.bold}>
              {renewalInfoData?.data?.proposerName}{" "}
              {renewalInfoData?.data?.memberDobProposer}
            </Text>
          </Text>

          <Text style={styles.label}>
            Are you a PEP (Politically Exposed Person) or a relative of a PEP?
          </Text>

          <View style={styles.radioGroup}>
            <Pressable
              style={styles.radioOption}
              onPress={() => setIsPEP("yes")}
            >
              <View style={styles.radioCircle}>
                {isPEP === "yes" && <View style={styles.selectedCircle} />}
              </View>
              <Text>Yes</Text>
            </Pressable>
            <Pressable
              style={styles.radioOption}
              onPress={() => setIsPEP("no")}
            >
              <View style={styles.radioCircle}>
                {isPEP === "no" && <View style={styles.selectedCircle} />}
              </View>
              <Text>No</Text>
            </Pressable>
          </View>

          {/* <Pressable
            style={styles.checkboxContainer}
            onPress={() => setConfirm(!confirm)}
          >
            <View style={styles.checkbox}>
              {confirm && <View style={styles.checkedBox} />}
            </View>
            <Text style={styles.checkboxLabel}>
              I confirm that my existing KYC details are correct and to the best
              of my knowledge.
            </Text>
          </Pressable> */}

          <GenericCheckBox
            checked={confirm}
            setChecked={() => setConfirm(!confirm)}
            RenderInsideComponent={CheckBoxAddtinal}
            item={"Please tick this condition to proceed"}
            borderColor={"#2E2E2E"}
            type={"type1"}
          />

          <View>
            <GenericButton
              title={"Wish to continue"}
              disabled={!confirm}
              disabledBackgroundColor={"#AFB3C0"}
            />

            <GenericButton title={"Redo - KYC"} onPress={updateKycModel} />
          </View>
        </View>
      </View>
    </CommonBottomSheet>
  );
};

export default KYCConfirmationModal;
