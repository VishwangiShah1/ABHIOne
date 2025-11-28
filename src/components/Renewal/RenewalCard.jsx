import { View, Text, TouchableOpacity } from "react-native";
import React, { useState } from "react";
import { styles } from "./styles";
import UPDATESTATUS_ICON from "../../assets/MyLeads/edit.svg";
import PORTABILITY_ICON from "../../assets/MyLeads/internal_portability_grey.svg";
import RENEW_ICON from "../../assets/BottomTab/icon_renew.svg";
import MORE_ICON from "../../assets/MyLeads/triple_icon.svg";
import OptionsModal from "./OptionsModal";
import { useNavigation } from "@react-navigation/native";
import ResetPasswordModal from "../../components/Modal/RestModal";
import ModifyWebviewModel from "../Modal/ModifyWebviewModel";
import {
  getCpRedirection,
  getRenewalInfo,
  getpaymentdetailsbypolicyno,
} from "./apis";
import Toast from "react-native-toast-message";
import CustomAlertModel from "../Modal/CustomAlertModal/CustomAlertModal";
import ErrorMessageAlert from "../Modal/ErrorMessageAlert/ErrorMessageAlert";
import OverlayLoadingComponent from "../OverlayLoadingComponent";
import AutoDebitPopup from "../Modal/AutoDebitPopup";

