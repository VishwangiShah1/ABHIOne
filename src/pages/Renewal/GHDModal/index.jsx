import React, { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";
import GenericButton from "../../../components/ButtonsUIs/GenericButton";
import CommonBottomSheet from "../../../components/Modal/BottomSheetModal/BottomSheetModal";
import { getUpdateghdDetails } from "../../../components/Renewal/apis";
import { styles } from "./styles";

const GoodHealthDeclarationModal = ({
  renewalInfoData,
  members,
  setLoading,
  setGHDdeclared,
  ...props
}) => {
  const [responses, setResponses] = useState(
    members?.map((m) => ({
      memberId: m?.memberId,
      firstName: m.firstName,
      lastName: m.lastName,
      GHDFlag: "N",
      remarks: "",
    }))
  );

  const updateAnswer = (index, GHDFlag) => {
    const updated = [...responses];
    updated[index].GHDFlag = GHDFlag;
    if (GHDFlag === "N") updated[index].remarks = ""; // Clear remarks if No
    setResponses(updated);
  };

  const updateRemarks = (index, text) => {
    const updated = [...responses];
    updated[index].remarks = text;
    setResponses(updated);
  };

  const updateGhdDetails = async () => {
    const payload = {
      policyNumber: renewalInfoData?.data?.policyNumber,
      GHDdetails: responses,
      panCardNo: renewalInfoData?.data?.panNo,
      HrAmount: "",
    };

    let response;
    try {
      console.log("929   ", payload);
      setLoading(true);
      response = await getUpdateghdDetails(payload);
      //response = "";
      setLoading(false);
      // console.log("933   ", response?.data?.isUpdated);
      if (response?.data?.isUpdated) {
        setGHDdeclared(false);
        props.setOpenModal(false);
      }
    } catch (error) {
      setLoading(false);
      console.log(error?.message, "error");
    } finally {
      //console.log(renewalInfoData.);
      return response;
    }
  };

  return (
    <CommonBottomSheet props={{ ...props }}>
      <View style={styles.modalOverlay}>
        <View style={styles.modalContainer}>
          <View style={styles.header}>
            <Text style={styles.title}>
              Good Health Declaration for Insured Members
            </Text>
          </View>
          <KeyboardAvoidingView
            style={{ flex: 1 }}
            behavior={Platform.OS === "ios" ? "padding" : "height"}
            keyboardVerticalOffset={Platform.OS === "ios" ? 100 : 0}
          >
            <ScrollView style={styles.scrollArea}>
              <Text style={styles.subtitle}>
                Did you / insured members suffer from or are currently suffering
                from or have developed, been investigated for, or advised to
                take medical opinion or advised surgery for any
                disease/illness/injury/accident/medical/surgical condition other
                than common cold or viral fever?
              </Text>

              {responses.map((member, index) => (
                <View>
                  <View style={styles.memberAndCheckbox}>
                    <Text style={styles.memberName}>
                      {member.firstName} {member.lastName}
                    </Text>

                    <View style={styles.radioGroup}>
                      <Pressable
                        style={styles.radioOption}
                        onPress={() => updateAnswer(index, "yes")}
                      >
                        <View style={styles.radioCircle}>
                          {member.GHDFlag === "yes" && (
                            <View style={styles.selectedCircle} />
                          )}
                        </View>
                        <Text>Yes</Text>
                      </Pressable>
                      <Pressable
                        style={styles.radioOption}
                        onPress={() => updateAnswer(index, "N")}
                      >
                        <View style={styles.radioCircle}>
                          {member.GHDFlag === "N" && (
                            <View style={styles.selectedCircle} />
                          )}
                        </View>
                        <Text>No</Text>
                      </Pressable>
                    </View>
                  </View>

                  {member.GHDFlag === "yes" && (
                    <>
                      <Text style={styles.label}>GHD Remarks</Text>
                      <TextInput
                        style={styles.remarksInput}
                        placeholder="Enter GHD Remarks"
                        placeholderTextColor="#888"
                        value={member.remarks}
                        onChange={(text) => updateRemarks(index, text)}
                        multiline
                      />
                    </>
                  )}
                </View>
              ))}
            </ScrollView>
          </KeyboardAvoidingView>
          <View style={styles.buttonRow}>
            <GenericButton title={"Renew"} onPress={() => updateGhdDetails()} />
          </View>
        </View>
      </View>
    </CommonBottomSheet>
  );
};

export default GoodHealthDeclarationModal;
