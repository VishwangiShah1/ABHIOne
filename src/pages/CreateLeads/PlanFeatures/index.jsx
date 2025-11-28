import React, { useState, useRef, useEffect } from "react";
import {
  View,
  KeyboardAvoidingView,
  Platform,
  FlatList,
  Text,
  ScrollView,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import HeaderWithIcon from "../../../components/Header/HeaderWithIcon";
import GenericButton from "../../../components/ButtonsUIs/GenericButton";
import OverViewPage from "../../../components/Plan Details/OverViewPage";
import TopScrollButton from "../../../components/Plan Details/TopScrollButton";
import { styles } from "./style";
import { verticalScale } from "../../../res/scaling-utils";
import CashlessHospitalPage from "../../../components/Plan Details/CashlessHospitalPage";
import ActivHealthPage from "../../../components/Plan Details/ActivHealthPage";
import ClaimsPage from "../../../components/Plan Details/ClaimsPage";
import FAQs from "../../../components/Plan Details/FAQs";
import { fetchProposalNum } from "../../../utils/apis/global/globalAPI";

export default function PlanFeatures({ route }) {
  const { selectedCategory, productInfo } = route.params;
  const navigation = useNavigation();

  const [currentCategory, setCurrentCategory] = useState(selectedCategory);
  const flatListRef = useRef(null);

  const infoCategories = [
    "Overview",
    "Cashless Hospitals",
    "FAQs",
    "Claims",
    "Active Health",
  ];

  const handleNavigation = () => {
    navigation.goBack();
  };

  const renderContent = () => {
    switch (currentCategory) {
      case "Overview":
        return <OverViewPage />;
      case "Cashless Hospitals":
        return <CashlessHospitalPage />;
      case "FAQs":
        return <FAQs />;
      case "Claims":
        return <ClaimsPage />;
      case "Active Health":
        return <ActivHealthPage />;
      default:
        return null;
    }
  };

  useEffect(() => {
    const index = infoCategories.indexOf(selectedCategory);
    if (index >= 0 && flatListRef.current) {
      flatListRef.current.scrollToIndex({ index, animated: true });
    }
  }, [selectedCategory]);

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
      console.log("proposalnumber---==<> ", proposalNumber);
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

          <View
            style={{
              marginBottom: verticalScale(20),
            }}
          >
            <FlatList
              ref={flatListRef}
              data={infoCategories}
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ gap: 8, paddingVertical: 5 }}
              keyExtractor={(item, index) => index.toString()}
              renderItem={({ item }) => (
                <TopScrollButton
                  title={item}
                  isSelected={item === currentCategory}
                  onPress={() => setCurrentCategory(item)}
                />
              )}
              getItemLayout={(data, index) => ({
                length: 100,
                offset: 100 * index,
                index,
              })}
            />
          </View>
          {/* Content Section */}
          <View style={{ flex: 1 }}>
            <ScrollView
              showsVerticalScrollIndicator={true}
              contentContainerStyle={{ flexGrow: 1 }}
            >
              {renderContent()}
            </ScrollView>
          </View>
          {/* Bottom Button */}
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
}