export default function RenewalCard({
  policies,
  optionLoading,
  setOptionLoading,
}) {
  const {
    productName,
    policyNumber,
    policyType,
    policyStartDate,
    policyEndDate,
    proposerFirstName,
    proposerLastName,
    proposerMobileNumber,
    proposerEmail,
    renewalPremiumAmount,
    renewalStatusDescription,
    renewalStatus,
    renewedDate,
    upgradedPremiumAmount,
    healthReturn,
  } = policies;

  const navigation = useNavigation();

  const [showResetWebView, setShowResetWebView] = useState(false);
  const [loginRedirectUrl, setLoginRedirectUrl] = useState("");
  const [renewalInfoData, setRenewalInfoData] = useState({});
  const [isModalVisible, setModalVisible] = useState(false);
  const [isAutoDebitVisible, setAutoDebitVisible] = useState(false);
  const [isErrorModelShow, setErrorModalVisible] = useState(false);
  const [errorMsg, setErrorMsg] = useState();
  //const [isLoading, setLoading] = useState(false);
  const [openModal, setOpenModal] = useState(false);

  const formatDate = (dateString) => {
    if (!dateString) return "";
    const date = new Date(dateString);
    return new Intl.DateTimeFormat("en-GB").format(date).replace(/\//g, "-");
  };

  const generateWebviewUrl = () => {
    setOptionLoading(true);
    handleRedirectionURL();
  };

  const handleRedirectionURL = (type) => async () => {
    //props.setOpenModal(false);
    const payload = { policyNumber };
    try {
      setOptionLoading(true);
      const data = await getCpRedirection(payload);

      setOptionLoading(false);
      if (data) {
        navigation.navigate("ModifyWebviewModel", {
          url: data,
          redirectionType: type,
        });
      }
    } catch (error) {
      setOptionLoading(false);
      console.log("85", error);
      Toast.show({
        type: "error",
        position: "bottom",
        visibilityTime: 2000,
        text1: error?.message,
        bottomOffset: 80,
        swipeable: false,
      });
    }
  };

  const getRenewPaymentDetailsbyPolicyNo = async () => {
    const payload = { policyNumber: policyNumber };

    try {
      setOptionLoading(true);
      const data = await getpaymentdetailsbypolicyno(payload);
      setOptionLoading(false);
      if (data?.data?.fullQuoteResponse?.status == "InForced") {
        navigation.navigate("RenewalPolicySummaryPage", {
          policyDetailsRenewal: data?.data,
          policyNumber: policyNumber,
        });
      } else if (data?.data?.fullQuoteResponse?.status == "UnderWriter") {
        navigation.navigate("RenewalPolicySummaryPage", {
          policyDetailsRenewal: data?.data,
          policyNumber: policyNumber,
        });
      } else if (data?.data?.paymentStatus === "SUCCESS") {
        navigation.navigate("RenewalPaymentCompleted", {
          policyDetailsRenewal: data?.data,
          policyNumber: policyNumber,
        });
      } else {
        gethandelRenewalInfo();
      }
    } catch (error) {
      setOptionLoading(false);
    } finally {
    }
  };

  const gethandelRenewalInfo = async () => {
    const payload = { policy_Number: policyNumber };
    try {
      setOptionLoading(true);
      const data = await getRenewalInfo(payload);
      setOptionLoading(false);
      // console.log("131", data);
      if (data.isSuccess) {
        setRenewalInfoData(data);
        const isAutodebit = data?.data?.isAutoDebit;
        if (isAutodebit) {
          setAutoDebitVisible(true);
          <AutoDebitPopup />;
        } else {
          navigation.navigate("RenewalDetails", data);
        }
      } else {
        //setErrorMsg(data?.message);
        //setErrorModalVisible(true);
        Toast.show({
          type: "error",
          position: "bottom",
          text1: data?.message,
          visibilityTime: 3000,
          bottomOffset: 120,
          swipeable: false,
        });
      }
    } catch (error) {
      setOptionLoading(false);
      Toast.show({
        type: "error",
        position: "bottom",
        text1: error?.message,
        visibilityTime: 3000,
        bottomOffset: 120,
        swipeable: false,
      });
    } finally {
      //console.log(renewalInfoData.);
    }
  };

  return (
    <>
      <CustomAlertModel
        visible={isModalVisible}
        onClose={() => setModalVisible(false)}
        renewalInfoData={renewalInfoData}
      />
      <AutoDebitPopup
        openModal={isAutoDebitVisible}
        setOpenModal={() => setAutoDebitVisible(false)}
        renewalInfoData={renewalInfoData}
      />
      <ErrorMessageAlert
        visible={isErrorModelShow}
        onClose={() => setErrorModalVisible(false)}
        messageError={errorMsg}
      />
      <View style={styles.cardContainer}>
        <View style={styles.headingContainer}>
          <View style={{ width: "57%" }}>
            <Text style={styles.heading}>{proposerFirstName}</Text>
            <Text style={styles.subHeading}>{productName}</Text>
          </View>
          {renewalStatusDescription === "Renewed" && (
            <View style={styles.iconContainer}>
              <TouchableOpacity
                style={styles.iconBacgroundGray}
                disabled={true}
              >
                <RENEW_ICON />
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.iconBacgroundGray}
                disabled={true}
              >
                <UPDATESTATUS_ICON />
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.iconBacgroundGray}
                disabled={true}
              >
                <PORTABILITY_ICON
                  style={styles.iconBacgroundGray}
                  width={14}
                  height={14}
                />
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.iconBacgroundGray}
                disabled={true}
              >
                <MORE_ICON />
              </TouchableOpacity>
            </View>
          )}
          {renewalStatusDescription !== "Renewed" && (
            <View style={styles.iconContainer}>
              <TouchableOpacity
                style={styles.iconBacground}
                onPress={getRenewPaymentDetailsbyPolicyNo}
              >
                <RENEW_ICON />
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.iconBacground}
                //onPress={handleRedirectionURL()}
                onPress={handleRedirectionURL("Renewal with Modification")}
              >
                <UPDATESTATUS_ICON />
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.iconBacground}
                onPress={handleRedirectionURL("Policy Migration")}
              >
                <PORTABILITY_ICON width={14} height={14} />
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.iconBacground}
                onPress={setOpenModal}
              >
                <MORE_ICON />
              </TouchableOpacity>
            </View>
          )}
        </View>
        <View style={styles.detailContainer}>
          <View style={styles.childContainer}>
            <View style={styles.child1}>
              <View style={styles.descContainer}>
                <Text style={styles.titleText}>Policy Type</Text>
                <Text style={styles.subtitleText}>{policyType || "-"}</Text>
              </View>
              <View style={styles.descContainer}>
                <Text style={styles.titleText}>Policy Number</Text>
                <Text style={styles.subtitleText}>{policyNumber || "-"}</Text>
              </View>
            </View>
            <View style={styles.child1}>
              <View style={styles.descContainer}>
                <Text style={styles.titleText}>Status</Text>
                <Text style={styles.subtitleText}>
                  {renewalStatusDescription}
                </Text>
              </View>
              <View style={styles.descContainer}>
                <Text style={styles.titleText}>Mobile Number</Text>
                <Text style={styles.subtitleText}>{proposerMobileNumber}</Text>
              </View>
            </View>
            <View style={styles.child1}>
              <View style={styles.descContainer}>
                <Text style={styles.titleText}>Date Of Renewal</Text>
                <Text style={styles.titleText}>(dd-mm-yyyy)</Text>
                <Text style={styles.subtitleText}>
                  {renewedDate
                    ? formatDate(renewedDate)
                    : formatDate(policyEndDate)}
                </Text>
              </View>
              <View style={styles.descContainer}>
                <Text style={styles.titleText}>Renewal Premium</Text>
                <View style={styles.premiumContainer}>
                  <Text style={styles.premiumText}>Total Premium</Text>
                  <Text style={styles.premiumText}>
                    ₹
                    {Math.ceil(
                      Number(upgradedPremiumAmount) ||
                        Number(renewalPremiumAmount) ||
                        0
                    )}
                  </Text>
                </View>
                <View style={styles.premiumContainer}>
                  <Text style={{ ...styles.premiumText, color: "#1F874C" }}>
                    HR Benefits
                  </Text>
                  <Text style={{ ...styles.premiumText, color: "#1F874C" }}>
                    - ₹
                  </Text>
                </View>
                <View style={styles.premiumContainer}>
                  <Text style={styles.premiumText}>Renewal Premium</Text>
                  <Text style={styles.premiumText}>
                    ₹
                    {Math.ceil(
                      Number(upgradedPremiumAmount) ||
                        Number(renewalPremiumAmount) ||
                        0
                    ) - (Number(healthReturn) || 0)}
                  </Text>
                </View>
              </View>
            </View>
          </View>
        </View>
      </View>
      <OptionsModal
        openModal={openModal}
        isGoBackButton={true}
        setOpenModal={setOpenModal}
        policy={policies}
        setLoading={setOptionLoading}
      />
    </>
  );
}
