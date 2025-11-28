import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  KeyboardAvoidingView,
  ScrollView,
  StatusBar,
  View,
  RefreshControl,
  Text,
  Platform,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useFocusEffect, useNavigation } from "@react-navigation/native";
import * as FileSystem from "expo-file-system";
import { shareAsync } from "expo-sharing";
import Toast from "react-native-toast-message";

//Styles
import { styles } from "./style";

import {
  moderateScale,
  scale,
  verticalScale,
} from "../../../res/scaling-utils";
import Header from "../../../components/Header/Header";
import FormProgressHeader from "../../../components/LeadsForm/FormProgressHeader";

//Icons
import COMPARE_ICON from "../../../assets/LeadsCreation/COMPARE_ICON.svg";
import CART_ICON from "../../../assets/LeadsCreation/CART_ICON.svg";
import EditableCard from "../../../components/CreateLeads/Quote/EditableCard";
import Loader from "../../../components/Loader";
import GenericButton from "../../../components/ButtonsUIs/GenericButton";
import ComparePlansBottomSheet from "../../CreateLeads/ComparePlans/BottomSheet";
import CartBottomSheet from "../../CreateLeads/CartBottomSheet/CartBottomSheet";
import EditPreferences from "../../CreateLeads/EditableBottomSheet";
import {
  AgentCodeState,
  filteredCartItemsVar,
  quotesFormDataVar,
} from "../../../../apollo/GlobalState";
import { useReactiveVar } from "@apollo/client";
import {
  deleteAgentCartItems,
  downloadQuote,
  fetchTopSellingProductQuotes,
  getAgentCartDetails,
  insertOrUpdateAgentCartDetails,
} from "../apis";
import { generateSummary } from "../utils";
import QuoteProductCard from "../QuoteProductCard";
import OverlayLoadingComponent from "../../../components/OverlayLoadingComponent";
import { cloneDeep } from "lodash";
import ErrorScreen from "../../../components/Errors";

