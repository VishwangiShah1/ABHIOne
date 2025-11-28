import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  ScrollView,
} from "react-native";
import React, { useEffect, useState } from "react";
import HeaderWithouIcon from "../../components/Header/HeaderWithouIcon";
import { SafeAreaView } from "react-native-safe-area-context";
import { styles } from "./style";
import ACTIVONE_ICON from "../../assets/PlanDetail/ActiveOne_icon.svg";
import KeyFeatures from "../../components/Products/KeyFeatures";
import { TouchableOpacity } from "react-native";
import { useNavigation, useRoute } from "@react-navigation/native";
import { fetchProductsDetails } from "../ProductList/ProductAPI";
import GenericButton from "../../components/ButtonsUIs/GenericButton";
import Header from "../../components/Header/Header";
import { fetchProposalNum } from "../../utils/apis/global/globalAPI";
import { useReactiveVar } from "@apollo/client";
import { AgentCodeDataVar } from "../../../apollo/GlobalState";
import { gaCustomEvent } from "../../utils/commonFunctions";
import { gaEventClickName, gaEventName } from "../../utils/stringConstants";

export default function ProductsDetails() {
  const [selectedButton, setSelectedButton] = useState("addOns");
  const [productData, setProductData] = useState(null);
  const [loading, setLoading] = useState(true);
  const route = useRoute();
  const navigation = useNavigation();
  const partnerId = route?.params?.partnerId;
  const productId = route?.params?.productId;
  const formId = route?.params?.formId;
  const proposalNumber = route?.params?.proposalNumber;
  const isLead = route?.params?.isLead || false;
  const currentFormSequence = parseInt(route?.params?.currentFormSequence);
  const leadId = route?.params?.leadId; //   console.log("here is the Productid---> ", productId);

  const agentData = useReactiveVar(AgentCodeDataVar);
  const isBuyDisabled = agentData?.disableBuyJourney;

  useEffect(() => {
    const getProductData = async () => {
      try {
        const data = await fetchProductsDetails(productId);
        setProductData(data);
      } catch (error) {
        console.error("Error in fetching product details:", error.message);
      } finally {
        setLoading(false);
      }
    };

    getProductData();
  }, [productId]);

  // const handleBuyNow = () => {
  //   // console.log("sending to proposal journer", productId);
  //   navigation.navigate("ProposalJourney", { productId });
  // };

  const handleBuyNow = async () => {
    gaCustomEvent(gaEventName.ProductsDetailsBuyNowClick, {
      button_type: gaEventClickName.Button,
      partner_id: partnerId,
      product_id: productId,
    });
    try {
      const proposalNumber = await fetchProposalNum();
      navigation.navigate("ProposalJourney", {
        productId: productId,
        formId: formId,
        proposalNumber: proposalNumber,
        isLead: isLead,
        currentFormSequence: currentFormSequence,
        leadId: leadId,
      });
      console.log("proposalnumber---==<> ", proposalNumber);
    } catch (error) {
      console.log("Error fetching proposal number:", error.message);
    }
  };

  const handlePress = () => {
    navigation.goBack();
  };

  const handleButtonPress = (buttonId) => {
    setSelectedButton((prev) => (prev === buttonId ? null : buttonId));
  };

  // Show loading indicator while fetching data
  if (loading) {
    return (
      <SafeAreaView style={styles.safeAreaView}>
        <ActivityIndicator size="large" color="#C7222A" />
      </SafeAreaView>
    );
  }

  // Render content only when productData is available
  if (!productData) {
    return (
      <SafeAreaView style={styles.safeAreaView}>
        <Text style={{ textAlign: "center", marginTop: 20 }}>
          No data found
        </Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeAreaView}>
      <View style={styles.mainContainer}>
        {/* <HeaderWithouIcon title={"Product Details"} /> */}
        <Header title={"Product Details"} onPress={handlePress} />
      </View>
      <ScrollView>
        <View style={styles.outerContainer}>
          <View style={styles.headingContainer}>
            <ACTIVONE_ICON />
            <View>
              <Text style={styles.headingTitle}>{productData.productName}</Text>
              <Text style={styles.subheading}>
                Aditya Birla Health Insurance
              </Text>
            </View>
          </View>
          <Text style={styles.desc}>{productData.productDescription}</Text>
          <View style={{ gap: 8 }}>
            {productData?.keyFeatures &&
              JSON.parse(productData?.keyFeatures).map((item, index) => (
                <KeyFeatures
                  key={index}
                  keyFeatureDesc={item}
                  iconType={"goldenTick"}
                />
              ))}
          </View>
          <View style={{ gap: 20 }}>
            <View style={styles.btnContainer}>
              <TouchableOpacity
                style={[
                  styles.buybtn,
                  selectedButton === "addOns" && styles.selectedBuybtn,
                ]}
                onPress={() => handleButtonPress("addOns")}
              >
                <Text
                  style={[
                    styles.text,
                    selectedButton === "addOns" && styles.selectedText,
                  ]}
                >
                  Health Add-Ons
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[
                  styles.buybtn,
                  selectedButton === "optionalCovers" && styles.selectedBuybtn,
                ]}
                onPress={() => handleButtonPress("optionalCovers")}
              >
                <Text
                  style={[
                    styles.text,
                    selectedButton === "optionalCovers" && styles.selectedText,
                  ]}
                >
                  Optional Covers
                </Text>
              </TouchableOpacity>
            </View>
            <View style={{ gap: 8 }}>
              {selectedButton === "addOns" &&
                productData?.productFeatures
                  ?.filter(
                    (feature) => feature.categoryName === "Health Add On"
                  )
                  .map((item, index) => (
                    <KeyFeatures
                      key={index}
                      keyFeatureDesc={item.featureName}
                      iconType={"blueTick"}
                    />
                  ))}

              {selectedButton === "optionalCovers" &&
                productData?.productFeatures
                  ?.filter(
                    (feature) => feature.categoryName === "Optional Covers"
                  )
                  .map((item, index) => (
                    <KeyFeatures
                      key={index}
                      keyFeatureDesc={item.featureName}
                      iconType={"blueTick"}
                    />
                  ))}
            </View>
          </View>

          <GenericButton
            title={"Buy Now"}
            onPress={handleBuyNow}
            disabled={isBuyDisabled}
            disabledBackgroundColor="#767D93"
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
