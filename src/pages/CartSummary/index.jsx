// PolicySummaryScreen.js
import React from "react";
import { View, Text } from "react-native";
import styles from "./style";
import { StatusBar, ScrollView } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { moderateScale, verticalScale } from "../../res/scaling-utils";
import GenericButton from "../../components/ButtonsUIs/GenericButton";
import FormProgressHeader from "../../components/LeadsForm/FormProgressHeader";
import { SafeAreaView } from "react-native-safe-area-context";
import { Platform } from "react-native";
import Header from "../../components/Header/Header";
import { KeyboardAvoidingView } from "react-native";
import PolicySummary from "../../components/Summary/PolicySummary";
import NomineeDetails from "../../components/Summary/NomineeDetail";
import ContactDetails from "../../components/Summary/ContactDetail";
import { useNavigation, useRoute } from "@react-navigation/native";

const CartSummary = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const handleBackNavigation = () => {
    navigation.goBack();
  };

  const { formDataState } = route.params;

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <View style={{ backgroundColor: "#fff", flex: 1 }}>
        <SafeAreaView style={styles.safeAreaView}>
          <Header
            title={"Proposal"}
            onPress={handleBackNavigation}
            isDrawerNavigator={true}
          />
          <StatusBar barStyle={"dark-content"} />
          <View style={{ gap: moderateScale(16), flex: 1 }}>
            <FormProgressHeader
              currentBarHeader={"Summary"}
              currentBar={5}
              totalBars={9}
              renderButton={{
                label: "Edit",
                icon: <MaterialIcons name="edit" size={14} color="#C7222A" />,
              }}
            />

            <ScrollView
              showsVerticalScrollIndicator={false}
              contentContainerStyle={{
                gap: moderateScale(20),
                paddingBottom: verticalScale(20),
              }}
            >
              {/* <View
                style={{
                  gap: moderateScale(15),
                  paddingVertical: verticalScale(4),
                }}
              >
              </View> */}
              <PolicySummary
                members={formDataState?.insuredMembers}
                policy={formDataState?.productName}
              />
              <NomineeDetails />
              <ContactDetails />
            </ScrollView>

            <View style={styles.fixedButtonsContainer}>
              <GenericButton
                title={"Continue"}
                onPress={() =>
                  navigation.navigate("PaymentDetails", { formDataState })
                }
              />
            </View>
          </View>
        </SafeAreaView>
      </View>
    </KeyboardAvoidingView>
  );
};

export default CartSummary;
