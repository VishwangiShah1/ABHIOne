import React, { useEffect, useState } from "react";
import {
  View,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  StatusBar,
  Text,
  ScrollView,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Header from "../../../components/Header/Header";
import { styles } from "./style";
import { useNavigation, useRoute } from "@react-navigation/native";
import PlanList from "../ComparePlans/PlanList";
import ACTIVEHEALTH_ICON from "../../../assets/PlanDetail/ActiveHealth_Icon.svg";
import COMPARE_ICON from "../../../assets/LeadsCreation/COMPARE_ICON.svg";
import TIMER_ICON from "../../../assets/PlanDetail/Timer_icon.svg";
import BED_ICON from "../../../assets/PlanDetail/Bed_Icon.svg";
import BASECOVER_ICON from "../../../assets/PlanDetail/BaseCover_icon.svg";
import ADDITIONAL_ICON from "../../../assets/PlanDetail/AdditionalBenifit_Icon.svg";
import { TouchableOpacity } from "react-native";
import { scale, verticalScale } from "../../../res/scaling-utils";
import ExpandableContainer from "../ComparePlans/ExpandableContainer";
import { fetchProposalNum } from "../../../utils/apis/global/globalAPI";

export default function ComparePlansPage() {
  const navigation = useNavigation();
  const route = useRoute();
  const resetState = route?.params?.resetState;
  const compareData = route?.params?.compareData;
  const formId = route?.params?.formId;
  const isLead = route?.params?.isLead || false;
  const currentFormSequence = parseInt(route?.params?.currentFormSequence);
  const leadId = route?.params?.leadId;

  const [selectedProduct, setSelectedProduct] = useState(null);

  const handleNavigation = () => {
    navigation.goBack();
    resetState();
  };

  const extractFeaturesByProduct = (data) => {
    const result = [];

    data.forEach((item) => {
      const keyFeatures = Array.isArray(item.keyFeatures)
        ? item.keyFeatures
        : JSON.parse(item.keyFeatures || "[]");
      const optionalCovers = [];
      const healthAddOns = [];

      if (item.productFeatures) {
        item.productFeatures.forEach((feature) => {
          if (feature.categoryName === "Optional Covers") {
            optionalCovers.push(feature.featureName);
          } else if (feature.categoryName === "Health Add On") {
            healthAddOns.push(feature.featureName);
          }
        });
      }

      result.push({
        productId: item.productId,
        keyFeatures: keyFeatures,
        optionalCovers: optionalCovers,
        healthAddOns: healthAddOns,
      });
    });

    return result;
  };

  const extractedData = extractFeaturesByProduct(compareData);

  const handleSelectProduct = (productId) => {
    const product = compareData.find((item) => item.productId === productId);
    setSelectedProduct(product);
  };

  const handleBuyNavigation = async (partnerId, productId) => {
    try {
      const proposalNumber = await fetchProposalNum();
      navigation.navigate("ProposalJourney", {
        productId: productId,
        formId: isLead ? formId : "1",
        proposalNumber: proposalNumber,
        isLead: isLead,
        currentFormSequence: isLead ? currentFormSequence : 0,
        leadId: isLead ? leadId : "",
      });
      // console.log("proposalnumber---==<> ", proposalNumber);
    } catch (error) {
      console.log("Error fetching proposal number:", error.message);
    }
  };
  const [expandedIndex, setExpandedIndex] = useState(null);

  const handleToggleExpand = (index) => {
    setExpandedIndex((prevIndex) => (prevIndex === index ? null : index));
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <View style={{ flex: 1 }}>
        <SafeAreaView style={styles.safeAreaView}>
          <Header title={"Compare Plans"} onPress={handleNavigation} />
          <View>
            <FlatList
              data={compareData}
              horizontal
              keyExtractor={(item) => item.productId}
              contentContainerStyle={{ gap: scale(3) }}
              renderItem={({ item }) => (
                <TouchableOpacity
                  onPress={() => handleSelectProduct(item.productId)}
                >
                  <PlanList
                    title={item.productName}
                    cover={item.cover}
                    rupees={item.rupees}
                    premium={item?.tenure3Premium}
                    rupeesPerYear={item.rupeesPerYear}
                    handleNavigation={() =>
                      handleBuyNavigation(item.partnerId, item.productId)
                    }
                  />
                </TouchableOpacity>
              )}
            />
          </View>

          <View style={{ flex: 1, gap: 16 }}>
            <View style={styles.subHeader}>
              <Text style={styles.subHeaderTextLeft}>{"Plan Differences"}</Text>
              {/* <TouchableOpacity style={styles.comparePlansBtn}>
                <COMPARE_ICON height={verticalScale(24)} width={scale(24)} />
                <Text style={styles.subHeaderTextRight}>{"Compare plans"}</Text>
              </TouchableOpacity> */}
            </View>

            <ScrollView>
              {/* Key Features Expandable Container */}
              <ExpandableContainer
                title="Key Features"
                expandedIndex={expandedIndex}
                onToggleExpand={() => handleToggleExpand("keyFeatures")}
                data={extractedData}
                section="keyFeatures"
              />

              {/* Optional Covers Expandable Container */}
              <ExpandableContainer
                title="Optional Covers"
                expandedIndex={expandedIndex}
                onToggleExpand={() => handleToggleExpand("optionalCovers")}
                data={extractedData}
                section="optionalCovers"
              />

              {/* Health Add Ons Expandable Container */}
              <ExpandableContainer
                title="Health Add-Ons"
                expandedIndex={expandedIndex}
                onToggleExpand={() => handleToggleExpand("healthAddOns")}
                data={extractedData}
                section="healthAddOns"
              />
            </ScrollView>

            {/* <ScrollView contentContainerStyle={{ gap: 16 }}>
              {Array.isArray(extractedData) && extractedData.length > 0 ? (
                extractedData.map((item, index) => (
                  <>
                    <ExpandableContainer
                      key={`features-${item.productId}`}
                      title="Key Features & Optional Covers & Health Add Ons"
                      isExpanded={expandedIndex === index}
                      onToggleExpand={() => handleToggleExpand(index)}
                      productData={extractedData} // Pass all product data here
                    />
                  </>
                ))
              ) : (
                <Text>No data available</Text> // Fallback if data is not available
              )}
            </ScrollView> */}
          </View>
        </SafeAreaView>
      </View>
    </KeyboardAvoidingView>
  );
}