export default function QuoteProducts({ route }) {
  const {
    handlePolicyTypeChange,
    handleMemberDetailsChange,
    handleSumInsuredChange,
    setIsChronic,
    setIsProductPorting,
    pincodeData,
    sumInsured,
    members,
    setMembers,
  } = route.params;

  const navigation = useNavigation();
  const formData = useReactiveVar(quotesFormDataVar);
  const [isLoading, setIsLoading] = useState(false);
  const [source, setSource] = useState("GetQuotes");

  //For Modals Toggel
  const [isCompareModalOpen, setIsCompareModalOpen] = useState(false);
  const [openCart, setOpenCart] = useState(false);
  const [openPreferences, setOpenPreferences] = useState(false);
  const [isOverlayLoading, setIsOverlayLoading] = useState(false);

  //Mention states here :
  const [DATA, setDATA] = useState([]);
  const [refreshing, setRefreshing] = useState(false);
  const [formDataSummary, setFormDataSummary] = useState("");
  const [agentCartDetails, setAgentCartDetails] = useState([]);

  //Editable Card
  const [formSumInsured, setFormSumInsured] = useState(0);
  const [productPorting, setProductPorting] = useState(
    formData?.quoteData?.isPortability === "Yes" ? true : false
  );
  const [isChronicSelected, setIsChronicSelected] = useState(
    formData?.quoteData?.isChronicCare === "Y" ? true : false
  );
  const [selectedPolicyType, setSelectedPolicyType] = useState(
    formData?.quoteData?.memberPolicyType
  );
  const [memberDetails, setMemberDetails] = useState(
    formData?.quoteData?.insuredMemberDetails
  );
  const [isApplyClicked, setIsApplyClicked] = useState(false);
  const sumInsuredValues = [
    { label: "5L", value: 500000 },
    { label: "7L", value: 700000 },
    { label: "10L", value: 1000000 },
    { label: "15L", value: 1500000 },
    { label: "25L", value: 2500000 },
    { label: "50L", value: 5000000 },
    { label: "1Cr", value: 10000000 },
    { label: "2Cr", value: 20000000 },
  ];
  const [value, setValue] = useState(() => {
    const insuredIndex = sumInsuredValues?.findIndex(
      (item) =>
        parseFloat(item?.label?.replace(/[^\d.]/g, "")) ===
        formData?.quoteData?.sumInsured / 100000
    );
    return insuredIndex !== -1 ? insuredIndex + 1 : 1;
  });

  const handleApply = () => {
    setIsProductPorting(productPorting);
    handlePolicyTypeChange(selectedPolicyType);
    handleSumInsuredChange(formSumInsured);
    setIsChronic(isChronicSelected);
    handleMemberDetailsChange(memberDetails);

    setTimeout(() => {
      setIsApplyClicked(true);
      setOpenPreferences(false);
    }, 0);
  };

  useEffect(() => {
    if (!isApplyClicked) {
      setFormSumInsured(0);
      setProductPorting(
        formData?.quoteData?.isPortability === "Yes" ? true : false
      );
      setIsChronicSelected(
        formData?.quoteData?.isChronicCare === "Y" ? true : false
      );
      setSelectedPolicyType(formData?.quoteData?.memberPolicyType);
      setMemberDetails(formData?.quoteData?.insuredMemberDetails);
      setValue(() => {
        const insuredIndex = sumInsuredValues?.findIndex(
          (item) =>
            parseFloat(item?.label?.replace(/[^\d.]/g, "")) ===
            formData?.quoteData?.sumInsured / 100000
        );
        return insuredIndex !== -1 ? insuredIndex + 1 : 1;
      });
    }
  }, [openPreferences]);

  const updateNavigationSource = async (sourcePageName) => {
    setSource(sourcePageName);
  };

  //---------------------------getquotefortopsellingproducts API Integration Starts-----------------------------------------
  const fetchQuotes = async () => {
    try {
      setIsLoading(true);
      const payload = {
        ...formData,
        quoteData: {
          ...formData.quoteData,
          insuredMemberDetails: formData.quoteData.insuredMemberDetails.map(
            (member, index) =>
              index === 0 && member.chronicDiseases?.length === 0
                ? { ...member, chronicDiseases: null }
                : member
          ),
        },
      };
      console.log("Payload for getTopSellingProductQuotes: ", payload);
      const products = await fetchTopSellingProductQuotes(payload);
      setDATA(products);

      // const agentCartData = await getAgentCartDetails(
      //   formData?.quoteData?.mobileNumber
      // );
      filteredCartItemsVar([]);
      // setAgentCartDetails(agentCartData);
    } catch (error) {
      console.error("Error fetching quotes: ", error.message);
    } finally {
      setRefreshing(false);
      setIsLoading(false);
      setIsApplyClicked(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      if (source === "GetQuotes" || source === "ProposalJourney") {
        fetchQuotes();
      }
    }, [source])
  );

  useEffect(() => {
    if (isApplyClicked) {
      fetchQuotes();
    }
  }, [isApplyClicked]);
  //---------------------------getquotefortopsellingproducts API Integration ENDS-----------------------------------------

  const downloadQuotePDF = async (quoteInformation, tenure) => {
    setIsOverlayLoading(true);
    try {
      if (quoteInformation?.keyFeatures) {
        quoteInformation.keyFeatures = JSON.parse(
          quoteInformation?.keyFeatures
        );
      }
      const modifiedQuoteInformation = {
        ...quoteInformation,
        selectedAddon: [], //Add add on after that, tempfix
        t1DiscountAmount: Math.round(
          parseFloat(quoteInformation?.t1DiscountAmount)
        ),
        tenure1Premium: Math.round(
          parseFloat(quoteInformation?.tenure1Premium)
        ),
        t2DiscountAmount: Math.round(
          parseFloat(quoteInformation?.t2DiscountAmount)
        ),
        tenure2Premium: Math.round(
          parseFloat(quoteInformation?.tenure2Premium)
        ),
        t3DiscountAmount: Math.round(
          parseFloat(quoteInformation?.t3DiscountAmount)
        ),
        tenure3Premium: Math.round(
          parseFloat(quoteInformation?.tenure3Premium)
        ),
      };

      const payload = {
        quoteInformation: modifiedQuoteInformation,
        agentCode: AgentCodeState(),
        formData: formData?.quoteData,
        tenure: Number(tenure),
      };

      const rawData = await downloadQuote(payload);

      const parsedData = JSON.parse(rawData);

      const byteArray = parsedData?.byteArray;
      const fileName =
        `${quoteInformation?.tenure1QuoteNumber}.pdf` ||
        `Quote_${Date.now()}.pdf`;

      if (byteArray) {
        const fileUri = `${FileSystem.documentDirectory}${fileName}`;

        await FileSystem.writeAsStringAsync(fileUri, byteArray, {
          encoding: FileSystem.EncodingType.Base64,
        });
        setIsOverlayLoading(false);

        console.log("File written to:", fileUri);

        if (Platform.OS === "android") {
          const permissions =
            await FileSystem.StorageAccessFramework.requestDirectoryPermissionsAsync();

          if (permissions.granted) {
            const directoryUri = permissions.directoryUri;

            await FileSystem.StorageAccessFramework.createFileAsync(
              directoryUri,
              fileName,
              "application/pdf"
            )
              .then(async (uri) => {
                await FileSystem.writeAsStringAsync(uri, byteArray, {
                  encoding: FileSystem.EncodingType.Base64,
                });

                console.log("File saved to storage:", uri);

                Toast.show({
                  type: "success",
                  position: "bottom",
                  text1: "Quote downloaded and saved successfully.",
                  visibilityTime: 3000,
                  bottomOffset: 120,
                  swipeable: false,
                });
              })
              .catch((error) => {
                console.error("Error saving file to storage:", error);
                throw new Error("Failed to save file to storage.");
              });
          } else {
            console.warn("Permission denied. Sharing file instead.");
            await shareAsync(fileUri);
          }
        } else {
          await shareAsync(fileUri);
        }
      } else {
        setIsOverlayLoading(false);

        Toast.show({
          type: "error",
          position: "bottom",
          text1: "Failed to retrieve the file data.",
          visibilityTime: 3000,
          bottomOffset: 120,
          swipeable: false,
        });
      }
    } catch (error) {
      setIsOverlayLoading(false);
      console.error("Error downloading quote PDF:", error);
      Toast.show({
        type: "error",
        position: "bottom",
        text1: "An error occurred while downloading the quote.",
        visibilityTime: 3000,
        bottomOffset: 120,
        swipeable: false,
      });
    }
  };

  const handleBackNavigation = () => {
    navigation.goBack();
  };

  const onRefresh = () => {
    setRefreshing(true);
    fetchQuotes();
  };

  // const handleCartOpen = () => {
  //   setOpenCart(true);
  // };

  // const handleOpenPreferences = () => {
  //   setOpenPreferences(true);
  // };

  // const handleRemoveItem = async (id) => {
  //   // console.log("Removed product id: ", id);
  //   const removedItem = await deleteAgentCartItems(id);
  //   if (removedItem) {
  //     setIsLoading(true);

  //     const agentCartData = await getAgentCartDetails(
  //       formData?.quoteData?.mobileNumber
  //     );
  //     if (agentCartData.length === 0) {
  //       setOpenCart(false);
  //     }
  //     filteredCartItemsVar(agentCartData);
  //     setAgentCartDetails(agentCartData);
  //     setIsLoading(false);
  //   }
  // };

  useEffect(() => {
    const updateSummary = () => {
      const summary = generateSummary(formData?.quoteData);
      setFormDataSummary(summary);
    };

    updateSummary();
  }, [
    formData?.quoteData?.insuredMembers,
    formData?.quoteData?.memberPolicyType,
    formData?.quoteData?.sumInsured,
  ]);

  const updateCartItems = async (
    plan,
    proposalNum,
    premiumAmount,
    quoteNumber,
    selectedAddOns,
    premiumOptions,
    productFeaturesDATA
  ) => {
    // For add to cart functionality
    // setIsLoading(true);
    // const isItemUpdated = await insertOrUpdateAgentCartDetails(
    //   item,
    //   proposalNum,
    //   premiumAmount,
    //   quoteNumber,
    //   selectedAddOns,
    //   formData
    // );
    // if (isItemUpdated) {
    //   const agentCartData = await getAgentCartDetails(
    //     formData?.quoteData?.mobileNumber
    //   );
    //   filteredCartItemsVar(agentCartData);
    //   setAgentCartDetails(agentCartData);
    // }
    // setIsLoading(false);

    // Updating current string format of selected Disease to yatra object format
    const allChronicDiseaseObj = plan?.chronicDiseases.reduce(
      (acc, disease) => {
        acc[disease.trim()] = false;
        return acc;
      },
      {}
    );

    const updatedMemberDetails =
      productFeaturesDATA?.quoteData?.insuredMemberDetails.map((member) => {
        const selectedDiseasesArray =
          typeof member?.chronicDiseases === "string"
            ? member.chronicDiseases.split(",").map((d) => d.trim())
            : member?.chronicDiseases || [];

        const updatedChronicDiseases = Object.keys(allChronicDiseaseObj).reduce(
          (acc, disease) => {
            acc[disease] = selectedDiseasesArray.includes(disease);
            return acc;
          },
          {}
        );

        return {
          ...member,
          chronicDiseases: updatedChronicDiseases,
        };
      });

    const newProductFeaturesDATA = cloneDeep(productFeaturesDATA);
    newProductFeaturesDATA.quoteData.insuredMemberDetails =
      updatedMemberDetails;

    const updatedFormData = {
      agentCode: AgentCodeState(),
      createdBy: AgentCodeState(),
      id: "",
      isFullQuoteComplete: false,
      mobileNumber:
        formData?.quoteData?.mobileNumber != null &&
        formData?.quoteData?.mobileNumber,
      modifiedBy: AgentCodeState(),
      planCode: plan?.planCode,
      productCode: plan?.productCode,
      productId: plan?.productId,
      productName: plan?.productName,
      proposalNum: proposalNum,
      proposerName:
        formData?.quoteData?.proposerName ?? formData?.quoteData?.proposerName,
      quoteData: JSON.stringify(newProductFeaturesDATA?.quoteData),
      quoteNumber: quoteNumber,
      selectedAddons: JSON.stringify(selectedAddOns),
      selectedPremiumAmount: Math.round(parseFloat(premiumAmount)),
      subPlanCode: plan?.subPlanCode,
      t1PremiumAmount: Math.round(parseFloat(premiumOptions[2]?.amount)),
      t2DiscountAmount: premiumOptions[1]?.discountAmount,
      t2PremiumAmount: Math.round(parseFloat(premiumOptions[1]?.amount)),
      t3DiscountAmount: premiumOptions[0]?.discountAmount,
      t3PremiumAmount: Math.round(parseFloat(premiumOptions[0]?.amount)),
    };
    // console.log("Updated Form Data: ", updatedFormData);
    filteredCartItemsVar([updatedFormData]);
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <View style={{ backgroundColor: "#F1F3F6", flex: 1 }}>
        <SafeAreaView style={styles.safeAreaView}>
          <OverlayLoadingComponent
            isVisible={isOverlayLoading}
            errorMessage={"Loading..."}
          />
          <Header
            title={"Customise your plan"}
            onPress={handleBackNavigation}
          />
          <StatusBar barStyle={"dark-content"} />
          <View style={{ gap: moderateScale(16), flex: 1 }}>
            <FormProgressHeader
              currentBarHeader={"Plan details"}
              currentBar={-1}
              totalBars={9}
              renderButton={{
                label: "Compare plans",
                onPress: () => setIsCompareModalOpen(true),
                icon: (
                  <COMPARE_ICON height={verticalScale(20)} width={scale(20)} />
                ),
              }}
            />
            {/* <EditableCard
              title={"Insuring details"}
              description={formDataSummary}
              onEdit={handleOpenPreferences}
            /> */}
            {isLoading ? (
              <Loader loading={true} text={"Loading Plans..."} />
            ) : DATA.length === 0 ? (
              <ErrorScreen errorType="NO_CONNECTION" />
            ) : (
              <ScrollView
                refreshControl={
                  <RefreshControl
                    refreshing={refreshing}
                    onRefresh={onRefresh}
                  />
                }
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{
                  gap: moderateScale(20),
                  paddingBottom: verticalScale(17.3),
                }}
              >
                <View
                  style={{
                    gap: moderateScale(15),
                    paddingVertical: verticalScale(2),
                  }}
                >
                  {DATA.map((item, index) => (
                    <QuoteProductCard
                      key={index}
                      item={item}
                      updateCartItem={updateCartItems}
                      downloadQuotePDF={downloadQuotePDF}
                      isOverlayLoading={isOverlayLoading}
                      setIsOverlayLoading={setIsOverlayLoading}
                      updateNavigationSource={updateNavigationSource}
                    />
                  ))}
                </View>
              </ScrollView>
            )}
          </View>
          {/* {agentCartDetails.length > 0 && (
            <View
              style={{
                // paddingTop: verticalScale(41.3),
                paddingTop: verticalScale(24),
                paddingBottom: Platform.OS === "ios" ? 0 : verticalScale(24),
                flexDirection: "row",
                justifyContent: "space-between",
              }}
            >
              <GenericButton
                title={
                  agentCartDetails.length > 0
                    ? `View Cart (${agentCartDetails.length})`
                    : "View Cart"
                }
                onPress={handleCartOpen}
                paddingVertical={"none"}
                mainContainerStyle={[
                  styles.cartBtnContainer,
                  {
                    // paddingVertical:
                    //   agentCartDetails.length > 0 ? verticalScale(12) : verticalScale(16),
                    paddingHorizontal:
                      agentCartDetails.length > 0 ? scale(28) : scale(32),
                  },
                ]}
                textStyles={styles.btnText}
                backgroundColor="#FFE7E5"
                textColor="#C7222A"
                SVG={<CART_ICON height={verticalScale(16)} width={scale(16)} />}
              />
              <GenericButton
                title={"Continue"}
                onPress={() => {
                  navigation.navigate("ProposalJourney", {
                    productId: agentCartDetails[0].productId,
                    formId: 1,
                    proposalNumber: agentCartDetails[0].proposalNum,
                    isLead: false,
                    currentFormSequence: 0,
                    leadId: "",
                    // requiredData: formData,
                  });
                }}
                disabled={agentCartDetails.length === 0 && true}
                disabledBackgroundColor={
                  agentCartDetails.length === 0 && "#AFB3C0"
                }
                paddingVertical={"none"}
                mainContainerStyle={styles.continueBtnContainer}
                textStyles={styles.btnText}
              />
            </View>
          )} */}
        </SafeAreaView>
        {/* <AddCoversBottomSheet
          openModal={openModal}
          setOpenModal={setOpenModal}
          selectedProduct={selectedProduct}
        /> */}
        {isCompareModalOpen && (
          <ComparePlansBottomSheet
            openModal={isCompareModalOpen}
            setOpenModal={setIsCompareModalOpen}
            plansData={DATA}
            isGoBackButton={true}
            updateNavigationSource={updateNavigationSource}
          />
        )}

        {/* <CartBottomSheet
          openModal={openCart}
          setOpenModal={setOpenCart}
          cartItem={agentCartDetails}
          handleRemoveItem={handleRemoveItem}
          formDataSummary={formDataSummary}
        /> */}

        <EditPreferences
          openModal={openPreferences}
          setOpenModal={setOpenPreferences}
          formData={formData}
          isGoBackButton={true}
          pincodeData={pincodeData}
          MemberSumInsured={sumInsured}
          members={members}
          setMembers={setMembers}
          setFormSumInsured={setFormSumInsured}
          productPorting={productPorting}
          setProductPorting={setProductPorting}
          isChronicSelected={isChronicSelected}
          setIsChronicSelected={setIsChronicSelected}
          selectedPolicyType={selectedPolicyType}
          sumInsuredValues={sumInsuredValues}
          value={value}
          setValue={setValue}
          setSelectedPolicyType={setSelectedPolicyType}
          setMemberDetails={setMemberDetails}
          headerComponent={
            <View
              style={{
                gap: 16,
                alignSelf: "center",
                paddingBottom: 16,
              }}
            >
              <Text
                style={{
                  fontSize: 14,
                  fontWeight: "600",
                  lineHeight: 16.8,
                  color: "#202428",
                }}
              >
                PREFERENCES
              </Text>
            </View>
          }
          fotterComponent={
            <View style={{ gap: 16, paddingHorizontal: 16, paddingBottom: 32 }}>
              <GenericButton title={"Apply"} onPress={handleApply} />
            </View>
          }
        />
      </View>
    </KeyboardAvoidingView>
  );
}
