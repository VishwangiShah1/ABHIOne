import React, { useEffect, useState } from "react";
import {
  ScrollView,
  View,
  Text,
  KeyboardAvoidingView,
  Image,
  Modal,
  Pressable,
} from "react-native";
import { StatusBar } from "expo-status-bar";
import { SafeAreaView } from "react-native-safe-area-context";
import { Platform } from "react-native";
import { styles } from "./style";
import { useNavigation } from "@react-navigation/native";
import Header from "../../../components/Header/Header";
import {
  moderateScale,
  scale,
  verticalScale,
} from "../../../res/scaling-utils";
import FormProgressHeader from "../../../components/LeadsForm/FormProgressHeader";
import GenericButton from "../../../components/ButtonsUIs/GenericButton";
import Policy_Success from "../../../assets/Policy_Success.png";
import Policy_Failed from "../../../assets/Policy_Failed.png";
import { policyConstants } from "../../../utils/stringConstants";
import Icon_failed_red_cross from "../../../assets/Img/icon_failed_red_cross.gif";
import Icon_success_green_tick from "../../../assets/Img/icon_success_green_tick.gif";

const PolciyConfirmationPage = () => {
  const navigation = useNavigation();
  const [modalVisible, setModalVisible] = useState(false);
  const [showTryAgain, setShowTryAgain] = useState(false);
  const handleNavigation = () => {
    navigation.goBack();
  };

  const ConfirmPolicyComponent = () => (
    <View>
      {showTryAgain ? (
        <View style={styles.FailedView}>
          <Image source={Icon_failed_red_cross} style={styles.Policy_Failed} />
          <Text style={styles.MainHeading}>
            {policyConstants.Failed_Policy_Txt}
          </Text>
          <Text style={styles.SubHeading}>
            {policyConstants.Failed_Policy_SubHeading}
          </Text>
        </View>
      ) : (
        <View style={styles.congratulationView}>
          <Image
            source={Icon_success_green_tick}
            style={styles.Policy_Success}
          />
          <Text style={styles.MainHeading}>
            {policyConstants.Congratulations_Policy_Txt}
          </Text>
          <Text style={styles.SubHeading}>
            {policyConstants.Congratulations_Policy_SubHeading}
          </Text>
        </View>
      )}
    </View>
  );

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <View style={{ backgroundColor: "#fff", flex: 1 }}>
        <SafeAreaView style={styles.safeAreaView}>
          <Header
            title={"Proposal"}
            onPress={handleNavigation}
            isDrawerNavigator={true}
          />
          <StatusBar style="dark" />
          <View style={{ gap: moderateScale(16), flex: 1 }}>
            <FormProgressHeader
              currentBarHeader={"Confirmation"}
              currentBar={8}
              totalBars={9}
            />
            <ScrollView contentContainerStyle={styles.scrollViewContent}>
              <ConfirmPolicyComponent />
            </ScrollView>
          </View>

          {/* Fixed Buttons */}
          <View style={styles.fixedButtonsContainer}>
            {showTryAgain ? (
              <GenericButton
                title={"Try Again"}
                onPress={() => setShowTryAgain(false)}
                paddingVertical={"none"}
                mainContainerStyle={styles.tryAgainBtnContainer}
                // textStyles={styles.btnText}
              />
            ) : (
              <GenericButton
                title={"Continue"}
                onPress={() => setModalVisible(true)}
                paddingVertical={"none"}
                mainContainerStyle={styles.continueBtnContainer}
                // textStyles={styles.btnText}
              />
            )}
          </View>

          <Modal
            transparent={true}
            visible={modalVisible}
            animationType="fade"
            onRequestClose={() => setModalVisible(false)}
          >
            <View style={styles.modalOverlay}>
              <View style={styles.modalContent}>
                <Text style={styles.modalText}>
                  {policyConstants.Policy_Review_Txt}
                </Text>
                <Text style={styles.modalSubText}>
                  {policyConstants.Polciy_Review_SubTxt}
                </Text>
                <Pressable
                  style={styles.modalButton}
                  onPress={() => {
                    setModalVisible(false);
                    navigation.navigate("PolicySummaryPage");
                  }}
                >
                  <Text style={styles.modalButtonText}>Understood</Text>
                </Pressable>
              </View>
            </View>
          </Modal>
        </SafeAreaView>
      </View>
    </KeyboardAvoidingView>
  );
};

export default PolciyConfirmationPage;
