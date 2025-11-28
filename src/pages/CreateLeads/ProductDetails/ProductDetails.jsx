import React, { useState } from "react";
import {
  View,
  Text,
  KeyboardAvoidingView,
  ScrollView,
  Platform,
  StatusBar,
  Image,
  TouchableOpacity,
} from "react-native";
import { styles } from "./ProductDetails.style";
import Header from "../../../components/Header/Header";
import { useNavigation, useRoute } from "@react-navigation/native";
import { SafeAreaView } from "react-native-safe-area-context";
// import red_arrow from "../../../assets/ProductDetails/red_arrow.png";
import RIGHTARROW_ICON from "../../../assets/PlanDetail/RightArrow_Icon.svg";
import hand_heart from "../../../assets/ProductDetails/hand_heart.png";
import HAND_HEART_ICON from "../../../assets/PlanDetail/hand-heart_Icon.svg";
import STAR_ICON from "../../../assets/PlanDetail/star_Icon.svg";
import ACTIVEFIT_ICON from "../../../assets/PlanDetail/ActiveFit_Icon.svg";
import star from "../../../assets/ProductDetails/star.png";
import GenericButton from "../../../components/ButtonsUIs/GenericButton";
import Downloads from "../../../components/Plan Details/Downloads";
import HeaderWithIcon from "../../../components/Header/HeaderWithIcon";
import { fetchProposalNum } from "../../../utils/apis/global/globalAPI";
const ProductDetails = () => {
  const route = useRoute();
  const { productInfo } = route.params;
  const infoCategories = [
    "Overview",
    "Cashless Hospitals",
    "FAQs",
    "Claims",
    "Active Health",
  ];
  const benefits = [
    {
      title: "Early bird discount",
      description:
        "Get up to 10% additional early bird discount on premium if you are 35 or below",
    },
    {
      title: "Hospital cost coverage",
      description:
        "Covers Pre and Post Hospitalisation expenses 90 days of pre and 180 days of post",
    },
    {
      title: "Binge refill",
      description:
        "Cover up to 100% Sum Insured unlimited times for any illness/injury",
    },
    {
      title: "HealthReturns™",
      description:
        "Get up to 100% of your premium back on staying active for 275 days in a year",
    },
  ];
  const navigation = useNavigation();
  const handleNavigation = () => {
    navigation.goBack();
  };

  const handleBuyNavigation = async () => {
    try {
      console.log("Handeling proposal navigation to buy");
      const proposalNumber = await fetchProposalNum();
      navigation.navigate("ProposalJourney", {
        productId: productInfo?.productId,
        formId: 1,
        proposalNumber: proposalNumber,
        isLead: false,
        currentFormSequence: 0,
        leadId: "",
      });

      console.log("Proposal number logged successfully:", proposalNumber);
    } catch (error) {
      console.log("Error fetching proposal number:", error.message);
    }
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <View style={{ flex: 1 }}>
        <SafeAreaView style={styles.safeAreaView}>
          <HeaderWithIcon
            title={`${productInfo.productName}`}
            onPress={handleNavigation}
          />
          <StatusBar style="dark" />
          <ScrollView showsVerticalScrollIndicator={false}>
            <View style={styles.mainContainer}>
              <View style={{ gap: 16 }}>
                <View style={styles.headingContainer}>
                  <Text style={styles.premiumTitle}>Premium</Text>
                  <View style={styles.premiumPriceContainer}>
                    <Text style={styles.premiumText}>₹6,863*</Text>
                    <Text style={styles.premiumTenureText}> /year</Text>
                  </View>
                </View>
                <View style={styles.divider} />
              </View>
              <View style={styles.tabsGridContainer}>
                {infoCategories.map((item) => (
                  <>
                    <TouchableOpacity
                      style={styles.tabCard}
                      key={item}
                      onPress={() =>
                        navigation.navigate("PlanFeatures", {
                          selectedCategory: item,
                          productInfo: productInfo,
                        })
                      }
                    >
                      <Text style={styles.cardText}>{item}</Text>

                      <RIGHTARROW_ICON />
                    </TouchableOpacity>
                  </>
                ))}
              </View>
              <View style={styles.benefitsContainer}>
                <View style={styles.benefitsHeader}>
                  {/* <Image
                    source={hand_heart}
                    style={styles.benefitsHeaderIcon}
                  /> */}

                  <HAND_HEART_ICON />

                  <Text style={styles.benefitsHeaderText}>Top Benefits</Text>
                </View>
                {benefits.map((item) => (
                  <>
                    <View style={styles.benefits}>
                      <View style={styles.benefitsPointsHeaderContainer}>
                        {/* <Image
                          source={star}
                          style={styles.benefitsPointsHeaderIcon}
                        /> */}

                        <STAR_ICON />

                        <Text style={styles.benefitsPointsHeaderText}>
                          {item.title}
                        </Text>
                      </View>
                      <Text style={styles.benefitsPointsDescription}>
                        {item.description}
                      </Text>
                    </View>
                  </>
                ))}
              </View>
              <View style={{ gap: 16 }}>
                <Text style={styles.downloadTitle}>Download Plan Details</Text>
                <View style={{ gap: 8 }}>
                  <Downloads title={"Product Brochure"} />
                  <Downloads title={"Policy Wording"} />
                </View>
              </View>
            </View>
          </ScrollView>
          <View style={{ paddingTop: 23, paddingBottom: 24 }}>
            <GenericButton
              title={"Continue with this plan"}
              onPress={handleBuyNavigation}
            />
          </View>
        </SafeAreaView>
      </View>
    </KeyboardAvoidingView>
  );
};

export default ProductDetails;
