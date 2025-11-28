import React, { useState } from "react";
import { View, Text, Image, ActivityIndicator } from "react-native";
import { styles } from "./CartBottomSheet.style.js";
import CommonBottomSheet from "../../../components/Modal/BottomSheetModal/BottomSheetModal.jsx";
import GenericButton from "../../../components/ButtonsUIs/GenericButton.jsx";
import {
  moderateScale,
  scale,
  verticalScale,
} from "../../../res/scaling-utils.js";
import { TouchableOpacity } from "react-native";
import GOLDEN_CHECK_ICON from "../../../assets/PlanDetail/GOLDEN_CHECK_ICON.svg";
import BULB_ICON from "../../../assets/Dashboard/bulb-icon.svg";
import UpSellOffers2 from "../../../components/DashboardComponent/UpSellOffers2.jsx";
import { useNavigation } from "@react-navigation/native";
import SelectedAddOnsList from "../../../components/CreateLeads/Quote/SelectedAddOnsList/SelectedAddOnsList.jsx";

const CartBottomSheet = (props) => {
  const navigation = useNavigation();
  const [isLoading, setIsLoading] = useState(false);
  const [activeProductId, setActiveProductId] = useState(null);

  const getIconSource = (productCode) => {
    switch (productCode) {
      case "7200":
        return require("../../../assets/PlanDetail/ActiveOne.png");
      default:
        return require("../../../assets/PlanDetail/ActiveOne.png");
    }
  };

  const handleRemoveItem = async (productId) => {
    setActiveProductId(productId);
    try {
      setIsLoading(true);
      await props.handleRemoveItem([productId]);
    } catch (error) {
      console.error("Error removing item:", error);
    } finally {
      setActiveProductId(null);
      setIsLoading(false);
    }
  };

  // useEffect(() => {
  //   console.log("--------------------START-----------------------------");
  //   console.log(
  //     "From CartBottomSheet.jsx : View Cart Data\n* Below is the filtered customCart data recevied from CustomQuotes.jsx for all products, along with user inputs.\
  //     \n* This data arives here in View Cart via the add-to-cart journey when proposalNum is set on clicking Apply.\n"
  //   );
  //   props.cartItem.forEach((product) => {
  //     console.log(
  //       `Filtered Data for Product ${product.productId} :\n${JSON.stringify(
  //         product,
  //         null,
  //         2
  //       )}`
  //     );
  //   });
  //   console.log("-------------------------END------------------------");
  // }, [props.cartItem]);

  const VIEW_CART_DATA = props.cartItem;

  const cartPremium = VIEW_CART_DATA.reduce((total, product) => {
    const productPremium = parseInt(product?.selectedPremiumAmount, 10);
    return total + productPremium;
  }, 0);

  const removeAllIds = VIEW_CART_DATA?.map((item) => item.id);

  return (
    <>
      <CommonBottomSheet props={props}>
        <View style={styles.mainContainer}>
          <View style={styles.headingContainer}>
            <Text style={styles.heading}>Cart</Text>
            <TouchableOpacity
              onPress={() => {
                props.handleRemoveItem(removeAllIds);
              }}
              style={[
                styles.removeButton,
                isLoading && {
                  // padding: 14,
                  // backgroundColor: "#E6E6E6", // Uncomment if necessary
                  paddingHorizontal: scale(24),
                  paddingVertical: verticalScale(4),
                },
              ]}
              disabled={isLoading}
            >
              {isLoading ? (
                <View>
                  <ActivityIndicator size={"small"} color={"#C7222A"} />
                </View>
              ) : (
                <Text style={styles.removeButtonText}>Remove All</Text>
              )}
            </TouchableOpacity>
            {/* <View>
              <Text style={styles.premiumTitle}>Premium</Text>
              <View style={styles.premiumPriceContainer}>
                <Text style={styles.premiumText}>₹{cartPremium}</Text>
                <Text style={styles.premiumTenureText}> /year</Text>
              </View>
            </View> */}
          </View>
          <View style={{ gap: 16 }}>
            {VIEW_CART_DATA?.map((product, index) => {
              const keyFeaturesArray = JSON.parse(product.productFeatures); // Parsing the productFeatures JSON string
              const addOnsSelected = JSON.parse(product?.selectedAddons);
              const productPremium = parseInt(
                product?.selectedPremiumAmount,
                10
              );
              const tenure =
                product?.selectedPremiumAmount === product?.t1PremiumAmount
                  ? 1
                  : product?.selectedPremiumAmount === product?.t2PremiumAmount
                  ? 2
                  : product?.selectedPremiumAmount === product?.t3PremiumAmount
                  ? 3
                  : null; // Default if no match
              const discountPercentage =
                product?.selectedPremiumAmount === product?.t1PremiumAmount
                  ? 0 // No discount for t1
                  : product?.selectedPremiumAmount === product?.t2PremiumAmount
                  ? Math.round(
                      (parseInt(product?.t2DiscountAmount || 0, 10) /
                        parseInt(product?.t2PremiumAmount || 1, 10)) *
                        100
                    )
                  : product?.selectedPremiumAmount === product?.t3PremiumAmount
                  ? Math.round(
                      (parseInt(product?.t3DiscountAmount || 0, 10) /
                        parseInt(product?.t3PremiumAmount || 1, 10)) *
                        100
                    )
                  : null;
              const discountAmount =
                product?.selectedPremiumAmount === product?.t1PremiumAmount
                  ? 0
                  : product?.selectedPremiumAmount === product?.t2PremiumAmount
                  ? parseInt(product?.t2DiscountAmount || 0, 10)
                  : product?.selectedPremiumAmount === product?.t3PremiumAmount
                  ? parseInt(product?.t3DiscountAmount || 0, 10)
                  : null;

              return (
                <View
                  key={index} // Using index as a key, though using unique keys like `product.id` is better
                  style={[
                    styles.card,
                    {
                      shadowColor: "#5680B3", // For iOS
                      shadowOffset: { width: 2, height: 2 },
                      shadowOpacity: 0.12,
                      shadowRadius: 10,
                      elevation: 4, // For Android
                    },
                  ]}
                >
                  <View style={styles.productInfo}>
                    <View style={styles.titleContainer}>
                      <View style={styles.infoLeftContainer}>
                        <Image
                          source={getIconSource(product?.productCode)}
                          style={styles.icon}
                        />
                        <Text style={styles.productHeadingText}>
                          {product?.productName}
                        </Text>
                      </View>
                      <View style={styles.infoRightContainer}>
                        <TouchableOpacity
                          onPress={() => handleRemoveItem(product.id)}
                          style={[
                            styles.removeButton,
                            activeProductId === product.id && {
                              paddingHorizontal: scale(24),
                              paddingVertical: verticalScale(4),
                            },
                          ]}
                          disabled={activeProductId === product.id}
                        >
                          {activeProductId === product.id ? (
                            <View>
                              <ActivityIndicator color={"#C7222A"} />
                            </View>
                          ) : (
                            <Text style={styles.removeButtonText}>Remove</Text>
                          )}
                        </TouchableOpacity>
                      </View>
                    </View>

                    <View style={styles.planFeaturesView}>
                      {keyFeaturesArray?.map((feature, featureIndex) => (
                        <View key={featureIndex} style={styles.planFeatureItem}>
                          <GOLDEN_CHECK_ICON
                            height={verticalScale(18)}
                            width={scale(18)}
                          />
                          <View style={{ flex: 1 }}>
                            <Text style={styles.planFeatureText}>
                              {feature}
                            </Text>
                          </View>
                        </View>
                      ))}
                    </View>
                  </View>
                  <View
                    style={{
                      flex: 1,
                      // flexDirection: "row",
                      gap: scale(8),
                      // alignItems: "center",
                    }}
                  >
                    <Text
                      style={{
                        fontSize: moderateScale(14),
                        fontWeight: "500",
                        lineHeight: verticalScale(24),
                        color: "#000000",
                      }}
                    >
                      {`Selected Premium`}
                    </Text>
                    <View key={index} style={styles.premiumOptionsView2}>
                      <View
                        style={{
                          flexDirection: "row",
                          alignItems: "center",
                        }}
                      >
                        <Text style={styles.priceText2}>
                          ₹{product?.selectedPremiumAmount}
                          <Text style={styles.asterisk2}>*</Text>
                        </Text>
                        <Text style={styles.durationText}>
                          /{`${tenure}yrs`}
                        </Text>
                      </View>
                      {discountAmount != 0 && (
                        <View>
                          <Text style={styles.discountText}>
                            {discountPercentage}%{" "}
                            <Text
                              style={[
                                styles.discountText,
                                {
                                  color: "#C7222A",
                                },
                              ]}
                            >
                              (₹{discountAmount})
                            </Text>
                          </Text>
                        </View>
                      )}
                    </View>
                  </View>
                  {addOnsSelected.length > 0 && (
                    <>
                      <Text style={styles.selectedAddOnsText}>
                        {`Selected Add-Ons`}
                      </Text>
                      <View style={styles.selectedAddOnsView}>
                        <SelectedAddOnsList selectedAddOns={addOnsSelected} />
                      </View>
                    </>
                  )}
                  <UpSellOffers2
                    icon={<BULB_ICON />}
                    description={"Premium might increase based on the addOns."}
                  />

                  {/* <View
                    style={{
                      flexDirection: "row",
                      justifyContent: "space-between",
                      paddingHorizontal: scale(2),
                    }}
                  >
                    <Text style={styles.productFinalPremiumText}>Premium</Text>
                    <View style={styles.premiumPriceContainer}>
                      <Text
                        style={[
                          styles.productFinalPremiumText,
                          { color: "#2E2E2E" },
                        ]}
                      >
                        ₹{productPremium}*
                      </Text>
                      <View
                        style={{
                          justifyContent: "flex-end",
                          paddingBottom: 2,
                        }}
                      >
                        <Text style={styles.productFinalPremiumText2}>
                          {" "}
                          /year
                        </Text>
                      </View>
                    </View>
                  </View> */}

                  <GenericButton
                    title={"Buy Now"}
                    onPress={() => {
                      props.setOpenModal(false);
                      navigation.navigate("ProposalJourney", {
                        productId: product.productId,
                        formId: 1,
                        proposalNumber: product.proposalNum,
                        isLead: false,
                        currentFormSequence: 0,
                        leadId: "",
                      });
                    }}
                    mainContainerStyle={{ borderRadius: moderateScale(12) }}
                    paddingVertical={"none"}
                  />
                </View>
              );
            })}
          </View>
          <View style={styles.card}>
            <Text style={styles.productHeading}>
              Don't forget to cover Grandfather
            </Text>
            <Text style={styles.productName}>Active Assure Diamond</Text>
            <Text style={styles.productName}>Activ One NXT</Text>
            <Text style={styles.productName}>Activ Health Plus</Text>
          </View>
        </View>

        {/* <View style={styles.applyButtonContainer}>
          <GenericButton
            title={"Buy Now"}
            onPress={() => {
              props.setOpenModal(false);
              navigation.navigate("ProposalJourney", {
                productId: props.cartItem[0].productId,
                formId: 1,
                proposalNumber: props.cartItem[0].proposalNum,
                isLead: false,
                currentFormSequence: 0,
                leadId: "",
              });
            }}
          />
        </View> */}
      </CommonBottomSheet>
    </>
  );
};

export default CartBottomSheet;
