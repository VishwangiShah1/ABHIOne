import React, { useEffect, useState } from "react";
import {
  ScrollView,
  View,
  Text,
  KeyboardAvoidingView,
  Image,
  Pressable,
  TouchableOpacity,
  Linking,
} from "react-native";
import * as FileSystem from "expo-file-system";
import * as Sharing from "expo-sharing";
import { StatusBar } from "expo-status-bar";
import { SafeAreaView } from "react-native-safe-area-context";
import { Platform } from "react-native";
import { useNavigation, useRoute } from "@react-navigation/native";
import Header from "../../../components/Header/Header";
import { style, styles } from "./style";
import { policyConstants } from "../../../utils/stringConstants";
import download from "../../../assets/download.png";
import { LinearGradient } from "expo-linear-gradient";
import idCard from "../../../assets/Id_Card.png";
import Download_App from "../../../assets/Download_App.png";
import FeedbackModalView from "../../PolicyConfirmationFlow/FeedbackModalView/index";
import App_Store_Icon from "../../../assets/apple_icon.png";
import Play_Store_Icon from "../../../assets/playstore_icon.png";
import Icon_failed_red_cross from "../../../assets/Img/icon_failed_red_cross.gif";
import Icon_success_green_tick from "../../../assets/Img/icon_success_green_tick.gif";
import formData from "../formData.json";

import AutoDebit_icon from "../../../assets/Renewals/AutoDebitIcon.png";
import {
  moderateScale,
  scale,
  verticalScale,
} from "../../../res/scaling-utils";
import { AgentCodeState } from "../../../../apollo/GlobalState";
import Toast from "react-native-toast-message";
import { getDownloadPolicyKit } from "../../Customers/CustomersAPI";
import {
  getSearchDocument,
  getSharePolicyKit,
} from "../../Customers/CustomersAPI";
import DownloadPolicyBottomsheet from "../../../components/Customers/DownloadPolicyBottomsheet";
import { searchDocument } from "../../../components/Renewal/apis";
import OverlayLoadingComponent from "../../../components/OverlayLoadingComponent";
import { from } from "@apollo/client";

