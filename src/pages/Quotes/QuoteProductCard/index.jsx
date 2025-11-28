import React, { useEffect, useMemo, useState } from "react";
import { View, Text, TouchableOpacity, Image } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { styles } from "./style";
import {
  moderateScale,
  scale,
  verticalScale,
} from "../../../res/scaling-utils";

// //icons
import STAR_ICON from "../../../assets/PlanDetail/Star_White_ICON.svg";
import RIGHT_RED_ARROW_ICON from "../../../assets/PlanDetail/RIGHT_RED_ARROW_ICON.svg";
import CHECK_ICON from "../../../assets/PlanDetail/CheckMark_icon.svg";
import PENCIL_ICON from "../../../assets/PlanDetail/pencil.svg";

//components
import PremiumOptionSelector from "../../../components/CreateLeads/Quote/PremiumOptionSelector/PremiumOptionSelector";
import SelectedAddOnsList from "../../../components/CreateLeads/Quote/SelectedAddOnsList/SelectedAddOnsList";
import GenericButton from "../../../components/ButtonsUIs/GenericButton";
import AddCoversBottomSheet from "../../CreateLeads/AddCovers";
import {
  fetchProposalNum,
  getSumInsuredList,
} from "../../../utils/apis/global/globalAPI";
import * as WebBrowser from "expo-web-browser";
import DOWNLOAD_ICON from "../../../assets/BottomTab/icon_download.svg";
import { useReactiveVar } from "@apollo/client";
import {
  AgentCodeDataVar,
  AgentCodeState,
  AgentPortabilityAndCategoryDetails,
  coversOptionsVar,
  modifiedInsuredMembersVar,
  quotesFormDataVar,
} from "../../../../apollo/GlobalState";
import Toast from "react-native-toast-message";
import { getProductFeaturesFormData } from "../apis";
import fetchWithEncryption from "../../../services/fetchWithEncryption";
import { apisUrls } from "../../../utils/constants";
import _ from "lodash";
import { isJsonObject, jsonParse } from "../../../components/CommonJS/commonJS";
import ChronicConditonModal from "../../../components/TextInputUIs/ChronicConditionModal";
// For API data
export const getIconSource = (iconPath) => {
  switch (iconPath) {
    case "../../../../assets/logo/activeOne.svg":
      return require("../../../assets/PlanDetail/ActiveOne.png");
    default:
      return require("../../../assets/PlanDetail/ActiveOne.png");
  }
};

