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
import { StatusBar } from "expo-status-bar";
import { SafeAreaView } from "react-native-safe-area-context";
import { Platform } from "react-native";
import { useNavigation } from "@react-navigation/native";
import Header from "../../../components/Header/Header";
import { styles } from "./style";
import { policyConstants } from "../../../utils/stringConstants";
import download from "../../../assets/download.png";
import { LinearGradient } from "expo-linear-gradient";
import idCard from "../../../assets/Id_Card.png";
import Download_App from "../../../assets/Download_App.png";
import FeedbackModalView from "../../../pages/PolicyConfirmationFlow/FeedbackModalView/index";
import App_Store_Icon from "../../../assets/apple_icon.png";
import Play_Store_Icon from "../../../assets/playstore_icon.png";

const PolicySummaryPage = () => {
  const navigation = useNavigation();
  const [isFeedbackModalVisible, setIsFeedbackModalVisible] = useState(false);
  const [skipRating, setSkipRating] = useState(false);
  const handleNavigation = () => {
    if (skipRating) {
      navigation.navigate("BottomTabs");
    } else {
      navigation.goBack();
    }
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

  const ConfirmPolicyComponent = () => (
    <View style={styles.proposalMainView}>
      <Text style={styles.ProposalDetailsTxt}>
        {policyConstants.Proposal_Details_Txt}
      </Text>
      <View style={styles.proposalDetailsView}>
        <View style={styles.row}>
          <View style={styles.box}>
            <Text style={styles.boxHeading} numberOfLines={2}>
              {policyConstants.Proposal_Number}
            </Text>
            <Text style={styles.boxSubHeading} numberOfLines={2}>
              AY53390
            </Text>
          </View>
          <View style={styles.box}>
            <Text style={styles.boxHeading} numberOfLines={2}>
              {policyConstants.Product_Name}
            </Text>
            <Text style={styles.boxSubHeading} numberOfLines={2}>
              Ayushya Plus
            </Text>
          </View>
        </View>
        <View style={styles.row}>
          <View style={styles.box}>
            <Text style={styles.boxHeading} numberOfLines={2}>
              {policyConstants.Premium_Paid}
            </Text>
            <Text style={styles.boxSubHeading} numberOfLines={2}>
              ₹ 7,999
            </Text>
          </View>
          <View style={styles.box}>
            <Text style={styles.boxHeading} numberOfLines={2}>
              {policyConstants.Policy_Start_Date}
            </Text>
            <Text style={styles.boxSubHeading} numberOfLines={2}>
              16 Dec, 2023
            </Text>
          </View>
        </View>
        <View style={styles.row}>
          <View style={styles.box}>
            <Text style={styles.boxHeading} numberOfLines={2}>
              {policyConstants.Reciept_ID}
            </Text>
            <Text style={styles.boxSubHeading} numberOfLines={2}>
              R70153043
            </Text>
          </View>
        </View>
      </View>

      <View style={styles.container}>
        <View style={styles.DownloadInsuranceView}>
          <Text style={styles.DownloadInsuranceTxt}>
            {policyConstants.Download_Insurance_Txt}
          </Text>
        </View>
        <View style={styles.DownloadView}>
          <Pressable
            style={styles.downloadButton}
            onPress={() => setIsFeedbackModalVisible(true)}
          >
            <Text style={styles.buttonText}>Download Kit</Text>
            <Image source={download} style={styles.buttonImage} />
          </Pressable>
        </View>
      </View>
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
          <Text style={styles.abhiText}>{policyConstants.ABHI_se_ABHA}</Text>
          <Text style={styles.createAbhaIdTxt}>
            {policyConstants.Create_ABHA_ID}
          </Text>
          <Text style={styles.subHeadingSimple}>
            {policyConstants.Sub_Heading_Simple}
          </Text>
          <Text style={styles.subHeading2}>
            {policyConstants.Sub_Heading_2}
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
          <View>
            <Image source={idCard} style={styles.abhaIdImageView} />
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

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <View style={{ backgroundColor: "#F1F3F6", flex: 1 }}>
        <SafeAreaView style={styles.safeAreaView}>
          <Header title={"Summary"} onPress={handleNavigation} />
          <StatusBar style="dark" />
          <ScrollView contentContainerStyle={styles.scrollViewContent}>
            <ConfirmPolicyComponent />
            <ABHAIDComponent />
            <DownloadAppComponent />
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

export default PolicySummaryPage;