const RenewalPaymentCompleted = () => {
  const navigation = useNavigation();
  const [isFeedbackModalVisible, setIsFeedbackModalVisible] = useState(false);
  const [skipRating, setSkipRating] = useState(false);
  const [showTryAgain, setShowTryAgain] = useState(true);
  const [documents, setDocuments] = useState([]);
  const [documentResponse, setSearchRecponse] = useState();
  const [policyKitModal, setPolicyKitModal] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const route = useRoute();

  const policyDetailsRenewal = route.params;
  console.log(
    "paymentCompleted   ",
    policyDetailsRenewal?.policyDetailsRenewal
  );

  const handleNavigation = () => {
    // navigation.goBack();
    navigation.navigate("Renewal");
    // if (skipRating) {
    //   navigation.navigate("BottomTabs");
    // } else {
    //   navigation.goBack();
    // }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsFeedbackModalVisible(true);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  const openAppStore = () => {
    const appStoreUrl = "https://apps.apple.com/"; // Replace with your App Store link
    Linking.openURL(appStoreUrl).catch((err) =>
      console.error("Failed to open App Store link:", err)
    );
  };

  const openPlayStore = () => {
    const playStoreUrl = "https://play.google.com/store/apps"; // Replace with your Play Store link
    Linking.openURL(playStoreUrl).catch((err) =>
      console.error("Failed to open Play Store link:", err)
    );
  };

  const fetchSearchDocument = async () => {
    console.log("policyNo90   ", policyDetailsRenewal.policyDetailsRenewal);
    const payload = {
      referenceId: AgentCodeState(),
      searchRequest: [
        {
          categoryID: "",
          description: "",
          dataClassParam: [
            { docSearchParamId: "2", value: policyDetailsRenewal.policyNumber },
            { docSearchParamId: "15", value: "PS_04" },
          ],
        },
      ],
      agentCode: AgentCodeState(),
      eventName: "Search policy kit request from customers",
      sourceSystemName: "",
      searchOperator: "AND",
    };
    try {
      console.log("req108   ", payload.searchRequest[0]);
      const response = await getSearchDocument(payload);
      console.log("SearchDoc106    ", response);
      if (response) {
        const searchResponse = response;

        console.log("SearchDoc109    ", searchResponse.message);
        //console.log("SearchDoc111    ",searchResponse.searchResponse[0]?.error);
        if (searchResponse.message !== "Success") {
          Toast.show({
            position: "bottom",
            type: "error",
            text1: "No documents are available to download.",
            visibilityTime: 3000,
            bottomOffset: 120,
            swipeable: false,
          });

          setDocuments([]);
          return [];
        }

        setDocuments(searchResponse);
        return searchResponse;
      }
    } catch (error) {
      console.error("Error fetching SearchDocument", error);

      Toast.show({
        position: "bottom",
        type: "error",
        text1: "Error while searching the document.",
        visibilityTime: 3000,
        bottomOffset: 120,
        swipeable: false,
      });

      return [];
    }
  };

  const handleDownloadPolicyKit = async () => {
    const fetchedDocuments = await fetchSearchDocument();
    console.log("SearchDoc147    ", fetchedDocuments.data?.searchResponse[0]);
    setSearchRecponse(fetchedDocuments.data?.searchResponse[0]);
    if (fetchedDocuments.message === "Success") {
      console.log("SearchDoc149   ", fetchedDocuments);
      setDocuments(fetchedDocuments);
      setPolicyKitModal(true);
      const downloadData = await downloadPolicyKit();
      console.log("downloadData157   ", downloadData);
    } else {
      // Toast.show({
      //   position: "bottom",
      //   type: "error",
      //   text1: "No documents available here to download.",
      //   visibilityTime: 3000,
      //   bottomOffset: 120,
      //   swipeable: false,
      // });
    }
  };

  const downloadPolicyKit = async () => {
    console.log("downloadPolicy170   ", documentResponse.data);
    const downloadPolicyKitRequestBody = {
      agentCode: AgentCodeState(),
      referenceId: AgentCodeState(),
      eventName: "Download policy kit request from customers",
      proposalNumber:
        policyDetailsRenewal.policyDetailsRenewal.fullQuoteResponse
          .proposalNumber,
      downloadRequest: [
        {
          omniDocImageIndex: documentResponse.omniDocImageIndex,
          fileName: documentResponse.fileName,
        },
      ],
      sourceSystemName: "",
      identifier: "",
    };

    try {
      setIsLoading(true);
      console.log("187    ", downloadPolicyKitRequestBody);
      const response = await getDownloadPolicyKit(downloadPolicyKitRequestBody);

      //console.log("193    ",response?.data);

      if (response?.data?.downloadResponse?.length > 0) {
        const file = response.data.downloadResponse[0];
        console.log("197    ", response?.data?.downloadResponse[0].fileName);
        if (file.byteArray && file.fileName) {
          const base64Data = file.byteArray;
          const filePath = `${FileSystem.documentDirectory}${file.fileName}`;

          await FileSystem.writeAsStringAsync(filePath, base64Data, {
            encoding: FileSystem.EncodingType.Base64,
          });

          Toast.show({
            position: "bottom",
            type: "success",
            text1: "Download Successful!",
            text2: "Check your files or share the document.",
            visibilityTime: 3000,
            bottomOffset: 120,
            swipeable: false,
          });

          setIsLoading(false);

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
                    text1: "File saved successfully!",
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
            } else {
              console.warn("Permission denied. Sharing file instead.");
              await Sharing.shareAsync(filePath);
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
      console.error("Download Policy Kit Error:", error);

      Toast.show({
        position: "bottom",
        type: "error",
        text1: "Error while downloading Policy Kit.",
        text2: "Please try again later.",
        visibilityTime: 3000,
        bottomOffset: 120,
        swipeable: false,
      });
    } finally {
      setIsLoading(false);
    }
  };

  const ConfirmPolicyComponent = () => (
    <View style={styles.proposalMainView}>
      <Text style={styles.ProposalDetailsTxt}>
        {formData.formSections[1].sectionTitle}
      </Text>
      <View style={styles.proposalDetailsView}>
        <View style={styles.row}>
          <View style={styles.box}>
            <Text style={styles.boxHeading} numberOfLines={2}>
              {formData.formSections[1].formControls[0].label}
            </Text>
            <Text style={styles.boxSubHeading} numberOfLines={2}>
              {/* {policyDetailsRenewal.policyNumber} */}
              {policyDetailsRenewal?.policyDetailsRenewal?.fullQuoteResponse
                .policyNumber !== ""
                ? policyDetailsRenewal?.policyDetailsRenewal?.fullQuoteResponse
                    .policyNumber
                : policyDetailsRenewal.policyNumber}
            </Text>
          </View>
          <View style={styles.box}>
            <Text style={styles.boxHeading} numberOfLines={2}>
              {formData.formSections[1].formControls[1].label}
            </Text>
            <Text style={styles.boxSubHeading} numberOfLines={2}>
              {policyDetailsRenewal.policyDetailsRenewal?.productName}
            </Text>
          </View>
        </View>
        <View style={styles.row}>
          <View style={styles.box}>
            <Text style={styles.boxHeading} numberOfLines={2}>
              {formData.formSections[1].formControls[2].label}
            </Text>
            <Text style={styles.boxSubHeading} numberOfLines={2}>
              ₹ {policyDetailsRenewal?.policyDetailsRenewal?.premiumPaid}
            </Text>
          </View>
          <View style={styles.box}>
            <Text style={styles.boxHeading} numberOfLines={2}>
              {formData.formSections[1].formControls[3].label}
            </Text>
            <Text style={styles.boxSubHeading} numberOfLines={2}>
              {policyDetailsRenewal.policyDetailsRenewal?.policyStartDate}
            </Text>
          </View>
        </View>
        <View style={styles.row}>
          <View style={styles.box}>
            <Text style={styles.boxHeading} numberOfLines={2}>
              {formData.formSections[1].formControls[4].label}
            </Text>
            <Text style={styles.boxSubHeading} numberOfLines={2}>
              {policyDetailsRenewal.policyDetailsRenewal?.policyEndDate}
            </Text>
          </View>
          <View style={styles.box}>
            <Text style={styles.boxHeading} numberOfLines={2}>
              {formData.formSections[1].formControls[5].label}
            </Text>
            <Text style={styles.boxSubHeading} numberOfLines={2}>
              {policyDetailsRenewal.policyDetailsRenewal?.receiptID}
            </Text>
          </View>
        </View>
        <View style={styles.row}>
          <View style={styles.box}>
            <Text style={styles.boxHeading} numberOfLines={2}>
              {formData.formSections[1].formControls[6].label}
            </Text>
            <Text style={styles.boxSubHeading} numberOfLines={2}>
              {policyDetailsRenewal.policyDetailsRenewal?.status}
            </Text>
          </View>
          <View style={styles.box}>
            <Text style={styles.boxHeading} numberOfLines={2}>
              {formData.formSections[1].formControls[7].label}
            </Text>
            <Text style={styles.boxSubHeading} numberOfLines={2}>
              {policyDetailsRenewal.policyDetailsRenewal?.proposalNumber}
            </Text>
          </View>
        </View>
      </View>

      <View style={styles.container}>
        <View style={styles.DownloadInsuranceView}>
          <Text style={styles.DownloadInsuranceTxt}>
            {formData.formSections[1].formControls[8].label}
          </Text>
        </View>
        <View style={styles.DownloadView}>
          <Pressable
            style={styles.downloadButton}
            onPress={handleDownloadPolicyKit}
          >
            <Text style={styles.buttonText}>Download Kit</Text>
            <Image source={download} style={styles.buttonImage} />
          </Pressable>
        </View>
      </View>
    </View>
  );

  const SuccessConfirmPolicyComponent = () => (
    <View>
      {!showTryAgain ? (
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
            Congratulations! Policy Created Successfully
          </Text>
          <Text style={styles.SubHeading}>
            Thank You for choosing Aditya Birla Health Insurance as your
            insurance destination
          </Text>
          {/* <View style={styles.box}>
            <TouchableOpacity
              style={styles.abhaBtnContainer}
              onPress={handleNavigation}
            >
              <Text style={styles.abhaIdButtonTxt}>BACK TO RENEWAL LIST</Text>
            </TouchableOpacity>
          </View> */}
        </View>
      )}
    </View>
  );

  const ABHAIDComponent = () => (
    <LinearGradient
      colors={["rgba(250, 250, 250, 1)", "rgba(255, 245, 250, 0.93)"]}
      start={{ x: 0, y: 1 }}
      end={{ x: 1, y: 0 }}
      style={styles.gradientContainer}
    >
      <View style={styles.abhaIDMainView}>
        <View style={styles.createAbhaIdSubView}>
          <Text style={styles.abhiText}>
            {formData.formSections[4].formControls[0].label}
          </Text>
          <Text style={styles.createAbhaIdTxt}>
            {formData.formSections[4].formControls[1].label}
          </Text>
          <Text style={styles.subHeadingSimple}>
            {formData.formSections[4].formControls[2].label}
          </Text>

          <View>
            <Image source={idCard} style={styles.abhaIdImageView} />
          </View>
          <Text style={styles.subHeading2}>
            {formData.formSections[4].formControls[4].label}
          </Text>
          <View style={styles.createAbhaIDBtnView}>
            <TouchableOpacity
              style={styles.abhaBtnContainer}
              onPress={() => console.log("Create ABHA ID Pressed")}
            >
              <Text style={styles.abhaIdButtonTxt}>
                {policyConstants.Create_ABHA_ID_Btn}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </LinearGradient>
  );

  const DownloadAppComponent = () => (
    <View style={styles.DownloadAppMainView}>
      <View style={{ position: "relative", width: "100%" }}>
        <Image source={Download_App} style={styles.Mobile_Banner_Image} />

        <View style={styles.ButtonsOverlayContainer}>
          <TouchableOpacity style={styles.StoreButton} onPress={openPlayStore}>
            <Image source={Play_Store_Icon} style={styles.StoreIcon} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.StoreButton} onPress={openAppStore}>
            <Image source={App_Store_Icon} style={styles.StoreIcon} />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );

  const SetupAutoDebitande = () => (
    <View style={styles.proposalMainView}>
      <Text style={styles.ProposalDetailsTxt}>
        {formData.formSections[3].formControls[0].label}
      </Text>

      <View style={{ marginTop: verticalScale(-20) }}>
        <Image
          source={AutoDebit_icon}
          style={{ resizeMode: "contain", width: "100%" }}
        />
      </View>

      <View style={styles.updateAutodebitBtnView}>
        <TouchableOpacity
          style={styles.abhaBtnContainer}
          onPress={() => console.log("Update to uto-ebit")}
        >
          <Text style={styles.abhaIdButtonTxt}>
            {formData.formSections[3].formControls[4].label}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  const handleNextTab = () => {
    // navigation.goBack();
    navigation.navigate("Renewal");
  };

  const SuccessConfirmSaveFail = () => (
    <View>
      {!showTryAgain ? (
        <View style={styles.FailedView}>
          <Image source={Icon_failed_red_cross} style={styles.Policy_Failed} />
          <Text style={styles.MainHeading}>
            Payment completed successfully; policy issuance pending
          </Text>
          <Text style={styles.SubHeading}>
            Thank You for choosing Aditya Birla Health Insurance as your
            insurance destination
          </Text>
        </View>
      ) : (
        <View style={styles.policyPendingWrapper}>
          <Image
            source={Icon_success_green_tick}
            style={styles.Policy_Success}
          />
          <Text style={styles.MainHeading}>
            Payment completed successfully; policy issuance pending
          </Text>
          <Text style={styles.SubHeading}>
            Thank You for choosing Aditya Birla Health Insurance as your
            insurance destination
          </Text>

          <View style={styles.box}>
            <TouchableOpacity
              style={styles.abhaBtnContainer}
              onPress={handleNextTab}
            >
              <Text style={styles.abhaIdButtonTxt}>BACK TO RENEWAL LIST</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
    </View>
  );

  console.log(
    "policyDetailsRenewal?.policyDetailsRenewal?.errorMessage------000-00->>",
    policyDetailsRenewal?.policyDetailsRenewal
  );
  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <OverlayLoadingComponent isVisible={isLoading} />

      <View style={{ backgroundColor: "#F1F3F6", flex: 1 }}>
        <SafeAreaView style={styles.safeAreaView}>
          <Header title={"Summary"} onPress={handleNavigation} />
          <StatusBar style="dark" />
          <ScrollView
            contentContainerStyle={styles.scrollViewContent}
            showsVerticalScrollIndicator={false}
          >
            {/* {policyDetailsRenewal?.policyDetailsRenewal?.isFullQuoteSuccess && (
              <View style={styles.proposalMainView}>
                <ConfirmPolicyComponent />
              </View>
            )} */}
            {policyDetailsRenewal?.policyDetailsRenewal?.isFullQuoteSuccess && (
              <View>
                {/* <SuccessConfirmPolicyComponent /> */}
                <SuccessConfirmPolicyComponent />
                <ConfirmPolicyComponent />
                <SetupAutoDebitande />
                <ABHAIDComponent />
              </View>
            )}
            {!policyDetailsRenewal?.policyDetailsRenewal
              ?.isFullQuoteSuccess && (
              <View style={styles.proposalMainView}>
                <SuccessConfirmSaveFail />
              </View>
            )}
            {/* {policyDetailsRenewal?.policyDetailsRenewal?.errorMessage ===
              "savepropposal failed " && (
              <View style={styles.proposalMainView}>
                <SuccessConfirmSaveFail />
              </View>
            )} */}
          </ScrollView>
        </SafeAreaView>
      </View>
      {/* Feedback Modal */}
      {setIsFeedbackModalVisible && (
        <FeedbackModalView
          openModal={isFeedbackModalVisible}
          setOpenModal={setIsFeedbackModalVisible}
          isGoBackButton={false}
          applyCustomStyling={true}
          onSubmit={() => navigation.navigate("BottomTabs")}
          onSkip={() => {
            setSkipRating(true);
          }}
        />
      )}
    </KeyboardAvoidingView>
  );
};

export default RenewalPaymentCompleted;