export default function QuoteProductCard({
  item,
  updateCartItem,
  downloadQuotePDF,
  isOverlayLoading,
  setIsOverlayLoading,
  updateNavigationSource,
}) {
  const agentData = useReactiveVar(AgentCodeDataVar);
  const isBuyDisabled = agentData?.disableBuyJourney;

  const navigation = useNavigation();
  const globalFormData = useReactiveVar(quotesFormDataVar);
  const [formData, setFormData] = useState(globalFormData); // local copy

  const [selectedPremiumAmountIndex, setSelectedPremiumAmountIndex] =
    useState(0);
  const [premiumAmount, setPremiumAmount] = useState(item.tenure3Premium || "");
  const [tenure, setTenure] = useState(3);
  // const [selectedAddOns, setSelectedAddOns] = useState([]);
  const [covers, setCovers] = useState([]);
  const uniqueSelectedAddOns = useMemo(() => {
    return Array.from(
      new Map(
        Object.entries(covers)
          .filter(([member]) => member !== "doneButton")
          .flatMap(([_, coversList]) => coversList)
          .map((cover) => [cover.coverId, cover])
      ).values()
    );
  }, [covers]);

  const [errors, setErrors] = useState({});
  const [validationMessages, setValidationMessages] = useState({});
  const [disabledCovers, setDisabledCovers] = useState([]);
  const [hiddenAddOns, setHiddenAddOns] = useState([]);
  const [visibleAddOns, setVisibleAddOns] = useState([]);
  const modifiedInsuredMembers = useReactiveVar(modifiedInsuredMembersVar);
  const coversOptions = useReactiveVar(coversOptionsVar);

  const [calculatePremium, setCalculatePremium] = useState(false);

  const [openAddCoversModal, setOpenAddCoversModal] = useState(false);
  const [isApplyClicked, setIsApplyClicked] = useState(false);
  const [isRecalculate, setIsRecalculate] = useState(false);
  const [bottomSheetSource, setBottomSheetSource] = useState(null);
  const [productFeaturesJSON, setProductFeaturesJSON] = useState(null);
  const [productFeaturesDATA, setProductFeaturesDATA] = useState(null);
  const keyFeaturesArray = JSON.parse(item.keyFeatures);
  const [premiumOptions, setPremiumOptions] = useState(() => [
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
      discountAmount: `${item?.t1DiscountAmount}`,
      discountPercentage: `${
        item?.t1DiscountPercentage ? item?.t1DiscountPercentage : ""
      }`,
    },
  ]);

  const [initializeFormFlag, setInitializeFormFlag] = useState(false);
  const [openChronicDiseaseModal, setOpenChronicDiseaseModal] = useState(false);
  const [chronicDiseasesData, setChronicDiseasesData] = useState(() =>
    Object.keys(globalFormData?.quoteData?.insuredMembers).reduce(
      (acc, key) => {
        if (globalFormData?.quoteData?.insuredMembers[key]) {
          acc[key] = "";
        }
        return acc;
      },
      {}
    )
  );

  const checkIsApplyClicked = () => {
    setIsApplyClicked(true);
  };

  // const handleSelectingAddOns = (featureName, isSelected, buttonName) => {
  //   setSelectedAddOns((prevSelectedAddOns) => {
  //     const updatedAddOns = isSelected
  //       ? [...prevSelectedAddOns, featureName]
  //       : prevSelectedAddOns.filter((addOn) => addOn !== featureName);
  //     return updatedAddOns;
  //   });
  //   setIsRecalculate(true);
  //   if (buttonName !== "Re-calculate") {
  //     Toast.show({
  //       type: "error",
  //       position: "bottom",
  //       text1: `Recalculate to see the updated premium`,
  //       visibilityTime: 2000,
  //       bottomOffset: 100,
  //       swipeable: false,
  //     });
  //   }
  // };

  const removeSelectedAddOn = (featureName) => {
    // setSelectedAddOns((prevAddOns) =>
    //   prevAddOns.filter((addOn) => addOn !== featureName)
    // );
    // setIsRecalculate(true);
    // Toast.show({
    //   type: "error",
    //   position: "bottom",
    //   text1: `Recalculate to see the updated premium`,
    //   visibilityTime: 2000,
    //   bottomOffset: 100,
    //   swipeable: false,
    // });
  };

  function updateAddCovers(
    coverName,
    keyToUpdate,
    newValue,
    member = null,
    cover,
    parentKey
  ) {
    // console.log(
    //   "Cover details in updateAddCovers: ",
    //   coverName,
    //   keyToUpdate,
    //   newValue,
    //   member,
    //   cover,
    //   parentKey
    // );

    if (keyToUpdate === "memberCheckbox" && newValue == false && member) {
      setErrors((prev) => ({
        ...prev,
        [member]: {},
      }));
    } else if (member) {
      setErrors((prev) => ({
        ...prev,
        [member]: {
          ...prev?.[member],
          [keyToUpdate]: null,
        },
      }));
    }

    let matchedCover = null;
    if (cover) {
      matchedCover = cover?.find((item) => item.name === "addOnId");
    }

    let updatedCovers = {};
    if (matchedCover) {
      // Remove the object from covers where coverId === matchedCover.value
      setCovers((prevCovers) => {
        if (!prevCovers || typeof prevCovers !== "object") {
          console.error("prevCovers is not an object", prevCovers);
          return {}; // Ensure we return a valid object
        }
        updatedCovers = Object.keys(prevCovers).reduce((acc, member) => {
          const filteredCovers = Array.isArray(prevCovers[member])
            ? prevCovers[member].filter((c) => c.coverId !== matchedCover.value)
            : [];

          acc[member] = filteredCovers;
          return acc;
        }, {});
        return updatedCovers;
      });
    }
    setProductFeaturesDATA((prev) => {
      let cover = { ...prev?.quoteData?.[coverName] };

      if (!cover) {
        console.error(`Cover "${coverName}" not found.`);
        return prev;
      }

      // If no specific member & disabling addOnCover, reset all members' details
      if (!member && keyToUpdate === "addOnCover" && newValue === false) {
        let resetAddOnDetails = {};

        Object.keys(cover.addOnDetails || {}).forEach((memberKey) => {
          resetAddOnDetails[memberKey] = cover.addOnDetails[memberKey].map(
            (item) => {
              return item.hasOwnProperty("memberCheckbox")
                ? { ...item, memberCheckbox: false }
                : Object.keys(item).reduce((acc, key) => {
                    const value = item[key];
                    acc[key] =
                      typeof value === "boolean"
                        ? false
                        : typeof value === "object" && value !== null
                        ? {}
                        : "";
                    return acc;
                  }, {});
            }
          );
        });

        return {
          ...prev,
          quoteData: {
            ...prev?.quoteData,
            [coverName]: {
              ...cover,
              addOnCover: false,
              addOnDetails: resetAddOnDetails, // Reset member details with type preservation
            },
          },
        };
      }

      if (!member) {
        return {
          ...prev,
          quoteData: {
            ...prev?.quoteData,
            [coverName]: {
              ...cover,
              [keyToUpdate]: newValue, // Ensure direct update
            },
          },
        };
      }

      if (!cover.addOnDetails?.[member]) {
        console.error(`Member "${member}" not found in cover "${coverName}".`);
        return prev;
      }

      let updatedMemberData = cover.addOnDetails[member].map((item) => {
        if (item.hasOwnProperty(keyToUpdate)) {
          return { ...item, [keyToUpdate]: newValue };
        }

        if (item[parentKey] && typeof item[parentKey] === "object") {
          return {
            ...item,
            [parentKey]: { ...item[parentKey], [keyToUpdate]: newValue },
          };
        }
        return item;
      });

      let isMemberUnchecked = updatedMemberData.some(
        (item) => item.memberCheckbox === false
      );

      // If unchecked, reset all values except memberCheckbox

      // ! Commented below code to keep the existing values as it is when member is unchecked
      // ! Uncomment if you want to reset all values when member is unchecked
      // ! But it will cause the overlapping issues in the dropdown fields in add ons
      // if (isMemberUnchecked) {
      //   updatedMemberData = updatedMemberData.map((item) =>
      //     item.hasOwnProperty("memberCheckbox")
      //       ? item
      //       : Object.keys(item).reduce((acc, key) => {
      //           const value = item[key];
      //           acc[key] =
      //             typeof value === "boolean"
      //               ? false
      //               : typeof value === "object" && value !== null
      //               ? {}
      //               : "";
      //           return acc;
      //         }, {})
      //   );
      // }
      if (isMemberUnchecked) {
        Toast.show({
          type: "error",
          position: "bottom",
          text1: `Please select ${member} to save the details`,
          visibilityTime: 2000,
          bottomOffset: 100,
          swipeable: false,
        });
      }

      let occupationCode = "";
      let natureOfDutyCode = "";

      const occupationObject = updatedMemberData.find((item) =>
        item.hasOwnProperty("occupation")
      );

      const natureOfDutyObject = updatedMemberData.find((item) =>
        item.hasOwnProperty("occupationRisk")
      );

      if (
        occupationObject &&
        coverName?.toLowerCase().includes("accident") &&
        !isMemberUnchecked
      ) {
        try {
          const parsedOccupation = JSON.parse(occupationObject.occupation);
          if (parsedOccupation && parsedOccupation.value) {
            occupationCode = parsedOccupation.value;
          }
        } catch (error) {
          console.log(
            "Invalid JSON in occupation:",
            occupationObject.occupation
          );
        }
      }

      if (
        natureOfDutyObject &&
        coverName?.toLowerCase().includes("accident") &&
        !isMemberUnchecked
      ) {
        try {
          const parsedNatureOfDuty = JSON.parse(
            natureOfDutyObject.occupationRisk
          );
          if (parsedNatureOfDuty && parsedNatureOfDuty.value) {
            natureOfDutyCode = parsedNatureOfDuty.value;
          }
        } catch (error) {
          console.log(
            "Invalid JSON in natureOfDuty:",
            natureOfDutyObject.occupationRisk
          );
        }
      }

      // **Updating insuredMemberDetails with occupationCode & natureOfDutyCode**
      const updatedInsuredMembers = prev?.quoteData?.insuredMemberDetails?.map(
        (insured) => {
          if (insured.relation === member) {
            let updatedMember = { ...insured };
            if (occupationCode) {
              updatedMember.occupationCode = occupationCode;
            }

            if (natureOfDutyCode) {
              updatedMember.natureOfDutyCode = natureOfDutyCode;
            }

            return updatedMember;
          }
          return insured;
        }
      );

      return {
        ...prev,
        quoteData: {
          ...prev?.quoteData,
          [coverName]: {
            ...cover,
            addOnDetails: {
              ...cover.addOnDetails,
              [member]: updatedMemberData, // Update member details properly
            },
          },
          insuredMemberDetails:
            updatedInsuredMembers || prev?.quoteData?.insuredMemberDetails, // Keep existing if undefined
        },
      };
    });
  }

  // useEffect(() => {
  //   console.log(covers, "heellllllo-----covers------>");
  // }, [covers]);

  // useEffect(() => {
  //   console.log(errors, "errrrrrrrrrrrrrrrrrrrrroooooooorrrrrrsssssss");
  // }, [errors]);

  useEffect(() => {
    const handleProposalNumber = async () => {
      const proposalNum = await fetchProposalNum();
      await updateCartItem(
        item,
        proposalNum,
        premiumAmount,
        (quoteNumber = premiumOptions[selectedPremiumAmountIndex]?.quoteNumber),
        // selectedAddOns
        covers,
        premiumOptions,
        productFeaturesDATA != null ? productFeaturesDATA : formData
      );
      if (proposalNum != null && proposalNum != undefined) {
        const formKeys = Object.keys(formData?.quoteData || {});
        const allInitialCovers = [];

        for (const [key, _] of Object.entries(
          productFeaturesDATA?.quoteData || {}
        )) {
          if (
            !formKeys.includes(key) &&
            key !== "premiumAmount" &&
            key !== "tenure" &&
            key !== "selectedAddOns"
          ) {
            allInitialCovers.push(key);
          }
        }

        console.log(
          "Navigating to ProposalJourney with proposalNum:",
          proposalNum,
          productFeaturesDATA === null,
          productFeaturesDATA != null ? productFeaturesDATA : formData,
          covers,
          allInitialCovers,
          formData?.quoteData
        );
        await updateNavigationSource("ProposalJourney");
        navigation.navigate("ProposalJourney", {
          productId: item.productId,
          formId: 1,
          proposalNumber: proposalNum,
          isLead: false,
          currentFormSequence: 0,
          leadId: "",
          allInitialCovers,
          sourcePage: "GetQuotes",
        });
      }
      setIsApplyClicked(false);
    };
    if (isApplyClicked) {
      handleProposalNumber();
    }
  }, [isApplyClicked]);

  useEffect(() => {
    setPremiumAmount(premiumOptions[selectedPremiumAmountIndex]?.amount || 0);
    setTenure(premiumOptions[selectedPremiumAmountIndex]?.duration[1] || 3);
  }, [selectedPremiumAmountIndex]);

  const copyItem = { ...item };
  const [checkedStates, setCheckedStates] = useState("");

  const getquoteforsingleproduct = async (quoteData) => {
    const bodyData = {
      agentCode: AgentCodeState(),
      productId: item?.productId,
      quoteData: JSON.stringify(quoteData),
    };
    try {
      setIsOverlayLoading(true);
      // console.log(
      //   "Calling getQuoteForSingleProduct with bodyData:",
      //   bodyData,
      //   "quoteData:",
      //   quoteData
      // );
      const response = await fetchWithEncryption(
        apisUrls.GET_QUOTE_FOR_SINGLE_PRODUCT,
        {
          method: "POST",
          body: JSON.stringify(bodyData),
        }
      );
      const newItem = response?.data;
      // console.log("Response from getQuoteForSingleProduct:", newItem);

      setPremiumOptions([
        {
          amount: `${newItem.tenure3Premium}`,
          duration: "/3yrs",
          quoteNumber: `${newItem.tenure3QuoteNumber}`,
          discountAmount: `${newItem?.t3DiscountAmount}`,
          discountPercentage: `${newItem?.t3DiscountPercentage}`,
        },
        {
          amount: `${newItem.tenure2Premium}`,
          duration: "/2yrs",
          quoteNumber: `${newItem.tenure2QuoteNumber}`,
          discountAmount: `${newItem?.t2DiscountAmount}`,
          discountPercentage: `${newItem?.t2DiscountPercentage}`,
        },
        {
          amount: `${newItem.tenure1Premium}`,
          duration: "/1yr",
          quoteNumber: `${newItem.tenure1QuoteNumber}`,
          discountAmount: `${newItem?.t1DiscountAmount}`,
          discountPercentage: `${
            newItem?.t1DiscountPercentage ? newItem?.t1DiscountPercentage : ""
          }`,
        },
      ]);
    } catch (error) {
      console.error(error, "Error in getQuoteForSingleProduct api!");
    } finally {
      setIsOverlayLoading(false);
      setIsRecalculate(false);
    }
  };

  const handleApply = (source) => {
    if (item?.productName.includes("Activ One VYTL") && source === "Buy Now") {
      //check wether atleast one chronicDises is selcted for any member in VYTL products
      const isChronicDiseaseSelected = Object.values(chronicDiseasesData).some(
        (diseases) => diseases && diseases.length > 0
      );
      if (!isChronicDiseaseSelected) {
        Toast.show({
          type: "error",
          position: "bottom",
          text1: "Please select at least one chronic disease for a member",
          visibilityTime: 2000,
          bottomOffset: 100,
          swipeable: false,
        });
        return;
      }
    }

    const selectedPremium = premiumOptions[selectedPremiumAmountIndex];
    if (selectedPremium) {
      setPremiumAmount(selectedPremium.amount);
    }

    // console.log(
    //   "Apply clicked with:",
    //   source,
    //   "productFeaturesDATA",
    //   productFeaturesDATA
    // );
    const prevQuoteData =
      (productFeaturesDATA != null
        ? productFeaturesDATA.quoteData
        : formData?.quoteData) || {};

    const updatedInsuredMembersDetails =
      prevQuoteData?.insuredMemberDetails?.map((member) => {
        const updatedMember = { ...member };
        if (covers[member.relation]) {
          updatedMember.covers = covers[member.relation];
        }
        return updatedMember;
      }) || [];

    const updatedQuoteData = {
      ...prevQuoteData,
      premiumAmount: selectedPremium?.amount,
      tenure: tenure,
      selectedAddOns: covers,
      insuredMemberDetails: updatedInsuredMembersDetails,
    };

    if (productFeaturesDATA != null) {
      setProductFeaturesDATA((prevState) => ({
        ...prevState,
        quoteData: updatedQuoteData,
      }));
    } else {
      setFormData((prevState) => ({
        ...prevState,
        quoteData: updatedQuoteData,
      }));
    }

    if (source === "Buy Now" && !isRecalculate) {
      checkIsApplyClicked();
    } else if (source === "Add Covers") {
      isRecalculate
        ? getquoteforsingleproduct(updatedQuoteData)
        : setOpenAddCoversModal(false);
    }

    setCheckedStates("");
  };

  const appendForm = async (members, formJSON) => {
    // console.log(
    //   "Executed appendForm() methodname with members:",
    //   formData?.quoteData
    // );
    const diseaseMap = {};
    formData?.quoteData?.insuredMemberDetails.forEach((member) => {
      const { relation, chronicDiseases } = member;

      if (chronicDiseases) {
        Object.entries(chronicDiseases).forEach(([disease, hasDisease]) => {
          if (hasDisease) {
            if (!diseaseMap[disease]) {
              diseaseMap[disease] = [];
            }
            diseaseMap[disease].push(relation);
          }
        });
      }
    });
    const updatedProductFeaturesJSON = formJSON.map((control) => {
      if (control?.subControls && members.length > 0) {
        if (control?.type === "questionnaire") {
          let demoMember = control?.subControls.findIndex(
            (control) => control?.name === "demoMember"
          );
          let demoTypeIndex = control?.subControls.findIndex(
            (control) => control?.name === "demoType"
          );
          let doneButton = control?.subControls.find(
            (control) => control?.name === "doneButton"
          );

          control.subControls = [
            ...control?.subControls.slice(demoMember, demoMember + 1),
            ...control?.subControls.slice(demoTypeIndex, demoTypeIndex + 1),
          ];

          members.forEach((member) => {
            if (control?.subControls) {
              let tempMemberControl = { ...control.subControls[0] };
              let tempInnerControl = { ...control.subControls[1] };

              if (control.label?.toLowerCase().includes("pregnant")) {
                const isSpouseSelected =
                  tempInnerControl.innerArrayControl?.[0]?.[0]?.allowedRelations?.includes(
                    member?.relation
                  ) && member.memberGender === "F";

                if (!isSpouseSelected) {
                  tempInnerControl.visible = false;
                  return;
                }
              }
              if (tempMemberControl?.label && tempInnerControl?.label) {
                tempMemberControl.label = member?.relation;
                tempMemberControl.name = member?.relation.toLowerCase();
                tempInnerControl.label = member?.relation;
                tempInnerControl.name = member?.relation;
                tempInnerControl.visible = true;
              }
              control.subControls?.push(tempMemberControl);
              control.subControls?.push(tempInnerControl);
            }
          });

          control.subControls?.push(doneButton);

          return { ...control };
        } else if (
          control?.type === "chronicquestionnaire" &&
          diseaseMap.hasOwnProperty(control?.label)
        ) {
          control.visible = true;

          let demoMember = control?.subControls.findIndex(
            (control) => control?.name === "demoMember"
          );
          let demoTypeIndex = control?.subControls.findIndex(
            (control) => control?.name === "demoType"
          );
          let doneButton = control?.subControls.find(
            (control) => control?.name === "doneButton"
          );

          control.subControls = [
            ...control?.subControls.slice(demoMember, demoMember + 1),
            ...control?.subControls.slice(demoTypeIndex, demoTypeIndex + 1),
          ];

          diseaseMap[control?.label].forEach((member) => {
            // The formData have not initailsed sates for covers, so we need to initialize it later
            if (!formData.quoteData) {
              formData.quoteData = {};
            }
            if (!formData.quoteData[control?.name]) {
              formData.quoteData[control?.name] = {};
            }
            formData.quoteData[control.name][member.toLowerCase()] = true;

            if (control?.subControls) {
              let tempMemberControl = { ...control.subControls[0] };
              let tempInnerControl = { ...control.subControls[1] };
              if (tempMemberControl?.label && tempInnerControl?.label) {
                tempMemberControl.label = member;
                tempMemberControl.name = member?.toLowerCase();
                tempMemberControl.disabled = true;
                tempInnerControl.label = member;
                tempInnerControl.name = member;
                tempInnerControl.visible = true;
              }

              control.subControls?.push(tempMemberControl);
              control.subControls?.push(tempInnerControl);
            }
          });

          control.subControls?.push(doneButton);
          return { ...control };
        } else if (control?.type === "combinedCheckbox") {
          return {
            ...control,
            subControls: control?.subControls.map((subControl) => {
              if (
                subControl.type === "overlayControl" &&
                subControl?.innerSubControls
              ) {
                let demoMember = subControl?.innerSubControls.findIndex(
                  (control) => control?.name === "demoType"
                );
                let doneButton = subControl?.innerSubControls.find(
                  (control) => control?.name === "doneButton"
                );

                subControl.innerSubControls = [
                  ...subControl?.innerSubControls.slice(
                    demoMember,
                    demoMember + 1
                  ),
                ];

                members.forEach((member) => {
                  let tempMemberControl = JSON.parse(
                    JSON.stringify(subControl.innerSubControls[0])
                  );

                  if (
                    tempMemberControl?.label &&
                    tempMemberControl?.name &&
                    tempMemberControl?.coreControls
                  ) {
                    tempMemberControl.label = member?.relation;
                    tempMemberControl.name = member?.relation;
                    tempMemberControl.coreControls[0].label = member?.relation;
                  }

                  subControl?.innerSubControls?.push(tempMemberControl);
                });

                subControl?.innerSubControls?.push(doneButton);
                return { ...subControl };
              }

              return { ...subControl };
            }),
          };
        }
      }

      return control;
    });

    setProductFeaturesJSON(updatedProductFeaturesJSON);
  };

  const onPressSelectedAddOn = async () => {
    if (productFeaturesJSON) {
      // Already fetched, just open modal
      console.log("Product features JSON already available, opening modal");
      setBottomSheetSource("Add-Ons");
      setOpenAddCoversModal(true);
      return;
    }

    try {
      setIsOverlayLoading(true);
      const response = await getProductFeaturesFormData(item?.productId);
      setInitializeFormFlag(true);
      appendForm(formData?.quoteData?.insuredMemberDetails, response);
      // setTimeout(() => setCalculatePremium(true), 1000);
      setBottomSheetSource("Add-Ons");
      setOpenAddCoversModal(true);
    } catch (error) {
      Toast.show({
        type: "error",
        text1: "Error fetching product features",
        text2: error.message,
        position: "bottom",
        visibilityTime: 2000,
        bottomOffset: 100,
      });
    } finally {
      setIsOverlayLoading(false);
    }
  };

  // useEffect(() => {
  //   if (calculatePremium) {
  //     getquoteforsingleproduct(productFeaturesDATA?.quoteData);
  //   }
  // }, [calculatePremium]);

  //---------------------------------------AddOn's YATRA---------------------------------------------

  const changeControlVisibility = (controlName, visibility) => {
    setProductFeaturesJSON((prevFormControls) => {
      return prevFormControls.map((control) => {
        if (control.name === controlName) {
          return {
            ...control,
            visible: visibility,
          };
        }
        return control;
      });
    });
  };

  const disableForAllOtherMembers = (arg) => {
    let coverControl = arg?.[0];
    let addOnControl = null;
    let addOnCoverControl = null;
    let addOnDetailsControl = null;
    let addOnIdControl = null;
    let addOnCoverNameControl = null;

    if (arg?.length >= 3) {
      addOnControl = _.cloneDeep(arg[2]);
      addOnControl?.subControls?.forEach((control) => {
        if (control?.name === "addOnCover") {
          addOnCoverControl = control;
        }
        if (control?.name === "addOnDetails") {
          addOnDetailsControl = control;
        }
        if (control?.name === "addOnId") {
          addOnIdControl = control;
        }
        if (control?.name === "optionalCoverName") {
          addOnCoverNameControl = control;
        }
      });
    }

    if (
      coverControl?.name &&
      productFeaturesDATA?.quoteData?.memberPolicyType === "Family Floater"
    ) {
      setDisabledCovers((prev) => {
        if (prev?.includes(coverControl.name)) {
          // console.log(coverControl.name, "CoverControl already disabled:");
          return prev;
        }

        // console.log(coverControl.name, "Adding new disabled cover:");
        return [...prev, coverControl.name];
      });
    } else if (
      coverControl?.name &&
      productFeaturesDATA?.quoteData?.productName === "Activ Secure" &&
      productFeaturesDATA?.quoteData?.memberPolicyType === "Multi Individual"
    ) {
      setDisabledCovers((prev) => {
        if (prev?.includes(coverControl.name)) {
          // console.log(coverControl.name, "CoverControl already disabled:");
          return prev;
        }

        // console.log(coverControl.name, "Adding new disabled cover:");
        if (addOnControl) {
          return [...prev, addOnControl?.name]; // *To disable memberCheckbox for Activ Secure Product
        }
        return [...prev, coverControl.name];
      });
    } else if (
      coverControl?.name &&
      productFeaturesDATA?.quoteData?.memberPolicyType === "Multi Individual"
    ) {
      setDisabledCovers((prev) => {
        if (!prev?.includes(coverControl.name)) {
          return prev;
        }

        // console.log(coverControl.name, "Removing disabled cover:");
        return prev.filter((name) => name !== coverControl.name);
      });
    }
  };

  const memberSumInsuredValidationMethod = async (
    memberSumInsuredValidationRule
  ) => {
    console.log(
      "memberSumInsuredValidationMethod: ",
      memberSumInsuredValidationRule
    );
    let minValue = null;
    let isSelf = null;
    setTimeout(() => {
      // console.log(
      //   "Executing memberSumInsuredValidationMethod() state update JSON"
      // );
      setProductFeaturesJSON((prevForm) => {
        const updatedForm = prevForm.map((control) => {
          if (control.name !== "accident") return control;

          return {
            ...control,
            subControls: control.subControls?.map((subControl) => {
              if (subControl.name !== "addOnDetails") return subControl;

              return {
                ...subControl,
                innerSubControls: subControl.innerSubControls?.map(
                  (innerSubControl) => {
                    const isKid =
                      innerSubControl.name?.includes("Son") ||
                      innerSubControl.name?.includes("Daughter");

                    const matchingMember =
                      productFeaturesDATA?.quoteData?.insuredMemberDetails?.find(
                        (member) => member?.relation === innerSubControl.name
                      );

                    let minSumInsured, maxSumInsured;

                    if (isKid) {
                      const memberRules = memberSumInsuredValidationRule.kids;
                      ({ maxSumInsured, minSumInsured } = memberRules);

                      if (
                        memberRules.ageBasedRules &&
                        parseInt(matchingMember?.memberAge || "0", 10) <
                          memberRules.ageBasedRules.ageThreshold
                      ) {
                        maxSumInsured = memberRules.ageBasedRules.maxSumInsured;
                        minSumInsured = memberRules.ageBasedRules.minSumInsured;
                      }
                    } else if (
                      innerSubControl.name !== "demoType" &&
                      innerSubControl.name !== "doneButton"
                    ) {
                      const memberRules = memberSumInsuredValidationRule.adults;
                      ({ maxSumInsured, minSumInsured } = memberRules);

                      if (
                        memberRules.proposerSIRule &&
                        matchingMember?.relation === "Self" &&
                        matchingMember.relation ===
                          memberRules.proposerSIRule.memberName
                      ) {
                        maxSumInsured =
                          memberRules.proposerSIRule.maxSumInsured;
                        minSumInsured =
                          memberRules.proposerSIRule.minSumInsured;
                        isSelf = true;
                        minValue = minSumInsured;
                      }

                      if (
                        memberRules.ageBasedRules &&
                        parseInt(matchingMember?.memberAge || "0", 10) <
                          memberRules.ageBasedRules.ageThreshold
                      ) {
                        maxSumInsured = memberRules.ageBasedRules.maxSumInsured;
                        minSumInsured = memberRules.ageBasedRules.minSumInsured;
                      }
                    } else {
                      return innerSubControl;
                    }

                    return {
                      ...innerSubControl,
                      coreControls: innerSubControl.coreControls?.map(
                        (coreControl) => {
                          if (coreControl.name !== "addOnSumInsured")
                            return coreControl;

                          return {
                            ...coreControl,
                            options: coreControl.options?.filter(
                              (option) =>
                                option.value >= minSumInsured &&
                                option.value <= maxSumInsured
                            ),
                          };
                        }
                      ),
                    };
                  }
                ),
              };
            }),
          };
        });

        return updatedForm;
      });

      if (isSelf && minValue) {
        // console.log(
        //   "Executing memberSumInsuredValidationMethod() state update DATA"
        // );
        setProductFeaturesDATA((prevData) => {
          const updatedSelfArray =
            prevData?.quoteData?.accident?.addOnDetails?.Self?.map((item) => {
              if (item?.addOnSumInsured !== undefined) {
                return {
                  ...item,
                  addOnSumInsured: minValue,
                };
              }
              return item;
            }) || [];

          const updatedInsuredMembers =
            prevData?.quoteData?.insuredMemberDetails?.map((member) => {
              if (member.relation !== "Self") return member;

              return {
                ...member,
                covers: member.covers?.map((cover) => {
                  if (cover.coverId !== "ADPTD") return cover;

                  return {
                    ...cover,
                    value: minValue,
                  };
                }),
              };
            }) || [];
          return {
            ...prevData,
            quoteData: {
              ...prevData?.quoteData,
              accident: {
                ...prevData?.quoteData?.accident,
                addOnDetails: {
                  ...prevData?.quoteData?.accident?.addOnDetails,
                  Self: updatedSelfArray,
                },
              },
              insuredMemberDetails: updatedInsuredMembers,
            },
          };
        });
      }
    }, 100);
  };

  const zoneWiseOptionRuleValidation = (optionsRule, control) => {
    if (!control?.name || !optionsRule?.zones) return;

    const clonedControl = _.cloneDeep(control);

    setProductFeaturesDATA((prev) => {
      const updated = _.cloneDeep(prev);
      if (!updated.quoteData) {
        updated.quoteData = {};
      }
      const coverName = clonedControl.name;
      const addOnDetails = updated.quoteData[coverName]?.addOnDetails || {};
      const insuredMembers = updated.quoteData.insuredMemberDetails || [];

      Object.keys(addOnDetails).forEach((relation) => {
        const memberArray = addOnDetails[relation];
        const matchingMember = insuredMembers.find(
          (member) => member.relation === relation
        );

        if (!matchingMember) return;

        const selectedZone = matchingMember.zone;
        const zoneConfig = optionsRule.zones[selectedZone];
        if (!zoneConfig) return;

        const allowedOptionLabel = zoneConfig.selectedOption;

        memberArray.forEach((memberObj) => {
          const currentValue = memberObj?.addOnSumInsured;

          if (currentValue !== allowedOptionLabel) {
            memberObj.addOnSumInsured = allowedOptionLabel;

            // Update the productFeaturesJSON options for tooltips and value setting
            if (clonedControl?.subControls) {
              clonedControl.subControls.forEach((subCtrl) => {
                if (
                  subCtrl.name === "addOnDetails" &&
                  Array.isArray(subCtrl.innerSubControls)
                ) {
                  subCtrl.innerSubControls.forEach((innerSubCtrl) => {
                    if (
                      innerSubCtrl.name === relation &&
                      Array.isArray(innerSubCtrl.coreControls)
                    ) {
                      innerSubCtrl.coreControls.forEach((coreCtrl) => {
                        if (
                          coreCtrl.name === "addOnSumInsured" &&
                          Array.isArray(coreCtrl.options)
                        ) {
                          coreCtrl.options.forEach((option) => {
                            if (option.name === allowedOptionLabel) {
                              option.visibleToolTipTable = true;
                              coreCtrl.value = option.value;
                            } else {
                              option.visibleToolTipTable = false;
                            }
                          });
                        }
                      });
                    }
                  });
                }
              });
            }
          }
          // Always disable the input field (as per original logic)
          memberObj.addOnSumInsuredDisabled = true;
        });
      });

      updated.quoteData[coverName].addOnDetails = addOnDetails;
      return updated;
    });

    // Update productFeaturesJSON after productFeaturesDATA?.quoteData
    setTimeout(() => {
      setProductFeaturesJSON((prevState) => {
        const updatedState = prevState.map((ctrl) => {
          if (ctrl?.name === control.name) {
            return clonedControl;
          }
          return ctrl;
        });
        return updatedState;
      });
    }, 0);

    // Optional: Disable for all other members if needed (stub)
    if (methods.disableForAllOtherMembers) {
      disableForAllOtherMembers(control);
    }
  };

  const zoneWiseHideOptionsValidation = (optionsRule, control) => {
    if (!control?.name || !optionsRule?.zones) return;

    const clonedControl = _.cloneDeep(control);

    setProductFeaturesDATA((prev) => {
      const updated = _.cloneDeep(prev);
      if (!updated.quoteData) {
        updated.quoteData = {};
      }
      const coverName = clonedControl.name;
      const addOnDetails = updated.quoteData[coverName]?.addOnDetails || {};
      const insuredMembers = updated.quoteData.insuredMemberDetails || [];

      Object.keys(addOnDetails).forEach((relation) => {
        const memberArray = addOnDetails[relation];
        const matchingMember = insuredMembers.find(
          (member) => member.relation === relation
        );

        if (!matchingMember) return;

        const selectedZone = matchingMember.zone;

        const allowedOptionNames = optionsRule.zones[selectedZone];
        if (!allowedOptionNames) return;

        memberArray.forEach((memberObj) => {
          const currentValue = memberObj?.addOnSumInsured;

          // Filter options based on allowed ones for this zone
          if (clonedControl?.subControls) {
            clonedControl.subControls.forEach((subCtrl) => {
              if (
                subCtrl.name === "addOnDetails" &&
                Array.isArray(subCtrl.innerSubControls)
              ) {
                subCtrl.innerSubControls.forEach((innerSubCtrl) => {
                  if (
                    innerSubCtrl.name === relation &&
                    Array.isArray(innerSubCtrl.coreControls)
                  ) {
                    innerSubCtrl.coreControls.forEach((coreCtrl) => {
                      if (
                        coreCtrl.name === "addOnSumInsured" &&
                        Array.isArray(coreCtrl.options)
                      ) {
                        // Filter options
                        coreCtrl.options = coreCtrl.options.filter((option) =>
                          allowedOptionNames.includes(option.name)
                        );
                        const isOptionAllowed = coreCtrl.options.some(
                          (option) => option.value === currentValue
                        );

                        if (!isOptionAllowed && coreCtrl.options.length > 0) {
                          const defaultOptionValue = coreCtrl.options[0]?.value;
                          memberObj.addOnSumInsured = defaultOptionValue;
                          coreCtrl.value = defaultOptionValue;
                        }
                      }
                    });
                  }
                });
              }
            });
          }
        });
      });
      updated.quoteData[coverName].addOnDetails = addOnDetails;
      return updated;
    });

    // Update productFeaturesJSON after productFeaturesDATA?.quoteData
    setTimeout(() => {
      setProductFeaturesJSON((prevState) => {
        const updatedState = prevState.map((ctrl) =>
          ctrl?.name === control.name ? clonedControl : ctrl
        );
        return updatedState;
      });
    }, 0);

    // Optional: Disable for all other members if needed
    if (methods.disableForAllOtherMembers) {
      disableForAllOtherMembers(control);
    }
  };

  const setOptions = (options, name, member, coverName) => {
    // console.log("Setting options for:", name, "with coverName:", coverName);
    if (options === undefined || options === null) return;
    // *For Deductible cover
    let deductibleData = null;
    if (productFeaturesDATA?.quoteData?.deductible) {
      deductibleData = _.cloneDeep(productFeaturesDATA?.quoteData?.deductible);
    }
    setProductFeaturesJSON((prevState) => {
      return prevState.map((control) => {
        // console.log("Setting options for control:", control.name, control);
        if (control?.dynamicControls) {
          return {
            ...control,
            dynamicControls: control.dynamicControls.map((dynamicControl) => {
              dynamicControl = dynamicControl.map((innerCtrl) => {
                if (innerCtrl.name === name) {
                  return {
                    ...innerCtrl,
                    options: options,
                  };
                }
                return innerCtrl;
              });
              return dynamicControl;
            }),
          };
        } else if (control?.subControls && control?.name !== coverName) {
          return {
            ...control,
            subControls: control.subControls.map((subControl) => {
              if (
                subControl.name === "addOnCover" &&
                control.name === "deductible"
              ) {
                subControl.value = true;
                subControl.disabled = true;

                if (
                  deductibleData &&
                  deductibleData.hasOwnProperty("addOnCover")
                ) {
                  deductibleData.addOnCover = true;

                  Object.keys(deductibleData.addOnDetails).forEach(
                    (relationKey) => {
                      const detailsArray =
                        deductibleData.addOnDetails[relationKey];

                      if (Array.isArray(detailsArray)) {
                        detailsArray.forEach((item) => {
                          if (item.hasOwnProperty("memberCheckbox")) {
                            item.memberCheckbox = true;
                          }
                          if (item.hasOwnProperty("addOnSumInsured")) {
                            item.addOnSumInsured = options?.[0]?.value ?? "";
                          }
                        });
                      }
                    }
                  );
                }
              }

              if (subControl?.innerSubControls) {
                return {
                  ...subControl,
                  innerSubControls: subControl.innerSubControls.map(
                    (innerSub, idx) => {
                      if (innerSub?.coreControls && innerSub.name === member) {
                        return {
                          ...innerSub,
                          coreControls: innerSub.coreControls.map((core) => {
                            if (core.name === name) {
                              if (
                                core.name === "addOnSumInsured" &&
                                productFeaturesDATA?.quoteData
                                  ?.memberPolicyType === "Family Floater"
                              ) {
                                return {
                                  ...core,
                                  options: options,
                                  onChangeMethod:
                                    "autoSelectControlValueForAllMembers",
                                  disabled: idx > 1,
                                };
                              }

                              const { onChangeMethod, ...rest } = core;
                              return {
                                ...rest,
                                ...(onChangeMethod !==
                                  "autoSelectControlValueForAllMembers" && {
                                  onChangeMethod,
                                }),
                                options: options,
                                disabled: false,
                              };
                            }

                            if (
                              deductibleData &&
                              core.name === "memberCheckbox"
                            ) {
                              return {
                                ...core,
                                disabled: true,
                              };
                            }

                            return core;
                          }),
                        };
                      } else {
                        return innerSub;
                      }
                    }
                  ),
                };
              } else {
                return subControl;
              }
            }),
          };
        } else if (control?.subControls && control?.name === coverName) {
          return {
            ...control,
            subControls: control.subControls.map((subControl) => {
              if (subControl?.innerSubControls) {
                return {
                  ...subControl,
                  innerSubControls: subControl.innerSubControls.map(
                    (innerSub) => {
                      if (innerSub?.coreControls && innerSub.name === member) {
                        return {
                          ...innerSub,
                          coreControls: innerSub.coreControls.map((core) => {
                            if (core.name === name) {
                              return {
                                ...core,
                                options: options,
                              };
                            }
                            return core;
                          }),
                        };
                      } else {
                        return innerSub;
                      }
                    }
                  ),
                };
              } else {
                return subControl;
              }
            }),
          };
        } else if (control.name === name) {
          return {
            ...control,
            options: options,
          };
        }

        return control;
      });
    });

    if (deductibleData) {
      setProductFeaturesDATA((prevData) => {
        return {
          ...prevData,
          quoteData: {
            ...prevData?.quoteData,
            deductible: deductibleData,
          },
        };
      });
    }
  };

  const handleFormDataChangeFunction = (name, value) => {
    setProductFeaturesDATA((prev) => ({
      ...prev,
      quoteData: {
        ...quoteData,
        [name]: value,
      },
    }));
    setValidationMessages((prevErrors) => ({ ...prevErrors, [name]: false }));
  };

  const changeMainFormDependentControls = (
    selectedObj,
    visibility,
    member,
    coverName,
    memberIndex
  ) => {
    // ! Below code block is to call the getPremiumAmount

    let key;
    if (Array.isArray(selectedObj)) {
      key = selectedObj[0]; // ! made 0 to 1 as changed in DropDownComponent
      selectedObj = selectedObj[1]; // ! made 1 to 0 as changed in DropDownComponent
      if (isJsonObject(selectedObj)) {
        selectedObj = JSON.parse(selectedObj);
      }
    }

    if (key == "idProof") {
      const { dependentControls, ...rest } = selectedObj;
      handleFormDataChangeFunction(key, JSON.stringify(rest));
    } else if (key) {
      handleFormDataChangeFunction(key, selectedObj);
    }
    // if (member) console.log("member: ", member);
    // if (memberIndex >= 0) console.log("member Index: ", memberIndex);
    if (selectedObj?.dependentControls || selectedObj?.dependentAddOnControls) {
      const { dependentControls, dependentAddOnControls, ...rest } =
        selectedObj;
      let mapControls = dependentControls || dependentAddOnControls;
      // setInitializeFormFlag(false);
      mapControls.forEach((dependent) => {
        // Extract control name and visibility from either string or object
        const dependentName =
          typeof dependent === "string"
            ? dependent
            : dependent?.name ?? dependent?.dependentAddOnName;
        const dependentVisibility =
          typeof dependent === "string"
            ? visibility
            : dependent?.dependentAddOnName && visibility
            ? visibility
            : dependent.visibility;
        // console.log(
        //   "dependentName, dependentVisibility: ",
        //   dependentName,
        //   dependentVisibility
        // );
        setProductFeaturesJSON((prevState) => {
          const updatedFormJson = prevState.map((control) => {
            if (control.name === dependentName) {
              return {
                ...control,
                visible:
                  dependentName == selectedObj?.name
                    ? false
                    : dependentVisibility,
              };
            }
            if (control.subControls && control?.name == coverName) {
              // console.log("sub control: ", control.name);
              return {
                ...control,
                subControls: control?.subControls?.map((subControl) => {
                  if (subControl?.innerSubControls) {
                    return {
                      ...subControl,
                      innerSubControls: subControl?.innerSubControls?.map(
                        (innerSubControl, idx) => {
                          if (
                            idx > 0 &&
                            innerSubControl?.coreControls &&
                            innerSubControl?.name == member
                          ) {
                            return {
                              ...innerSubControl,
                              coreControls: innerSubControl?.coreControls?.map(
                                (coreControl) => {
                                  if (coreControl.name === dependentName) {
                                    // console.log(
                                    //   dependentName,
                                    //   dependentVisibility,
                                    //   " dependent fields"
                                    // );
                                    if (
                                      !dependentVisibility &&
                                      coreControl.dependentControls
                                    ) {
                                      changeMainFormDependentControls(
                                        coreControl,
                                        false,
                                        member,
                                        coverName
                                      );
                                    }
                                    return {
                                      ...coreControl,
                                      visible: dependentVisibility,
                                    };
                                  }
                                  return coreControl;
                                }
                              ),
                            };
                          }
                          return innerSubControl;
                        }
                      ),
                    };
                  } else if (
                    subControl?.innerControls &&
                    subControl?.name == member
                  ) {
                    return {
                      ...subControl,
                      innerControls: subControl?.innerControls?.map(
                        (innerControl, idx) => {
                          if (innerControl.name === dependentName) {
                            // console.log(
                            //   dependentName,
                            //   dependentVisibility,
                            //   member,
                            //   control.label,
                            //   " dependent fieldss"
                            // );
                            return {
                              ...innerControl,
                              visible: dependentVisibility ? true : false,
                            };
                          } else {
                            return innerControl;
                          }
                        }
                      ),
                    };
                  }
                  return subControl;
                }),
              };
            }
            if (
              control.name == "nextNotWork" &&
              (dependentName === "nextOffline" ||
                dependentName === "nextOnline")
            ) {
              control.visible = false;
              return {
                ...control,
                visible: false,
              };
            }
            return control;
          });
          return updatedFormJson;
        });
      });
      // ! commented this to solve the issue of not showing the dependent controls for chronic
      // setInitializeFormFlag(true);
    }
  };

  // *To merge covers of batchUpdate from global state to the insuredMembers in productFeaturesDATA?.quoteData
  const mergeCoversIntoDynamicForm = () => {
    const globalCoversByRelation = modifiedInsuredMembersVar();

    if (
      !productFeaturesDATA?.quoteData?.insuredMemberDetails ||
      !Array.isArray(productFeaturesDATA?.quoteData.insuredMemberDetails)
    ) {
      console.warn("Invalid or missing insuredMemberDetails.");
      return;
    }

    const updatedData = _.cloneDeep(productFeaturesDATA?.quoteData);

    updatedData.insuredMemberDetails = updatedData.insuredMemberDetails.map(
      (member) => {
        const { relation, covers: existingCovers = [] } = member;

        const newCoversFromGlobal = globalCoversByRelation?.[relation];

        if (!relation || !Array.isArray(newCoversFromGlobal)) {
          return member; // no update needed
        }

        let occupationCode = "";
        let natureOfDutyCode = "";

        const updatedCovers = [...existingCovers];

        newCoversFromGlobal.forEach((incomingCover) => {
          const index = updatedCovers.findIndex(
            (existingCover) => existingCover.coverId === incomingCover.coverId
          );

          if (incomingCover?.coverId === "PA") {
            occupationCode = (() => {
              try {
                return (
                  JSON.parse(
                    updatedData?.accident?.addOnDetails?.[relation]?.find(
                      (i) => i.occupation
                    )?.occupation
                  )?.value || null
                );
              } catch {
                return "";
              }
            })();
            natureOfDutyCode = (() => {
              try {
                return (
                  JSON.parse(
                    updatedData?.accident?.addOnDetails?.[relation]?.find(
                      (i) => i.occupationRisk
                    )?.occupationRisk
                  )?.value || null
                );
              } catch {
                return "";
              }
            })();
          }

          if (index !== -1) {
            const existingCover = updatedCovers[index];
            if (!_.isEqual(existingCover.value, incomingCover.value)) {
              updatedCovers[index] = {
                ...existingCover,
                ...incomingCover, // update value (and optionally name)
              };
            }
          } else {
            // Add new cover if not found
            updatedCovers.push({ ...incomingCover });
          }
        });

        return {
          ...member,
          covers: updatedCovers,
          natureOfDutyCode: natureOfDutyCode || member?.natureOfDutyCode || "",
          occupationCode: occupationCode || member?.occupationCode || "",
        };
      }
    );

    setProductFeaturesDATA((prev) => ({
      ...prev,
      quoteData: updatedData,
    }));
  };

  useEffect(() => {
    mergeCoversIntoDynamicForm();
  }, [modifiedInsuredMembers]);

  useEffect(() => {
    currentCoversOptions = coversOptionsVar();
    if (currentCoversOptions) {
      Object.entries(currentCoversOptions).forEach(([coverName, value]) => {
        setProductFeaturesJSON((prevState) => {
          return prevState?.map((control) => {
            if (control?.subControls && control?.name === coverName) {
              return {
                ...control,
                subControls: control?.subControls?.map((subControl) => {
                  if (subControl?.innerSubControls) {
                    return {
                      ...subControl,
                      innerSubControls: subControl?.innerSubControls?.map(
                        (innerSub) => {
                          if (
                            innerSub?.coreControls &&
                            innerSub.name === value?.memberName
                          ) {
                            return {
                              ...innerSub,
                              coreControls: innerSub?.coreControls?.map(
                                (core) => {
                                  if (core.name === value?.fieldName) {
                                    return {
                                      ...core,
                                      options: value?.options,
                                    };
                                  }
                                  return core;
                                }
                              ),
                            };
                          }
                          return innerSub;
                        }
                      ),
                    };
                  } else {
                    return subControl;
                  }
                }),
              };
            }
            return control;
          });
        });
      });
    }
  }, [coversOptions]);

  // *HIDE THE ADD ONS THAT NEEDS TO BE HIDDEN BASED ON sumInsured-level defaultAddon
  useEffect(() => {
    if (hiddenAddOns?.length) {
      setTimeout(() => {
        setProductFeaturesJSON((prevState) => {
          const updatedState = prevState.map((ctrl) => {
            if (hiddenAddOns.includes(ctrl?.name)) {
              return {
                ...ctrl,
                visible: false,
              };
            }
            return ctrl;
          });
          return updatedState;
        });

        setHiddenAddOns([]);
      }, 0);
    }
  }, [hiddenAddOns]);

  useEffect(() => {
    if (productFeaturesDATA?.quoteData?.insuredMemberDetails?.length > 0) {
      productFeaturesDATA?.quoteData?.insuredMemberDetails?.map(
        (member, index) => {
          const relation = member?.relation;
          if (member?.covers?.length > 0) {
            // console.log(member.covers, " - ", relation, " - - ", covers);
            setCovers((prevCovers) => ({
              ...prevCovers,
              [relation]: member?.covers,
            }));
          }
        }
      );
    }
  }, [productFeaturesDATA?.quoteData?.insuredMemberDetails]);

  // *SHOW THE ADD ONS THAT NEEDS TO BE SHOWN BASED ON sumInsured-level defaultAddon
  useEffect(() => {
    if (visibleAddOns?.length) {
      setTimeout(() => {
        setProductFeaturesJSON((prevState) => {
          const updatedState = prevState.map((ctrl) => {
            if (
              visibleAddOns.includes(ctrl?.name) &&
              ctrl.hasOwnProperty("visible") &&
              !ctrl.visible
            ) {
              return {
                ...ctrl,
                visible: true,
              };
            }
            return ctrl;
          });
          return updatedState;
        });

        setVisibleAddOns([]);
      }, 0);
    }
  }, [visibleAddOns]);

  useEffect(() => {
    modifiedInsuredMembersVar([{}]);
    coversOptionsVar({});
  }, [openAddCoversModal]);

  const genderRuleValidation = (genderRule, control) => {
    let addOnControl = _.cloneDeep(control[0]);
    let addOnCoverControl = null;
    let addOnDetailsControl = null;
    const minAge = genderRule?.minAgeThreshold;
    addOnControl?.subControls?.forEach((control) => {
      if (control?.name === "addOnCover") {
        addOnCoverControl = control;
      }
      if (control?.name === "addOnDetails") {
        addOnDetailsControl = control;
      }
    });

    if (addOnDetailsControl) {
      addOnDetailsControl?.innerSubControls?.map((member, index, arr) => {
        if (member.name === "demoType" || member.name === "doneButton") {
          return member;
        }

        const matchingMember = _.cloneDeep(
          productFeaturesDATA?.quoteData?.insuredMemberDetails?.find(
            (insuredMember) => member?.name === insuredMember.relation
          )
        );

        // Clone coreControls first
        let updatedCoreControls = [...member.coreControls];

        const memberControlCheckboxIndex = updatedCoreControls.findIndex(
          (control) => control.name === "memberCheckbox"
        );

        const addOnSumInsuredControl = member?.coreControls?.find(
          (control) => control.name === "addOnSumInsured"
        );

        const memberControlCheckbox =
          updatedCoreControls[memberControlCheckboxIndex];

        if (
          matchingMember &&
          (matchingMember?.memberGender != genderRule.applicableGender ||
            parseInt(matchingMember.memberAge) < minAge)
        ) {
          if (memberControlCheckbox) {
            memberControlCheckbox.disabled = true;
          }
          if (addOnSumInsuredControl) {
            addOnSumInsuredControl.disabled = true;
          }
        }

        setTimeout(() => {
          setProductFeaturesJSON((prevState) => {
            const updatedState = prevState.map((ctrl) => {
              if (ctrl?.name === addOnControl?.name) {
                return {
                  ...ctrl,
                  subControls: ctrl?.subControls?.map((subCtrl) => {
                    if (subCtrl?.name === "addOnCover") {
                      return { ...addOnCoverControl };
                    }
                    if (subCtrl?.name === "addOnDetails") {
                      return { ...addOnDetailsControl };
                    }
                    return subCtrl;
                  }),
                };
              }
              return ctrl;
            });
            return updatedState;
          });
        }, 0);
      });
    }
  };

  const zoneRuleCoverValidation = (zoneRule, control) => {
    let addOnControl = _.cloneDeep(control[0]);
    let addOnCoverControl = null;
    let addOnDetailsControl = null;
    addOnControl?.subControls?.forEach((control) => {
      if (control?.name === "addOnCover") {
        addOnCoverControl = control;
      }
      if (control?.name === "addOnDetails") {
        addOnDetailsControl = control;
      }
    });

    if (!addOnDetailsControl) return;

    let isAnyMemberEligible = false;

    addOnDetailsControl?.innerSubControls?.map((member, index, arr) => {
      if (member.name === "demoType" || member.name === "doneButton") {
        return member;
      }

      const matchingMember = _.cloneDeep(
        productFeaturesDATA?.quoteData?.insuredMemberDetails?.find(
          (insuredMember) => member?.name === insuredMember.relation
        )
      );

      if (!matchingMember) return;

      const selectedZone = matchingMember.zone;
      const selectedSumInsured = parseInt(matchingMember?.sumInsured, 10);
      const zoneConfig = zoneRule.zones[selectedZone];

      if (!zoneConfig) return;

      const minSumInsured = zoneConfig.minSumInsured;
      const maxSumInsured = zoneConfig.maxSumInsured;

      // Clone coreControls first
      let updatedCoreControls = [...member.coreControls];

      const memberControlCheckboxIndex = updatedCoreControls.findIndex(
        (control) => control.name === "memberCheckbox"
      );

      const memberControlCheckbox =
        updatedCoreControls[memberControlCheckboxIndex];

      if (
        memberControlCheckbox &&
        (selectedSumInsured < minSumInsured ||
          selectedSumInsured > maxSumInsured)
      ) {
        memberControlCheckbox.disabled = true;
      } else {
        memberControlCheckbox.disabled = false;
        isAnyMemberEligible = true;
      }

      if (productFeaturesDATA?.quoteData?.tenure && isAnyMemberEligible) {
        addOnControl.visible =
          productFeaturesDATA?.quoteData?.tenure == 1 ? false : true;
      } else {
        addOnControl.visible = isAnyMemberEligible;
      }

      disableForAllOtherMembers(control);

      setTimeout(() => {
        setProductFeaturesJSON((prevState) => {
          const updatedState = prevState.map((ctrl) => {
            if (ctrl?.name === addOnControl?.name) {
              return {
                ...addOnControl, // *Changed ctrl to addOnControl to save the updated control
                subControls: ctrl?.subControls?.map((subCtrl) => {
                  if (subCtrl?.name === "addOnCover") {
                    return { ...addOnCoverControl };
                  }
                  if (subCtrl?.name === "addOnDetails") {
                    return { ...addOnDetailsControl };
                  }
                  return subCtrl;
                }),
              };
            }
            return ctrl;
          });
          return updatedState;
        });
      }, 0);
    });
  };

  const defaultAddOn = async (control) => {
    // console.log(
    //   "Executed defaultAddOn() methodname with control:",
    //   control,
    //   productFeaturesDATA?.quoteData
    // );
    let addOnControl = _.cloneDeep(control[0]);
    let addOnCoverControl = null;
    let addOnDetailsControl = null;
    let addOnIdControl = null;
    let addOnCoverNameControl = null;
    addOnControl?.subControls?.forEach((control) => {
      if (control?.name === "addOnCover") {
        addOnCoverControl = control;
      }
      if (control?.name === "addOnDetails") {
        addOnDetailsControl = control;
      }
      if (control?.name === "addOnId") {
        addOnIdControl = control;
      }
      if (control?.name === "optionalCoverName") {
        addOnCoverNameControl = control;
      }
    });
    let addOnData = productFeaturesDATA?.quoteData?.[addOnControl?.name];
    let modifiedInsuredMemberDetails = _.cloneDeep(
      productFeaturesDATA?.quoteData?.insuredMemberDetails
    );
    if (!addOnDetailsControl || !addOnData) {
      console.log("Add-on details control or data is not found.");
      return;
    }
    // console.log(
    //   "asdfghjkl: ",
    //   "addOnData: ",
    //   addOnData,
    //   // "\n addOnCoverControl: ",
    //   // addOnCoverControl,
    //   "\n addOnDetailsControl: ",
    //   addOnDetailsControl,
    //   "\n addOnIdControl: ",
    //   addOnIdControl,
    //   "\n addOnCoverNameControl: ",
    //   addOnCoverNameControl
    // );
    const updateAddOnData = (key, value, member) => {
      // console.log("updateAddOnData:: ", key, member, addOnData);
      if (addOnData?.["addOnDetails"]?.[member]) {
        const memberData = addOnData?.["addOnDetails"]?.[member];

        if (Array.isArray(memberData)) {
          const itemToUpdate = memberData.find((obj) =>
            obj.hasOwnProperty(key)
          );
          if (itemToUpdate) {
            itemToUpdate[key] = value;
          }
          // console.log("addOnDataa after: ", addOnData);
        }
      }
    };
    if (addOnCoverNameControl?.value.includes("Personal Accident")) {
      let shouldEnableAddOnCover = false;
      let isSelfPresent = false;
      let cityLevelDisabled = false;
      let isCityValidationApplicable = false;

      const ageValidationRule = addOnControl.validationRules?.find(
        (rule) => rule.type === "ageValidation"
      );
      if (ageValidationRule) {
        const data = await checkForAgeValidations(addOnControl);
        addOnData = data[0];
      }
      const memberSumInsuredValidationRule = addOnControl.validationRules?.find(
        (rule) => rule.type === "memberLevelSumInsured"
      );
      if (memberSumInsuredValidationRule) {
        await memberSumInsuredValidationMethod(memberSumInsuredValidationRule);
      }

      const zoneValidationRule = addOnControl.validationRules?.find(
        (rule) => rule.type === "zoneWiseValidation"
      );
      const portabilityValidationRule = addOnControl.validationRules?.find(
        (rule) => rule.type === "portability"
      );

      const isPortabilityRuleAvailable =
        portabilityValidationRule &&
        productFeaturesDATA.quoteData["typeOfBusiness"] === "Roll Over";

      const cityValidationRule = addOnControl?.validationRules?.find(
        (rule) => rule.type === "cityWiseValidation"
      );
      addOnDetailsControl?.innerSubControls?.forEach((member, index) => {
        if (
          index !== 0 &&
          index !== addOnDetailsControl?.innerSubControls?.length - 1
        ) {
          let memberControlCheckbox = member?.coreControls?.find(
            (control) => control.name === "memberCheckbox"
          );
          let occupationControl = member?.coreControls?.find(
            (control) => control.name === "occupation"
          );
          let occupationRiskControl = member?.coreControls?.find(
            (control) => control.name === "occupationRisk"
          );
          const addOnSumInsuredControl = member?.coreControls?.find(
            (control) => control.name === "addOnSumInsured"
          );
          if (memberControlCheckbox?.disabled) {
            console.log(`Skipping disabled member: ${member?.name}`);
            return;
          }
          const matchingMember = _.cloneDeep(
            productFeaturesDATA?.quoteData?.insuredMemberDetails?.find(
              (insuredMember) => member?.name === insuredMember.relation
            )
          );

          // * Wrote setPortabilityValidationRule function logic in below if block
          if (isPortabilityRuleAvailable) {
            let minSumInsured = portabilityValidationRule?.minSumInsured;
            let maxSumInsured = portabilityValidationRule?.maxSumInsured;

            const policyRule = portabilityValidationRule?.policyRules?.find(
              (rule) =>
                rule?.policyType ===
                productFeaturesDATA?.quoteData?.memberPolicyType
            );

            if (policyRule?.ageBasedRules && matchingMember) {
              const {
                minAgeThreshold,
                maxAgeThreshold,
                belowMinThreshold,
                aboveMaxThreshold,
              } = policyRule.ageBasedRules;

              const memberAge = parseInt(matchingMember?.memberAge);

              if (memberAge < minAgeThreshold && belowMinThreshold) {
                minSumInsured =
                  belowMinThreshold?.minSumInsured || minSumInsured;
                maxSumInsured =
                  belowMinThreshold?.maxSumInsured || maxSumInsured;

                if (member?.name === matchingMember?.relation) {
                  let memberControlCheckbox = member?.coreControls?.find(
                    (control) => control.name === "memberCheckbox"
                  );
                  let occupationControl = member?.coreControls?.find(
                    (control) => control.name === "occupation"
                  );
                  let occupationRiskControl = member?.coreControls?.find(
                    (control) => control.name === "occupationRisk"
                  );
                  const addOnSumInsuredControl = member?.coreControls?.find(
                    (control) => control.name === "addOnSumInsured"
                  );
                  if (memberControlCheckbox) {
                    memberControlCheckbox.disabled =
                      belowMinThreshold?.disabled;
                  }
                  if (occupationControl) {
                    occupationControl.disabled = belowMinThreshold?.disabled;
                  }
                  if (occupationRiskControl) {
                    occupationRiskControl.disabled =
                      belowMinThreshold?.disabled;
                  }
                  if (addOnSumInsuredControl) {
                    addOnSumInsuredControl.disabled =
                      belowMinThreshold?.disabled;
                  }
                }
              } else if (memberAge > maxAgeThreshold && aboveMaxThreshold) {
                minSumInsured =
                  aboveMaxThreshold?.minSumInsured || minSumInsured;
                maxSumInsured =
                  aboveMaxThreshold?.maxSumInsured || maxSumInsured;

                if (member?.name === matchingMember?.relation) {
                  let memberControlCheckbox = member?.coreControls?.find(
                    (control) => control.name === "memberCheckbox"
                  );
                  let occupationControl = member?.coreControls?.find(
                    (control) => control.name === "occupation"
                  );
                  let occupationRiskControl = member?.coreControls?.find(
                    (control) => control.name === "occupationRisk"
                  );
                  const addOnSumInsuredControl = member?.coreControls?.find(
                    (control) => control.name === "addOnSumInsured"
                  );
                  if (memberControlCheckbox) {
                    memberControlCheckbox.disabled =
                      aboveMaxThreshold?.disabled;
                  }
                  if (occupationControl) {
                    occupationControl.disabled = aboveMaxThreshold?.disabled;
                  }
                  if (occupationRiskControl) {
                    occupationRiskControl.disabled =
                      aboveMaxThreshold?.disabled;
                  }
                  if (addOnSumInsuredControl) {
                    addOnSumInsuredControl.disabled =
                      aboveMaxThreshold?.disabled;
                  }
                }
              }
            }

            member.coreControls = member.coreControls.map((coreControl) => {
              if (coreControl?.name === "addOnSumInsured") {
                const filteredOptions = coreControl?.options?.filter(
                  (option) =>
                    parseInt(option?.value) >= minSumInsured &&
                    parseInt(option?.value) <= maxSumInsured
                );
                return {
                  ...coreControl,
                  options: filteredOptions,
                };
              }
              return coreControl;
            });
          }

          if (cityValidationRule) {
            isCityValidationApplicable = cityValidationRule.cityList.some(
              (city) => city === matchingMember?.city
            );
            if (isCityValidationApplicable) {
              cityLevelDisabled = true;
            }
          }

          if (isPortabilityRuleAvailable) {
            if (
              isPortabilityRuleAvailable &&
              portabilityValidationRule?.policyRules
            ) {
              const policyRule = portabilityValidationRule.policyRules.find(
                (rule) =>
                  rule?.policyType ===
                  productFeaturesDATA?.quoteData?.memberPolicyType
              );

              if (policyRule?.ageBasedRules) {
                const minAgeThreshold =
                  policyRule.ageBasedRules?.minAgeThreshold;
                const maxAgeThreshold =
                  policyRule.ageBasedRules?.maxAgeThreshold;

                if (parseInt(matchingMember?.memberAge) < minAgeThreshold) {
                  const belowMinThresholdRules =
                    policyRule.ageBasedRules?.belowMinThreshold;
                  if (belowMinThresholdRules && memberControlCheckbox) {
                    updateAddOnData(
                      memberControlCheckbox?.name,
                      belowMinThresholdRules.selected,
                      memberControlCheckbox?.label
                    );
                    if (belowMinThresholdRules.disabled) {
                      memberControlCheckbox.disabled = true;
                    }
                  }
                } else if (
                  parseInt(matchingMember?.memberAge) > maxAgeThreshold
                ) {
                  const aboveMaxThresholdRules =
                    policyRule.ageBasedRules.aboveMaxThreshold;
                  if (aboveMaxThresholdRules && memberControlCheckbox) {
                    updateAddOnData(
                      memberControlCheckbox?.name,
                      aboveMaxThresholdRules.selected,
                      memberControlCheckbox?.label
                    );
                    if (aboveMaxThresholdRules.disabled) {
                      memberControlCheckbox.disabled = true;
                    }
                  }
                } else {
                  const withinThresholdRules =
                    policyRule.ageBasedRules.withinThreshold;
                  if (withinThresholdRules && memberControlCheckbox) {
                    if (
                      productFeaturesDATA?.quoteData.hasOwnProperty(
                        addOnControl.name
                      ) &&
                      productFeaturesDATA?.quoteData[addOnControl.name]
                        .addOnCover == true
                    ) {
                      let existingValue =
                        productFeaturesDATA?.quoteData[addOnControl.name]
                          .addOnDetails;

                      Object.keys(existingValue).forEach((memberKey) => {
                        if (memberKey == member?.name) {
                          // if (existingValue[memberKey]['memberCheckbox'] == true) {
                          //   memberControlCheckbox.setValue(withinThresholdRules.selected);
                          // }

                          existingValue[memberKey].forEach((item) => {
                            if (
                              item.hasOwnProperty("memberCheckbox") &&
                              item.memberCheckbox == true
                            ) {
                              updateAddOnData(
                                memberControlCheckbox?.name,
                                withinThresholdRules.selected,
                                memberControlCheckbox?.label
                              );
                            }
                          });
                        }
                      });

                      if (!existingValue.hasOwnProperty(key)) {
                        updateAddOnData(
                          memberControlCheckbox?.name,
                          withinThresholdRules.selected,
                          memberControlCheckbox?.label
                        );
                      }
                    } else if (
                      !productFeaturesDATA?.quoteData.hasOwnProperty(
                        addOnControl.name
                      )
                    ) {
                      updateAddOnData(
                        memberControlCheckbox?.name,
                        withinThresholdRules.selected,
                        memberControlCheckbox?.label
                      );
                    } else if (
                      productFeaturesDATA?.quoteData.hasOwnProperty(
                        addOnControl.name
                      ) &&
                      productFeaturesDATA?.quoteData[addOnControl.name]
                        .addOnCover == false
                    ) {
                      updateAddOnData(
                        memberControlCheckbox?.name,
                        withinThresholdRules.selected,
                        memberControlCheckbox?.label
                      );
                    }

                    // No disable logic for withinThreshold, keeping it enabled
                    if (
                      withinThresholdRules.disabled &&
                      (productFeaturesDATA?.quoteData.memberPolicyType ===
                        "Multi Individual" ||
                        (productFeaturesDATA?.quoteData.memberPolicyType ===
                          "Family Floater" &&
                          !(
                            matchingMember.relation.includes("Son") ||
                            matchingMember.relation.includes("Daughter")
                          )))
                    ) {
                      memberControlCheckbox.disabled = true;
                    }
                  }
                }
              }
            }
          }

          if (
            !isPortabilityRuleAvailable &&
            !portabilityValidationRule &&
            memberControlCheckbox &&
            (!cityValidationRule ||
              (cityValidationRule && isCityValidationApplicable))
          ) {
            // console.log("memberControlCheckbox: ", memberControlCheckbox);
            // addOnData[memberControlCheckbox?.label] = true;
            if (
              AgentPortabilityAndCategoryDetails()?.channel?.trim() ===
                "AGENCY" &&
              member?.name === "Self"
            ) {
              updateAddOnData(
                memberControlCheckbox?.name,
                true,
                memberControlCheckbox?.label
              );
            } else if (
              AgentPortabilityAndCategoryDetails()?.channel?.trim() !==
                "AGENCY" ||
              isCityValidationApplicable
            ) {
              updateAddOnData(
                memberControlCheckbox?.name,
                true,
                memberControlCheckbox?.label
              );
            }
            if (matchingMember?.relation === "Self") {
              isSelfPresent = true;
              // let zoneValidationRuleApplicable = false;
              // if (zoneValidationRule) {
              //   zoneValidationRuleApplicable =
              //     productFeaturesDATA?.quoteData?.insuredMemberDetails.some(
              //       (insuredMember) => insuredMember.zone === "Zone I"
              //     );
              // }
              // Disable the checkbox for 'Self'
              if (
                (isSelfPresent && !isPortabilityRuleAvailable) ||
                isPortabilityRuleAvailable
              ) {
                if (
                  AgentPortabilityAndCategoryDetails()?.channel?.trim() !=
                    "AGENCY" ||
                  (AgentPortabilityAndCategoryDetails()?.channel?.trim() ==
                    "AGENCY" &&
                    ((item?.productName &&
                      item?.productName.includes("Activ Health Plus")) ||
                      isCityValidationApplicable))
                ) {
                  memberControlCheckbox.disabled = true;
                }
              }
            }
            // console.log("isSelfPresent: ", isSelfPresent);
          }
          if (addOnCoverNameControl?.value.includes("Personal Accident")) {
            let matchingInnerControl =
              addOnDetailsControl?.innerSubControls?.find(
                (innerControl) => innerControl.name === member?.name
              );
            let coreControls = matchingInnerControl?.coreControls;

            if (occupationControl) {
              coreControls.forEach((coreControl) => {
                if (
                  coreControl.name === "occupation" &&
                  occupationControl.value === ""
                ) {
                  let defaultOption = JSON.stringify(coreControl.options?.[0]);

                  if (
                    productFeaturesDATA?.quoteData?.hasOwnProperty(
                      addOnControl?.name
                    ) &&
                    productFeaturesDATA?.quoteData[addOnControl?.name]
                      ?.addOnCover === true
                  ) {
                    let existingValues =
                      productFeaturesDATA?.quoteData?.[addOnControl?.name]
                        ?.addOnDetails;
                    Object.keys(existingValues).forEach((key) => {
                      if (key === member?.name) {
                        existingValues[key].forEach((item) => {
                          if (item.hasOwnProperty("occupation")) {
                            defaultOption = item.occupation;
                          }
                        });
                      }
                    });
                  }
                  updateAddOnData(
                    coreControl.name,
                    defaultOption,
                    member?.name
                  );
                }
              });
            }

            if (occupationRiskControl) {
              coreControls.forEach((coreControl) => {
                if (
                  coreControl.name === "occupationRisk" &&
                  occupationControl.value === ""
                ) {
                  let defaultOption = JSON.stringify(coreControl.options?.[0]);

                  if (
                    productFeaturesDATA?.quoteData.hasOwnProperty(
                      addOnControl?.name
                    ) &&
                    productFeaturesDATA?.quoteData[addOnControl?.name]
                      ?.addOnCover === true
                  ) {
                    let existingValues =
                      productFeaturesDATA?.quoteData?.[addOnControl?.name]
                        ?.addOnDetails;
                    Object.keys(existingValues).forEach((key) => {
                      if (key === member?.name) {
                        existingValues[key].forEach((item) => {
                          if (item.hasOwnProperty("occupationRisk")) {
                            defaultOption = item.occupationRisk;
                          }
                        });
                      }
                    });
                  }
                  updateAddOnData(
                    coreControl.name,
                    defaultOption,
                    member?.name
                  );
                }
              });
            }

            if (addOnSumInsuredControl) {
              coreControls.forEach((coreControl) => {
                if (
                  coreControl.name === "addOnSumInsured" &&
                  occupationControl.value === ""
                ) {
                  let defaultOption = coreControl.options?.[0]?.value;

                  if (
                    productFeaturesDATA?.quoteData.hasOwnProperty(
                      addOnControl?.name
                    ) &&
                    productFeaturesDATA?.quoteData[addOnControl?.name]
                      ?.addOnCover === true
                  ) {
                    let existingValues =
                      productFeaturesDATA?.quoteData?.[addOnControl?.name]
                        ?.addOnDetails;
                    Object.keys(existingValues).forEach((key) => {
                      if (key === member?.name) {
                        existingValues[key].forEach((item) => {
                          if (item.hasOwnProperty("addOnSumInsured")) {
                            defaultOption = item.addOnSumInsured;
                          }
                        });
                      }
                    });
                  }
                  updateAddOnData(
                    coreControl.name,
                    defaultOption,
                    member?.name
                  );
                }
              });
            }
          }
          if (!portabilityValidationRule || isPortabilityRuleAvailable) {
            modifiedInsuredMemberDetails = modifiedInsuredMemberDetails?.map(
              (insuredMember, index) => {
                if (insuredMember.relation === member?.name) {
                  let matchingMemberControl = addOnData?.addOnDetails?.[
                    member?.name
                  ]?.find((item) =>
                    item.hasOwnProperty("memberCheckbox")
                  )?.memberCheckbox;
                  if (!matchingMemberControl) {
                    console.log(
                      `Skipping member ${member?.name} as memberCheckbox is false`
                    );
                    return insuredMember;
                  }
                  shouldEnableAddOnCover = true;
                  const coverId = addOnIdControl?.value;
                  const coverName = addOnCoverNameControl?.value || "";

                  let addOnSumInsured = 0;
                  let coverFound = false;

                  let memberAddOnDetails =
                    addOnData?.addOnDetails?.[member?.name];
                  memberAddOnDetails.forEach((detail) => {
                    if (detail?.addOnSumInsured) {
                      addOnSumInsured = detail.addOnSumInsured;
                    } else if (detail?.roomType) {
                      addOnSumInsured = detail.roomType;
                    }

                    if (
                      coverName.includes("Personal Accident") &&
                      detail?.occupation
                    ) {
                      insuredMember.occupationCode = JSON.parse(
                        detail.occupation
                      ).value;
                    }

                    if (
                      coverName.includes("Personal Accident") &&
                      detail?.occupationRisk
                    ) {
                      insuredMember.natureOfDutyCode = JSON.parse(
                        detail.occupationRisk
                      ).value;
                    }
                  });
                  if (!insuredMember.covers) {
                    insuredMember.covers = [];
                  }

                  insuredMember.covers.forEach((cover) => {
                    if (cover.coverId === coverId) {
                      cover.value = jsonParse(addOnSumInsured, "value");
                      coverFound = true;
                    }
                  });

                  if (!coverFound) {
                    insuredMember.covers.push({
                      coverId,
                      value: jsonParse(addOnSumInsured, "value"),
                      coverName,
                    });
                  }
                }
                return insuredMember;
              }
            );
            // console.log(
            //   "modifiedInsuredMemberDetails: ",
            //   modifiedInsuredMemberDetails
            // );
          }
        }
      });

      if (shouldEnableAddOnCover) {
        let zoneValidationRuleApplicable = false;
        if (zoneValidationRule) {
          zoneValidationRuleApplicable =
            productFeaturesDATA?.quoteData?.insuredMemberDetails.some(
              (insuredMember) => insuredMember.zone === "Zone I"
            );
        }
        addOnData[addOnCoverControl?.name] = true;

        if (
          (isSelfPresent &&
            !zoneValidationRuleApplicable &&
            !isPortabilityRuleAvailable) ||
          isPortabilityRuleAvailable
        ) {
          if (
            item?.productName.includes("Activ Health Plus") ||
            cityValidationRule
          ) {
            addOnCoverControl.disabled = true;
          }
        } else if (
          (AgentCodeDataVar()?.partnerId == "16" &&
            item.productId == "14" &&
            isSelfPresent &&
            zoneValidationRuleApplicable) ||
          isPortabilityRuleAvailable
        ) {
          addOnCoverControl.disabled = true;
        }
      } else {
        addOnData[addOnCoverControl?.name] = false;
      }

      // console.log("addOnData after modifications: ", addOnData);
      setTimeout(() => {
        // console.log("Executing defaultAddOn() state update JSON");
        setProductFeaturesJSON((prevForm) => {
          const updatedForm = prevForm.map((ctrl) => {
            if (ctrl?.name === addOnControl?.name) {
              return {
                ...ctrl,
                subControls: ctrl?.subControls?.map((subControl) => {
                  if (subControl?.name === "addOnCover") {
                    // console.log(
                    //   addOnCoverControl,
                    //   "Updating addOnCoverControl"
                    // );
                    return { ...addOnCoverControl };
                  }
                  if (subControl?.name === "addOnDetails") {
                    return { ...addOnDetailsControl };
                  }
                  return subControl;
                }),
              };
            }
            return ctrl;
          });
          return updatedForm;
        });
        // console.log("Executing defaultAddOn() state update DATA");
        setProductFeaturesDATA((prev) => {
          const updated = _.cloneDeep(prev);
          if (!updated.quoteData) {
            updated.quoteData = {};
          }
          updated.quoteData[addOnControl?.name] = {
            ...addOnData,
          };
          // updated.quoteData.insuredMemberDetails = modifiedInsuredMemberDetails;
          return updated;
        });

        const currentState = modifiedInsuredMembersVar(); // get current global state (an object)

        if (typeof currentState !== "function") {
          const updatedState = { ...currentState }; // shallow copy

          modifiedInsuredMemberDetails?.forEach((modifiedMember) => {
            const { relation, covers = [] } = modifiedMember;

            if (!relation) return;

            // If there are already covers for this relation, merge them
            const existingCovers = updatedState[relation] || [];

            const mergedCovers = [...existingCovers];

            if (Array.isArray(covers)) {
              covers?.forEach((modifiedCover) => {
                const index = mergedCovers.findIndex(
                  (cover) => cover.coverId === modifiedCover.coverId
                );

                if (index !== -1) {
                  // Update existing cover
                  mergedCovers[index] = {
                    ...mergedCovers[index],
                    ...modifiedCover,
                  };
                } else {
                  // Add new cover
                  mergedCovers.push(modifiedCover);
                }
              });
            }

            updatedState[relation] = mergedCovers;
          });

          modifiedInsuredMembersVar(updatedState);
        }
      }, 0);
    } else {
      // console.log(
      //   "Add-on cover name does not include 'Personal Accident'. Skipping."
      // );
      const validationRules = addOnControl?.validationRules || [];

      const ageValidationRule = addOnControl?.validationRules?.find(
        (rule) => rule.type === "ageValidation"
      );

      if (ageValidationRule) {
        await checkForAgeValidations(addOnControl);
      }

      const optionsRule = addOnControl?.validationRules?.find(
        (rule) => rule.type === "zone-level-optionchanges"
      );

      if (optionsRule) {
        // console.log("Executing zoneWiseOptionRuleValidation");
        zoneWiseOptionRuleValidation(optionsRule, addOnControl);
      }

      const zoneWiseHideOptionsRule = addOnControl?.validationRules?.find(
        (rule) => rule.type === "zone-level-hide-options"
      );
      if (zoneWiseHideOptionsRule) {
        // console.log("Executing zoneWiseHideOptionsValidation");
        zoneWiseHideOptionsValidation(zoneWiseHideOptionsRule, addOnControl);
      }

      validationRules?.forEach((rule) => {
        const matchingRule =
          rule.policyType === productFeaturesDATA?.quoteData["memberPolicyType"]
            ? rule
            : null;

        if (matchingRule) {
          if (matchingRule.type == "policy-level") {
            const { allMemberSelected, allMemberDisabled } = matchingRule;

            if (allMemberSelected) {
              addOnDetailsControl?.innerSubControls?.map(
                (member, index, arr) => {
                  if (
                    member.name === "demoType" ||
                    member.name === "doneButton"
                  ) {
                    return member;
                  }

                  // Clone coreControls first
                  let updatedCoreControls = [...member.coreControls];

                  const memberControlCheckboxIndex =
                    updatedCoreControls.findIndex(
                      (control) => control.name === "memberCheckbox"
                    );

                  const addOnSumInsuredControl = member?.coreControls?.find(
                    (control) => control.name === "addOnSumInsured"
                  );

                  const RRTOControl = member?.coreControls?.find(
                    (control) => control?.name === "roomType"
                  );

                  const memberControlCheckbox =
                    updatedCoreControls[memberControlCheckboxIndex];

                  if (
                    index !== 0 &&
                    index !== arr.length - 1 &&
                    memberControlCheckbox &&
                    !memberControlCheckbox.disabled
                  ) {
                    addOnData[addOnCoverControl?.name] = true;

                    updateAddOnData(
                      memberControlCheckbox?.name,
                      true,
                      memberControlCheckbox?.label
                    );

                    // Now disable the checkbox after calling updateAddOnData
                    updatedCoreControls[memberControlCheckboxIndex] = {
                      ...memberControlCheckbox,
                    };

                    modifiedInsuredMemberDetails =
                      modifiedInsuredMemberDetails?.map(
                        (insuredMember, index) => {
                          if (insuredMember.relation === member?.name) {
                            let matchingMemberControl =
                              addOnData?.addOnDetails?.[member?.name]?.find(
                                (item) => item.hasOwnProperty("memberCheckbox")
                              )?.memberCheckbox;

                            if (!matchingMemberControl) {
                              console.log(
                                `Skipping member ${member?.name} as memberCheckbox is false`
                              );
                              return modifiedInsuredMemberDetails;
                            }

                            const coverId = addOnIdControl?.value;
                            const coverName =
                              addOnCoverNameControl?.value || "";

                            let addOnSumInsured = 0;
                            let coverFound = false;

                            let memberAddOnDetails =
                              addOnData?.addOnDetails?.[member?.name];
                            memberAddOnDetails.forEach((detail) => {
                              if (detail?.addOnSumInsured) {
                                addOnSumInsured = detail.addOnSumInsured;
                              } else if (detail?.roomType) {
                                addOnSumInsured = detail.roomType;
                              }
                            });
                            if (!insuredMember.covers) {
                              insuredMember.covers = [];
                            }

                            insuredMember.covers.forEach((cover) => {
                              if (cover.coverId === coverId) {
                                cover.value = jsonParse(
                                  addOnSumInsured,
                                  "value"
                                );
                                coverFound = true;
                              }
                            });

                            if (!coverFound) {
                              insuredMember.covers.push({
                                coverId,
                                value: jsonParse(addOnSumInsured, "value"),
                                coverName,
                              });
                            }
                          }
                          return insuredMember;
                        }
                      );
                  }

                  if (addOnSumInsuredControl) {
                    let value =
                      (Array.isArray(addOnSumInsuredControl?.options) &&
                      addOnSumInsuredControl.options.length > 0
                        ? addOnSumInsuredControl.options[0].value
                        : undefined) ??
                      modifiedInsuredMemberDetails?.find(
                        (m) => m?.relation === member?.name
                      )?.sumInsured;

                    updateAddOnData(
                      addOnSumInsuredControl?.name,
                      value,
                      member?.name
                    );
                  } else if (RRTOControl) {
                    updateAddOnData(
                      RRTOControl?.name,
                      RRTOControl?.options[0]?.value,
                      member?.name
                    );
                  }

                  modifiedInsuredMemberDetails =
                    modifiedInsuredMemberDetails?.map(
                      (insuredMember, index) => {
                        if (insuredMember.relation === member?.name) {
                          let matchingMemberControl = addOnData?.addOnDetails?.[
                            member?.name
                          ]?.find((item) =>
                            item.hasOwnProperty("memberCheckbox")
                          )?.memberCheckbox;
                          if (!matchingMemberControl) {
                            console.log(
                              `Skipping member ${member?.name} as memberCheckbox is false`
                            );
                            return modifiedInsuredMemberDetails;
                          }
                          const coverId = addOnIdControl?.value;
                          const coverName = addOnCoverNameControl?.value || "";

                          let addOnSumInsured = 0;
                          let coverFound = false;

                          let memberAddOnDetails =
                            addOnData?.addOnDetails?.[member?.name];
                          memberAddOnDetails.forEach((detail) => {
                            if (detail?.addOnSumInsured) {
                              addOnSumInsured = detail.addOnSumInsured;
                            } else if (detail?.roomType) {
                              addOnSumInsured = detail.roomType;
                            }
                          });
                          if (!insuredMember.covers) {
                            insuredMember.covers = [];
                          }

                          insuredMember.covers.forEach((cover) => {
                            if (cover.coverId === coverId) {
                              cover.value = jsonParse(addOnSumInsured, "value");
                              coverFound = true;
                            }
                          });

                          if (!coverFound) {
                            insuredMember.covers.push({
                              coverId,
                              value: jsonParse(addOnSumInsured, "value"),
                              coverName,
                            });
                          }
                        }
                        return insuredMember;
                      }
                    );

                  return {
                    ...member,
                    coreControls: updatedCoreControls,
                  };
                }
              );
            }

            if (allMemberDisabled) {
              addOnCoverControl.disabled = true;
              const updatedInnerSubControls =
                addOnDetailsControl?.innerSubControls?.map(
                  (member, index, arr) => {
                    if (
                      member.name === "demoType" ||
                      member.name === "doneButton"
                    ) {
                      return member;
                    }

                    // Clone coreControls first
                    let updatedCoreControls = [...member.coreControls];

                    const memberControlCheckboxIndex =
                      updatedCoreControls.findIndex(
                        (control) => control.name === "memberCheckbox"
                      );
                    const memberControlCheckbox =
                      updatedCoreControls[memberControlCheckboxIndex];

                    if (
                      index !== 0 &&
                      index !== arr.length - 1 &&
                      memberControlCheckbox &&
                      !memberControlCheckbox.disabled
                    ) {
                      // Now disable the checkbox after calling updateAddOnData
                      updatedCoreControls[memberControlCheckboxIndex] = {
                        ...memberControlCheckbox,
                        disabled: true,
                      };
                    }

                    return {
                      ...member,
                      coreControls: updatedCoreControls,
                    };
                  }
                );

              // Set updated control
              addOnDetailsControl = {
                ...addOnDetailsControl,
                innerSubControls: updatedInnerSubControls,
              };
            }

            // *Below code Regarding dependentControls in health Booster additional cover
            if (
              addOnControl.dependentAddOnControls &&
              Array.isArray(addOnControl.dependentAddOnControls)
            ) {
              addOnControl.dependentAddOnControls.forEach(
                (dependentControl) => {
                  console.log(dependentControl);
                  const dependentAddOnName =
                    dependentControl?.dependentAddOnName;
                  const requiredVisibility = dependentControl?.visibility;
                  changeMainFormDependentControls(
                    addOnControl,
                    requiredVisibility
                  );
                }
              );
            }

            setTimeout(() => {
              setProductFeaturesJSON((prevState) => {
                const updatedState = prevState.map((ctrl) => {
                  if (ctrl?.name === addOnControl?.name) {
                    return {
                      ...ctrl,
                      subControls: ctrl?.subControls?.map((subCtrl) => {
                        if (subCtrl?.name === "addOnCover") {
                          return { ...addOnCoverControl };
                        }
                        if (subCtrl?.name === "addOnDetails") {
                          return { ...addOnDetailsControl };
                        }
                        return subCtrl;
                      }),
                    };
                  }
                  return ctrl;
                });
                return updatedState;
              });

              setProductFeaturesDATA((prev) => {
                const updated = _.cloneDeep(prev);
                if (!updated.quoteData) {
                  updated.quoteData = {};
                }

                updated.quoteData[addOnControl?.name] = {
                  ...addOnData,
                };

                return updated;
              });

              const currentState = modifiedInsuredMembersVar(); // get current global state (an object)

              if (typeof currentState !== "function") {
                const updatedState = { ...currentState }; // shallow copy

                modifiedInsuredMemberDetails?.forEach((modifiedMember) => {
                  const { relation, covers = [] } = modifiedMember;

                  if (!relation) return;

                  // If there are already covers for this relation, merge them
                  const existingCovers = updatedState[relation] || [];

                  const mergedCovers = [...existingCovers];

                  if (Array.isArray(covers)) {
                    covers?.forEach((modifiedCover) => {
                      const index = mergedCovers.findIndex(
                        (cover) => cover.coverId === modifiedCover.coverId
                      );

                      if (index !== -1) {
                        // Update existing cover
                        mergedCovers[index] = {
                          ...mergedCovers[index],
                          ...modifiedCover,
                        };
                      } else {
                        // Add new cover
                        mergedCovers.push(modifiedCover);
                      }
                    });
                  }

                  updatedState[relation] = mergedCovers;
                });
                modifiedInsuredMembersVar(updatedState);
              }
            }, 0);
          }

          if (matchingRule.type === "state-level") {
            const { states, sumInsuredThreshold, rules } = matchingRule;
            let shouldEnableAddOnCover = false;
            let isSelfPresent = false;

            addOnDetailsControl?.innerSubControls?.map((member, index, arr) => {
              if (member.name === "demoType" || member.name === "doneButton") {
                return member;
              }
              let isDisabledByAgeValidation = false;
              let isMemberStateApplicable = false;
              let isMemberSumInsuredApplicable = true;

              const matchingMember = _.cloneDeep(
                productFeaturesDATA?.quoteData?.insuredMemberDetails?.find(
                  (insuredMember) => member?.name === insuredMember.relation
                )
              );
              if (ageValidationRule) {
                if (
                  matchingMember?.memberAge > ageValidationRule?.maxAge ||
                  matchingMember?.memberAge < ageValidationRule?.minAge
                ) {
                  isDisabledByAgeValidation = true;
                }
              }

              if (states.includes(matchingMember?.state)) {
                isMemberStateApplicable = true;
              }

              if (parseInt(matchingMember?.sumInsured) > sumInsuredThreshold) {
                isMemberSumInsuredApplicable = false;
              }

              if (
                !isDisabledByAgeValidation &&
                isMemberStateApplicable &&
                isMemberSumInsuredApplicable
              ) {
                // Clone coreControls first
                let updatedCoreControls = [...member.coreControls];
                const isSelf = member?.name === "Self";

                // Fetch rule for the relation type (Self or Others)
                const memberRule = rules[isSelf ? "Self" : "Others"];

                if (isSelf) {
                  isSelfPresent = true;
                }

                const memberControlCheckboxIndex =
                  updatedCoreControls.findIndex(
                    (control) => control.name === "memberCheckbox"
                  );

                const addOnSumInsuredControl = member?.coreControls?.find(
                  (control) => control.name === "addOnSumInsured"
                );

                const RRTOControl = member?.coreControls?.find(
                  (control) => control?.name === "roomType"
                );

                const memberControlCheckbox =
                  updatedCoreControls[memberControlCheckboxIndex];

                if (
                  index !== 0 &&
                  index !== arr.length - 1 &&
                  memberControlCheckbox &&
                  !memberControlCheckbox.disabled
                ) {
                  if (memberRule?.selected) {
                    addOnData[addOnCoverControl?.name] = true;

                    updateAddOnData(
                      memberControlCheckbox?.name,
                      true,
                      memberControlCheckbox?.label
                    );

                    // Now disable the checkbox after calling updateAddOnData
                    updatedCoreControls[memberControlCheckboxIndex] = {
                      ...memberControlCheckbox,
                    };

                    modifiedInsuredMemberDetails =
                      modifiedInsuredMemberDetails?.map(
                        (insuredMember, index) => {
                          if (insuredMember.relation === member?.name) {
                            let matchingMemberControl =
                              addOnData?.addOnDetails?.[member?.name]?.find(
                                (item) => item.hasOwnProperty("memberCheckbox")
                              )?.memberCheckbox;

                            if (!matchingMemberControl) {
                              console.log(
                                `Skipping member ${member?.name} as memberCheckbox is false in state-level`
                              );
                              return modifiedInsuredMemberDetails;
                            }

                            const coverId = addOnIdControl?.value;
                            const coverName =
                              addOnCoverNameControl?.value || "";

                            let addOnSumInsured = 0;
                            let coverFound = false;

                            let memberAddOnDetails =
                              addOnData?.addOnDetails?.[member?.name];
                            memberAddOnDetails.forEach((detail) => {
                              if (detail?.addOnSumInsured) {
                                addOnSumInsured = detail.addOnSumInsured;
                              } else if (detail?.roomType) {
                                addOnSumInsured = detail.roomType;
                              }
                            });
                            if (!insuredMember.covers) {
                              insuredMember.covers = [];
                            }

                            insuredMember.covers.forEach((cover) => {
                              if (cover.coverId === coverId) {
                                cover.value = jsonParse(
                                  addOnSumInsured,
                                  "value"
                                );
                                coverFound = true;
                              }
                            });

                            if (!coverFound) {
                              insuredMember.covers.push({
                                coverId,
                                value: jsonParse(addOnSumInsured, "value"),
                                coverName,
                              });
                            }
                          }
                          return insuredMember;
                        }
                      );
                  }

                  if (memberRule?.disabled) {
                    addOnCoverControl.disabled = true;
                    memberControlCheckbox.disabled = true;
                  }
                }

                if (addOnSumInsuredControl) {
                  let value =
                    (Array.isArray(addOnSumInsuredControl?.options) &&
                    addOnSumInsuredControl.options.length > 0
                      ? addOnSumInsuredControl.options[0].value
                      : undefined) ??
                    modifiedInsuredMemberDetails?.find(
                      (m) => m?.relation === member?.name
                    )?.sumInsured;

                  updateAddOnData(
                    addOnSumInsuredControl?.name,
                    value,
                    member?.name
                  );
                } else if (RRTOControl) {
                  updateAddOnData(
                    RRTOControl?.name,
                    RRTOControl?.options[0]?.value,
                    member?.name
                  );
                }

                setTimeout(() => {
                  setProductFeaturesJSON((prevState) => {
                    const updatedState = prevState.map((ctrl) => {
                      if (ctrl?.name === addOnControl?.name) {
                        return {
                          ...ctrl,
                          subControls: ctrl?.subControls?.map((subCtrl) => {
                            if (subCtrl?.name === "addOnCover") {
                              return { ...addOnCoverControl };
                            }
                            if (subCtrl?.name === "addOnDetails") {
                              return { ...addOnDetailsControl };
                            }
                            return subCtrl;
                          }),
                        };
                      }
                      return ctrl;
                    });
                    return updatedState;
                  });

                  setProductFeaturesDATA((prev) => {
                    const updated = _.cloneDeep(prev);
                    if (!updated.quoteData) {
                      updated.quoteData = {};
                    }

                    updated.quoteData[addOnControl?.name] = {
                      ...addOnData,
                    };

                    return updated;
                  });

                  const currentState = modifiedInsuredMembersVar(); // get current global state (an object)

                  if (typeof currentState !== "function") {
                    const updatedState = { ...currentState }; // shallow copy

                    modifiedInsuredMemberDetails?.forEach((modifiedMember) => {
                      const { relation, covers = [] } = modifiedMember;

                      if (!relation) return;

                      // If there are already covers for this relation, merge them
                      const existingCovers = updatedState[relation] || [];

                      const mergedCovers = [...existingCovers];

                      if (Array.isArray(covers)) {
                        covers?.forEach((modifiedCover) => {
                          const index = mergedCovers.findIndex(
                            (cover) => cover.coverId === modifiedCover.coverId
                          );

                          if (index !== -1) {
                            // Update existing cover
                            mergedCovers[index] = {
                              ...mergedCovers[index],
                              ...modifiedCover,
                            };
                          } else {
                            // Add new cover
                            mergedCovers.push(modifiedCover);
                          }
                        });
                      }

                      updatedState[relation] = mergedCovers;
                    });
                    modifiedInsuredMembersVar(updatedState);
                  }
                }, 0);
              }
            });
          }

          if (matchingRule.type === "sumInsured-level") {
            if (matchingRule.policyType == "Family Floater") {
              if (
                matchingRule.visibleAddOn === "false" &&
                parseInt(productFeaturesDATA?.quoteData["sumInsured"]) >=
                  parseInt(matchingRule.sumInsuredThreshold)
              ) {
                setHiddenAddOns((prev) => [...prev, addOnControl?.name]);
              } else {
                setVisibleAddOns((prev) => [...prev, addOnControl?.name]);
              }
            } else if (matchingRule.policyType == "Multi Individual") {
              const { sumInsuredThreshold, rules } = matchingRule;

              addOnDetailsControl?.innerSubControls?.map(
                (member, index, arr) => {
                  if (
                    member.name === "demoType" ||
                    member.name === "doneButton"
                  ) {
                    return member;
                  }

                  const matchingMember = _.cloneDeep(
                    productFeaturesDATA?.quoteData?.insuredMemberDetails?.find(
                      (insuredMember) => member?.name === insuredMember.relation
                    )
                  );

                  // Clone coreControls first
                  let updatedCoreControls = [...member.coreControls];

                  const memberControlCheckboxIndex =
                    updatedCoreControls.findIndex(
                      (control) => control.name === "memberCheckbox"
                    );

                  const addOnSumInsuredControl = member?.coreControls?.find(
                    (control) => control.name === "addOnSumInsured"
                  );

                  const memberControlCheckbox =
                    updatedCoreControls[memberControlCheckboxIndex];

                  if (
                    index !== 0 &&
                    index !== arr.length - 1 &&
                    parseInt(matchingMember.sumInsured) >= sumInsuredThreshold
                  ) {
                    const memberRule =
                      rules[member?.name == "Self" ? "Self" : "Others"];

                    console.log(memberRule, "memberRule");

                    if (memberRule?.selected) {
                      addOnData[addOnCoverControl?.name] = true;

                      updateAddOnData(
                        memberControlCheckbox?.name,
                        true,
                        memberControlCheckbox?.label
                      );

                      // Now disable the checkbox after calling updateAddOnData
                      updatedCoreControls[memberControlCheckboxIndex] = {
                        ...memberControlCheckbox,
                      };
                    }

                    if (memberRule?.disabled) {
                      memberControlCheckbox.disabled = true;
                    }
                  }

                  setTimeout(() => {
                    setProductFeaturesJSON((prevState) => {
                      const updatedState = prevState.map((ctrl) => {
                        if (ctrl?.name === addOnControl?.name) {
                          return {
                            ...ctrl,
                            subControls: ctrl?.subControls?.map((subCtrl) => {
                              if (subCtrl?.name === "addOnCover") {
                                return { ...addOnCoverControl };
                              }
                              if (subCtrl?.name === "addOnDetails") {
                                return { ...addOnDetailsControl };
                              }
                              return subCtrl;
                            }),
                          };
                        }
                        return ctrl;
                      });
                      return updatedState;
                    });

                    setProductFeaturesDATA((prev) => {
                      const updated = _.cloneDeep(prev);
                      if (!updated.quoteData) {
                        updated.quoteData = {};
                      }

                      updated.quoteData[addOnControl?.name] = {
                        ...addOnData,
                      };

                      return updated;
                    });
                  }, 0);
                }
              );
            }
          }

          if (
            matchingRule.type === "agency-level" &&
            AgentPortabilityAndCategoryDetails()?.isAgencyPartner
          ) {
            const { allMemberSelected, allMemberDisabled } = matchingRule;

            if (allMemberSelected) {
              addOnDetailsControl?.innerSubControls?.map(
                (member, index, arr) => {
                  if (
                    member.name === "demoType" ||
                    member.name === "doneButton"
                  ) {
                    return member;
                  }

                  // Clone coreControls first
                  let updatedCoreControls = [...member.coreControls];

                  const memberControlCheckboxIndex =
                    updatedCoreControls.findIndex(
                      (control) => control.name === "memberCheckbox"
                    );

                  const addOnSumInsuredControl = member?.coreControls?.find(
                    (control) => control.name === "addOnSumInsured"
                  );

                  const RRTOControl = member?.coreControls?.find(
                    (control) => control?.name === "roomType"
                  );

                  const memberControlCheckbox =
                    updatedCoreControls[memberControlCheckboxIndex];

                  if (
                    index !== 0 &&
                    index !== arr.length - 1 &&
                    memberControlCheckbox &&
                    !memberControlCheckbox.disabled
                  ) {
                    addOnData[addOnCoverControl?.name] = true;

                    updateAddOnData(
                      memberControlCheckbox?.name,
                      true,
                      memberControlCheckbox?.label
                    );

                    // Now disable the checkbox after calling updateAddOnData
                    updatedCoreControls[memberControlCheckboxIndex] = {
                      ...memberControlCheckbox,
                    };

                    modifiedInsuredMemberDetails =
                      modifiedInsuredMemberDetails?.map(
                        (insuredMember, index) => {
                          if (insuredMember.relation === member?.name) {
                            let matchingMemberControl =
                              addOnData?.addOnDetails?.[member?.name]?.find(
                                (item) => item.hasOwnProperty("memberCheckbox")
                              )?.memberCheckbox;

                            if (!matchingMemberControl) {
                              console.log(
                                `Skipping member ${member?.name} as memberCheckbox is false`
                              );
                              return modifiedInsuredMemberDetails;
                            }

                            const coverId = addOnIdControl?.value;
                            const coverName =
                              addOnCoverNameControl?.value || "";

                            let addOnSumInsured = 0;
                            let coverFound = false;

                            let memberAddOnDetails =
                              addOnData?.addOnDetails?.[member?.name];
                            memberAddOnDetails.forEach((detail) => {
                              if (detail?.addOnSumInsured) {
                                addOnSumInsured = detail.addOnSumInsured;
                              } else if (detail?.roomType) {
                                addOnSumInsured = detail.roomType;
                              }
                            });
                            if (!insuredMember.covers) {
                              insuredMember.covers = [];
                            }

                            insuredMember.covers.forEach((cover) => {
                              if (cover.coverId === coverId) {
                                cover.value = jsonParse(
                                  addOnSumInsured,
                                  "value"
                                );
                                coverFound = true;
                              }
                            });

                            if (!coverFound) {
                              insuredMember.covers.push({
                                coverId,
                                value: jsonParse(addOnSumInsured, "value"),
                                coverName,
                              });
                            }
                          }
                          return insuredMember;
                        }
                      );
                  }

                  if (addOnSumInsuredControl) {
                    let value =
                      (Array.isArray(addOnSumInsuredControl?.options) &&
                      addOnSumInsuredControl.options.length > 0
                        ? addOnSumInsuredControl.options[0].value
                        : undefined) ??
                      modifiedInsuredMemberDetails?.find(
                        (m) => m?.relation === member?.name
                      )?.sumInsured;

                    updateAddOnData(
                      addOnSumInsuredControl?.name,
                      value,
                      member?.name
                    );
                  } else if (RRTOControl) {
                    updateAddOnData(
                      RRTOControl?.name,
                      RRTOControl?.options[0]?.value,
                      member?.name
                    );
                  }

                  modifiedInsuredMemberDetails =
                    modifiedInsuredMemberDetails?.map(
                      (insuredMember, index) => {
                        if (insuredMember.relation === member?.name) {
                          let matchingMemberControl = addOnData?.addOnDetails?.[
                            member?.name
                          ]?.find((item) =>
                            item.hasOwnProperty("memberCheckbox")
                          )?.memberCheckbox;
                          if (!matchingMemberControl) {
                            console.log(
                              `Skipping member ${member?.name} as memberCheckbox is false`
                            );
                            return modifiedInsuredMemberDetails;
                          }
                          const coverId = addOnIdControl?.value;
                          const coverName = addOnCoverNameControl?.value || "";

                          let addOnSumInsured = 0;
                          let coverFound = false;

                          let memberAddOnDetails =
                            addOnData?.addOnDetails?.[member?.name];
                          memberAddOnDetails.forEach((detail) => {
                            if (detail?.addOnSumInsured) {
                              addOnSumInsured = detail.addOnSumInsured;
                            } else if (detail?.roomType) {
                              addOnSumInsured = detail.roomType;
                            }
                          });
                          if (!insuredMember.covers) {
                            insuredMember.covers = [];
                          }

                          insuredMember.covers.forEach((cover) => {
                            if (cover.coverId === coverId) {
                              cover.value = jsonParse(addOnSumInsured, "value");
                              coverFound = true;
                            }
                          });

                          if (!coverFound) {
                            insuredMember.covers.push({
                              coverId,
                              value: jsonParse(addOnSumInsured, "value"),
                              coverName,
                            });
                          }
                        }
                        return insuredMember;
                      }
                    );

                  return {
                    ...member,
                    coreControls: updatedCoreControls,
                  };
                }
              );
            }

            if (allMemberDisabled) {
              addOnCoverControl.disabled = true;
              const updatedInnerSubControls =
                addOnDetailsControl?.innerSubControls?.map(
                  (member, index, arr) => {
                    if (
                      member.name === "demoType" ||
                      member.name === "doneButton"
                    ) {
                      return member;
                    }

                    // Clone coreControls first
                    let updatedCoreControls = [...member.coreControls];

                    const memberControlCheckboxIndex =
                      updatedCoreControls.findIndex(
                        (control) => control.name === "memberCheckbox"
                      );
                    const memberControlCheckbox =
                      updatedCoreControls[memberControlCheckboxIndex];

                    if (
                      index !== 0 &&
                      index !== arr.length - 1 &&
                      memberControlCheckbox &&
                      !memberControlCheckbox.disabled
                    ) {
                      // Now disable the checkbox after calling updateAddOnData
                      updatedCoreControls[memberControlCheckboxIndex] = {
                        ...memberControlCheckbox,
                        disabled: true,
                      };
                    }

                    return {
                      ...member,
                      coreControls: updatedCoreControls,
                    };
                  }
                );

              // Set updated control
              addOnDetailsControl = {
                ...addOnDetailsControl,
                innerSubControls: updatedInnerSubControls,
              };
            }

            // *Below code Regarding dependentControls in health Booster additional cover
            if (
              addOnControl.dependentAddOnControls &&
              Array.isArray(addOnControl.dependentAddOnControls)
            ) {
              addOnControl.dependentAddOnControls.forEach(
                (dependentControl) => {
                  console.log(dependentControl);
                  const dependentAddOnName =
                    dependentControl?.dependentAddOnName;
                  const requiredVisibility = dependentControl?.visibility;
                  changeMainFormDependentControls(
                    addOnControl,
                    requiredVisibility
                  );
                }
              );
            }

            setTimeout(() => {
              setProductFeaturesJSON((prevState) => {
                const updatedState = prevState.map((ctrl) => {
                  if (ctrl?.name === addOnControl?.name) {
                    return {
                      ...ctrl,
                      subControls: ctrl?.subControls?.map((subCtrl) => {
                        if (subCtrl?.name === "addOnCover") {
                          return { ...addOnCoverControl };
                        }
                        if (subCtrl?.name === "addOnDetails") {
                          return { ...addOnDetailsControl };
                        }
                        return subCtrl;
                      }),
                    };
                  }
                  return ctrl;
                });
                return updatedState;
              });

              setProductFeaturesDATA((prev) => {
                const updated = _.cloneDeep(prev);
                if (!updated.quoteData) {
                  updated.quoteData = {};
                }

                updated.quoteData[addOnControl?.name] = {
                  ...addOnData,
                };

                return updated;
              });

              const currentState = modifiedInsuredMembersVar(); // get current global state (an object)

              if (typeof currentState !== "function") {
                const updatedState = { ...currentState }; // shallow copy

                modifiedInsuredMemberDetails?.forEach((modifiedMember) => {
                  const { relation, covers = [] } = modifiedMember;

                  if (!relation) return;

                  // If there are already covers for this relation, merge them
                  const existingCovers = updatedState[relation] || [];

                  const mergedCovers = [...existingCovers];
                  if (Array.isArray(covers)) {
                    covers?.forEach((modifiedCover) => {
                      const index = mergedCovers.findIndex(
                        (cover) => cover.coverId === modifiedCover.coverId
                      );

                      if (index !== -1) {
                        // Update existing cover
                        mergedCovers[index] = {
                          ...mergedCovers[index],
                          ...modifiedCover,
                        };
                      } else {
                        // Add new cover
                        mergedCovers.push(modifiedCover);
                      }
                    });
                  }
                  updatedState[relation] = mergedCovers;
                });
                modifiedInsuredMembersVar(updatedState);
              }
            }, 0);
          }
          if (matchingRule.type === "city-level") {
            const { city, rules } = matchingRule;
            let shouldEnableAddOnCover = false;
            let isSelfPresent = false;

            addOnDetailsControl?.innerSubControls?.map((member, index, arr) => {
              if (member.name === "demoType" || member.name === "doneButton") {
                return member;
              }
              let isDisabledByAgeValidation = false;
              let isMemberStateApplicable = false;
              let isMemberSumInsuredApplicable = true;

              const matchingMember = _.cloneDeep(
                productFeaturesDATA?.quoteData?.insuredMemberDetails?.find(
                  (insuredMember) => member?.name === insuredMember.relation
                )
              );
              if (ageValidationRule) {
                if (
                  matchingMember.memberAge > ageValidationRule.maxAge ||
                  matchingMember.memberAge < ageValidationRule.minAge
                ) {
                  isDisabledByAgeValidation = true;
                }
              }

              if (city.includes(matchingMember?.city)) {
                isMemberStateApplicable = true;
              }

              // if (parseInt(matchingMember?.sumInsured) > sumInsuredThreshold) {
              //   isMemberSumInsuredApplicable = false;
              // }

              if (!isDisabledByAgeValidation && isMemberStateApplicable) {
                // Clone coreControls first
                let updatedCoreControls = [...member.coreControls];
                const isSelf = member?.name === "Self";

                // Fetch rule for the relation type (Self or Others)
                const memberRule = rules[isSelf ? "Self" : "Others"];

                if (isSelf) {
                  isSelfPresent = true;
                }

                const memberControlCheckboxIndex =
                  updatedCoreControls.findIndex(
                    (control) => control.name === "memberCheckbox"
                  );

                const addOnSumInsuredControl = member?.coreControls?.find(
                  (control) => control.name === "addOnSumInsured"
                );

                const RRTOControl = member?.coreControls?.find(
                  (control) => control?.name === "roomType"
                );

                const memberControlCheckbox =
                  updatedCoreControls[memberControlCheckboxIndex];

                if (
                  index !== 0 &&
                  index !== arr.length - 1 &&
                  memberControlCheckbox &&
                  !memberControlCheckbox.disabled
                ) {
                  if (memberRule?.selected) {
                    addOnData[addOnCoverControl?.name] = true;

                    updateAddOnData(
                      memberControlCheckbox?.name,
                      true,
                      memberControlCheckbox?.label
                    );

                    // Now disable the checkbox after calling updateAddOnData
                    updatedCoreControls[memberControlCheckboxIndex] = {
                      ...memberControlCheckbox,
                    };

                    modifiedInsuredMemberDetails =
                      modifiedInsuredMemberDetails?.map(
                        (insuredMember, index) => {
                          if (insuredMember.relation === member?.name) {
                            let matchingMemberControl =
                              addOnData?.addOnDetails?.[member?.name]?.find(
                                (item) => item.hasOwnProperty("memberCheckbox")
                              )?.memberCheckbox;

                            if (!matchingMemberControl) {
                              console.log(
                                `Skipping member ${member?.name} as memberCheckbox is false in city-level`
                              );
                              return modifiedInsuredMemberDetails;
                            }

                            const coverId = addOnIdControl?.value;
                            const coverName =
                              addOnCoverNameControl?.value || "";

                            let addOnSumInsured =
                              insuredMember?.sumInsured || 0;
                            let coverFound = false;

                            let memberAddOnDetails =
                              addOnData?.addOnDetails?.[member?.name];
                            memberAddOnDetails.forEach((detail) => {
                              if (detail?.addOnSumInsured) {
                                addOnSumInsured = detail.addOnSumInsured;
                              } else if (detail?.roomType) {
                                addOnSumInsured = detail.roomType;
                              }
                            });
                            if (!insuredMember.covers) {
                              insuredMember.covers = [];
                            }

                            insuredMember.covers.forEach((cover) => {
                              if (cover.coverId === coverId) {
                                cover.value = jsonParse(
                                  addOnSumInsured,
                                  "value"
                                );
                                coverFound = true;
                              }
                            });

                            if (!coverFound) {
                              insuredMember.covers.push({
                                coverId,
                                value: jsonParse(addOnSumInsured, "value"),
                                coverName,
                              });
                            }
                          }
                          return insuredMember;
                        }
                      );
                  }

                  if (memberRule?.disabled) {
                    addOnCoverControl.disabled = true;
                    memberControlCheckbox.disabled = true;
                  }
                }

                if (addOnSumInsuredControl) {
                  let value =
                    (Array.isArray(addOnSumInsuredControl?.options) &&
                    addOnSumInsuredControl.options.length > 0
                      ? addOnSumInsuredControl.options[0].value
                      : undefined) ??
                    modifiedInsuredMemberDetails?.find(
                      (m) => m?.relation === member?.name
                    )?.sumInsured;

                  updateAddOnData(
                    addOnSumInsuredControl?.name,
                    value,
                    member?.name
                  );
                } else if (RRTOControl) {
                  updateAddOnData(
                    RRTOControl?.name,
                    RRTOControl?.options[0]?.value,
                    member?.name
                  );
                }

                setTimeout(() => {
                  setProductFeaturesJSON((prevState) => {
                    const updatedState = prevState.map((ctrl) => {
                      if (ctrl?.name === addOnControl?.name) {
                        return {
                          ...ctrl,
                          subControls: ctrl?.subControls?.map((subCtrl) => {
                            if (subCtrl?.name === "addOnCover") {
                              return { ...addOnCoverControl };
                            }
                            if (subCtrl?.name === "addOnDetails") {
                              return { ...addOnDetailsControl };
                            }
                            return subCtrl;
                          }),
                        };
                      }
                      return ctrl;
                    });
                    return updatedState;
                  });

                  setProductFeaturesDATA((prev) => {
                    const updated = _.cloneDeep(prev);
                    if (!updated.quoteData) {
                      updated.quoteData = {};
                    }
                    updated.quoteData[addOnControl?.name] = {
                      ...addOnData,
                    };

                    return updated;
                  });

                  const currentState = modifiedInsuredMembersVar(); // get current global state (an object)

                  if (typeof currentState !== "function") {
                    const updatedState = { ...currentState }; // shallow copy

                    modifiedInsuredMemberDetails?.forEach((modifiedMember) => {
                      const { relation, covers = [] } = modifiedMember;

                      if (!relation) return;

                      // If there are already covers for this relation, merge them
                      const existingCovers = updatedState[relation] || [];

                      const mergedCovers = [...existingCovers];

                      if (Array.isArray(covers)) {
                        covers?.forEach((modifiedCover) => {
                          const index = mergedCovers.findIndex(
                            (cover) => cover.coverId === modifiedCover.coverId
                          );

                          if (index !== -1) {
                            // Update existing cover
                            mergedCovers[index] = {
                              ...mergedCovers[index],
                              ...modifiedCover,
                            };
                          } else {
                            // Add new cover
                            mergedCovers.push(modifiedCover);
                          }
                        });
                      }
                      updatedState[relation] = mergedCovers;
                    });

                    modifiedInsuredMembersVar(updatedState);
                  }
                }, 0);
              }
            });
          }
        }
      });

      const genderRule = validationRules?.find(
        (rule) => rule.type === "gender-level"
      );
      if (genderRule) {
        genderRuleValidation(genderRule, control);
      }

      const zoneRule = validationRules?.find(
        (rule) => rule.type === "zone-level-cover"
      );

      if (zoneRule) {
        zoneRuleCoverValidation(zoneRule, control);
      }

      const chronicCareRule = validationRules?.find(
        (rule) => rule.type === "mobileChronicCare"
      );

      if (chronicCareRule) {
        if (!addOnDetailsControl) return;

        addOnDetailsControl?.innerSubControls?.forEach((member) => {
          if (member.name === "demoType" || member.name === "doneButton")
            return;

          const matchingMember = _.cloneDeep(
            productFeaturesDATA?.quoteData?.insuredMemberDetails?.find(
              (insuredMember) => member?.name === insuredMember.relation
            )
          );
          if (!matchingMember) return;

          let updatedCoreControls = [...member.coreControls];

          const memberCheckboxIndex = updatedCoreControls.findIndex(
            (control) => control.name === "memberCheckbox"
          );
          const memberCheckbox = updatedCoreControls[memberCheckboxIndex];

          if (memberCheckbox) {
            memberCheckbox.disabled = true;
            const hasChronicDiseases = Object.keys(
              matchingMember?.chronicDiseases
            )?.length;
            if (hasChronicDiseases) {
              updateAddOnData(
                memberCheckbox?.name,
                true,
                matchingMember?.relation
              );
            }
          }

          const sumInsuredControl = member.coreControls.find(
            (control) => control.name === "addOnSumInsured"
          );

          // Update addOnData
          addOnData[addOnCoverControl?.name] = true;
          addOnCoverControl.disabled = true;

          // Update modifiedInsuredMemberDetails
          modifiedInsuredMemberDetails = modifiedInsuredMemberDetails.map(
            (insured) => {
              if (
                insured.relation === member.name &&
                typeof insured?.chronicDiseases == "object" &&
                Object.keys(insured.chronicDiseases)?.length
              ) {
                const coverId = addOnIdControl?.value;
                const coverName = addOnCoverNameControl?.value || "";
                const coverValue = sumInsuredControl?.options?.[0]?.value ?? 0;

                const newCover = {
                  coverId,
                  value: coverValue,
                  coverName,
                };

                const existing = insured.covers || [];
                const index = existing.findIndex((c) => c.coverId === coverId);

                if (index !== -1) {
                  existing[index] = { ...existing[index], ...newCover };
                } else {
                  existing.push(newCover);
                }

                return { ...insured, covers: existing };
              }
              return insured;
            }
          );
        });

        setTimeout(() => {
          setProductFeaturesJSON((prevState) => {
            const updatedState = prevState.map((ctrl) => {
              if (ctrl.name === addOnControl.name) {
                return {
                  ...ctrl,
                  subControls: ctrl.subControls.map((subCtrl) => {
                    if (subCtrl.name === "addOnCover") {
                      return { ...addOnCoverControl };
                    }
                    if (subCtrl.name === "addOnDetails") {
                      return { ...addOnDetailsControl };
                    }
                    return subCtrl;
                  }),
                };
              }
              return ctrl;
            });
            return updatedState;
          });

          setProductFeaturesDATA((prev) => {
            const updated = _.cloneDeep(prev);
            if (!updated.quoteData) {
              updated.quoteData = {};
            }

            updated.quoteData[addOnControl?.name] = {
              ...addOnData,
            };

            return updated;
          });

          const currentState = modifiedInsuredMembersVar();

          if (typeof currentState !== "function") {
            const updatedState = { ...currentState };

            modifiedInsuredMemberDetails?.forEach((modifiedMember) => {
              const { relation, covers = [] } = modifiedMember;
              if (!relation) return;

              const existing = updatedState[relation] || [];
              const merged = [...existing];

              if (Array.isArray(covers)) {
                covers.forEach((cover) => {
                  const index = merged.findIndex(
                    (c) => c.coverId === cover.coverId
                  );
                  if (index !== -1) {
                    merged[index] = { ...merged[index], ...cover };
                  } else {
                    merged.push(cover);
                  }
                });
              }

              updatedState[relation] = merged;
            });
            modifiedInsuredMembersVar(updatedState);
          }
        }, 0);
      }
      const selfCheckRule = validationRules?.find(
        (rule) => rule.type === "self-check"
      );
      if (selfCheckRule) {
        // proposerCheckValidation(selfCheckRule, control);
        const isSelfPresent =
          productFeaturesDATA?.quoteData?.insuredMemberDetails?.some(
            (member) => member?.relation === "Self"
          );

        const applicableRule =
          isSelfPresent == true
            ? selfCheckRule?.rules?.ifSelfPresent
            : selfCheckRule?.rules?.ifSelfNotPresent;

        if (!addOnDetailsControl) return;

        addOnDetailsControl?.innerSubControls?.map((member, index, arr) => {
          if (member.name === "demoType" || member.name === "doneButton") {
            return member;
          }

          const matchingMember = _.cloneDeep(
            productFeaturesDATA?.quoteData?.insuredMemberDetails?.find(
              (insuredMember) => member?.name === insuredMember.relation
            )
          );

          // Clone coreControls first
          let updatedCoreControls = [...member.coreControls];

          const memberControlCheckboxIndex = updatedCoreControls.findIndex(
            (control) => control.name === "memberCheckbox"
          );

          const addOnSumInsuredControlIndex = updatedCoreControls.findIndex(
            (control) =>
              control.name === "addOnSumInsured" || control.name === "roomType"
          );

          const memberControlCheckbox =
            updatedCoreControls[memberControlCheckboxIndex];
          const addOnSumInsuredControl =
            updatedCoreControls[addOnSumInsuredControlIndex];

          if (memberControlCheckbox) {
            updateAddOnData(
              memberControlCheckbox?.name,
              applicableRule?.allMembersSelected,
              member?.name
            );

            if (member?.name == "Self") {
              if (applicableRule?.selfDisabled)
                memberControlCheckbox.disabled = true;
              else memberControlCheckbox.disabled = false;
            } else {
              if (applicableRule?.otherDisabled)
                memberControlCheckbox.disabled = true;
              else memberControlCheckbox.disabled = false;
            }
          }

          if (addOnSumInsuredControl && applicableRule.allMembersSelected) {
            // Update modifiedInsuredMemberDetails
            modifiedInsuredMemberDetails = modifiedInsuredMemberDetails.map(
              (insured) => {
                if (insured?.relation === member?.name) {
                  const coverId = addOnIdControl?.value;
                  const coverName = addOnCoverNameControl?.value || "";
                  const coverValue =
                    addOnSumInsuredControl?.options?.[0]?.value ?? 0;

                  const newCover = {
                    coverId,
                    value: coverValue,
                    coverName,
                  };

                  const existingCovers = Array.isArray(insured?.covers)
                    ? [...insured.covers]
                    : [];
                  const existingIndex = existingCovers.findIndex(
                    (c) => c.coverId === coverId
                  );

                  if (existingIndex !== -1) {
                    existingCovers[existingIndex] = {
                      ...existingCovers[existingIndex],
                      ...newCover,
                    };
                  } else {
                    existingCovers.push(newCover);
                  }

                  return {
                    ...insured,
                    covers: existingCovers,
                  };
                }

                return insured;
              }
            );
          }

          // Update addOnData (assumes addOnCoverControl?.name is valid)
          addOnData[addOnCoverControl?.name] =
            applicableRule?.allMembersSelected;
          if (applicableRule.selfDisabled) {
            addOnCoverControl.disabled = true;
          } else {
            addOnCoverControl.disabled = false;
          }

          setTimeout(() => {
            setProductFeaturesJSON((prevState) => {
              const updatedState = prevState.map((ctrl) => {
                if (ctrl.name === addOnControl.name) {
                  return {
                    ...ctrl,
                    subControls: ctrl.subControls.map((subCtrl) => {
                      if (subCtrl.name === "addOnCover") {
                        return { ...addOnCoverControl };
                      }
                      if (subCtrl.name === "addOnDetails") {
                        return { ...addOnDetailsControl };
                      }
                      return subCtrl;
                    }),
                  };
                }
                return ctrl;
              });
              return updatedState;
            });

            setProductFeaturesDATA((prev) => {
              const updated = _.cloneDeep(prev);
              if (!updated.quoteData) {
                updated.quoteData = {};
              }
              updated.quoteData[addOnControl?.name] = {
                ...addOnData,
              };
              return updated;
            });

            const currentState = modifiedInsuredMembersVar();

            if (typeof currentState !== "function") {
              const updatedState = { ...currentState };

              modifiedInsuredMemberDetails?.forEach((modifiedMember) => {
                const { relation, covers = [] } = modifiedMember;
                if (!relation) return;

                const existing = updatedState[relation] || [];
                const merged = [...existing];

                if (Array.isArray(covers)) {
                  covers.forEach((cover) => {
                    const index = merged.findIndex(
                      (c) => c.coverId === cover.coverId
                    );
                    if (index !== -1) {
                      merged[index] = { ...merged[index], ...cover };
                    } else {
                      merged.push(cover);
                    }
                  });
                }

                updatedState[relation] = merged;
              });

              modifiedInsuredMembersVar(updatedState);
            }
          }, 0);
        });
      }
    }
  };

  const checkForAgeValidations = async (control) => {
    if (Array.isArray(control)) {
      control = control[0];
    }

    const clonedControl = _.cloneDeep(control);
    const ageValidationRule = clonedControl?.validationRules?.find(
      (rule) => rule.type === "ageValidation"
    );

    let addOnDataState = {};

    let maxAge = null;
    let minAge = null;

    if (ageValidationRule) {
      if (typeof ageValidationRule.maxAge === "number") {
        maxAge = ageValidationRule.maxAge;
      }

      if (typeof ageValidationRule.minAge === "number") {
        minAge = ageValidationRule.minAge;
      } else if (
        typeof ageValidationRule.minAge === "string" &&
        ageValidationRule.minAge.includes("days")
      ) {
        const days = parseInt(
          ageValidationRule.minAge.replace("days", "").trim(),
          10
        );
        minAge = days / 365;
      }
    }

    if (maxAge === null || minAge === null) {
      console.warn("MaxAge or MinAge not defined in validation rules.");
      return;
    }

    // 1. Create updated addOnDetails and updated control copy in the state
    // console.log("Executing checkForAgeValidations() DATA state updation ");
    setProductFeaturesDATA((prev) => {
      const updated = _.cloneDeep(prev?.quoteData);
      const coverName = clonedControl.name;
      const addOnDetails = updated[coverName]?.addOnDetails || {};
      const insuredMembers = updated.insuredMemberDetails || [];

      insuredMembers.forEach((member) => {
        let memberAge = null;
        const age = member?.memberAge;

        if (typeof age === "string") {
          memberAge = age.includes("days")
            ? parseInt(age.replace("days", "").trim(), 10) / 365
            : parseInt(age);
        } else if (typeof age === "number") {
          memberAge = age;
        }

        if (memberAge != null && (memberAge > maxAge || memberAge < minAge)) {
          const relation = member.relation;

          // Remove from addOnDetails
          if (addOnDetails[relation]) {
            delete addOnDetails[relation];
          }

          // Remove from cloneControl.innerSubControls
          clonedControl.subControls?.forEach((subControl) => {
            if (Array.isArray(subControl.innerSubControls)) {
              const index = subControl.innerSubControls.findIndex(
                (item) => item.name === relation
              );
              if (index !== -1) {
                subControl.innerSubControls.splice(index, 1);
              }
            }
          });
        }
      });

      updated[coverName].addOnDetails = addOnDetails;
      addOnDataState = updated[coverName];
      return {
        ...prev,
        quoteData: updated,
      };
    });

    // // 2. Update the productFeaturesJSON (outside of setProductFeaturesDATA to avoid race conditions)
    setTimeout(() => {
      // console.log("Executing checkForAgeValidations() JSON state updation ");
      setProductFeaturesJSON((prevState) => {
        const newControl = _.cloneDeep(clonedControl); // clone again just to be extra safe
        const updatedState = prevState.map((ctrl) => {
          if (ctrl?.name === control?.name) {
            return newControl;
          }
          return ctrl;
        });
        return updatedState;
      });
    }, 0);

    // console.log(addOnDataState, "updated state");
    return [addOnDataState];
  };

  const deductibleOptionsA = (controls, sumInsured) => {
    // ! Not tested
    // console.log(
    //   "Executed deductibleOptionsA() methodname with control:",
    //   controls,
    //   "sumInsured:",
    //   sumInsured,
    //   productFeaturesDATA?.quoteData
    // );
    let control = null;
    let parentControl = null;
    if (controls?.length > 1) {
      control = controls[0];
      parentControl = controls[1];
    }
    const data = {
      8500000: [
        {
          name: "1500000",
          label: "1500000",
          value: 1500000,
        },
      ],
      9000000: [
        {
          name: "1000000",
          label: "1000000",
          value: 1000000,
        },
      ],
      9500000: [
        {
          name: "500000",
          label: "500000",
          value: 500000,
        },
      ],
    };
    if (control == null && parentControl == null) {
      if (data[sumInsured]) {
        return data[sumInsured][0]?.value;
      }
      return null;
    }

    let newOptions = [];
    productFeaturesDATA?.quoteData?.insuredMemberDetails?.forEach((member) => {
      if (member.relation == parentControl.name) {
        if (
          productFeaturesDATA?.quoteData?.productName?.includes(
            "Activ Health Platinum"
          )
        ) {
          // Currently not working in Activ Health Platinum in yatra also, here we dont have sumInsuredForPlan key in member.
          const sumInsuredForPlan = member?.sumInsuredForPlan;
          newOptions = data[sumInsuredForPlan];
        } else {
          const sumInsured = member.sumInsured;
          newOptions = data[sumInsured];
        }
      }
    });
    setTimeout(() => {
      setOptions(newOptions, control.name, parentControl.name);
    }, 0);
  };

  const deductibleOptionsB = (controls, sumInsured) => {
    // ! Not tested
    // console.log(
    //   "Executed deductibleOptionsB() methodname with control:",
    //   controls,
    //   "sumInsured:",
    //   sumInsured,
    //   productFeaturesDATA?.quoteData
    // );

    let control = null;
    let parentControl = null;
    if (controls?.length > 1) {
      control = controls[0];
      parentControl = controls[1];
    }

    const data = {
      300000: [
        { name: "100000", label: "100000", value: 100000 },
        { name: "200000", label: "200000", value: 200000 },
        { name: "300000", label: "300000", value: 300000 },
      ],
      400000: [
        { name: "100000", label: "100000", value: 100000 },
        { name: "200000", label: "200000", value: 200000 },
        { name: "300000", label: "300000", value: 300000 },
        { name: "400000", label: "400000", value: 400000 },
      ],
      500000: [
        { name: "100000", label: "100000", value: 100000 },
        { name: "200000", label: "200000", value: 200000 },
        { name: "300000", label: "300000", value: 300000 },
        { name: "400000", label: "400000", value: 400000 },
        { name: "500000", label: "500000", value: 500000 },
      ],
      700000: [
        { name: "100000", label: "100000", value: 100000 },
        { name: "200000", label: "200000", value: 200000 },
        { name: "300000", label: "300000", value: 300000 },
        { name: "400000", label: "400000", value: 400000 },
        { name: "500000", label: "500000", value: 500000 },
        { name: "700000", label: "700000", value: 700000 },
      ],
      1000000: [
        { name: "100000", label: "100000", value: 100000 },
        { name: "200000", label: "200000", value: 200000 },
        { name: "300000", label: "300000", value: 300000 },
        { name: "400000", label: "400000", value: 400000 },
        { name: "500000", label: "500000", value: 500000 },
        { name: "700000", label: "700000", value: 700000 },
        { name: "1000000", label: "1000000", value: 1000000 },
      ],
      1500000: [
        { name: "400000", label: "400000", value: 400000 },
        { name: "500000", label: "500000", value: 500000 },
        { name: "700000", label: "700000", value: 700000 },
        { name: "1000000", label: "1000000", value: 1000000 },
      ],
      2000000: [
        { name: "400000", label: "400000", value: 400000 },
        { name: "500000", label: "500000", value: 500000 },
        { name: "700000", label: "700000", value: 700000 },
        { name: "1000000", label: "1000000", value: 1000000 },
      ],
      2500000: [
        { name: "400000", label: "400000", value: 400000 },
        { name: "500000", label: "500000", value: 500000 },
        { name: "700000", label: "700000", value: 700000 },
        { name: "1000000", label: "1000000", value: 1000000 },
      ],
      3000000: [
        { name: "400000", label: "400000", value: 400000 },
        { name: "500000", label: "500000", value: 500000 },
        { name: "700000", label: "700000", value: 700000 },
        { name: "1000000", label: "1000000", value: 1000000 },
      ],
      4000000: [
        { name: "400000", label: "400000", value: 400000 },
        { name: "500000", label: "500000", value: 500000 },
        { name: "700000", label: "700000", value: 700000 },
        { name: "1000000", label: "1000000", value: 1000000 },
      ],
      5000000: [
        { name: "400000", label: "400000", value: 400000 },
        { name: "500000", label: "500000", value: 500000 },
        { name: "700000", label: "700000", value: 700000 },
        { name: "1000000", label: "1000000", value: 1000000 },
      ],
      8500000: [{ name: "1500000", label: "1500000", value: 1500000 }],
      9000000: [{ name: "1000000", label: "1000000", value: 1000000 }],
      9500000: [{ name: "500000", label: "500000", value: 500000 }],
    };
    if (control == null && parentControl == null) {
      return data[sumInsured][0].value;
    }
    let newOptions = [];
    productFeaturesDATA?.quoteData?.insuredMemberDetails?.forEach((member) => {
      if (member.relation == parentControl.name) {
        if (
          productFeaturesDATA?.quoteData?.productName?.includes(
            "Activ Health Platinum"
          )
        ) {
          const sumInsuredForPlan = member?.sumInsuredForPlan;
          newOptions = data[sumInsuredForPlan];
        } else {
          const sumInsured = member.sumInsured;
          newOptions = data[sumInsured];
        }
      }
    });
    setTimeout(() => {
      setOptions(newOptions, control.name, parentControl.name);
    }, 0);
  };

  const disableControlForAllOtherMembers = (control) => {
    let addOnControl = _.cloneDeep(control[0]);
    let addOnDetailsControl = null;

    addOnControl?.subControls?.forEach((control) => {
      if (control?.name === "addOnDetails") {
        addOnDetailsControl = control;
      }
    });

    if (
      addOnControl.name == "burnBenefit" ||
      addOnControl.name == "brokenBonesBenefit" ||
      addOnControl.name == "deductible"
    ) {
      if (addOnDetailsControl) {
        addOnDetailsControl?.innerSubControls?.map((member, index, arr) => {
          if (
            member.name === "demoType" ||
            member.name === "doneButton" ||
            index == 1
          ) {
            return member;
          }

          // Clone coreControls first
          let updatedCoreControls = [...member.coreControls];

          const memberControlCheckboxIndex = updatedCoreControls.findIndex(
            (control) => control.name === "memberCheckbox"
          );

          const addOnSumInsuredControlIndex = updatedCoreControls?.findIndex(
            (control) => control.name === "addOnSumInsured"
          );

          const addOnSumInsuredControl =
            updatedCoreControls[addOnSumInsuredControlIndex];

          const memberControlCheckbox =
            updatedCoreControls[memberControlCheckboxIndex];

          if (addOnSumInsuredControl) {
            addOnSumInsuredControl.disabled = true;
          }

          if (index !== 0 && addOnSumInsuredControl) {
            updatedCoreControls[addOnSumInsuredControlIndex] = {
              ...addOnSumInsuredControl,
            };
          }

          // *** Uncomment below two if blocks if checkbox is needed to be disabled through this function
          // if (memberControlCheckbox) {
          //   memberControlCheckbox.disabled = true;
          // }

          // if (index !== 0 && memberControlCheckbox) {
          //   updatedCoreControls[memberControlCheckboxIndex] = {
          //     ...memberControlCheckbox,
          //   };
          // }

          return {
            ...member,
            coreControls: updatedCoreControls,
          };
        });
      }
    } else if (addOnControl.name === "hospitalCashBenefits") {
      if (addOnDetailsControl) {
        const updatedInnerSubControls =
          addOnDetailsControl?.innerSubControls?.map((member, index) => {
            if (
              member.name === "demoType" ||
              member.name === "doneButton" ||
              index == 1
            ) {
              return member;
            }

            let updatedCoreControls = [...member.coreControls];

            const noOfDaysControlIndex = updatedCoreControls.findIndex(
              (control) => control.name === "noOfDays"
            );

            const noOfDaysControl = updatedCoreControls[noOfDaysControlIndex];

            if (noOfDaysControl) {
              noOfDaysControl.disabled = true;

              // Update the control in the array
              updatedCoreControls[noOfDaysControlIndex] = {
                ...noOfDaysControl,
              };
            }

            return {
              ...member,
              coreControls: updatedCoreControls,
            };
          });

        // Update the innerSubControls and trigger re-render if needed
        addOnDetailsControl.innerSubControls = updatedInnerSubControls;
      }
    }

    setTimeout(() => {
      setProductFeaturesJSON((prevState) => {
        const updatedState = prevState.map((ctrl) => {
          if (ctrl?.name === addOnControl?.name) {
            return {
              ...ctrl,
              subControls: ctrl?.subControls?.map((subCtrl) => {
                if (subCtrl?.name === "addOnDetails") {
                  return { ...addOnDetailsControl };
                }
                return subCtrl;
              }),
            };
          }
          return ctrl;
        });
        return updatedState;
      });
    }, 0);
  };

  const disableMemberCheckBoxUnderAge = (control) => {
    let addOnControl = _.cloneDeep(control[0]);
    let addOnDetailsControl = null;

    addOnControl?.subControls?.forEach((control) => {
      if (control?.name === "addOnDetails") {
        addOnDetailsControl = control;
      }
    });

    if (addOnDetailsControl) {
      addOnDetailsControl?.innerSubControls?.map((member, index, arr) => {
        if (member.name === "demoType" || member.name === "doneButton") {
          return member;
        }

        // Clone coreControls first
        let updatedCoreControls = [...member.coreControls];

        const memberControlCheckboxIndex = updatedCoreControls.findIndex(
          (control) => control.name === "memberCheckbox"
        );

        const memberControlCheckbox =
          updatedCoreControls[memberControlCheckboxIndex];

        const newMember =
          productFeaturesDATA?.quoteData?.insuredMemberDetails?.find(
            (mem) => mem?.relation === member?.name
          );

        if (
          Number(newMember?.memberAge) < 18 &&
          (newMember?.annualIncome == "" ||
            newMember?.annualIncome == undefined)
        ) {
          memberControlCheckbox.disabled = true;
        }
        updatedCoreControls[memberControlCheckboxIndex] = {
          ...memberControlCheckbox,
        };

        return {
          ...member,
          coreControls: updatedCoreControls,
        };
      });
    }

    setTimeout(() => {
      setProductFeaturesJSON((prevState) => {
        const updatedState = prevState.map((ctrl) => {
          if (ctrl?.name === addOnControl?.name) {
            return {
              ...ctrl,
              subControls: ctrl?.subControls?.map((subCtrl) => {
                if (subCtrl?.name === "addOnDetails") {
                  return { ...addOnDetailsControl };
                }
                return subCtrl;
              }),
            };
          }
          return ctrl;
        });
        return updatedState;
      });
    }, 0);
  };

  const setSIValues = async (props) => {
    let [control, parentControl, grandParentControl] = props;
    // console.log(
    //   "setSIValuess: ",
    //   control?.name,
    //   parentControl,
    //   grandParentControl?.name
    // );
    let annualIncome;
    if (
      grandParentControl?.name == "temporaryTotalDisablementBenefit" ||
      grandParentControl?.name == "emiProtect" ||
      grandParentControl?.name == "loanProtect"
    ) {
      productFeaturesDATA?.quoteData.insuredMemberDetails.forEach((member) => {
        if (member.relation == parentControl?.name) {
          if (
            member.annualIncome != "" &&
            Number(member.annualIncome) >= 8334
          ) {
            annualIncome = Number(member.annualIncome);
          }
        }
      });
    }
    const requestBody = {
      coverType: grandParentControl?.name || "",
      planType: null,
      productId: item.productId?.toString() || "",
      agentCode: AgentCodeState(),
      annualIncome: annualIncome || null,
      occupation: null,
      relation: parentControl?.name,
      riskClass: null,
      partnerId: AgentCodeDataVar()?.partnerId?.toString(),
    };

    try {
      const response = await getSumInsuredList(requestBody);
      // console.log("response of getSumInsuredList: ", response);
      if (response?.isSuccess && Array.isArray(response.data?.siList)) {
        const current = coversOptionsVar();
        coversOptionsVar({
          ...current,
          [grandParentControl?.name]: {
            options: response.data?.siList,
            fieldName: control?.name,
            memberName: parentControl?.name,
          },
        });
      }
    } catch (error) {
      console.log("Error calling the getSumInsuredList API");
    }
  };

  const getSumInsured = async (props) => {
    console.log(props, "hey getSumInsured");

    let value = null;
    let control = null;
    let coverName = null;
    let member = null;
    let isPostControlMethod = false;

    if (props?.length === 4) {
      value = props[0];
      control = props[1];
      coverName = props[2];
      member = props[3];
    }
    if (!control || !coverName) return;

    if (value != null) {
      try {
        value = JSON.parse(value)?.name;
      } catch (err) {
        console.error("Failed to parse value:", value);
      }
    } else {
      value = control?.name === "accidentPlus" ? "P4" : "P1";
      isPostControlMethod = true;
    }

    let proposer = null;
    const memberWithIncome =
      productFeaturesDATA?.quoteData?.insuredMemberDetails?.find(
        (m) => m?.annualIncome !== ""
      );

    if (memberWithIncome) {
      proposer = memberWithIncome?.relation;
    }

    let annualIncome = null;
    let isEarning = 0;
    let memberAge = 0;
    let selfAnnualIncome = null;

    if (member !== "Self") {
      productFeaturesDATA?.quoteData?.insuredMemberDetails.forEach((member) => {
        if (member?.relation === "Self") {
          selfAnnualIncome = Number(member?.annualIncome);
        }
      });
    }
    productFeaturesDATA?.quoteData?.insuredMemberDetails.forEach((m) => {
      if (m.relation == member) {
        if (m.annualIncome != "" && Number(m.annualIncome) >= 8334) {
          annualIncome = Number(m.annualIncome);
          isEarning = 1;
          memberAge = m.memberAge;
        } else {
          annualIncome = selfAnnualIncome;
          isEarning = 0;
          memberAge = m.memberAge;
        }
      }
    });

    let occupationObj = productFeaturesDATA?.quoteData?.[
      coverName
    ]?.addOnDetails?.[member]?.find((item) => item?.occupation);
    let selectedOccupationRiskObj = productFeaturesDATA?.quoteData?.[
      coverName
    ]?.addOnDetails?.[member]?.find((item) => item?.occupationRisk);

    occupationObj = _.cloneDeep(occupationObj);
    selectedOccupationRiskObj = _.cloneDeep(selectedOccupationRiskObj);

    const occupation = jsonParse(occupationObj?.occupation, "name");
    const occupationRiskId = jsonParse(
      selectedOccupationRiskObj?.occupationRisk,
      "id"
    );

    const requestBody = {
      coverType: coverName || "",
      planType: value || "",
      productId: item.productId?.toString() || "",
      agentCode: AgentCodeState(),
      annualIncome: annualIncome || null,
      occupation: occupation || null,
      relation: member,
      riskClass: occupationRiskId || null,
      IsEarning: isEarning || 0,
      memberAge: memberAge || 0,
      partnerId: AgentCodeDataVar()?.partnerId?.toString(),
    };

    try {
      const response = await getSumInsuredList(requestBody);

      if (response?.isSuccess && Array.isArray(response.data?.siList)) {
        const updatedFormJsonData = _.cloneDeep(productFeaturesJSON);
        const updatedDynamicFormData = _.cloneDeep(
          productFeaturesDATA?.quoteData
        );

        for (const ctrl of updatedFormJsonData) {
          if (ctrl.name === coverName) {
            const subControl = ctrl?.subControls || [];
            for (const subCtrl of subControl) {
              const innerSubControl = subCtrl?.innerSubControls || [];
              for (const innerCtrl of innerSubControl) {
                if (innerCtrl?.name === member) {
                  const addOnSumInsuredCtrl = innerCtrl?.coreControls?.find(
                    (sc) => sc.name === "addOnSumInsured"
                  );
                  if (addOnSumInsuredCtrl) {
                    addOnSumInsuredCtrl.options = response.data.siList.map(
                      (item) => ({
                        name: item?.name,
                        label: item?.label,
                        value: item?.value,
                      })
                    );
                  }
                }
              }
            }
          }
        }

        setProductFeaturesJSON(updatedFormJsonData);

        // *Optionally reset the current value in productFeaturesDATA?.quoteData if needed
        // if (updatedDynamicFormData?.insuredMemberDetails) {
        //   updatedDynamicFormData.insuredMemberDetails =
        //     updatedDynamicFormData.insuredMemberDetails.map((m) => {
        //       if (m.relation === member) {
        //         return {
        //           ...m,
        //           [coverName]: {
        //             ...m[coverName],
        //             addOnSumInsured: "", // Reset or update as needed
        //           },
        //         };
        //       }
        //       return m;
        //     });
        //   setProductFeaturesDATA((prev) => ({
        //     ...prev,
        //     quoteData: updatedDynamicFormData,
        //   }));
        // }
      }
    } catch (error) {
      console.error("Error fetching sum insured list:", error);
    }
  };

  const selectForAllMembers = (arg) => {
    let [value, coreControl, coverName] = arg;
    // console.log("inside selectForAllMembers", value, coreControl, coverName);

    if (
      coverName &&
      productFeaturesDATA?.quoteData?.memberPolicyType === "Family Floater"
    ) {
      setProductFeaturesDATA((prevState) => {
        let updatedFormData = { ...prevState };

        if (
          updatedFormData?.quoteData?.[coverName]?.addOnDetails &&
          typeof updatedFormData?.quoteData[coverName].addOnDetails === "object"
        ) {
          let addOnDetails = {
            ...updatedFormData?.quoteData[coverName].addOnDetails,
          };
          let members = Object.keys(addOnDetails).filter((member) =>
            Array.isArray(addOnDetails[member])
          );

          if (members.length > 0) {
            let referenceMemberKey = coreControl?.label;

            if (!referenceMemberKey || !addOnDetails[referenceMemberKey]) {
              console.warn(
                `Reference member "${referenceMemberKey}" not found. Aborting.`
              );
              return prevState;
            }

            let referenceMemberData = addOnDetails[referenceMemberKey];

            if (Array.isArray(referenceMemberData)) {
              members.forEach((member) => {
                if (
                  member !== referenceMemberKey &&
                  Array.isArray(addOnDetails[member])
                ) {
                  addOnDetails[member] = addOnDetails[member].map(
                    (entry, index) => {
                      let updatedEntry = { ...entry };

                      if (
                        referenceMemberData[index] &&
                        typeof referenceMemberData[index] === "object"
                      ) {
                        Object.keys(referenceMemberData[index]).forEach(
                          (key) => {
                            if (
                              Object.prototype.hasOwnProperty.call(
                                updatedEntry,
                                key
                              )
                            ) {
                              updatedEntry[key] =
                                referenceMemberData[index][key];
                            }
                          }
                        );
                      }

                      return updatedEntry;
                    }
                  );
                }
              });
            }
          }

          updatedFormData.quoteData[coverName].addOnDetails = addOnDetails;
        }

        return updatedFormData;
      });
    } else if (
      productFeaturesDATA?.quoteData?.productName === "Activ Secure" &&
      productFeaturesDATA?.quoteData?.memberPolicyType === "Multi Individual"
    ) {
      setProductFeaturesDATA((prevState) => {
        let updatedFormData = { ...prevState };

        if (
          updatedFormData?.quoteData?.[coverName]?.addOnDetails &&
          typeof updatedFormData?.quoteData[coverName].addOnDetails === "object"
        ) {
          let addOnDetails = {
            ...updatedFormData?.quoteData[coverName].addOnDetails,
          };

          let members = Object.keys(addOnDetails).filter((member) =>
            Array.isArray(addOnDetails[member])
          );

          members.forEach((memberKey) => {
            addOnDetails[memberKey] = addOnDetails[memberKey].map((entry) => {
              let updatedEntry = { ...entry };

              if (
                Object.prototype.hasOwnProperty.call(
                  updatedEntry,
                  "memberCheckbox"
                )
              ) {
                updatedEntry.memberCheckbox = value; // true/false from toggle
              }

              return updatedEntry;
            });
          });

          updatedFormData.quoteData[coverName].addOnDetails = addOnDetails;
        }

        return updatedFormData;
      });
    }
  };

  const setForAllOtherMember = (arg) => {
    let [value, coreControl, coverName, member] = arg;
    // console.log(
    //   "inside setForAllOtherMember",
    //   value,
    //   coreControl,
    //   coverName,
    //   member
    // );

    if (
      coverName &&
      productFeaturesDATA?.quoteData?.memberPolicyType === "Family Floater"
    ) {
      setProductFeaturesDATA((prevState) => {
        let updatedFormData = { ...prevState };

        if (
          updatedFormData?.quoteData?.[coverName]?.addOnDetails &&
          typeof updatedFormData?.quoteData[coverName].addOnDetails === "object"
        ) {
          let addOnDetails = {
            ...updatedFormData?.quoteData[coverName].addOnDetails,
          };
          let members = Object.keys(addOnDetails).filter((m) =>
            Array.isArray(addOnDetails[m])
          );

          if (members.length > 0) {
            members.forEach((m) => {
              if (m !== member && Array.isArray(addOnDetails[m])) {
                addOnDetails[m] = addOnDetails[m].map((entry) => {
                  let updatedEntry = { ...entry };

                  if (
                    Object.prototype.hasOwnProperty.call(
                      updatedEntry,
                      "addOnSumInsured"
                    )
                  ) {
                    updatedEntry["addOnSumInsured"] = value;
                  }
                  if (
                    Object.prototype.hasOwnProperty.call(
                      updatedEntry,
                      "roomType"
                    )
                  ) {
                    updatedEntry["roomType"] = value;
                  }

                  return updatedEntry;
                });
              }
            });
          }

          updatedFormData.quoteData[coverName].addOnDetails = addOnDetails;
        }

        return updatedFormData;
      });
    }
  };

  const alterOccupationAndNatureOfDuty = async (props) => {
    const value = props[0];
    let control = props[1];
    const coverName = props[2];
    const member = props[3];
    const key = control?.name;
    const memberOccupation = jsonParse(value, "name");
    let matchingOption = false;

    if (
      memberOccupation.toLowerCase().includes("house") ||
      memberOccupation === "Retired" ||
      memberOccupation == "STUDENT"
    ) {
      let coreControl = {};

      productFeaturesJSON.forEach((control) => {
        if (control?.name === coverName) {
          control?.subControls?.forEach((subControl) => {
            if (subControl?.name === "addOnDetails") {
              subControl?.innerSubControls?.forEach((innerArray) => {
                if (innerArray?.name === member) {
                  innerArray?.coreControls?.forEach((coreControlItem) => {
                    if (coreControlItem?.name === "occupationRisk") {
                      const coreControlItemCopy = _.cloneDeep(coreControlItem);
                      coreControl = coreControlItemCopy;
                    }
                  });
                }
              });
            }
          });
        }
      });

      const matchingOption = coreControl.options.find((option) =>
        memberOccupation.toLowerCase() === "house wife/husband"
          ? option.name.toLowerCase() === "housewife"
          : option.name.toLowerCase() === memberOccupation.toLowerCase()
      );

      if (matchingOption) {
        const riskValue = JSON.stringify(matchingOption);
        // console.log(riskValue, "riskvalue");
        setProductFeaturesDATA((prev) => {
          const currentMemberData =
            prev?.quoteData[coverName]?.addOnDetails?.[member] || [];

          const updatedMemberData = currentMemberData.map((item) => {
            if (item.hasOwnProperty("occupationRisk")) {
              return { ...item, occupationRisk: riskValue };
            }
            return item;
          });

          return {
            ...prev,
            quoteData: {
              ...prev?.quoteData,
              [coverName]: {
                ...prev?.quoteData[coverName],
                addOnDetails: {
                  ...prev?.quoteData[coverName]?.addOnDetails,
                  [member]: updatedMemberData,
                },
              },
            },
          };
        });
      }
    } else {
      setProductFeaturesDATA((prev) => {
        const currentMemberData =
          prev?.quoteData[coverName]?.addOnDetails?.[member] || [];

        const updatedMemberData = currentMemberData.map((item) => {
          if (item.hasOwnProperty("occupationRisk")) {
            return { ...item, occupationRisk: "" };
          }
          return item;
        });

        return {
          ...prev,
          quoteData: {
            ...prev?.quoteData,
            [coverName]: {
              ...prev?.quoteData[coverName],
              addOnDetails: {
                ...prev?.quoteData[coverName]?.addOnDetails,
                [member]: updatedMemberData,
              },
            },
          },
        };
      });
    }
  };

  const alterSumInsuredOptions = (props) => {
    console.log(props, "hey alterSumInsuredOptions");

    let value = null;
    let control = null;
    let controlName = null;
    let member = null;

    if (Array.isArray(props) && props.length >= 4) {
      value = props[0];
      control = props[1];
      controlName = props[2];
      member = props[3];
    }

    if (!value || !control || !controlName || !member) return;

    let occupationRisk = "";
    let addOnSumInsured = "";

    setProductFeaturesJSON((prevFormJson) => {
      const updatedJson = { ...prevFormJson };

      updatedJson?.forEach((parentControl) => {
        if (parentControl?.name === controlName) {
          parentControl?.subControls?.forEach((subControl) => {
            subControl?.innerSubControls?.forEach((innerSubControl) => {
              if (innerSubControl?.name === member) {
                innerSubControl?.coreControls?.forEach((coreControl) => {
                  if (coreControl?.name === control?.name) {
                    let memberOccupation = "";
                    try {
                      memberOccupation = JSON.parse(value)?.name?.toLowerCase();
                    } catch (err) {
                      console.warn("Invalid occupation value:", value);
                      memberOccupation = "";
                    }

                    if (
                      !member?.includes("Son") &&
                      !member?.includes("Daughter") &&
                      control?.name === "occupation"
                    ) {
                      if (
                        memberOccupation?.includes("house") ||
                        memberOccupation === "retired"
                      ) {
                        innerSubControl?.coreControls?.forEach(
                          (coreControl) => {
                            if (coreControl?.name === "occupationRisk") {
                              const matchingOption = Array.isArray(
                                coreControl?.options
                              )
                                ? coreControl.options.find(
                                    (opt) =>
                                      opt?.name?.toLowerCase() ===
                                      memberOccupation
                                  )
                                : null;

                              if (matchingOption) {
                                coreControl.value =
                                  JSON.stringify(matchingOption);
                                occupationRisk = JSON.stringify(matchingOption);
                              }
                            }

                            if (coreControl?.name === "addOnSumInsured") {
                              coreControl.options = [
                                {
                                  name: "3000000",
                                  label: "3000000",
                                  value: 3000000,
                                },
                              ];
                              addOnSumInsured = 3000000;
                            }
                          }
                        );
                      } else {
                        const sumInsuredRule =
                          parentControl?.validationRules?.find(
                            (rule) => rule?.type === "memberLevelSumInsured"
                          );

                        if (sumInsuredRule) {
                          const memberRules = sumInsuredRule?.adults || {};
                          let maxSumInsured = memberRules?.maxSumInsured || 0;
                          let minSumInsured = memberRules?.minSumInsured || 0;

                          const matchingMember = Array.isArray(
                            productFeaturesDATA?.quoteData?.insuredMemberDetails
                          )
                            ? productFeaturesDATA?.quoteData.insuredMemberDetails.find(
                                (insured) => insured?.relation === member
                              )
                            : null;

                          const memberAge = parseInt(matchingMember?.memberAge);

                          const ageThreshold =
                            memberRules?.ageBasedRules?.ageThreshold;

                          if (
                            memberRules?.ageBasedRules &&
                            !isNaN(memberAge) &&
                            memberAge < ageThreshold
                          ) {
                            maxSumInsured =
                              memberRules.ageBasedRules.maxSumInsured ||
                              maxSumInsured;
                            minSumInsured =
                              memberRules.ageBasedRules.minSumInsured ||
                              minSumInsured;
                          }

                          innerSubControl?.coreControls?.forEach(
                            (coreControl) => {
                              if (coreControl?.name === "addOnSumInsured") {
                                const originalOptions =
                                  subControl?.innerSubControls?.[0]?.coreControls?.find(
                                    (ctrl) => ctrl?.name === "addOnSumInsured"
                                  )?.options || [];

                                coreControl.options = originalOptions.filter(
                                  (opt) =>
                                    opt?.value >= minSumInsured &&
                                    opt?.value <= maxSumInsured
                                );

                                if (coreControl?.options?.length) {
                                  addOnSumInsured =
                                    coreControl.options[0].value;
                                }
                              }
                            }
                          );
                        }
                      }
                    }
                  }
                });
              }
            });
          });
        }
      });

      return updatedJson;
    });

    setProductFeaturesDATA((prev) => {
      const updated = { ...prev };
      const addOnDetails = updated?.quoteData?.[controlName]?.addOnDetails;

      if (
        addOnDetails &&
        typeof addOnDetails === "object" &&
        Array.isArray(addOnDetails[member])
      ) {
        addOnDetails[member] = addOnDetails[member].map((item) => {
          if (typeof item === "object" && !Array.isArray(item)) {
            if ("occupationRisk" in item) {
              return {
                ...item,
                occupationRisk: occupationRisk,
              };
            } else if ("addOnSumInsured" in item) {
              return {
                ...item,
                addOnSumInsured: addOnSumInsured,
              };
            }
          }
          return item;
        });
      }

      return updated;
    });
  };

  const autoSelectControlValueForAllMembers = (props) => {
    console.log(props, "hey autoSelectControlValueForAllMembers");
    let control = null;
    let value = null;
    let member = null;
    let coverName = null;
    let controlName = null;
    if (props?.length) {
      value = props[0];
      control = props[1];
      coverName = props[2];
      member = props[3];
      controlName = control?.name;
    }
    if (!value || !controlName || !member) return;
    else if (
      coverName === "burnBenefit" ||
      coverName === "brokenBonesBenefit" ||
      coverName === "deductible"
    ) {
      setProductFeaturesDATA((prevState) => {
        let updatedFormData = { ...prevState };

        if (
          updatedFormData?.quoteData?.[coverName]?.addOnDetails &&
          typeof updatedFormData?.quoteData[coverName].addOnDetails === "object"
        ) {
          let addOnDetails = {
            ...updatedFormData?.quoteData[coverName].addOnDetails,
          };

          let members = Object.keys(addOnDetails).filter((member) =>
            Array.isArray(addOnDetails[member])
          );

          members.forEach((memberKey, index) => {
            if (index !== 0) {
              addOnDetails[memberKey] = addOnDetails[memberKey].map((entry) => {
                let updatedEntry = { ...entry };

                if ("addOnSumInsured" in updatedEntry) {
                  updatedEntry.addOnSumInsured = value;
                }

                return updatedEntry;
              });
            }
          });

          updatedFormData.quoteData[coverName].addOnDetails = addOnDetails;
        }

        return updatedFormData;
      });
    } else if (coverName === "hospitalCashBenefits") {
      setProductFeaturesDATA((prevState) => {
        let updatedFormData = { ...prevState };

        if (
          updatedFormData?.quoteData?.[coverName]?.addOnDetails &&
          typeof updatedFormData?.quoteData[coverName].addOnDetails === "object"
        ) {
          let addOnDetails = {
            ...updatedFormData?.quoteData[coverName].addOnDetails,
          };

          let members = Object.keys(addOnDetails).filter((member) =>
            Array.isArray(addOnDetails[member])
          );

          members.forEach((memberKey, index) => {
            if (index !== 0) {
              addOnDetails[memberKey] = addOnDetails[memberKey].map((entry) => {
                let updatedEntry = { ...entry };

                if ("noOfDays" in updatedEntry) {
                  updatedEntry.noOfDays = value;
                }

                return updatedEntry;
              });
            }
          });

          updatedFormData.quoteData[coverName].addOnDetails = addOnDetails;
        }

        return updatedFormData;
      });
    }
  };

  const getNatureOfWorkByOccupation = async (props) => {
    let value = null;
    let control = null;
    let controlName = null;
    let member = null;

    if (props?.length) {
      value = props[0];
      control = props[1];
      controlName = props[2];
      member = props[3];
    }
    console.log(props, " hey getNatureOfWorkByOccupation");

    if (!value || !controlName || !member) return;

    let parsedValue = value;
    if (typeof value === "string") {
      try {
        parsedValue = JSON.parse(value);
      } catch (err) {
        console.warn("Invalid JSON in occupation value", value);
      }
    }

    parsedValue = parsedValue?.name || parsedValue;

    const updateOptions = (options) => {
      setOptions(options, control?.otherControlName, member, controlName);
    };

    switch (parsedValue) {
      case "Retired":
        updateOptions([{ id: "1", value: "ND0410", name: "Retired" }]);
        break;

      case "Student":
        updateOptions([{ id: "1", value: "ND0277", name: "STUDENT" }]);
        break;

      case "Not Employed":
        updateOptions([{ id: "1", value: "ND0306", name: "Unemployed" }]);
        break;

      case "HouseWife/Husband":
        updateOptions([
          { id: "1", value: "ND0209", name: "Housewife" },
          { id: "1", value: "ND0207", name: "Househusband" },
        ]);
        break;

      case "Self Employed":
      case "Salaried":
        try {
          setIsOverlayLoading(true);
          const res = await getNatureOfDuty();

          if (res) {
            updateOptions(res);
          }
          setIsOverlayLoading(false);
        } catch (error) {
          setIsOverlayLoading(false);
          console.error("Failed to fetch nature of work options:", error);
        }
        break;

      default:
        console.warn("Unhandled occupation type:", parsedValue);
        break;
    }
  };

  const methods = {
    changeControlVisibility,
    appendForm,
    resolveMethod,
    defaultAddOn,
    disableForAllOtherMembers,
    checkForAgeValidations,
    deductibleOptionsA,
    deductibleOptionsB,
    disableControlForAllOtherMembers,
    disableMemberCheckBoxUnderAge,
    setSIValues,
    getSumInsured,
    selectForAllMembers,
    setForAllOtherMember,
    alterOccupationAndNatureOfDuty,
    alterSumInsuredOptions,
    autoSelectControlValueForAllMembers,
    getNatureOfWorkByOccupation,
  };
  const resolveMethod = async (methodName, ...args) => {
    console.log(
      methodName,
      "resolveMethod called....",
      productFeaturesDATA?.quoteData
    );
    let filteredArgs = args?.filter((arg) => arg !== undefined && arg !== null);
    let data = "";
    // if (typeof this[methodName] === "function") {
    //   data = this[methodName](filteredArgs);
    // }
    const methodToCall = methods[methodName];
    // console.log(
    //   "Method to call:",
    //   methodToCall,
    //   "with args:",
    //   filteredArgs,
    //   typeof methodToCall
    // );
    if (typeof methodToCall === "function") {
      data = methodToCall(filteredArgs);
    }
    return data;
  };

  const initializeForm = (control, parentControl, grandParentControl) => {
    if (
      [
        "text",
        "email",
        "password",
        "number",
        "date",
        "custom-radio",
        "summary",
        "boldtext",
        "questionnaireSummary",
      ].includes(control.type) &&
      control.methodName
    ) {
      // console.log("Calling resolveMethod 1", productFeaturesDATA?.quoteData);
      resolveMethod(control.methodName, control);
    }
    if (control.postControlCreationMethod) {
      setTimeout(() => {
        // console.log("Calling resolveMethod 2", productFeaturesDATA?.quoteData);
        resolveMethod(control.postControlCreationMethod, control);
      }, 0);
    }
    // * Below if block is to hide the accidentPlus cover in active secure if not allowed in api
    if (
      control?.name === "accidentPlus" &&
      !AgentPortabilityAndCategoryDetails()?.isAccidentPlusEnabled
    ) {
      control.visible = false;
    }
    if (control.type === "select" && control.options) {
      // Call the method to get all options if defined and options array is empty
      if (control.getAllOption && control.options.length === 0) {
        if (parentControl) {
          // console.log(
          //   "Calling resolveMethod 3",
          //   productFeaturesDATA?.quoteData
          // );

          resolveMethod(control.getAllOption, control, parentControl);
        } else resolveMethod(control.getAllOption, control);
      }
      if (
        control?.name === "memberGender" &&
        !Object.keys(control).includes("visible")
      ) {
        control.visible = true;
      }
      // If the control's value is empty, set it based on the selected options
      if (control.value === "") {
        // Set control value if any option is selected
        if (control.options.length > 0) {
          const selectedOption = control.options.find(
            (option) => option.selected
          );
          const dynamicValue = productFeaturesDATA?.quoteData?.[control?.name];

          control.value =
            dynamicValue !== undefined && dynamicValue !== ""
              ? dynamicValue
              : selectedOption
              ? selectedOption.id
                ? JSON.stringify(selectedOption)
                : selectedOption.value
              : control.value;
        }

        if (control.methodName) {
          if (parentControl && grandParentControl) {
            // console.log(
            //   "Calling resolveMethod 4",
            //   productFeaturesDATA?.quoteData
            // );

            resolveMethod(
              control.methodName,
              control,
              parentControl,
              grandParentControl
            );
          } else resolveMethod(control.methodName, control);
        }
      }
    }

    // * For ABHG employee
    if (
      AgentPortabilityAndCategoryDetails()?.isAbhiEmployeeRequired === false
    ) {
      if (control?.name === "isAbhiEmployee" && control?.visible === true) {
        control.visible = false;
      }
    }
  };

  const initializeState = (controls, state = {}) => {
    if (!Array.isArray(controls)) return state;
    controls.forEach((control) => {
      if (control?.dynamicControls) {
        state[control.name] = [];
      } else if (control?.name) {
        state[control.name] = control?.value;
      }

      if (control?.name === "demoType") {
        return; // Skip demoType
      }
      // console.log(control?.name, " : : : : > initializeState");

      if (control?.innerArrayControl) {
        state[control.name] = control.innerArrayControl
          .map((innerGroup, index) => {
            if (index > 0) {
              return innerGroup.reduce((acc, innerControl) => {
                acc[innerControl.name] = innerControl.value;
                return acc;
              }, {});
            }
          })
          .filter(Boolean);
      } else if (control?.subControls) {
        // console.log(control?.name, " : : : : >  subControls");
        state[control.name] = initializeState(control?.subControls, {});
      } else if (control?.innerSubControls) {
        state[control.name] = {};
        control?.innerSubControls?.forEach((innerControl) => {
          if (innerControl?.name && innerControl?.name !== "demoType") {
            state[control?.name][innerControl?.name] =
              // innerControl?.coreControls?.map((coreControl) => ({
              //   [coreControl?.name]: coreControl?.value ?? {},
              // })) || [];
              innerControl?.coreControls?.map((coreControl) => {
                let selectedOption = coreControl?.value;

                if (
                  Array.isArray(coreControl?.options) &&
                  coreControl?.options?.length > 0
                ) {
                  selectedOption = coreControl.options.find(
                    (opt) =>
                      opt &&
                      opt.selected === true &&
                      opt.hasOwnProperty("value")
                  );
                  if (
                    selectedOption &&
                    selectedOption.hasOwnProperty("value")
                  ) {
                    selectedOption = selectedOption.value;
                  }
                }
                return {
                  [coreControl?.name]: selectedOption ?? "",
                };
              }) || [];
          }
        });
      } else if (control?.coreControls) {
        state[control.name] =
          control?.coreControls?.map((coreControl) => ({
            [coreControl?.name]: coreControl?.value,
          })) || [];
      } else if (control.innerControls && control.name !== "demoType") {
        const innerState = {};

        control.innerControls.forEach((inner) => {
          if (inner.type === "radio") {
            // Get selected radio value or fallback to first option's value
            const selected = inner.radioOptions?.find((opt) => opt.selected);
            innerState[inner.name] =
              selected?.value || inner.radioOptions?.[0]?.value || "";
          } else {
            innerState[inner.name] = inner.value ?? "";
          }
        });

        state[control.name] = innerState;
      }
      // * For insuredMember details subControls is for hospiCashCover and For otherMemberCopyControl
      if (control.dynamicControls && Array.isArray(control.dynamicControls)) {
        state[control.name] = control.dynamicControls
          .slice(1) // Skip the first row
          .map((row) => {
            const rowState = {};

            row.forEach((innerControl) => {
              if (
                innerControl.subControls &&
                Array.isArray(innerControl.subControls)
              ) {
                const subStates = innerControl.subControls.map((subCtrl) => {
                  return initializeState(subCtrl) ?? {};
                });
                rowState[innerControl.name] = subStates;
              } else if (
                innerControl.innerArrayControl &&
                Array.isArray(innerControl.innerArrayControl)
              ) {
                const subStates = innerControl.innerArrayControl
                  .filter((_, index) => index !== 0)
                  .map((subCtrl) => initializeState(subCtrl) ?? {});
                rowState[innerControl.name] = subStates;
              } else if (innerControl?.innerSubControls) {
                const innerState = {};
                innerControl.innerSubControls.forEach((subCtrl) => {
                  if (
                    subCtrl?.name &&
                    subCtrl?.name !== "demoType" &&
                    subCtrl?.name !== "doneButton"
                  ) {
                    innerState[subCtrl.name] = subCtrl.value ?? false;
                  }
                });
                rowState[innerControl.name] = innerState;
              } else {
                rowState[innerControl.name] = innerControl.value ?? "";
              }
            });

            return rowState;
          });
      }
    });

    return state;
  };

  useEffect(() => {
    if (!productFeaturesJSON) return;
    // console.log(
    //   productFeaturesJSON,
    //   productFeaturesDATA,
    //   "<-------- productFeaturesJSON"
    // );
    const generatedState = initializeState(productFeaturesJSON);
    const mergedData = {
      ...formData,
      quoteData: {
        ...formData?.quoteData,
        ...generatedState,
      },
    };

    let mergedState = _.cloneDeep(productFeaturesDATA?.quoteData || null);

    if (!mergedState) {
      setProductFeaturesDATA(mergedData);
    } else {
      // Ensure keys in mergedState take values from generatedState only if not already present
      Object.keys(generatedState).forEach((key) => {
        if (
          mergedState[key] === undefined || // Key doesn't exist in productFeaturesDATA?.quoteData
          mergedState[key] === null || // Key exists but has no value
          mergedState[key] === "" || // Key exists but is an empty string
          (Array.isArray(mergedState[key]) && mergedState[key].length === 0) // Key exists but is an empty array
        ) {
          mergedState[key] = generatedState[key];
        } else if (
          typeof generatedState[key] === "object" &&
          !Array.isArray(generatedState[key])
        ) {
          // Deep merge for nested objects
          mergedState[key] = _.merge({}, generatedState[key], mergedState[key]);
        }
      });

      // Update state only if mergedState changes
      if (!_.isEqual(mergedState, productFeaturesDATA?.quoteData)) {
        setProductFeaturesDATA((prev) => ({
          ...prev,
          quoteData: {
            ...prev?.quoteData,
            ...mergedState,
          },
        }));
      }
    }
  }, [productFeaturesJSON]);

  useEffect(() => {
    if (!productFeaturesDATA) return;
    // console.log(
    //   productFeaturesJSON,
    //   productFeaturesDATA,
    //   "<-------- productFeaturesDATA"
    // );
    if (initializeFormFlag) {
      productFeaturesJSON?.forEach((control) => {
        initializeForm(control);
        if (control.subControls) {
          setTimeout(() => {
            control.subControls.forEach((sub) => {
              sub.innerSubControls?.forEach((innerSub) => {
                innerSub.coreControls?.forEach((core) => {
                  if (innerSub?.name !== "demoType") {
                    initializeForm(core, innerSub, control);
                  }
                });
              });
            });
          }, 0);
          if (
            (control.name == "chronicCare" ||
              control.name == "chronicManagement") &&
            control?.visible &&
            productFeaturesDATA?.quoteData["isChronicCare"] !== "Y"
          ) {
            changeControlVisibility(control?.name, false);
          }
        }
      });
      setInitializeFormFlag(false);
    }
  }, [productFeaturesDATA]);

  const parseCovers = (raw) => {
    if (typeof raw === "string") {
      if (!raw.trim()) return [];
      try {
        return JSON.parse(raw);
      } catch (err) {
        console.warn("Invalid JSON in defaultAddons:", err);
        return [];
      }
    }
    return Array.isArray(raw) ? raw : [];
  };

  const initializeCovers = async () => {
    const initialCovers = {};
    const coverToAdd = parseCovers(item?.defaultAddons || "[]");
    const insuredMembers = formData?.quoteData?.insuredMemberDetails || [];

    insuredMembers.forEach(({ memberAge, relation }) => {
      const covers = coverToAdd
        .filter(({ minAgeThreshold, maxAgeThreshold }) => {
          // If no thresholds defined, include the cover
          if (minAgeThreshold == null && maxAgeThreshold == null) return true;

          // If only min or max defined, apply condition accordingly
          if (minAgeThreshold != null && memberAge < minAgeThreshold)
            return false;
          if (maxAgeThreshold != null && memberAge > maxAgeThreshold)
            return false;

          return true;
        })
        .map((cover) => {
          const {
            minAgeThreshold,
            maxAgeThreshold,
            addOnSumInsured,
            value,
            ...rest
          } = cover;

          const updatedCover = { ...rest };

          if ("addOnSumInsured" in cover) {
            updatedCover.addOnSumInsured =
              addOnSumInsured !== undefined && addOnSumInsured !== null
                ? addOnSumInsured !== ""
                  ? addOnSumInsured
                  : formData?.quoteData?.sumInsured //! Need to check if this is correct
                : undefined;
          }

          if ("value" in cover) {
            updatedCover.value =
              value !== undefined && value !== null
                ? value !== ""
                  ? value
                  : formData?.quoteData?.sumInsured
                : undefined;
          }

          return updatedCover;
        });

      initialCovers[relation] = covers;
    });

    // console.log("Initial covers:", initialCovers);
    return initialCovers;
  };

  useEffect(() => {
    const enrichWithCovers = async () => {
      // console.log(`Helllllllllo ${item.productName}`);
      const covers = await initializeCovers();

      const updatedMembers =
        formData?.quoteData?.insuredMemberDetails?.map((member) => {
          const memberCovers = covers[member.relation] || [];

          const updatedMember = {
            ...member,
            covers: memberCovers,
          };

          const natureOfDutyCover = memberCovers.find(
            (c) => c.natureOfDutyCode
          );
          if (natureOfDutyCover) {
            updatedMember.natureOfDutyCode = natureOfDutyCover.natureOfDutyCode;
          }

          const occupationCover = memberCovers.find((c) => c.occupationCode);
          if (occupationCover) {
            updatedMember.occupationCode = occupationCover.occupationCode;
          }

          return updatedMember;
        }) || [];

      setFormData({
        ...formData,
        quoteData: {
          ...formData.quoteData,
          insuredMemberDetails: updatedMembers,
        },
      });
    };

    enrichWithCovers();
  }, [item]);

  const handleChronicDiseaseModal = () => {
    setOpenChronicDiseaseModal(!openChronicDiseaseModal);
  };

  const applyChronicDiseases = async () => {
    const selectedPremium = premiumOptions[selectedPremiumAmountIndex];
    if (selectedPremium) {
      setPremiumAmount(selectedPremium.amount);
    }
    const prevQuoteData =
      productFeaturesDATA != null
        ? productFeaturesDATA.quoteData
        : formData?.quoteData;

    const updatedInsuredMembersDetails =
      prevQuoteData?.insuredMemberDetails?.map((member) => {
        const updatedMember = { ...member };

        const diseases = chronicDiseasesData[member.relation];

        updatedMember.chronicDiseases = diseases;
        updatedMember.isChronic = diseases ? "Yes" : "No";

        return updatedMember;
      }) || [];

    const updatedQuoteData = {
      ...prevQuoteData,
      insuredMemberDetails: updatedInsuredMembersDetails,
    };

    // console.log(
    //   "updatedQuoteData",
    //   updatedQuoteData,
    // );

    if (productFeaturesDATA != null) {
      setProductFeaturesDATA((prevState) => ({
        ...prevState,
        quoteData: updatedQuoteData,
      }));
    } else {
      setFormData((prevState) => ({
        ...prevState,
        quoteData: updatedQuoteData,
      }));
    }

    await getquoteforsingleproduct(updatedQuoteData);
    setOpenChronicDiseaseModal(false);
  };

  const hasAnyChronicDisease = Object.values(chronicDiseasesData).some(
    (diseaseString) => diseaseString.trim() !== ""
  );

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
        <View style={[styles.topRowHeaderView, { width: scale(195) }]}>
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
          <View style={styles.starBox}>
            <STAR_ICON height={verticalScale(11)} width={scale(11)} />
          </View>
        </View>
        {/* {item?.productId === 1 && (
        )} */}
      </View>
      <View style={styles.planFeaturesView}>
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
      </View>
      <PremiumOptionSelector
        selectedIndex={selectedPremiumAmountIndex}
        setSelectedIndex={setSelectedPremiumAmountIndex}
        options={premiumOptions}
      />

      {item.chronicDiseases.length > 0 && (
        <TouchableOpacity
          style={[
            styles.chronicContainer,
            { borderColor: hasAnyChronicDisease ? "#EA4E4E" : "#E0E0E0" },
          ]}
          onPress={handleChronicDiseaseModal}
        >
          <View style={{ flexDirection: "row", alignItems: "center" }}>
            <View style={{ flexDirection: "row", marginRight: scale(8) }}>
              <View style={styles.avatar1}>
                <Image
                  source={require("../../../assets/Self.png")}
                  style={styles.avatarImage}
                />
              </View>
              <View style={styles.avatar2}>
                <Image
                  source={require("../../../assets/Spouse.png")}
                  style={styles.avatarImage}
                />
              </View>
            </View>
            <Text style={styles.chonicLabel}>
              Add Chronic Diseases for members
            </Text>
          </View>
          <PENCIL_ICON height={verticalScale(16)} width={scale(16)} />
        </TouchableOpacity>
      )}

      {/* <TouchableOpacity
        onPress={async () => {
          await updateNavigationSource("ProductDetails");
          navigation.navigate("ProductDetails", {
            productInfo: item,
          });
        }}
        style={styles.productDetailView}
      >
        <Text style={styles.productDetailText}>{"View product details"}</Text>
        <RIGHT_RED_ARROW_ICON height={verticalScale(16)} width={scale(16)} />
      </TouchableOpacity> */}

      <ChronicConditonModal
        openModal={openChronicDiseaseModal}
        setOpenModal={setOpenChronicDiseaseModal}
        headerComponent={
          <View
            style={{
              justifyContent: "center",
              alignItems: "center",
              // width: "85%",
            }}
          >
            <Text style={styles.chronicHeading}>SELECT CHRONIC DISEASES</Text>
          </View>
        }
        // disableBackgroundClose={true}
        // crossButtonFunction={() =>
        //   isRecalculate
        //     ? setOpenChronicDiseaseModal(true)
        //     : setOpenChronicDiseaseModal(false)
        // }
        item={item}
        formData={formData}
        chronicDiseasesData={chronicDiseasesData}
        setChronicDiseasesData={setChronicDiseasesData}
        scrollEnabled={false}
        applyChronicDiseases={applyChronicDiseases}
        isGoBackButton={true}
        customStyle={{ backgroundColor: "#fff" }}
      />

      {uniqueSelectedAddOns.length > 0 && (
        <View style={styles.selectedAddOnsView}>
          <Text style={styles.selectedAddOnsText}>{"Selected Add-Ons"}</Text>
          <SelectedAddOnsList
            selectedAddOns={uniqueSelectedAddOns}
            removeAddons={removeSelectedAddOn}
            ableToRemoveAddons={false}
          />
        </View>
      )}

      <View style={styles.btmRow}>
        <GenericButton
          disabled={isRecalculate ? true : isBuyDisabled}
          title={"Buy now"}
          onPress={() => handleApply("Buy Now")}
          mainContainerStyle={styles.buyBtnContainer}
          textStyles={styles.buyBtnText}
          disabledBackgroundColor="#767D93"
        />
        <GenericButton
          title={"Add-Ons"}
          onPress={onPressSelectedAddOn}
          backgroundColor="#FFE7E5"
          textColor="#000000"
          mainContainerStyle={styles.cartBtnContainer}
          textStyles={styles.cartBtnText}
        />
        <View style={styles.downloadButtonView}>
          <TouchableOpacity
            style={styles.downloadButton}
            onPress={() => downloadQuotePDF(copyItem, tenure)}
          >
            <DOWNLOAD_ICON height={verticalScale(20)} width={scale(20)} />
          </TouchableOpacity>
        </View>
      </View>
      <AddCoversBottomSheet
        openModal={openAddCoversModal}
        setOpenModal={setOpenAddCoversModal}
        productItem={item}
        // selectedAddOns={selectedAddOns}
        // onSelectingAddOns={handleSelectingAddOns}
        updateAddCovers={updateAddCovers}
        selectedPremiumAmountIndex={selectedPremiumAmountIndex}
        setSelectedPremiumAmountIndex={setSelectedPremiumAmountIndex}
        premiumAmount={premiumAmount}
        setPremiumAmount={setPremiumAmount}
        source={bottomSheetSource}
        customStyle={{ backgroundColor: "#f4f4f4" }}
        headerComponent={
          <View style={{ width: "85%", paddingBottom: verticalScale(4) }}>
            <Text style={styles.heading}>
              Would you like to add covers to your policy ?
            </Text>
          </View>
        }
        minimumHeight={verticalScale(600)}
        premiumOptions={premiumOptions}
        checkedStates={checkedStates}
        setCheckedStates={setCheckedStates}
        isRecalculate={isRecalculate}
        setIsRecalculate={setIsRecalculate}
        handleApply={handleApply}
        // disableBackgroundClose={isRecalculate}
        productFeaturesJSON={productFeaturesJSON}
        setProductFeaturesJSON={setProductFeaturesJSON}
        productFeaturesDATA={productFeaturesDATA}
        setProductFeaturesDATA={setProductFeaturesDATA}
        errors={errors}
        setErrors={setErrors}
        validationMessages={validationMessages}
        setValidationMessages={setValidationMessages}
        covers={covers}
        setCovers={setCovers}
        disabledCovers={disabledCovers}
        resolveMethod={resolveMethod}
        changeControlVisibility={changeControlVisibility}
        disableBackgroundClose={true}
        crossButtonFunction={() =>
          isRecalculate
            ? setOpenAddCoversModal(true)
            : setOpenAddCoversModal(false)
        }
        changeMainFormDependentControls={changeMainFormDependentControls}
      />
    </View>
  );
}
