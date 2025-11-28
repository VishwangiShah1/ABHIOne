import React, { useEffect, useState } from "react";
import { View, Text, TouchableOpacity, Image } from "react-native";
import { styles } from "./styles/PlansCard.style";
import GenericButton from "../ButtonsUIs/GenericButton";

//icons
import STAR_ICON from "../../assets/PlanDetail/Star_White_ICON.svg";
import RIGHT_RED_ARROW_ICON from "../../assets/PlanDetail/RIGHT_RED_ARROW_ICON.svg";
import CHECK_ICON from "../../assets/PlanDetail/CheckMark_icon.svg";

import { scale, verticalScale } from "../../res/scaling-utils";
import PremiumOptionSelector from "../CreateLeads/Quote/PremiumOptionSelector/PremiumOptionSelector";
import SelectedAddOnsList from "../CreateLeads/Quote/SelectedAddOnsList/SelectedAddOnsList";
import AddCoversBottomSheet from "../../pages/CreateLeads/AddCovers";
import { useNavigation } from "@react-navigation/native";
import { fetchProposalNum } from "../../utils/apis/global/globalAPI";

// For API data
export const getIconSource = (iconPath) => {
  switch (iconPath) {
    case "../../../../assets/logo/activeOne.svg":
      return require("../../assets/PlanDetail/ActiveOne.png");
    default:
      return require("../../assets/PlanDetail/ActiveOne.png");
  }
};

