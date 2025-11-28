import React, { useEffect, useState } from "react";
import { StyleSheet, View } from "react-native";
import { useRoute, useNavigation } from "@react-navigation/native";
import Toast from "react-native-toast-message";
// import { payment } from "../assets/styles/renewals-forms/payment";
// import {
//   thankYou,
//   thankYouFQFailed,
//   thankYouPending,
// } from "../assets/styles/renewals-forms/combined_forms";
import { AgentCodeState } from "../../../../apollo/GlobalState";
import { apisUrls } from "../../../utils/constants";
import { jusPayApi } from "../api";
import Loader from "../../../components/Loader";
import AsyncStorage from "@react-native-async-storage/async-storage";
import fetchWithEncryption from "../../../services/fetchWithEncryption";
import * as WebBrowser from "expo-web-browser";

const PaymentComponent = () => {
  const [orderId, setOrderId] = useState();
  const [paymentStatus, setPaymentStatus] = useState();
  const [user, setUser] = useState();
  const [userModule, setUserModule] = useState();
  const [paymentDetail, setPaymentDetail] = useState(null);
  const [businessType, setBusinessType] = useState(null);
  const [userType, setUserType] = useState("");
  const [agentCode, setAgentCode] = useState(null);

  const route = useRoute();
  const navigation = useNavigation();

  useEffect(() => {
    // console.log("in payment Component");
  }, []);

  useEffect(() => {
    const initializeComponent = async () => {
      if (Object.keys(route?.params?.queryParams || {}).length) {
        const params = route?.params?.queryParams;
        // console.log("inside initializeComponent", params);
        if (params["token"]) {
          await AsyncStorage.setItem("token", params["token"]);
        }
        if (params?.agentcode) {
          AgentCodeState(params.agentcode);
        }
        const orderIdParam = params.orderId ? params.orderId : "";
        setOrderId(orderIdParam);
        if (orderIdParam) {
          await getOrderDetails(orderIdParam);
        } else {
          setBusinessType(params.bT ? params.bT : "");
        }
        setUserType("Agent");
      }
    };

    initializeComponent();
  }, [route?.params?.queryParams]);

  useEffect(() => {
    if (paymentDetail !== null) redirectingFunction();
  }, [paymentDetail]);

  // useEffect(() => {
  //   const unsubscribe = navigation.addListener("beforeRemove", (e) => {
  //     e.preventDefault();
  //     console.log("Back navigation is blocked!");
  //   });
  //   return unsubscribe;
  // }, [navigation]);

  const getOrderDetails = async (orderIdParam) => {
    const orderDetailsReq = {
      orderId: orderIdParam,
      businessType: businessType || "",
    };
    // console.log("inside getOrderDetails", orderDetailsReq);

    try {
      const url = apisUrls.GET_PAYMENT_DETAILS;
      const res = await fetchWithEncryption(url, {
        method: "POST",
        body: JSON.stringify(orderDetailsReq),
      });

      console.log("getOrderDetails res: ", res);
      AgentCodeState(res.data.agentCode);

      if (res.data.businessType == "Renewal") {
        setBusinessType("REN");
        setUserType(res.data.userType);
      } else if (res.data.businessType == "NB") {
        setBusinessType("NB");
        setUserType(res.data.userType);
      }

      if (res.data.paymentMethodType == "enach_payment") {
        const enachOrderDetailsReq = {
          orderId: res.data.mandateOrderId,
          businessType: businessType,
        };

        try {
          const enachRes = await fetchWithEncryption(
            apisUrls.GET_PAYMENT_DETAILS,
            {
              method: "POST",
              body: JSON.stringify(enachOrderDetailsReq),
            }
          );
          // console.log("enachRes payload: ", enachOrderDetailsReq);
          console.log("enachRes: ", enachRes);
          const updatedPaymentDetail = {
            ...enachRes.data,
            paymentMethodType: "enach_payment",
          };
          setPaymentDetail(updatedPaymentDetail);
        } catch (err) {
          console.error(err);
        }
      } else {
        setPaymentDetail(res.data);
      }
    } catch (err) {
      Toast.show({
        type: "error",
        text1: "Failed to do online payment.",
        position: "bottom",
        visibilityTime: 3000,
        bottomOffset: 120,
        swipeable: false,
      });
    }
  };

  const redirectingFunction = async () => {
    // console.log("inside redirectingFunction: ", paymentDetail);
    if (paymentDetail.userType == "Agent") {
      if (paymentDetail.businessType == "NB") {
        WebBrowser.dismissBrowser();
        // console.log("paymentDetail:::::::: ", paymentDetail);
        if (paymentDetail.paymentMethodType == "emandate_payment") {
          if (
            paymentDetail.paymentStatus == "SUCCESS" ||
            paymentDetail.paymentStatus == "PENDING"
          ) {
            const reqData = {
              agentcode: paymentDetail.agentCode,
              proposalNumber: paymentDetail.proposalId,
              paymentMethod: "enach_payment",
              source: "Retail",
              policyType: "NB",
              policyNumber: "",
              quoteNumber: "",
              productName: paymentDetail.productName,
              userType: "Agent",
              mandateOrderId: paymentDetail.orderId,
              isMobile: true,
            };

            try {
              //   const response = await fetchWithEncryption(
              //     "/api/justPayRedirection",
              //     {
              //       method: "POST",
              //       body: JSON.stringify(reqData),
              //     }
              //   );
              let response = await jusPayApi(reqData);
              console.log("Juspay API Response:", response);

              if (
                response.paymentURL &&
                response.paymentURL !== null &&
                response.paymentURL !== ""
              ) {
                await WebBrowser.openBrowserAsync(response.paymentURL);
              } else {
                Toast.show({
                  type: "error",
                  text1: "Invalid payment link received",
                  position: "bottom",
                  visibilityTime: 3000,
                  bottomOffset: 120,
                  swipeable: false,
                });
                console.error("Invalid payment link received:", response);
              }
            } catch (error) {
              Toast.show({
                type: "error",
                text1: "Failed to generate payment link",
                position: "bottom",
                visibilityTime: 3000,
                bottomOffset: 120,
                swipeable: false,
              });
              console.error("Error generating payment link:", error);
            }
          } else {
            const reqData = {
              productId: paymentDetail.productId,
              formId: "5",
              proposalNumber: paymentDetail.proposalId,
              isLead: true,
              currentFormSequence: "7",
              leadId: paymentDetail.leadId,
              policyNumber: paymentDetail.policyNumber,
              policyStatus: paymentDetail.policyStatus,
              policyStartDate: paymentDetail.policyStartDate,
              policyEndDate: paymentDetail.policyEndDate,
              ReceiptNumber: paymentDetail.receiptNumber,
              customerId: paymentDetail.customerId,
              applicationNumber: paymentDetail.applicationNumber,
              paymentStatus: paymentDetail.paymentStatus,
            };

            await AsyncStorage.setItem("formIndex", "7");
            Toast.show({
              type: "error",
              text1: "payment " + (paymentDetail.paymentStatus || " Failed"),
              position: "bottom",
              visibilityTime: 3000,
              bottomOffset: 120,
              swipeable: false,
            });
            navigation.navigate("ProposalJourney", reqData);
          }
        } else {
          let reqData;
          if (paymentDetail.paymentStatus === "SUCCESS") {
            reqData = {
              productId: paymentDetail.productId,
              formId: "6",
              proposalNumber: paymentDetail.proposalId,
              agentCode: paymentDetail.agentCode,
              currentFormSequence: "8",
              leadId: paymentDetail.leadId,
              policyNumber: paymentDetail.policyNumber,
              policyStatus: paymentDetail.policyStatus,
              policyStartDate: paymentDetail.policyStartDate,
              policyEndDate: paymentDetail.policyEndDate,
              ReceiptNumber: paymentDetail.receiptNumber,
              customerId: paymentDetail.customerId,
              applicationNumber: paymentDetail.applicationNumber,
              paymentStatus: paymentDetail.paymentStatus,
            };
            // console.log("paymentStatus in if", paymentDetail.paymentStatus);
            Toast.show({
              type: "success",
              position: "bottom",
              text1: "payment " + paymentDetail.paymentStatus,
              visibilityTime: 3000,
              bottomOffset: 120,
              swipeable: false,
            });
            await AsyncStorage.setItem("formIndex", "8");
            navigation.reset({
              index: 1,
              routes: [
                { name: "BottomTabs" },
                { name: "ProposalJourney", params: reqData },
              ],
            });
          } else {
            reqData = {
              productId: paymentDetail.productId,
              formId: "5",
              proposalNum: paymentDetail.proposalId,
              agentCode: paymentDetail.agentCode,
              currentFormSequence: "7",
              leadId: paymentDetail.leadId,
              policyNumber: paymentDetail.policyNumber,
              policyStatus: paymentDetail.policyStatus,
              policyStartDate: paymentDetail.policyStartDate,
              policyEndDate: paymentDetail.policyEndDate,
              ReceiptNumber: paymentDetail.receiptNumber,
              customerId: paymentDetail.customerId,
              applicationNumber: paymentDetail.applicationNumber,
              paymentStatus: paymentDetail.paymentStatus,
            };
            // console.log("paymentStatus in else", paymentDetail.paymentStatus);
            await AsyncStorage.setItem("formIndex", "7");
            Toast.show({
              type: "error",
              text1: "payment " + (paymentDetail.paymentStatus || " Failed"),
              position: "bottom",
              visibilityTime: 3000,
              bottomOffset: 120,
              swipeable: false,
            });
          }

          navigation.navigate("ProposalJourney", reqData);
        }
      } else if (businessType == "REN") {
        WebBrowser.dismissBrowser();

        const formData = {
          proposalNumber: paymentDetail.proposalId || "",
          policyNumber:
            paymentDetail.policyNumber || paymentDetail.oldPolicyNumber || "",
          policyStatus: paymentDetail.policyStatus || "",
          policyStartDate: paymentDetail.policyStartDate || "",
          policyEndDate: paymentDetail.policyEndDate || "",
          receiptID: paymentDetail.receiptNumber || "",
          customerId: paymentDetail.customerId || "",
          applicationNumber: paymentDetail.applicationNumber || "",
          status: paymentDetail.policyStatus || "",
          productName: paymentDetail.productName || "",
          premiumPaid: paymentDetail.premiumPaid || "",
          isFullQuoteSuccess: paymentDetail.isFullQuoteSuccess || false,
          paymentMessage: "",
          paymentStatus: paymentDetail?.paymentStatus,
        };
        console.log("3200", paymentDetail);
        if (paymentDetail?.paymentMethodType == "emandate_payment") {
          if (
            paymentDetail.paymentStatus == "SUCCESS" ||
            paymentDetail.paymentStatus == "PENDING"
          ) {
            const reqData = {
              agentcode: paymentDetail.agentCode,
              proposalNumber: "",
              paymentMethod: "enach_payment",
              source: "Retail",
              policyType: "Renewal",
              policyNumber: paymentDetail?.oldPolicyNumber || "",
              quoteNumber: "",
              productName: paymentDetail.productName,
              userType: "Agent",
              mandateOrderId: paymentDetail.orderId,
              isMobile: true,
            };

            try {
              //   const response = await fetchWithEncryption(
              //     "/api/justPayRedirection",
              //     {
              //       method: "POST",
              //       body: JSON.stringify(reqData),
              //     }
              //   );
              let response = await jusPayApi(reqData);
              if (response) {
                console.log("res of juspay", response);
                await WebBrowser.openBrowserAsync(response.paymentURL);
              } else {
                Toast.show({
                  type: "error",
                  text1: response.message || "Invalid payment link received",
                  position: "bottom",
                  visibilityTime: 3000,
                  bottomOffset: 120,
                  swipeable: false,
                });
                console.error("Invalid payment link received:", response);
              }
            } catch (error) {
              Toast.show({
                type: "error",
                text1: "Failed to generate payment link",
                position: "bottom",
                visibilityTime: 3000,
                bottomOffset: 120,
                swipeable: false,
              });
              console.log("error", error);
            }
          } else {
            Toast.show({
              type: "error",
              text1: paymentDetail.policyRejectedReason || "Payment failed",
              position: "bottom",
              visibilityTime: 3000,
              bottomOffset: 120,
              swipeable: false,
            });
            // navigation.navigate("renewal/renewalJourney", {
            //   formData: formData,
            //   proposalNum: "",
            //   formSequence: [payment, thankYou],
            //   formIndex: "0",
            // });\
            navigation.navigate("RenewalPaymentCompleted", {
              policyDetailsRenewal: paymentDetail,
              policyNumber: paymentDetail?.oldPolicyNumber,
            });
          }
        } else if (
          paymentDetail?.paymentStatus === "SUCCESS" ||
          paymentDetail?.paymentStatus?.startsWith("IN")
        ) {
          if (paymentDetail?.isFullQuoteSuccess) {
            Toast.show({
              type: "success",
              position: "bottom",
              text1: paymentDetail.policyRejectedReason || "Payment successful",
              visibilityTime: 3000,
              bottomOffset: 120,
              swipeable: false,
            });
            console.log("here in succcess  ");
            console.log("here in succcess  ");
            navigation.navigate("RenewalPolicyPaymentSuccessPage", {
              policyDetailsRenewal: paymentDetail,
              policyNumber: paymentDetail.policyNumber,
            });
            // navigation.navigate("renewal/renewalJourney", {
            //   formData: formData,
            //   proposalNum: "",
            //   journeyProcess: 0,
            //   formSequence: [payment, thankYou],
            //   formIndex: "1",
            // });
          } else {
            Toast.show({
              type: "error",
              text1:
                paymentDetail.policyRejectedReason ||
                "Payment was successful, but policy issuance failed.",
              position: "bottom",
              visibilityTime: 3000,
              bottomOffset: 120,
              swipeable: false,
            });
            formData.paymentMessage =
              "Payment completed successfully; policy issuance pending";
            navigation.navigate("RenewalPaymentCompleted", {
              policyDetailsRenewal: paymentDetail,
              policyNumber: paymentDetail?.oldPolicyNumber,
            });
            // navigation.navigate("renewal/renewalJourney", {
            //   formData: formData,
            //   formIndex: "1",
            // });
          }
        } else if (
          paymentDetail?.paymentStatus == "INPROGRESS" ||
          paymentDetail?.paymentStatus == "PENDING"
        ) {
          formData.paymentMessage =
            "Payment pending; please wait for processing";
          Toast.show({
            type: "error",
            text1: paymentDetail.policyRejectedReason || "payment Pending",
            position: "bottom",
            visibilityTime: 3000,
            bottomOffset: 120,
            swipeable: false,
          });
          navigation.navigate("renewal/renewalJourney", {
            formData: formData,
            paymentStatus: paymentDetail?.paymentStatus,
            formIndex: "1",
          });
        } else {
          Toast.show({
            type: "error",
            text1: paymentDetail.policyRejectedReason || "Payment failed",
            position: "bottom",
            visibilityTime: 3000,
            bottomOffset: 120,
            swipeable: false,
          });
          navigation.navigate("RenewalDetails", {
            policyDetailsRenewal: paymentDetail,
            policyNumber: paymentDetail.policyNumber,
          });
          // navigation.navigate("renewal/renewalJourney", {
          //   formData: formData,
          //   proposalNum: "",
          //   formSequence: [payment, thankYou],
          //   formIndex: "0",
          // });
        }
      }
    }
  };

  return (
    <View style={styles.container}>
      <Loader loading={true} text={"Fetching Payment Details"} />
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

export default PaymentComponent;
