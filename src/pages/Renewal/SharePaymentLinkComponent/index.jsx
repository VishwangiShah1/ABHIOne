import React, { useState } from "react";
import {
  Modal,
  View,
  Text,
  Pressable,
  TextInput,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { styles } from "./styles";
import GenericInput from "../../../components/TextInputUIs/GenericInput";
import { sharePaymentLink } from "../../../components/Renewal/apis";
import FASTER_ICON from "../../../assets/Payment/Faster_icon.svg";
import { moderateScale, verticalScale } from "../../../res/scaling-utils";
import formData from "../../RenewalPolicyConfirmationFlow/formData.json";
import DropdownComponent from "../../../components/TextInputUIs/Dropdown";
import FileUpload from "../../../components/TextInputUIs/FileUpload";
import OfflineFields from "../OfflineComponent";
import GenericCheckBox from "../../../components/TextInputUIs/GenericCheckBox";
import { modifyFileName } from "../../../components/CommonJS/commonJS";
import Toast from "react-native-toast-message";
import { uploadDocument } from "../api";
import OverlayLoadingComponent from "../../../components/OverlayLoadingComponent";

const SharePaymentLink = ({
  chequeNumber,
  setChequeNumber,
  chequeDate,
  setChequeDate,
  policyDetailsRenewal,
  paymentOptionId,
  setSelectedpaymentId,
  isDocUploaded,
  setIsDocUploaded,
  emandateCheckSeleted,
  setEmandateCheckSelected,
  emandateCheck2Seleted,
  setEmandateCheck2Selected,
  autodebitCheckSeleted,
  setAutodebitCheckSelected,
  autodebitCheck2Seleted,
  setAutodebitCheck2Selected,
  offlineIfscCode,
  setOfflineIfscCode,
  offlinePaymentType,
  setOfflinePaymentType,
}) => {
  const [selectedOption, setSelectedOption] = useState("No");
  const [sendPaymenLink, setSendLink] = useState("");
  const [fileItem, setFileItem] = useState("");
  const [overlayLoading, setOverlayLoading] = useState(false);

  const paymentOptions = [
    { id: "eMandate", label: "E-Mandate", isFaster: true },
    { id: "autoDebit", label: "Auto Debit", isFaster: true },
    { id: "online", label: "Online", isFaster: true },
    { id: "offline", label: "Offline", isFaster: false },
  ];

  const paymentTypeData = [
    { id: 1, name: "E-Nach" },
    { id: 2, name: "Auto Debit" },
    { id: 3, name: "Online" },
    { id: 4, name: "Offline" },
  ];

  const offlineTypeData = [
    { name: "Cheque", value: "Cheque" },
    { name: "Demand Draft", value: "Demand Draft" },
    { name: "Pay Order", value: "Pay Order" },
  ];

  const handleOfflineTypeChange = (itemString) => {
    console.log("1181", itemString);
    if (offlinePaymentType !== itemString) {
      setChequeNumber("");
      setChequeDate("");
    }
    setOfflinePaymentType(itemString);
  };

  const sharePaymentlink = async () => {
    const payload = {
      firstName: policyDetailsRenewal?.data?.firstName,
      lastName: policyDetailsRenewal?.data?.lastName,
      agentcode: AgentCodeState(),
      emailId: policyDetailsRenewal?.data?.emailId,
      productName: policyDetailsRenewal?.data?.productName,
      businessType: "REN",
      pNumber: policyDetailsRenewal?.data?.policyNumber,
      productCode: policyDetailsRenewal?.data?.productCode,
      premiumAmount: policyDetailsRenewal?.data?.totalPremium,
      mobilenumber: policyDetailsRenewal?.data?.mobileNumber,
    };

    try {
      setLoading(true);
      let response = await sharePaymentLink(payload);

      setLoading(false);
      if (response?.data?.paymentLink) {
        setSendLink(response?.data?.paymentLink);
      }
    } catch (error) {
      setLoading(false);
    } finally {
      //console.log(renewalInfoData.);
    }
  };

  const CheckBoxContent = (state) => {
    console.log("962    ", state, emandateCheckSeleted);

    if (state === "additinal") {
      const checkBoxContentStyles = {
        color: "#2E2E2E",
        fontWeight: "600",
        marginRight: 30,
        fontSize: moderateScale(13),
        lineHeight: verticalScale(16.8),
      };

      return (
        <Text style={checkBoxContentStyles}>
          {formData.additionalDeclaration}
        </Text>
      );
    } else if (state === "eMandate") {
      setEmandateCheckSelected(emandateCheckSeleted);
      const checkBoxContentStyles = {
        color: "#2E2E2E",
        fontWeight: "600",
        marginRight: 30,
        fontSize: moderateScale(13),
        lineHeight: verticalScale(16.8),
      };

      return (
        <Text style={checkBoxContentStyles}>{formData.mandateDeclaration}</Text>
      );
    } else if (state === "eMandate_2") {
      setEmandateCheck2Selected(emandateCheck2Seleted);
      const checkBoxContentStyles = {
        color: "#2E2E2E",
        fontWeight: "600",
        marginRight: 30,
        fontSize: moderateScale(13),
        lineHeight: verticalScale(16.8),
      };

      return (
        <Text style={checkBoxContentStyles}>
          {formData.mandateDeclaration_2}
        </Text>
      );
    } else if (state === "autoDebit") {
      setAutodebitCheckSelected(autodebitCheckSeleted);
      const checkBoxContentStyles = {
        color: "#2E2E2E",
        fontWeight: "600",
        marginRight: 30,
        fontSize: moderateScale(13),
        lineHeight: verticalScale(16.8),
      };

      return (
        <Text style={checkBoxContentStyles}>{formData.mandateDeclaration}</Text>
      );
    } else if (state === "autoDebit_2") {
      setAutodebitCheck2Selected(autodebitCheck2Seleted);
      const checkBoxContentStyles = {
        color: "#2E2E2E",
        fontWeight: "600",
        marginRight: 30,
        fontSize: moderateScale(13),
        lineHeight: verticalScale(16.8),
      };

      return (
        <Text style={checkBoxContentStyles}>
          {formData.mandateDeclaration_2}
        </Text>
      );
    }
  };

  const handleFileUpload = async (file, control) => {
    setOverlayLoading(true);
    const formData = new FormData();
    const fileUri = file?.uri;
    const encodedFileName = modifyFileName(file?.name);
    if (!fileUri) {
      Alert.alert("Error", `Invalid file selected. Please try again.`);
      return;
    }
    console.log("files in renewal-->>", file?.uri);

    formData.append("Files", {
      uri: fileUri,
      type: file?.mimeType,
      name: encodedFileName, // Use the encoded file name
    });
    formData.append(
      "UniqueNumber",
      policyDetailsRenewal?.data?.policyNumber.replace(/-/g, "")
    );

    try {
      let response = await uploadDocument(formData);
      console.log(
        "response for uploadDocument---------->>>>>>>>>>",
        response?.isSuccess
      );

      if (response?.isSuccess) {
        const globalId = response?.data?.uploadResponse?.[0]?.globalId;
        setIsDocUploaded(true);
        // setFullQuoteDocRelated(globalId); commenting this like
        Toast.show({
          type: "success",
          position: "bottom",
          text1: "Inserted documents successfully",
          visibilityTime: 3000,
          bottomOffset: 120,
          swipeable: false,
        });
      }
      setOverlayLoading(false);
    } catch (error) {
      Toast.show({
        type: "error",
        position: "bottom",
        text1: "Upload Document failed",
        visibilityTime: 3000,
        bottomOffset: 120,
        swipeable: false,
      });
      setOverlayLoading(false);
    }
  };

  const PaymentOptions = () => {
    return (
      <View style={styles.PaymentOptionscontainer}>
        <View style={{ gap: 14 }}>
          {paymentOptions.map((option) => (
            <TouchableOpacity
              onPress={() => setSelectedpaymentId(option.id)}
              style={[
                styles.optionContainer,
                paymentOptionId === option.id && styles.selectedOption,
              ]}
            >
              <Text style={styles.optionText}>{option.label}</Text>

              {option.label.toLowerCase() !== "offline" && (
                <View style={styles.fasterProcessBox}>
                  <View style={{ alignSelf: "center" }}>
                    <FASTER_ICON />
                  </View>
                  <Text style={styles.fasterText}>Faster process</Text>
                </View>
              )}
            </TouchableOpacity>
          ))}
        </View>
      </View>
    );
  };

  return (
    <View style={styles.cardContainerInsuredMember}>
      <OverlayLoadingComponent isVisible={overlayLoading} />
      <Text style={styles.boxSubHeading}>Share Payment Link</Text>
      <View style={styles.cardContainerNominee}>
        <View style={styles.cardContainerNomineeChild}>
          <GenericInput
            placeholder={"Customer Mobile Number"}
            value={policyDetailsRenewal?.data?.mobileNumber}
            isEditable={false}
          />
        </View>
        <View style={styles.cardContainerNomineeChild}>
          <GenericInput
            placeholder={"Email Address"}
            value={policyDetailsRenewal?.data?.emailId}
            isEditable={false}
          />
        </View>
        <View style={styles.box}>
          <TouchableOpacity
            style={styles.abhaBtnContainer}
            onPress={sharePaymentlink}
          >
            <Text style={styles.abhaIdButtonTxt}>Send Link</Text>
          </TouchableOpacity>
          {sendPaymenLink && (
            <View key={sendPaymenLink}>
              <EditableInfo label={""} value={sendPaymenLink} />
            </View>
          )}
          <View style={styles.container}>
            <View style={styles.line} />
            <Text style={styles.text}>OR</Text>
            <View style={styles.line} />
          </View>

          <Text>Make payment online</Text>

          <PaymentOptions />

          {paymentOptionId == "eMandate" && (
            <View>
              <View style={styles.checkBoxGrayBg}>
                <GenericCheckBox
                  checked={emandateCheckSeleted}
                  setChecked={setEmandateCheckSelected}
                  RenderInsideComponent={() => CheckBoxContent("eMandate")}
                  type={"type6"}
                  item={"Please tick this condition to proceed"}
                  borderColor={"#2E2E2E"}
                />
              </View>
              <View style={styles.checkBoxGrayBg}>
                <GenericCheckBox
                  checked={emandateCheck2Seleted}
                  setChecked={setEmandateCheck2Selected}
                  RenderInsideComponent={() => CheckBoxContent("eMandate_2")}
                  type={"type6"}
                  item={"Please tick this condition to proceed"}
                  borderColor={"#2E2E2E"}
                />
              </View>
            </View>
          )}
          {paymentOptionId == "autoDebit" && (
            <View>
              <View style={styles.checkBoxGrayBg}>
                <GenericCheckBox
                  checked={autodebitCheckSeleted}
                  setChecked={setAutodebitCheckSelected}
                  RenderInsideComponent={() => CheckBoxContent("autoDebit")}
                  type={"type6"}
                  item={"Please tick this condition to proceed"}
                  borderColor={"#2E2E2E"}
                />
              </View>
              <View style={styles.checkBoxGrayBg}>
                <GenericCheckBox
                  checked={autodebitCheck2Seleted}
                  setChecked={setAutodebitCheck2Selected}
                  RenderInsideComponent={() => CheckBoxContent("autoDebit_2")}
                  type={"type6"}
                  item={"Please tick this condition to proceed"}
                  borderColor={"#2E2E2E"}
                />
              </View>
            </View>
          )}
          {paymentOptionId == "offline" && (
            <View width="100%">
              <View style={styles.cardContainerNomineeChild}>
                <DropdownComponent
                  label={"Payment Option"}
                  options={offlineTypeData}
                  selectedValue={offlinePaymentType}
                  onValueChange={handleOfflineTypeChange}
                  scrollOffset={0}
                  hidePlaceHolder={false}
                  required
                />
              </View>

              {offlinePaymentType !== "" && (
                <OfflineFields
                  offlinePaymentType={offlinePaymentType}
                  policyDetailsRenewal={policyDetailsRenewal}
                  chequeNumber={chequeNumber}
                  setChequeNumber={setChequeNumber}
                  chequeDate={chequeDate}
                  setChequeDate={setChequeDate}
                  offlineIfscCode={offlineIfscCode}
                  setOfflineIfscCode={setOfflineIfscCode}
                />
              )}
              <View style={styles.bottomMargin}>
                <Text style={styles.tabText}>UPLOAD CHQ/DD/NEFT COPY</Text>
              </View>
              <View>
                <FileUpload
                  handleUpload={handleFileUpload}
                  control={fileItem}
                />
              </View>
            </View>
          )}
        </View>
      </View>
    </View>
  );
};

export default SharePaymentLink;
