import React, { useEffect, useState } from "react";
import { View, Text, TouchableOpacity, Platform } from "react-native";
import CommonBottomSheet from "../../Modal/BottomSheetModal/BottomSheetModal";
import { styles } from "./styles";
import DOWNLOAD_ICON from "../../../assets/AllQuotes/downloadIcon.svg";
import EMAIL_ICON from "../../../assets/AllQuotes/shareViaEmail.svg";
import SMS_ICON from "../../../assets/AllQuotes/Share_With_SMS.svg";
import WHATSAPP_ICON from "../../../assets/AllQuotes/Share_With_WHATSAPP.svg";
import {
  AgentCodeDataVar,
  AgentCodeState,
} from "../../../../apollo/GlobalState";
import {
  getDownloadPolicyKit,
  saveActionAuditData,
  searchDocument,
  sendRenewalEmail,
  sendRenewalSMS,
  sendRenewalWhatsappMessage,
  sharePaymentLink,
} from "../apis";
import Toast from "react-native-toast-message";
import * as FileSystem from "expo-file-system";
import * as Sharing from "expo-sharing";
import { set } from "date-fns";

const OptionsModal = (props) => {
  const { policy, setLoading } = props;
  const [selectedItems, setSelectedItems] = useState([]);
  const [logActionType, setLogActionType] = useState("");

  const updateLogActionType = (type) => {
    const actionMap = {
      RN_Notice: "MoreBtn-Download Renewal Notice",
      PS_04: "MoreBtn-Download Policy Kit",
      EMAIL: "MoreBtn-email",
      SMS: "MoreBtn-SMS",
      WHATSAPP: "MoreBtn-whatsApp",
      "PAYMENT LINK": "MoreBtn-Share Payment Link",
    };
    setLogActionType(actionMap[type] || "Unknown Action");
  };

  // this is the function for downloadpolicykit
  const downloadPolicyKit = async (selectedItems) => {
    const downloadPolicyKitRequestBody = {
      agentCode: AgentCodeState(),
      referenceId: AgentCodeState(),
      eventName: "Download policy kit request from customers",
      proposalNumber: "",
      downloadRequest: selectedItems.map((item) => ({
        omniDocImageIndex: item.omniDocImageIndex,
        fileName: item.fileName,
      })),
      sourceSystemName: "",
      identifier: "",
    };

    try {
      setLoading(true);
      const response = await getDownloadPolicyKit(downloadPolicyKitRequestBody);
      setLoading(false);
      if (response?.data?.downloadResponse?.length > 0) {
        const file = response.data.downloadResponse[0];

        if (file.byteArray && file.fileName) {
          const base64Data = file.byteArray;
          const filePath = `${FileSystem.documentDirectory}${file.fileName}`;

          await FileSystem.writeAsStringAsync(filePath, base64Data, {
            encoding: FileSystem.EncodingType.Base64,
          });

          if (Platform.OS === "android") {
            const permissions =
              await FileSystem.StorageAccessFramework.requestDirectoryPermissionsAsync();

            if (permissions.granted) {
              const directoryUri = permissions.directoryUri;
              await FileSystem.StorageAccessFramework.createFileAsync(
                directoryUri,
                file.fileName,
                "application/pdf"
              )
                .then(async (fileUri) => {
                  await FileSystem.writeAsStringAsync(fileUri, base64Data, {
                    encoding: FileSystem.EncodingType.Base64,
                  });

                  console.log("File successfully saved to storage:", fileUri);

                  Toast.show({
                    type: "success",
                    position: "bottom",
                    text1: "Download successfully!",
                    text2: `Saved at ${fileUri}`,
                    visibilityTime: 3000,
                    bottomOffset: 120,
                    swipeable: false,
                  });
                })
                .catch((error) => {
                  console.error("Error while saving file:", error);
                  throw new Error("Failed to save file to storage.");
                });
            }
          } else {
            await Sharing.shareAsync(filePath);
          }
        } else {
          Toast.show({
            position: "bottom",
            type: "error",
            text1: "Invalid file data received.",
            visibilityTime: 3000,
            bottomOffset: 120,
            swipeable: false,
          });
        }
      } else {
        Toast.show({
          position: "bottom",
          type: "error",
          text1: "No file found to download.",
          visibilityTime: 3000,
          bottomOffset: 120,
          swipeable: false,
        });
      }
    } catch (error) {
      setLoading(false);
      console.error("Download Policy Kit Error:", error);

      Toast.show({
        position: "bottom",
        type: "error",
        text1: "Error while downloading.",
        text2: "Please try again later.",
        visibilityTime: 3000,
        bottomOffset: 120,
        swipeable: false,
      });
    }
  };

  useEffect(() => {
    if (selectedItems.length > 0) {
      downloadPolicyKit(selectedItems);
      handleSaveActionAuditData();
      setSelectedItems([]);
    }
    return () => {
      // setSelectedItems([]);
      // console.log("cleanup");
    };
  }, [selectedItems]);

  useEffect(() => {
    if (logActionType) {
      handleSaveActionAuditData();
    }
  }, [logActionType]);

  const handleSaveActionAuditData = async () => {
    try {
      const response = await saveActionAuditData(saveActionAuditDataPayload);
      // console.log("response--->>", response);
    } catch (error) {
      console.log("error--->>", error);
    }
  };

  const handleDownloadRenewalNotic = async () => {
    props.setOpenModal(false);
    try {
      setLoading(true);
      const response = await searchDocument(searchDocumentPayload);
      setLoading(false);

      if (response) {
        const searchResponse = response.data?.searchResponse;

        if (
          searchResponse &&
          searchResponse[0]?.error?.some((err) => err.description !== "SUCCESS")
        ) {
          Toast.show({
            position: "bottom",
            type: "error",
            text1: "No documents are available to download.",
            visibilityTime: 3000,
            bottomOffset: 120,
            swipeable: false,
          });

          setSelectedItems([]);
          return [];
        }

        setSelectedItems(searchResponse);
        // await downloadPolicyKit(selectedItems);
      }
    } catch (error) {
      setLoading(false);
      Toast.show({
        type: "error",
        position: "bottom",
        text1: "Error finding documents please try again. ",
        visibilityTime: 2000,
        bottomOffset: 80,
        swipeable: false,
      });
    }
    updateLogActionType("RN_Notice");
  };
  const handleDownloadPolicyKit = async () => {
    props.setOpenModal(false);
    try {
      setLoading(true);
      const response = await searchDocument(searchDocumentPayloadKit);
      setLoading(false);

      if (response) {
        const searchResponse = response.data?.searchResponse;

        if (
          searchResponse &&
          searchResponse[0]?.error?.some((err) => err.description !== "SUCCESS")
        ) {
          Toast.show({
            position: "bottom",
            type: "error",
            text1: "No documents are available to download.",
            visibilityTime: 3000,
            bottomOffset: 120,
            swipeable: false,
          });

          setSelectedItems([]);
          return [];
        }

        setSelectedItems(searchResponse);
        // await downloadPolicyKit(selectedItems);
      }
    } catch (error) {
      setLoading(false);
      Toast.show({
        type: "error",
        position: "bottom",
        text1: "Error finding documents please try again. ",
        visibilityTime: 2000,
        bottomOffset: 80,
        swipeable: false,
      });
    }
    updateLogActionType("PS_04");
  };

  const handleSendRenewalSMS = async () => {
    props.setOpenModal(false);
    try {
      setLoading(true);
      const data = await sendRenewalSMS(sendRenewalSMSPayload);
      setLoading(false);
      if (data) {
        Toast.show({
          type: "success",
          position: "bottom",
          text1: "SMS sent successfully.",
          visibilityTime: 2000,
          bottomOffset: 80,
          swipeable: false,
        });
      }
    } catch (error) {
      setLoading(false);
      Toast.show({
        type: "error",
        position: "bottom",
        text1: "Failed to send SMS.",
        visibilityTime: 2000,
        bottomOffset: 80,
        swipeable: false,
      });
    }
    updateLogActionType("SMS");
  };

  const handleSendWhatsappMessage = async () => {
    props.setOpenModal(false);
    try {
      setLoading(true);
      const data = await sendRenewalWhatsappMessage(sendRenewalWhatsappPayload);
      setLoading(false);
      if (data) {
        Toast.show({
          type: "success",
          position: "bottom",
          text1: "WhatsApp message sent successfully.",
          visibilityTime: 2000,
          bottomOffset: 80,
          swipeable: false,
        });
      }
    } catch (error) {
      setLoading(false);
      Toast.show({
        type: "error",
        position: "bottom",
        text1: "Failed to send WhatsApp message.",
        visibilityTime: 2000,
        bottomOffset: 80,
        swipeable: false,
      });
    }
    updateLogActionType("WHATSAPP");
  };

  const handleSendRenewalEmail = async () => {
    props.setOpenModal(false);
    try {
      setLoading(true);
      const response = await sendRenewalEmail(sendRenewalEmailPayload);
      setLoading(false);
      if (response?.isSuccess) {
        Toast.show({
          type: "success",
          position: "bottom",
          text1: response?.data?.message,
          visibilityTime: 2000,
          bottomOffset: 80,
          swipeable: false,
        });
      }
    } catch (error) {
      setLoading(false);
      Toast.show({
        type: "error",
        position: "bottom",
        text1: "Failed to send renewal notice.",
        visibilityTime: 2000,
        bottomOffset: 80,
        swipeable: false,
      });
    }
    handleSaveActionAuditData();
    updateLogActionType("EMAIL");
  };

  const handleSendPaymentLink = async () => {
    props.setOpenModal(false);
    try {
      setLoading(true);
      const response = await sharePaymentLink(sendRenewalPaymentLinkPayload);
      setLoading(false);
      if (response.isSuccess) {
        Toast.show({
          type: "success",
          position: "bottom",
          text1: response?.data?.message,
          visibilityTime: 2000,
          bottomOffset: 80,
          swipeable: false,
        });
      }
    } catch (error) {
      setLoading(false);
      Toast.show({
        type: "error",
        position: "bottom",
        text1: "Invalid payment link received",
        visibilityTime: 2000,
        bottomOffset: 80,
        swipeable: false,
      });
    }
    handleSaveActionAuditData();
    updateLogActionType("PAYMENT LINK");
  };

  const options = [
    {
      name: "Download Renewal Notice",
      icon: DOWNLOAD_ICON,
      width: 28,
      height: 28,
      onPress: handleDownloadRenewalNotic,
    },
    {
      name: "Download Policy Kit",
      icon: DOWNLOAD_ICON,
      width: 28,
      height: 28,
      onPress: handleDownloadPolicyKit,
    },
    // {
    //   name: "Share via SMS",
    //   icon: SMS_ICON,
    //   width: 28,
    //   height: 28,
    //   onPress: handleSendRenewalSMS,
    // },
    // {
    //   name: "Share via Whatsapp",
    //   icon: WHATSAPP_ICON,
    //   width: 28,
    //   height: 28,
    //   onPress: handleSendWhatsappMessage,
    // },
    {
      name: "Share Renewal Notice via Email",
      icon: EMAIL_ICON,
      width: 28,
      height: 28,
      onPress: handleSendRenewalEmail,
    },
    // {
    //   name: "Share Payment Link",
    //   icon: EMAIL_ICON,
    //   width: 28,
    //   height: 28,
    //   onPress: handleSendPaymentLink,
    // },
  ];

  const todayDate = new Date();
  const localDate = todayDate.toLocaleDateString();

  const proposerName =
    policy?.proposerFirstName && policy?.proposerLastName
      ? `${policy.proposerFirstName} ${policy.proposerLastName}`
      : policy?.proposerFirstName ?? "Unknown";

  const agentName =
    AgentCodeDataVar()?.firstName + " " + AgentCodeDataVar()?.lastName;

  const saveActionAuditDataPayload = {
    ProposerName: proposerName,
    CTAtype: logActionType,
    IMDName: agentName,
    DateofAction: localDate,
    EmailId: policy?.proposerEmail,
    MobileNumber: policy?.proposerMobileNumber,
    PolicyNumber: policy?.policyNumber,
    UserId: AgentCodeState(),
  };

  const searchDocumentPayload = {
    referenceId: AgentCodeState(),
    searchRequest: [
      {
        categoryID: "",
        description: "",
        dataClassParam: [
          { docSearchParamId: "2", value: policy.policyNumber },
          { DocSearchParamId: "15", Value: "RN_Notice" },
        ],
      },
    ],
    agentCode: AgentCodeState(),
    eventName: "Search policy kit request from customers",
    sourceSystemName: "",
    searchOperator: "AND",
  };
  const searchDocumentPayloadKit = {
    referenceId: AgentCodeState(),
    searchRequest: [
      {
        categoryID: "",
        description: "",
        dataClassParam: [
          { docSearchParamId: "2", value: policy.policyNumber },
          { DocSearchParamId: "15", Value: "PS_04" },
        ],
      },
    ],
    agentCode: AgentCodeState(),
    eventName: "Search policy kit request from customers",
    sourceSystemName: "",
    searchOperator: "AND",
  };

  const sendRenewalSMSPayload = {
    agentCode: AgentCodeState(),
    type: "DUE",
    customerName: policy.proposerFirstName,
    customerMobileNo: policy.proposerMobileNumber || "",
    agentMobileNo: "",
    eventName: "sending payment link via sms",
    dueDate: "",
    dateOfRenewal: policy.policyEndDate,
    renewedPolicyNo: policy.policyNumber,
    proposalNumber: "",
    policyNumber: policy.policyNumber,
    grossRenewalAmount: policy.renewalPremiumAmount.toString(),
    isAutoSMS: true,
    sessionId: "",
  };

  const sendRenewalWhatsappPayload = {
    templateCode: policy.renewalStatus === "LAPSED" ? "DUE-CSTMR" : "GRC-AGNT",
    policyNumbers: [policy.policyNumber],
  };

  const sendRenewalEmailPayload = {
    agentCode: AgentCodeState(),
    emailId: policy.proposerEmail,
    mobile: policy.proposerMobileNumber || "",
    eventName: "sending payment link to email",
    policyHolderFullName: policy.proposerFirstName,
    renewedPolicyNumber: policy.policyNumber,
    dateOfRenewed: policy.policyEndDate,
    dateOfRenewal: policy.policyEndDate,
    grossRenewalPayable: policy.renewalPremiumAmount.toString(),
    renewalPaymentLink: "",
    attachment: {
      Flag: "1",
      Details: {
        Document: [
          { Key: "2", Value: policy.policyNumber },
          { Key: "15", Value: "RN_Notice" },
        ],
      },
    },
  };

  const sendRenewalPaymentLinkPayload = {
    firstName: policy?.proposerFirstName.split(" ")[0],
    lastName: policy?.proposerFirstName.split(" ")[1],
    agentcode: AgentCodeState(),
    emailId: policy.proposerEmail,
    productName: policy?.productName,
    businessType: "REN",
    pNumber: policy?.policyNumber,
    productCode: "",
    premiumAmount: policy?.renewalPremiumAmount.toString(),
    mobilenumber: policy?.proposerMobileNumber,
  };

  return (
    <CommonBottomSheet props={{ ...props }}>
      <View style={styles.outerContainer}>
        <Text style={styles.heading}>ACTIONS</Text>
        <View style={styles.checkboxContainer}>
          {options.map((option) => (
            <TouchableOpacity
              onPress={option?.onPress}
              style={[
                styles.conditionRow,
                {
                  backgroundColor: props.isEditableOpen ? "#fff" : "#F9FAFB",

                  gap: props.isEditableOpen ? 0 : 8,
                },
              ]}
              key={option.name}
            >
              {option?.icon && (
                <View style={styles.icon}>
                  <option.icon width={option?.width} height={option?.height} />
                </View>
              )}
              {!props.isEditableOpen && (
                <Text style={styles.conditionText}>{option.name}</Text>
              )}
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </CommonBottomSheet>
  );
};

export default OptionsModal;