export default function PlansCard({
  item,
  isInCart,
  updateCartItem,
  removedProductId,
}) {
  const [selectedPremiumAmountIndex, setSelectedPremiumAmountIndex] =
    useState(0);
  const [premiumAmount, setPremiumAmount] = useState(item.tenure3Premium || "");
  const [proposalNum, setProposalNum] = useState(null); // should be null; will be set via api
  const [selectedAddOns, setSelectedAddOns] = useState(
    item.selectedAddOns || []
  );
  const [openAddCoversModal, setOpenAddCoversModal] = useState(false);
  const [isApplyClicked, setIsApplyClicked] = useState(false);
  const [bottomSheetSource, setBottomSheetSource] = useState(null);

  const checkIsApplyClicked = () => {
    setIsApplyClicked(true);
  };

  const handleSelectingAddOns = (featureName, isSelected) => {
    setSelectedAddOns((prevSelectedAddOns) => {
      const updatedAddOns = isSelected
        ? [...prevSelectedAddOns, featureName]
        : prevSelectedAddOns.filter((addOn) => addOn !== featureName);
      return updatedAddOns;
    });
  };

  const removeSelectedAddOn = (featureName) => {
    setSelectedAddOns((prevAddOns) =>
      prevAddOns.filter((addOn) => addOn !== featureName)
    );
  };

  useEffect(() => {
    if (removedProductId === item.productId) {
      setSelectedPremiumAmountIndex(0);
      setPremiumAmount(item.tenure3Premium || 0);
      setProposalNum(null);
      setSelectedAddOns([]);
      setIsApplyClicked(false);
    }
  }, [removedProductId]);

  useEffect(() => {
    updateCartItem(item.productId, "selectedAddons", selectedAddOns);
    updateCartItem(item.productId, "selectedPremiumAmount", premiumAmount);
    updateCartItem(
      item.productId,
      "quoteNumber",
      premiumOptions[selectedPremiumAmountIndex]?.quoteNumber
    );
    updateCartItem(item.productId, "proposalNum", proposalNum);
  }, [selectedAddOns, selectedPremiumAmountIndex, premiumAmount, proposalNum]);

  useEffect(() => {
    // console.log("Proposal Number generated : ", item.productId, proposalNum);
    if (
      bottomSheetSource === "Buy Now" &&
      proposalNum != null &&
      proposalNum != undefined
    ) {
      // console.log(
      //   "Triggered by Buy Now insisde plan cards",
      //   item.productId,
      //   proposalNum
      // );
      navigation.navigate("ProposalJourney", {
        productId: item.productId,
        formId: 1,
        proposalNumber: proposalNum,
        isLead: false,
        currentFormSequence: 0,
        leadId: "",
      });
    }
  }, [proposalNum]);
  // NEED TO VERIFY THE WHOLE LOGIC THAT IS WRITTEN FOR ADD TO CART
  useEffect(() => {
    const handleProposalNumber = async () => {
      const response = await fetchProposalNum();
      setProposalNum(response);
    };
    if (isApplyClicked) {
      handleProposalNumber();
    }
  }, [isApplyClicked]);

  useEffect(() => {
    setPremiumAmount(premiumOptions[selectedPremiumAmountIndex]?.amount || 0);
  }, [selectedPremiumAmountIndex]);

  const navigation = useNavigation();
  // const PLANS_ICONS = {
  //   ActiveOne: require("../../assets/PlanDetail/ActiveOne.png"),
  //   ActiveHealth: require("../../assets/PlanDetail/ActiveHealth.png"),
  // };

  const keyFeaturesArray = JSON.parse(item.keyFeatures);
  const premiumOptions = [
    {
      amount: `${item.tenure3Premium}`,
      duration: "/3yrs",
      quoteNumber: `${item.tenure3QuoteNumber}`,
      discountAmount: `${item?.t3DiscountAmount}`,
      discountPercentage: `${item?.t3DiscountPercentage}`,
    },
    {
      amount: `${item.tenure2Premium}`,
      duration: "/2yrs",
      quoteNumber: `${item.tenure2QuoteNumber}`,
      discountAmount: `${item?.t2DiscountAmount}`,
      discountPercentage: `${item?.t2DiscountPercentage}`,
    },
    {
      amount: `${item.tenure1Premium}`,
      duration: "/1yr",
      quoteNumber: `${item.tenure1QuoteNumber}`,
      // discountAmount: `${item?.t1DiscountAmount}`,
      // discountPercentage: `${item?.t1DiscountPercentage}`,
    },
  ];

  return (
    <View style={styles.cardContainer}>
      <View
        style={[
          styles.topRow,
          {
            marginRight: null,
          },
        ]}
      >
        <View style={[styles.topRowHeaderView, { width: scale(220) }]}>
          {/* <Image source={PLANS_ICONS[item.icon]} style={styles.policyIcon} /> */}
          <Image
            source={getIconSource(item.imageUrl)}
            style={styles.policyIcon}
          />

          <View
            style={{
              flex: 1,
              justifyContent: "center",
            }}
          >
            {/* <Text style={styles.topRowHeaderText}>{item.heading}</Text> */}
            <Text style={styles.topRowHeaderText}>{item.productName}</Text>
          </View>
        </View>
        <View style={styles.recommendedView}>
          <Text style={styles.recommendedText}>{"Recommended"}</Text>
          <STAR_ICON height={verticalScale(11)} width={scale(11)} />
        </View>
        {/* {item?.productId === 1 && (
        )} */}
      </View>
      <View style={styles.planFeaturesView}>
        {/* {item.features.map((feature, index) => (
          <View key={index} style={styles.planFeatureItem}>
            <CHECK_ICON height={verticalScale(11)} width={scale(11)} />
            <View style={{ flex: 1 }}>
              <Text style={styles.planFeatureText}>{feature.name}</Text>
            </View>
          </View>
        ))} */}

        {/* API feature data Type - 1 */}
        {keyFeaturesArray.map((feature, index) => (
          <View key={index} style={styles.planFeatureItem}>
            <CHECK_ICON height={verticalScale(11)} width={scale(11)} />
            <View style={{ flex: 1 }}>
              <Text numberOfLines={2} style={styles.planFeatureText}>
                {feature}
              </Text>
            </View>
          </View>
        ))}
        {/* API feature data Type - 2 */}
        {/* {item.productFeatures.map((feature, index) => (
          <View key={index} style={styles.planFeatureItem}>
            <CHECK_ICON height={verticalScale(11)} width={scale(11)} />
            <View style={{ flex: 1 }}>
              <Text style={styles.planFeatureText}>{feature.featureName}</Text>
            </View>
          </View>
        ))} */}
      </View>

      {/* <PremiumOptionSelector
        selectedIndex={selectedPremiumAmountIndex}
        setSelectedIndex={setSelectedPremiumAmountIndex}
        options={item.premiumOptions}
      /> */}
      {/* form api data */}
      <PremiumOptionSelector
        selectedIndex={selectedPremiumAmountIndex}
        setSelectedIndex={setSelectedPremiumAmountIndex}
        options={premiumOptions}
      />
      <TouchableOpacity
        onPress={() => {
          navigation.navigate("ProductDetails", {
            productInfo: item,
          });
        }}
        style={styles.productDetailView}
      >
        <Text style={styles.productDetailText}>{"View product details"}</Text>
        <RIGHT_RED_ARROW_ICON height={verticalScale(16)} width={scale(16)} />
      </TouchableOpacity>

      {selectedAddOns.length > 0 && (
        <View style={styles.selectedAddOnsView}>
          <Text style={styles.selectedAddOnsText}>{"Selected Add-Ons"}</Text>
          <SelectedAddOnsList
            selectedAddOns={selectedAddOns}
            removeAddons={removeSelectedAddOn}
          />
        </View>
      )}

      <View style={styles.btmRow}>
        <GenericButton
          title={"Buy now"}
          // onPress={() => handleBuy(item)}
          // onPress={handleBuy} //shows add covers sheet
          onPress={() => {
            setBottomSheetSource("Buy Now");
            setOpenAddCoversModal(true);
          }} //shows add covers sheet
          // onPress={handleOpenAddOnsModal}
          mainContainerStyle={[styles.buyBtnContainer, { width: scale(120) }]}
          textStyles={styles.buyBtnText}
          disabled={isInCart && true}
          disabledBackgroundColor="#767D93"
        />
        <GenericButton
          title={isInCart ? "Remove" : "Add to Cart"}
          // onPress={() => handleAddToCart(item)}
          onPress={() => {
            if (isInCart) {
              // Reset states when "Remove" is pressed
              setSelectedPremiumAmountIndex(0);
              setPremiumAmount(item.tenure3Premium || 0);
              setProposalNum(null);
              setSelectedAddOns([]);
              setIsApplyClicked(false); // Optional: Only if required for some other behavior
            } else {
              setBottomSheetSource("Add to Cart");
              setOpenAddCoversModal(true);
            }
          }}
          backgroundColor="#FFE7E5"
          textColor="#000000"
          mainContainerStyle={[styles.cartBtnContainer, { width: scale(120) }]}
          textStyles={styles.cartBtnText}
        />
      </View>
      <AddCoversBottomSheet
        openModal={openAddCoversModal}
        setOpenModal={setOpenAddCoversModal}
        productItem={item}
        selectedAddOns={selectedAddOns}
        onSelectingAddOns={handleSelectingAddOns}
        selectedPremiumAmountIndex={selectedPremiumAmountIndex}
        setSelectedPremiumAmountIndex={setSelectedPremiumAmountIndex}
        premiumAmount={premiumAmount}
        setPremiumAmount={setPremiumAmount}
        checkIsApplyClicked={checkIsApplyClicked}
        source={bottomSheetSource}
      />
    </View>
  );
}
