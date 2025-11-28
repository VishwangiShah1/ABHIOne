import AsyncStorage from "@react-native-async-storage/async-storage";
import { useNavigation, useRoute } from "@react-navigation/native";
import * as WebBrowser from "expo-web-browser";
import React, { useEffect, useState } from "react";
import { StyleSheet, View } from "react-native";
import Toast from "react-native-toast-message";
import { AgentCodeState } from "../../../../apollo/GlobalState";
import Loader from "../../../components/Loader";
import { getKycDetailsApi } from "../../../utils/apis/global/globalAPI";
import { getRenewalInfo } from "../../../components/Renewal/apis";
import { getForm, getFormSequence, insertOrUpdateFormData } from "../api";
const Kyc = () => {
  const navigation = useNavigation();
  const [agentCode, setAgentCode] = useState(AgentCodeState() || "");
  const route = useRoute();

  const initiateKycComponent = async () => {
    console.log("in initiateKycComponent", route?.params);
    if (route?.params?.queryParams) {
      console.log("Heyy");
      if (Object.keys(route?.params?.queryParams).length) {
        let params = route?.params?.queryParams;
        console.log("hey hey: ", params);
        if (params["token"]) {
          await AsyncStorage.setItem("token", params["token"]);
        }
        redirectFunction(params);
      }
    }
  };

  useEffect(() => {
    initiateKycComponent();
  }, []);

  // useEffect(() => {
  //   const unsubscribe = navigation.addListener("beforeRemove", (e) => {
  //     e.preventDefault();
  //     console.log("Back navigation is blocked!");
  //   });
  //   return unsubscribe;
  // }, [navigation]);

  const redirectFunction = async (params) => {
    let sequence;
    let kycData;
    let formIndex = await AsyncStorage.getItem("formIndex");
    console.log("Query Params ====================> ", params);
    if (params.userType == "Agent") {
      if (params.businessType == "NB") {
        const kycDetailsReq = {
          transactionId: params.transactionId,
          businessType: params.businessType,
          userType: params.userType,
        };
        // console.log("kyc details req", kycDetailsReq);
        getKycDetailsApi(kycDetailsReq)
          .then(async (res) => {
            console.log("getKycDetailsApi Ress: ", res);
            try {
              kycData = res.data;
              // console.log("kyc data", kycData);
              let data = await getFormSequence(
                kycData.partnerId,
                kycData.productId
              );
              sequence = JSON.parse(data?.formSequence);
              console.log("getFormSequence ::::::: ", data);
            } catch (error) {
              console.log("error calling Form sequence: ", error);
            }
            const Data = {
              verifyKYC: res.data.kycStatus,
            };
            const requset = {
              partnerId: kycData.partnerId.toString(),
              productId: kycData.productId.toString(),
              formId:
                sequence.length == 0
                  ? "0"
                  : sequence[formIndex].formId.toString(),
              proposalNum: "",
              agentCode: agentCode,
              leadId: kycData.leadId,
              isLead: true,
              currentFormSequence: "",
            };

            getForm(requset)
              .then((res1) => {
                console.log("___\n\ngetform ::::::: ", res1, "a\n\n");
                let form = JSON.parse(res1.data.jsonFormData);
                console.log(form);

                const requestData = {
                  proposalNum: kycData.proposalNumber,
                  partnerId: kycData.partnerId,
                  agentCode: agentCode,
                  formData: JSON.stringify(Data),
                  formName: sequence[formIndex].formName,
                  formConfig: JSON.stringify(sequence),
                  productId: kycData.productId.toString(),
                  formId: sequence[formIndex].formId,
                  jsonForm: JSON.stringify(form),
                  formSequence: formIndex.toString(),
                  leadNumber: kycData.leadId,
                  quoteNumber: "",
                };

                console.log(requestData);

                return insertOrUpdateFormData(requestData);
              })
              .then((res2) => {
                console.log(res2);
                console.log("Insertorupdateformdata ::::::: ", res2);
                if (
                  kycData.kycStatus === true ||
                  kycData.kycStatus === "True"
                ) {
                  console.log("KYC Successful!", kycData.kycStatus);

                  Toast.show({
                    type: "success",
                    position: "bottom",
                    text1: "KYC Successful",
                    visibilityTime: 3000,
                    bottomOffset: 120,
                    swipeable: false,
                  });
                  const yatraPayload = {
                    partnerId: kycData.partnerId,
                    productId: kycData.productId,
                    formId:
                      sequence.length === 0
                        ? "0"
                        : sequence[formIndex].formId.toString(),
                    proposalNumber: kycData.proposalNumber,
                    isLead: true,
                    currentFormSequence: formIndex,
                    leadId: kycData.leadId,
                    verifyKyc: true,
                  };
                  // KYCStatus(kycData.kycStatus);
                  WebBrowser.dismissBrowser();
                  navigation.reset({
                    index: 1,
                    routes: [
                      { name: "BottomTabs" },
                      { name: "ProposalJourney", params: yatraPayload },
                    ],
                  });
                } else {
                  Toast.show({
                    type: "error",
                    position: "bottom",
                    text1: "Kyc Failed",
                    visibilityTime: 3000,
                    bottomOffset: 120,
                    swipeable: false,
                  });
                  //   localStorage.setItem("formIndex", "7");
                  const yatraPayload = {
                    partnerId: kycData.partnerId,
                    productId: kycData.productId,
                    formId:
                      sequence.length === 0
                        ? "0"
                        : sequence[formIndex].formId.toString(),
                    proposalNumber: kycData.proposalNumber,
                    isLead: true,
                    currentFormSequence: formIndex,
                    leadId: kycData.leadId,
                    verifyKyc: false,
                  };
                  // KYCStatus("false");
                  WebBrowser.dismissBrowser();
                  navigation.reset({
                    index: 1,
                    routes: [
                      { name: "BottomTabs" },
                      { name: "ProposalJourney", params: yatraPayload },
                    ],
                  });
                }
              })
              .catch((err) => {
                console.error(err);
                // Handle any errors from either Getform or Insertorupdateformdata
                Toast.show({
                  type: "error",
                  position: "bottom",
                  text1: "An error occurred.",
                  visibilityTime: 3000,
                  bottomOffset: 120,
                  swipeable: false,
                });
                navigation.goBack();
              });
          })
          .catch((err) => {
            console.log(
              err.message || "An error occurred while fetching KYC details"
            );
            Toast.show({
              type: "error",
              position: "bottom",
              text1:
                err.message || "An error occurred while fetching KYC details",
              visibilityTime: 3000,
              bottomOffset: 120,
              swipeable: false,
            });
            navigation.goBack();
          });
      } else if (params.businessType == "REN") {
        console.log("REN in kyc component");
        const kycDetailsReq = {
          transactionId: params.transactionId,
          businessType: params.businessType,
          userType: params.userType,
        };
        // console.log("kyc details req", kycDetailsReq);
        getKycDetailsApi(kycDetailsReq)
          .then(async (res) => {
            console.log("getKycDetailsApi Ress: ", res);
            try {
              kycData = res.data;
              console.log("kyc data", kycData);
              if (!kycData.kycStatus) {
                WebBrowser.dismissBrowser();
                navigation.navigate("Renewal");
              } else {
                const payload = { policy_Number: kycData?.policyNumber };
                let data = await getRenewalInfo(payload);
                if (data.isSuccess) {
                  navigation.navigate("RenewalDetails", data);
                }
              }
            } catch (error) {
              console.log("error calling Form sequence: ", error);
            }
          })
          .catch((err) => {
            console.log(
              err.message || "An error occurred while fetching KYC details"
            );
          });
      }
    }
  };

  return (
    <View style={styles.container}>
      <Loader loading={true} text={"Fetching Kyc Details"} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});

export default Kyc;
