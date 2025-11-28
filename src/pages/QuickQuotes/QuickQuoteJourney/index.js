import {
  View,
  Text,
  KeyboardAvoidingView,
  Platform,
  StatusBar,
} from "react-native";
import QuickQuoteYatra from "../QuickQuoteYatra";
import { SafeAreaView } from "react-native-safe-area-context";
import { styles } from "./style";
import Header from "../../../components/Header/Header";
import { useNavigation } from "@react-navigation/native";
import { useEffect, useRef, useState } from "react";
import {
  AgentCodeState,
  filteredCartItemsVar,
  quotesFormDataVar,
} from "../../../../apollo/GlobalState";
import { fetchQuoteForm, fetchQuoteFormSequence } from "../QuickQuoteAPI";
import _ from "lodash";
import {
  fetchProposalNum,
  getPincodeAndSIDetails,
} from "../../../utils/apis/global/globalAPI";
import { apisUrls } from "../../../utils/constants";
import Toast from "react-native-toast-message";
import NoDataFoundPage from "../../../components/noDataFound/NoDataFoundPage";

export default function QuickQuoteJourney({ route }) {
  const { partnerId, productId, productDetails } = route.params || {};
  // console.log(productDetails, "productDetails in quickQuoteJourney");
  const nevigation = useNavigation();

  //   states for quickQuotes

  const [formSequence, setFormSequence] = useState([]);
  const [formSequenceIndex, setFormSequenceIndex] = useState(0);
  const initialLoadCompleted = useRef(false); // to track the initial load
  const [formData, setFormData] = useState(null);
  const [prevFormData, setPrevFormData] = useState("");
  const [pageLoading, setPageLoading] = useState(false);
  const [error, setError] = useState(null);
  const scrollViewRef = useRef(null);
  const [validationMessages, setValidationMessages] = useState({});
  const [selectedPremium, setSelectedPremium] = useState(null);
  const [dynamicFormData, setDynamicFormData] = useState(null);
  const [proposerPincodeData, setProposerPincodeData] = useState(null);
  const [covers, setCovers] = useState([]);

  const [defaultAddOnLocation, setDefaultAddOnLocation] = useState("backward");

  useEffect(() => {
    console.log("formsequenceIndex in QuickQuoteJourney:", formSequenceIndex);
  }, [formSequenceIndex]);

  const navigation = useNavigation();
  const handleBackNavigation = () => {
    console.log(
      "Back navigation triggered, current index:",
      formSequenceIndex,
      formSequence?.length
    );
    if (formSequenceIndex < 1) {
      console.log("Navigating back to previous screen");
      navigation.goBack();
    } else {
      // if (formSequenceIndex === formSequence?.length - 1) {
      //   console.log("Resetting quotesFormDataVar and navigating to BottomTabs");
      //   quotesFormDataVar({
      //     agentCode: AgentCodeState(), // ensure AgentCodeState is defined before this call
      //     sumInsured: 500000,
      //     quoteData: {
      //       proposerPincode: "",
      //       proposerName: "",
      //       mobileNumber: "",
      //       proposerGender: "",
      //       typeOfBusiness: "NB",
      //       zoneValue: "",
      //       currentZone: "",
      //       upgradableZones: [],
      //       zone: "",
      //       isEmployee: false,
      //       sumInsured: 500000,
      //       numberOfInsuredMembers: null,
      //       familySize: "",
      //       memberPolicyType: "Family Floater",
      //       memberDobProposer: "",
      //       memberAgeProposer: null,
      //       isPortability: "No",
      //       isChronicCare: "N",
      //       insuredMembers: {},
      //       insuredMemberDetails: [],
      //     },
      //   });
      //   // filteredCartItemsVar([]);
      //   navigation.navigate("BottomTabs");
      //   // if (sourcePage === "GetQuotes") {
      //   //   navigation.navigate("BottomTabs");
      //   // } else {
      //   navigation.goBack();
      // }
      // }
      if (!pageLoading) {
        console.log("Decrementing formSequenceIndex to go to previous form");
        setDefaultAddOnLocation("backward"); // * To stop the calling of defaultAddOn function while clicking back

        setFormSequenceIndex((prev) => prev - 1);
      }
    }
  };
  const hasHandledBack = useRef(false);

  // useEffect(() => {
  //   const unsubscribe = navigation.addListener("beforeRemove", (e) => {
  //     if (hasHandledBack.current) return;

  //     e.preventDefault();
  //     hasHandledBack.current = true;
  //     handleBackNavigation();
  //   });

  //   return unsubscribe;
  // }, [navigation]);

  useEffect(() => {
    const fetchInitialData = async () => {
      try {
        const QuickQuoteFormSequencepayload = {
          partnerId: partnerId,
          productId: productId,
        };
        // console.log(
        //   QuickQuoteFormSequencepayload,
        //   "QuickQuoteFormSequencepayload"
        // );
        let data = await fetchQuoteFormSequence(QuickQuoteFormSequencepayload);
        data = JSON.parse(data?.formSequence);
        setFormSequence(data);
        console.log("Form Sequence Data:", data);

        // Mark initial load as completed
        initialLoadCompleted.current = true;

        // if (formSequenceIndex == 0) {
        //   fetchGetFormData();
        // }
      } catch (error) {
        console.error("Error in fetchInitialData:", error);
      }
    };

    if (formSequenceIndex === 0 && !initialLoadCompleted.current) {
      fetchInitialData();
    }
  }, [formSequenceIndex]);

  useEffect(() => {
    if (formSequenceIndex == 0 || formSequenceIndex == 1) {
      fetchGetFormData();
    }
  }, [formSequence, formSequenceIndex]);

  const fetchGetFormData = async () => {
    setPageLoading(true);

    try {
      const quoteFormPayload = {
        partnerId: partnerId.toString(),
        productId: productId.toString(),
        formId: formSequence[formSequenceIndex].formId,
      };
      console.log(
        "Fetching quote form with payload:-----------<>>>",
        quoteFormPayload
      );
      const response = await fetchQuoteForm(quoteFormPayload);
      console.log("Response from fetchQuoteForm:", response);
      if (response?.jsonFormData) {
        // console.log("Setting formData with response:", response?.jsonFormData);
        setFormData(JSON.parse(response?.jsonFormData));
        setPrevFormData(JSON.parse(response?.jsonFormData));
      }

      setError(null);
      setPageLoading(false);
    } catch (err) {
      setError(err.message);
      setFormData(null);
      setPageLoading(false);
    }
  };

  const initializeState = (controls, state = {}) => {
    // console.log("Initializing state with controls:", controls, state);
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
        // * Saving label to state to show it in the summary screen...
        if (
          control?.name?.includes("productQuestions") &&
          control?.hasOwnProperty("label")
        ) {
          state[control.name] = {
            ...state[control.name],
            label: control.label,
          };
        }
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
          .map((row, idx) => {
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
                  .map((subCtrl) => {
                    return initializeState(subCtrl) ?? {};
                  });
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
    // console.log("Final initialized state:", state);
    return state;
  };

  useEffect(() => {
    console.log("formData in QuickQuoteJourney:", formData);
    const generatedState =
      formData?.formSections?.reduce(
        (acc, section) =>
          // section?.formControls && section?.sectionTitle !== "Bottom Section"

          section?.formControls
            ? {
                ...acc,
                ...initializeState(section.formControls),
              }
            : acc,
        {}
      ) || {};

    let mergedState = _.cloneDeep(dynamicFormData || null);
    // Ensure keys in mergedState take values from generatedState only if not already present
    if (!mergedState) {
      setDynamicFormData(generatedState);
    } else {
      Object.keys(generatedState).forEach((key) => {
        if (
          mergedState[key] === undefined || // Key doesn't exist in dynamicFormData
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
        // * For hospiCashCoverDetails
        //   if (key === "insuredMemberDetails" && formData?.formTitle !== "Leads") {
        //     const generatedMembers = generatedState?.insuredMemberDetails || [];
        //     const mergedMembers = mergedState?.insuredMemberDetails || [];

        //     const updatedMembers = mergedMembers.map((member, index) => {
        //       const previousCurrentPolicyDetails =
        //         member?.previousCurrentPolicyDetails;
        //       const previousPolicyDetails = member?.previousPolicyDetails;

        //       const generated =
        //         generatedMembers?.[index]?.previousCurrentPolicyDetails;
        //       const generatedPreviousPolicyDetails =
        //         generatedMembers?.[index]?.previousPolicyDetails;

        //       const isPreviousMissing =
        //         !Array.isArray(previousCurrentPolicyDetails) ||
        //         previousCurrentPolicyDetails.length === 0;

        //       const isPreviousPolicyDetailsMissing =
        //         !Array.isArray(previousPolicyDetails) ||
        //         previousPolicyDetails.length === 0;

        //       const isGeneratedLonger =
        //         Array.isArray(generated) &&
        //         Array.isArray(previousCurrentPolicyDetails) &&
        //         generated.length > previousCurrentPolicyDetails.length;

        //       const isGeneratedPreviousPolicyDetailsLonger =
        //         Array.isArray(generatedPreviousPolicyDetails) &&
        //         Array.isArray(previousPolicyDetails) &&
        //         generatedPreviousPolicyDetails.length >
        //           previousPolicyDetails.length;

        //       if (isPreviousMissing && Array.isArray(generated)) {
        //         return {
        //           ...member,
        //           previousCurrentPolicyDetails: generated,
        //         };
        //       } else if (
        //         isPreviousPolicyDetailsMissing &&
        //         Array.isArray(generatedPreviousPolicyDetails)
        //       ) {
        //         return {
        //           ...member,
        //           previousPolicyDetails: generatedPreviousPolicyDetails,
        //         };
        //       }

        //       if (isGeneratedLonger && isGeneratedPreviousPolicyDetailsLonger) {
        //         return {
        //           ...member,
        //           previousCurrentPolicyDetails: [
        //             ...previousCurrentPolicyDetails,
        //             ...generated.slice(previousCurrentPolicyDetails.length),
        //           ],
        //           previousPolicyDetails: [
        //             ...previousPolicyDetails,
        //             ...generatedPreviousPolicyDetails.slice(
        //               previousPolicyDetails.length
        //             ),
        //           ],
        //         };
        //       } else if (
        //         isGeneratedLonger &&
        //         !isGeneratedPreviousPolicyDetailsLonger
        //       ) {
        //         return {
        //           ...member,
        //           previousCurrentPolicyDetails: [
        //             ...previousCurrentPolicyDetails,
        //             ...generated.slice(previousCurrentPolicyDetails.length),
        //           ],
        //         };
        //       } else if (
        //         !isGeneratedLonger &&
        //         isGeneratedPreviousPolicyDetailsLonger
        //       ) {
        //         return {
        //           ...member,
        //           previousPolicyDetails: [
        //             ...previousPolicyDetails,
        //             ...generatedPreviousPolicyDetails.slice(
        //               previousPolicyDetails.length
        //             ),
        //           ],
        //         };
        //       }

        //       // if (!member.hasOwnProperty("hospiCashCoverDetails")) return member;
        //       // const hospiDetails = member?.hospiCashCoverDetails;
        //       // const isEmptyHospiDetails =
        //       //   !Array.isArray(hospiDetails) || hospiDetails.length === 0;

        //       // if (isEmptyHospiDetails) {
        //       //   return {
        //       //     ...member,
        //       //     hospiCashCoverDetails:
        //       //       generatedMembers?.[index]?.hospiCashCoverDetails || [],
        //       //   };
        //       // }
        //       // return member;

        //       const generatedMember = generatedMembers[index] || {};
        //       const mergedMember = _.cloneDeep(member);

        //       Object.keys(generatedMember).forEach((genKey) => {
        //         if (!(genKey in mergedMember)) {
        //           mergedMember[genKey] = _.cloneDeep(generatedMember[genKey]);
        //         }
        //       });

        //       if (!mergedMember.hasOwnProperty("hospiCashCoverDetails"))
        //         return mergedMember;

        //       const hospiDetails = mergedMember?.hospiCashCoverDetails;
        //       const isEmptyHospiDetails =
        //         !Array.isArray(hospiDetails) || hospiDetails.length === 0;

        //       if (isEmptyHospiDetails) {
        //         return {
        //           ...mergedMember,
        //           hospiCashCoverDetails:
        //             generatedMembers?.[index]?.hospiCashCoverDetails || [],
        //         };
        //       }

        //       return mergedMember;
        //     });

        //     mergedState.insuredMemberDetails = updatedMembers;
        //   }
        // if (key == "members") {
        //   const insuredKeys = Object.keys(
        //     dynamicFormData?.insuredMembers
        //   ).filter((key) => dynamicFormData?.insuredMembers[key] === true);
        //   const insuredString = insuredKeys.join(", ");

        //   mergedState.members = insuredString;
        // }
      });

      // Update state only if mergedState changes
      if (!_.isEqual(mergedState, dynamicFormData)) {
        setDynamicFormData(mergedState);
      }
    }
    // console.log(
    //   "\n\n\n\n\n\n------------------------\n\n",
    //   "\n\nGenerated State:\n",
    //   generatedState,
    //   "\n\nMerged State:\n",
    //   mergedState,
    //   "\n\n---------------------------------\n\n"
    // );
  }, [formData]); // ! Removed dynamicFormData from dependency array, MIGHT NEED TO ADD IT BACK

  useEffect(() => {
    console.log("dynamicFormData----->", dynamicFormData);
  }, [dynamicFormData]);

  useEffect(() => {
    const fetchData = async () => {
      if (dynamicFormData?.proposerPincode?.length === 6) {
        try {
          const payload = {
            pincode: dynamicFormData?.proposerPincode,
            agentcode: AgentCodeState(),
            productId: productId,
            partnerId: partnerId,
          };
          const data = await getPincodeAndSIDetails(payload);
          setProposerPincodeData(data);

          if (data) {
            const updatedFormData = { ...dynamicFormData };

            for (const key in data) {
              if (
                data.hasOwnProperty(key) &&
                dynamicFormData.hasOwnProperty(key)
              ) {
                if (key !== "sumInsured") {
                  updatedFormData[key] = data[key];
                }
              }
            }

            if (dynamicFormData?.insuredMemberDetails) {
              updatedFormData.insuredMemberDetails.forEach((insuredMember) => {
                if (insuredMember?.relation !== "Self") return;
                const keys = Object.keys(insuredMember);

                keys.forEach((key) => {
                  if (data.hasOwnProperty(key)) {
                    if (key !== "sumInsured") {
                      insuredMember[key] = data[key];
                    }
                  }
                });
              });
            }

            setDynamicFormData(updatedFormData);
            setFormData((prev) => ({
              ...prev,
              formSections: prev?.formSections?.map((section) => ({
                ...section,
                formControls: section?.formControls?.map((control) => {
                  if (control?.name === "sumInsured") {
                    return {
                      ...control,
                      ...(control.hasOwnProperty("options") && {
                        options: data["sumInsuredList"],
                      }),
                    };
                  } else if (control?.name === "zoneValue") {
                    return {
                      ...control,
                      ...(control.hasOwnProperty("options") && {
                        options: data["upgradableZones"],
                      }),
                    };
                  }
                  return control;
                }),
              })),
            }));
          }
        } catch (error) {
          console.error("Error fetching pincode details:", error);
        }
      } else {
        const updatedFormData = { ...dynamicFormData };

        for (const key in updatedFormData) {
          if (
            updatedFormData.hasOwnProperty(key) &&
            proposerPincodeData?.hasOwnProperty(key)
          ) {
            updatedFormData[key] = "";
          }
        }
        setProposerPincodeData(null);
        setDynamicFormData(updatedFormData);
      }
    };

    fetchData();
  }, [dynamicFormData?.proposerPincode]);

  const handleBuyNow = async () => {
    try {
      setPageLoading(true);
      const proposalNumber = await fetchProposalNum();
      const updatedFormData = {
        agentCode: AgentCodeState(),
        createdBy: AgentCodeState(),
        id: "",
        isFullQuoteComplete: false,
        mobileNumber:
          dynamicFormData?.mobileNumber != null &&
          dynamicFormData?.mobileNumber,
        modifiedBy: AgentCodeState(),
        planCode: productDetails?.planCode,
        productCode: productDetails?.productCode,
        productId: productDetails?.productId,
        productName: productDetails?.productName,
        proposalNum: proposalNumber,
        proposerName:
          dynamicFormData?.proposerName ?? dynamicFormData?.proposerName,
        quoteData: JSON.stringify(dynamicFormData),
        quoteNumber: dynamicFormData?.quoteId || "",
        selectedAddons: JSON.stringify(covers) || JSON.stringify([]),
        selectedPremiumAmount: Math.round(
          parseFloat(dynamicFormData?.totalPremium)
        ),
        subPlanCode: productDetails?.subPlanCode,
        // t1PremiumAmount: Math.round(parseFloat(premiumOptions[2]?.amount)),
        // t2DiscountAmount: premiumOptions[1]?.discountAmount,
        // t2PremiumAmount: Math.round(parseFloat(premiumOptions[1]?.amount)),
        // t3DiscountAmount: premiumOptions[0]?.discountAmount,
        // t3PremiumAmount: Math.round(parseFloat(premiumOptions[0]?.amount)),
      };
      const allInitialCovers = [];
      // console.log(dynamicFormData, "dynamicFormData in handleBuyNow");
      for (const [key, _] of Object.entries(dynamicFormData || {})) {
        if (
          typeof dynamicFormData[key] === "object" &&
          key !== "insuredMembers" &&
          key !== "insuredMemberDetails"
        ) {
          allInitialCovers.push(key);
        }
      }

      // console.log(
      //   "Updated Form Data: ",
      //   updatedFormData,
      //   // dynamicFormData,
      //   productDetails,
      //   allInitialCovers
      // );
      filteredCartItemsVar([updatedFormData]);
      // console.log(
      //   "parms for navigations",
      //   partnerId,
      //   productId,
      //   formId,
      //   proposalNumber,
      //   isLead,
      //   currentFormSequence,
      //   leadId,
      //   sourcePage
      // );
      // console.log("proposalnumber---==<> ", proposalNumber);
      navigation.navigate("ProposalJourney", {
        productId: productDetails.productId,
        formId: 1,
        proposalNumber: proposalNumber,
        isLead: false,
        currentFormSequence: 0,
        leadId: "",
        allInitialCovers,
        sourcePage: "GetQuotes",
      });
    } catch (error) {
      console.log("Error fetching proposal number:", error.message);
    } finally {
      setPageLoading(false);
    }
  };

  const handleSubmit = async () => {
    // setPageLoading(true);
    if (formData?.formTitle == "Leads") {
      console.log("Filling Self details in insuredMemberDetails");
      setDynamicFormData((prevData) => {
        const updatedMembers = prevData.insuredMemberDetails.map(
          (member, index) => {
            if (member.relation === "Self") {
              console.log(member, "<<<---------member in self");
              return {
                ...member,
                preFix: member.preFix || prevData.preFix,
                memberdob: member.memberdob || prevData.memberDobProposer,
                memberAge: member.memberAge || prevData.memberAgeProposer,
                memberGender: member.memberGender || prevData.proposerGender,
                emailId: member.emailId || prevData.emailId,
                firstName: member.firstName || prevData.firstName,
                middleName: member.middleName || prevData.middleName,
                lastName: member.lastName || prevData.lastName,
                mobileNumber: member.mobileNumber || prevData.mobileNumber,
                city: member.city || prevData.city,
                productMemberDesignation:
                  member.productMemberDesignation || prevData.occupation,
              };
            }
            return member; // keep other members as-is
          }
        );

        return {
          ...prevData,
          insuredMemberDetails: updatedMembers,
        };
      });
    } else if (formData?.formTitle?.includes("Health & Lifestyle")) {
      const canProceed = await mappingForQuestionnaire();
      if (!canProceed) {
        return;
      }
    } else if (formData?.formTitle == "Total Premium") {
      if (dynamicFormData?.productVariant === "Active Secure") {
        let AScovers;
        const priorityOrder = ["ACCD", "CIL", "CANC"];
        const hasEmptyRequiredCovers =
          dynamicFormData?.insuredMemberDetails?.some((member) => {
            const age = member.memberAge;
            if (age >= 5 && age <= 65) {
              if (typeof member?.covers == "string") {
                AScovers = [];
              } else {
                AScovers = member?.covers || [];
              }
              const validCovers = AScovers?.filter((cover) =>
                priorityOrder.includes(cover.coverId)
              );
              return (
                validCovers.length === 0 ||
                validCovers.every((cover) => !cover.value || cover.value === 0)
              );
            }
            return false;
          });
        if (hasEmptyRequiredCovers) {
          Toast.show({
            type: "error",
            text1:
              "Each member must have at least one valid cover (CIL, CANC, or ACCD(Personal Accident)) selected.",
            swipeable: false,
            position: "bottom",
            bottomOffset: 100,
            visibilityTime: 4000,
          });
          return;
        }
      }
    }

    const proposerMobileNumber = dynamicFormData?.mobileNumber;
    const proposerEmailId = dynamicFormData?.emailId;

    if (
      proposerMobileNumber &&
      proposerEmailId &&
      (proposerMobileNumber ==
        AgentPortabilityAndCategoryDetails().mobileNumber ||
        proposerMobileNumber ==
          AgentPortabilityAndCategoryDetails().alernateMobileNumber) &&
      (proposerEmailId == AgentPortabilityAndCategoryDetails().emailId ||
        proposerEmailId ==
          AgentPortabilityAndCategoryDetails().alternateEmailId)
    ) {
      Toast.show({
        type: "error",
        text1: "Proposer mobile number and email id cannot be same as agent.",
        swipeable: false,
        position: "bottom",
        bottomOffset: 100,
        visibilityTime: 3000,
      });
      return;
    }
    if (
      proposerMobileNumber &&
      (proposerMobileNumber ==
        AgentPortabilityAndCategoryDetails().mobileNumber ||
        (proposerMobileNumber == proposerMobileNumber) ==
          AgentPortabilityAndCategoryDetails().alernateMobileNumber)
    ) {
      Toast.show({
        type: "error",
        text1: "Proposer mobile number cannot be same as agent mobile number.",
        swipeable: false,
        position: "bottom",
        bottomOffset: 100,
        visibilityTime: 3000,
      });
      return;
    }

    if (
      proposerEmailId &&
      (proposerEmailId == AgentPortabilityAndCategoryDetails().emailId ||
        proposerEmailId ==
          AgentPortabilityAndCategoryDetails().alternateEmailId)
    ) {
      Toast.show({
        type: "error",
        text1: "Proposer email id cannot be same as agent email id.",
        swipeable: false,
        position: "bottom",
        bottomOffset: 100,
        visibilityTime: 3000,
      });
      return;
    }
    if (
      !dynamicFormData?.nationality ||
      jsonParse(dynamicFormData?.nationality, "value") === "Indian"
    ) {
      if (
        dynamicFormData?.memberPolicyType === "Multi Individual" ||
        dynamicFormData?.memberPolicyType === "Individual"
      ) {
        if (dynamicFormData?.insuredMemberDetails < 1) {
          Toast.show({
            type: "error",
            text1:
              "At least one member must be selected for Multi Individual policy.",
            swipeable: false,
            position: "bottom",
            bottomOffset: 100,
            visibilityTime: 3000,
          });
          return;
        }
        if (dynamicFormData?.typeOfBusiness == "Roll Over") {
          let anyMemberBelowSumInsured = false;
          if (
            dynamicFormData?.insuredMemberDetails &&
            dynamicFormData?.insuredMemberDetails?.length > 0
          ) {
            dynamicFormData?.insuredMemberDetails?.forEach((member) => {
              if (member.sumInsured && parseInt(member.sumInsured) < 1000000) {
                anyMemberBelowSumInsured = true;
              }
            });
          }

          if (anyMemberBelowSumInsured) {
            Toast.show({
              type: "error",
              text1:
                "Please select a sumInsured greater than or equal to 10L for port scenario.",
              swipeable: false,
              position: "bottom",
              bottomOffset: 100,
              visibilityTime: 3000,
            });
            return;
          }
        }
      }

      if (dynamicFormData?.memberPolicyType == "Family Floater") {
        if (
          partnerId === 57 &&
          productId === 46 &&
          dynamicFormData?.insuredMemberDetails?.length < 1
        ) {
          Toast.show({
            type: "error",
            text1:
              "Minimum of one members are required for Family Family Floater policy.",
            swipeable: false,
            position: "bottom",
            bottomOffset: 100,
            visibilityTime: 3000,
          });
          return;
        } else if (
          partnerId != 57 &&
          productId != 46 &&
          dynamicFormData?.insuredMemberDetails?.length < 2
        ) {
          Toast.show({
            type: "error",
            text1:
              "Minimum of two members are required for Family Family Floater policy.",
            swipeable: false,
            position: "bottom",
            bottomOffset: 100,
            visibilityTime: 3000,
          });
          return;
        }
        if (dynamicFormData?.typeOfBusiness == "Roll Over") {
          if (
            dynamicFormData?.sumInsured &&
            dynamicFormData?.sumInsured < 1000000
          ) {
            Toast.show({
              type: "error",
              text1:
                "Please select a sumInsured greater than or equal to 10L for port scenario.",
              swipeable: false,
              position: "bottom",
              bottomOffset: 100,
              visibilityTime: 3000,
            });
            return;
          }
        }
      }
    }

    if (formData?.formTitle == "Insurance Details") {
      const insuredMemberDetails = dynamicFormData?.insuredMemberDetails || [];
      let memberRelation = "";
      let isEmailSameAsAgent = "";
      for (const member of insuredMemberDetails) {
        if (
          (AgentPortabilityAndCategoryDetails().mobileNumber != "" &&
            member?.mobileNumber ===
              AgentPortabilityAndCategoryDetails().mobileNumber) ||
          (AgentPortabilityAndCategoryDetails().alernateMobileNumber != "" &&
            member?.mobileNumber ===
              AgentPortabilityAndCategoryDetails().alernateMobileNumber)
        ) {
          memberRelation = member.relation;
          break;
        }

        if (
          (AgentPortabilityAndCategoryDetails().emailId != "" &&
            member?.emailId === AgentPortabilityAndCategoryDetails().emailId) ||
          (AgentPortabilityAndCategoryDetails().alternateEmailId != "" &&
            member?.emailId ===
              AgentPortabilityAndCategoryDetails().alternateEmailId)
        ) {
          isEmailSameAsAgent = member.relation;
          break;
        }
      }
      if (memberRelation != "") {
        Toast.show({
          type: "error",
          text1: memberRelation + " mobile number cannot be same as agent",
          swipeable: false,
          position: "bottom",
          bottomOffset: 100,
          visibilityTime: 3000,
        });
        return;
      }
      if (isEmailSameAsAgent != "") {
        Toast.show({
          type: "error",
          text1: isEmailSameAsAgent + " Email Id cannot be same as agent",
          swipeable: false,
          position: "bottom",
          bottomOffset: 100,
          visibilityTime: 3000,
        });
        return;
      }

      // console.log(
      //   dynamicFormData,
      //   hospiCashData.hospiCashSelected,
      //   "hospiCashSelected"
      // );
      if (dynamicFormData?.productName == "Activ One SAVR") {
        if (hospiCashData?.hospiCashSelected == false) {
          Toast.show({
            type: "error",
            text1:
              "Please include either Parents or Parents-in-law (Mother/Father/Father-in-law/Mother-in-law) respectively in the hospital cash coverage to complete the buying journey.",
            swipeable: false,
            visibilityTime: 3000,
            bottomOffset: 100,
            position: "bottom",
          });
          return;
        }
      }
    }

    const newErrors = formData?.formSections.reduce((acc, formSection) => {
      if (!formSection.visible) {
        return acc;
      }
      formSection.formControls.forEach((item, index) => {
        const { name, type, validators, visible, dynamicControls } = item;

        if (!visible) {
          if (acc[name] && !dynamicControls) {
            delete acc[name];
          }
          return;
        }

        const validateItem = (controlItem) => {
          const { name, validators, visible } = controlItem;
          if (!visible) {
            if (acc[name]) {
              delete acc[name];
            }
            return;
          }

          // console.log("HEELO ITEM", name, validators);

          // Check for requiredValidator
          const requiredValidator = validators?.find(
            (v) => v.validatorName === "required"
          );
          if (requiredValidator && name == "insuredMembers") {
            const insuredMembers = Object.keys(
              dynamicFormData?.insuredMembers
            ).filter((key) => dynamicFormData?.insuredMembers[key] === true);
            if (
              insuredMembers.length < 2 &&
              dynamicFormData["memberPolicyType"] == "Family Floater"
            ) {
              acc[name] = {
                message: requiredValidator?.message + "two",
              };
              return;
            } else if (
              insuredMembers.length < 1 &&
              dynamicFormData["memberPolicyType"] == "Multi Individual"
            ) {
              acc[name] = {
                message: requiredValidator?.message + "one",
              };
              return;
            }
          } else if (requiredValidator && !dynamicFormData[name]) {
            acc[name] = {
              message: requiredValidator?.message,
            };
            return;
          }

          const checkboxValidator = validators?.find(
            (v) => v?.validatorName === "requiredTrue"
          );
          if (checkboxValidator && !dynamicFormData[name]) {
            acc[name] = {
              message: checkboxValidator?.message,
            };
          }

          // Check for patternValidator
          // const patternValidator = validators?.find((v) => v.pattern);
          // if (
          //   patternValidator &&
          //   dynamicFormData[name] &&
          //   !new RegExp(patternValidator?.pattern).test(dynamicFormData[name])
          // ) {
          //   acc[name] = {
          //     message: patternValidator?.message || "Invalid format.",
          //   };
          // }

          const patternValidator = validators?.find((v) => v.pattern);
          if (patternValidator && dynamicFormData[name]) {
            try {
              const regex = new RegExp(`^${patternValidator.pattern}$`);
              if (!regex.test(dynamicFormData[name])) {
                acc[name] = {
                  message: patternValidator?.message || "Invalid format.",
                };
              }
            } catch (error) {
              console.error(
                "Invalid regex pattern:",
                patternValidator.pattern,
                error
              );
              acc[name] = {
                message: "Invalid pattern provided.",
              };
            }
          }
        };

        // Validate the main item
        validateItem(item);

        if (item?.name == "confAccountNumber") {
          if (
            dynamicFormData?.confAccountNumber &&
            dynamicFormData?.accountNumber
          ) {
            if (
              dynamicFormData?.confAccountNumber !=
              dynamicFormData?.accountNumber
            ) {
              Toast.show({
                type: "error",
                position: "bottom",
                text1:
                  "Account Number and Confirm confirm Account Number should be matched",
                visibilityTime: 3000,
                bottomOffset: 120,
                swipeable: false,
              });
              setDynamicFormData((prev) => ({
                ...prev,
                confAccountNumber: "",
              }));
              const requiredValidator = validators?.find(
                (v) => v.validatorName === "required"
              );
              if (requiredValidator) {
                acc[name] = {
                  message: requiredValidator?.message,
                };
                return;
              }
            }
          }
        }

        const validateAnyControl = (controlItem, value) => {
          const { name, validators, visible } = controlItem;

          if (!visible) {
            return {}; // If not visible, treat as no error
          }

          const errors = {};

          // Required validator for insuredMembers
          const requiredValidator = validators?.find(
            (v) => v.validatorName === "required"
          );
          if (
            requiredValidator &&
            (!value || value === "" || value.length <= 0)
          ) {
            return {
              [name]: {
                message: requiredValidator?.message,
              },
            };
          }

          // RequiredTrue (e.g. for checkboxes)
          const checkboxValidator = validators?.find(
            (v) => v?.validatorName === "requiredTrue"
          );
          if (checkboxValidator && !value) {
            return {
              [name]: {
                message: checkboxValidator?.message,
              },
            };
          }

          // Pattern validator
          const patternValidator = validators?.find((v) => v.pattern);
          if (patternValidator && value) {
            try {
              const regex = new RegExp(`^${patternValidator.pattern}$`);
              if (!regex.test(value)) {
                return {
                  [name]: {
                    message: patternValidator?.message || "Invalid format.",
                  },
                };
              }
            } catch (error) {
              console.error(
                "Invalid regex pattern:",
                patternValidator.pattern,
                error
              );
              return {
                [name]: {
                  message: "Invalid pattern provided.",
                },
              };
            }
          }

          return {}; // No errors
        };

        const hasValidErrors = (errorArray) => {
          return errorArray.some(
            (item) => item && Object.keys(item).length > 0
          );
        };

        const validateDynamicItem = (controlItem, index, parentName) => {
          const { name, validators, visible } = controlItem;
          index -= 1;
          if (!visible && name != "memberGender") {
            if (acc[parentName]?.[index]?.[name]) {
              delete acc[parentName]?.[index]?.[name];
            }
            return;
          }

          const dynamicControlStructureBuilder = () => {
            if (!acc[parentName]) {
              acc[parentName] = [];
            }

            if (!acc[parentName][index]) {
              acc[parentName][index] = {};
            }
          };

          if (controlItem?.innerArrayControl) {
            let errorsPayload = controlItem?.innerArrayControl?.map(
              (innerControl, idx) => {
                if (idx > 0) {
                  return innerControl.reduce((accc, innerControlItem) => {
                    let value =
                      dynamicFormData[parentName]?.[index]?.[name]?.[idx - 1]?.[
                        innerControlItem?.name
                      ];

                    const result = validateAnyControl(innerControlItem, value);
                    return { ...accc, ...result };
                  }, {});
                }
                return;
              }
            );
            if (hasValidErrors(errorsPayload)) {
              dynamicControlStructureBuilder();
              acc[parentName][index][name] = errorsPayload;
            }
          }

          // Check for requiredValidator
          const requiredValidator = validators?.find(
            (v) => v.validatorName === "required"
          );
          if (
            requiredValidator &&
            (!dynamicFormData[parentName]?.[index]?.[name] ||
              dynamicFormData[parentName]?.[index]?.[name] === "" ||
              dynamicFormData[parentName]?.[index]?.[name].length <= 0)
          ) {
            dynamicControlStructureBuilder();
            acc[parentName][index][name] = {
              message: requiredValidator?.message,
            };
            return;
          }

          const checkboxValidator = validators?.find(
            (v) => v?.validatorName === "requiredTrue"
          );
          if (
            checkboxValidator &&
            !dynamicFormData[parentName]?.[index]?.[name]
          ) {
            acc[parentName][index][name] = {
              message: checkboxValidator?.message,
            };
          }

          const patternValidator = validators?.find((v) => v.pattern);
          if (
            patternValidator &&
            dynamicFormData[parentName]?.[index]?.[name]
          ) {
            try {
              const regex = new RegExp(`^${patternValidator.pattern}$`);
              if (!regex.test(dynamicFormData[parentName]?.[index]?.[name])) {
                dynamicControlStructureBuilder();
                acc[parentName][index][name] = {
                  message: patternValidator?.message || "Invalid format.",
                };
              }
            } catch (error) {
              console.error(
                "Invalid regex pattern:",
                patternValidator.pattern,
                error
              );
              acc[parentName][index][name] = {
                message: "Invalid pattern provided.",
              };
            }
          }
        };
        if (dynamicControls && visible == true) {
          dynamicControls?.map((controls, index) => {
            if (index > 0) {
              controls?.map((control) => {
                if (
                  control?.name === "chronicDiseases" &&
                  control?.hasOwnProperty("validators") &&
                  dynamicFormData.hasOwnProperty("productName") &&
                  dynamicFormData?.productName?.includes("VYTL")
                ) {
                  const copyMembers = _.cloneDeep(
                    dynamicFormData.insuredMemberDetails
                  );
                  if (copyMembers) {
                    const hasChronicDiseases = copyMembers?.some(
                      (member) =>
                        typeof member?.chronicDiseases === "object" &&
                        Object.values(member.chronicDiseases)?.some(
                          (value) => value === true
                        )
                    );
                    if (hasChronicDiseases) return;
                  }
                }
                validateDynamicItem(control, index, name);
              });
            }
          });
        }
        if (type === "chronicquestionnaire") {
          let errors = validateChronicFormData(
            dynamicFormData?.[item?.name],
            item?.subControls
          );
          if (errors && Object.keys(errors).length > 0) {
            acc[name] = errors;
          }
        }
      });
      return acc;
    }, {});
    if (Object.keys(newErrors).length > 0) {
      setValidationMessages(newErrors);
      const firstInvalidField = Object.keys(newErrors).find(
        (key) => newErrors[key] && Object.keys(newErrors[key]).length > 0
      );

      // if (firstInvalidField && yatraInputRefs.current[firstInvalidField]) {
      //   yatraInputRefs.current[firstInvalidField].measureLayout(
      //     scrollViewRef.current,
      //     (x, y, width, height) => {
      //       scrollViewRef.current.measure(
      //         (scrollX, scrollY, scrollWidth, scrollHeight, pageX, pageY) => {
      //           const scrollTop = pageY;
      //           const scrollBottom = pageY + scrollHeight;

      //           if (y < scrollTop || y + height > scrollBottom) {
      //             scrollViewRef.current.scrollTo({
      //               y: y - 100,
      //               animated: true,
      //             });
      //           }
      //         }
      //       );
      //     }
      //   );
      // }

      // if (firstInvalidField && yatraInputRefs.current[firstInvalidField]) {
      //   InteractionManager.runAfterInteractions(() => {
      //     yatraInputRefs.current[firstInvalidField].measureLayout(
      //       scrollViewRef.current,
      //       (x, y, width, height) => {
      //         scrollViewRef.current.measure(
      //           (scrollX, scrollY, scrollWidth, scrollHeight, pageX, pageY) => {
      //             const scrollTop = pageY;
      //             const scrollBottom = pageY + scrollHeight;

      //             if (y < scrollTop || y + height > scrollBottom) {
      //               scrollViewRef.current.scrollTo({
      //                 y: y - 100,
      //                 animated: true,
      //               });
      //             }
      //           }
      //         );
      //       }
      //     );
      //   });
      // }
      Toast.show({
        text1: "Please fill all the required fields",
        type: "error",
        visibilityTime: 3000,
        bottomOffset: 120,
        swipeable: false,
        position: "bottom",
      });
      const firstObjectIndex = newErrors?.insuredMemberDetails?.findIndex(
        (item) =>
          item && typeof item === "object" && Object.keys(item).length > 0
      );
      if (firstObjectIndex >= 0) {
        setSelectedTab(firstObjectIndex);
      }
      console.log("so many errors", newErrors);
      triggerShakeAnimation();
      return;
    }

    // if (formIndex < formJsonData?.formSections.length - 2) {
    // setFormIndex((prev) => prev + 1);
    // } else {
    // console.log("Form submitted successfully", formData);
    // Toast.show({
    //   type: "success",
    //   position: "top",
    //   text1: "Submitted Successfully",
    //   visibilityTime: 3000,
    // });
    // setFormData(
    //     formJsonData.formSections[formIndex]?.formControls.reduce(
    //     (acc, control) => {
    //         if (
    //         ["text", "select", "date"].includes(control.type) &&
    //         control.visible
    //         ) {
    //         acc[control.name] = control.value || "";
    //         }
    //         return acc;
    //     },
    //     {}
    //     )
    // );

    if (formData?.formTitle?.includes("Leads") && Number(partnerId) === 18) {
      // const isValid = await verifyPanCardDetails();
      // if (!isValid) return; //! uncomment before production
    }

    setDefaultAddOnLocation("next");
    if (
      formData?.saveBtnFunction &&
      typeof global[formData?.saveBtnFunction] === "function"
    ) {
      console.log(
        "here is the saveBtnFunction Name----->",
        formData?.saveBtnFunction
      );
      try {
        await global[formData?.saveBtnFunction]();
        // setInitializeFormFlag(false);
        // await saveOrUpdateFormData();
        setValidationMessages({});
      } catch (error) {
        Toast.show({
          type: "error",
          text1: error?.message || "Error calling Api",
          swipeable: false,
          visibilityTime: 3000,
          bottomOffset: 100,
          position: "bottom",
        });
      }
      setFormSequenceIndex((prev) => Math.max(1, prev + 1));

      setValidationMessages({});
    } else {
      console.log("No saveBtnFunction found, proceeding to next step.");
      // setInitializeFormFlag(false);
      // await saveOrUpdateFormData();
      // console.log(formData?.formTitle, "<<<---formTitle");
      if (formData?.formTitle === "Total Premium") {
        handleBuyNow();
      }

      setFormSequenceIndex((prev) => Math.max(1, prev + 1));

      setValidationMessages({});
    }
    setPageLoading(false);
    // setFormSequenceIndex((prev) => prev + 1);
    // }
  };

  const updateQuoteData = async () => {
    try {
      const updatedFormData = { ...dynamicFormData };

      Object.keys(updatedFormData).forEach((key) => {
        if (
          updatedFormData[key] !== undefined &&
          updatedFormData[key] !== null
        ) {
          if (key === "firstName" || key === "lastName") {
            updatedFormData.proposerName = [
              updatedFormData.firstName || "",
              updatedFormData.lastName || "",
            ]
              .join("")
              .trim();
          }
          if (key === "sumInsured") {
            if (updatedFormData?.productType !== "AS") {
              updatedFormData[key] =
                updatedFormData?.insuredMemberDetails?.[0]?.[key];
            } else {
              updatedFormData[key] = "0";
            }
          }
          if (key === "insuredMembers") {
            updatedFormData[key] = updatedFormData[key];
            updatedFormData.noOfChildrens = Object.keys(
              updatedFormData[key]
            ).reduce((count, memberKey) => {
              if (
                /(Son|Daughter)\d+/.test(memberKey) &&
                updatedFormData[key][memberKey] === true
              ) {
                count++;
              }
              return count;
            }, 0);
          } else if (key === "familySize") {
            updatedFormData["familySize"] =
              updatedFormData?.insuredMemberDetails?.length + "A";
          }
        }
      });

      if (
        updatedFormData.insuredMemberDetails &&
        Array.isArray(updatedFormData.insuredMemberDetails)
      ) {
        updatedFormData.insuredMemberDetails =
          updatedFormData.insuredMemberDetails.map((member, index) => {
            let updatedMember = { ...member };
            console.log("updatedMember--->", updatedMember);

            Object.keys(updatedMember).forEach((key) => {
              if (
                updatedFormData.insuredMemberDetails[index] &&
                updatedFormData.insuredMemberDetails[index][key] !== undefined
              ) {
                updatedMember[key] =
                  updatedFormData.insuredMemberDetails[index][key];
                updatedMember["covers"] =
                  updatedMember["covers"] && updatedMember["covers"] !== ""
                    ? updatedMember["covers"]
                    : [];

                const target =
                  Array.isArray(updatedMember["covers"]) &&
                  updatedMember["covers"]?.find(
                    (item) => item?.coverId?.toUpperCase?.() === "DEDUCTSTUB"
                  );
                console.log("target----->", target);

                if (target?.value) {
                  updatedMember["deductibleAmount"] = target?.value;
                }

                updatedMember["isChronic"] = updatedMember["isChronic"] ?? "No";
                updatedMember["chronicDiseases"] =
                  updatedMember["chronicDiseases"] ?? null;
                if (
                  typeof updatedMember["chronicDiseases"] === "object" &&
                  updatedMember["chronicDiseases"] !== null
                ) {
                  const values = Object.keys(updatedMember["chronicDiseases"])
                    .filter(
                      (key) => updatedMember["chronicDiseases"][key] === true
                    )
                    .join(",");

                  updatedMember["chronicDiseases"] = values;
                }
                updatedMember["roomCategory"] =
                  updatedMember["roomCategory"] ?? "";
                updatedMember["pedWaitingPeriod"] =
                  updatedFormData?.waitingPED?.pedWaitingPeriod ||
                  updatedFormData?.waitingPED?.waitingPeriodPED ||
                  null;
              }

              if (
                key === "sumInsured" &&
                updatedMember?.planType === "Family Floater"
              ) {
                updatedMember[key] = updatedFormData?.[key];
              } else if (
                key === "sumInsured" &&
                updatedFormData?.productType === "AS"
              ) {
                updatedMember[key] = "0";
              }

              if (key === "memberRelationCode") {
                try {
                  const data = JSON.parse(updatedMember["relationshipType"]);
                  updatedMember[key] =
                    data?.[key] || data?.["relationCode"] || updatedMember[key];
                } catch (error) {
                  console.log(
                    "Error parsing JSON:",
                    updatedMember["relationshipType"]
                  );
                }
              }

              if (key === "memberdob" && updatedMember["relation"] === "Self") {
                if (!updatedMember[key]) {
                  updatedMember[key] = dynamicFormData?.memberDobProposer;
                }
              } else if (
                key === "memberAge" &&
                updatedMember["relation"] === "Self"
              ) {
                if (!updatedMember[key]) {
                  updatedMember[key] = dynamicFormData?.memberAgeProposer;
                }
              } else if (
                key === "memberGender" &&
                updatedMember["relation"] === "Self"
              ) {
                if (!updatedMember[key]) {
                  updatedMember[key] = dynamicFormData?.proposerGender;
                }
              }
            });

            return updatedMember;
          });
      }
      const transformedFormData = {
        ...updatedFormData,
        insuredMemberDetails: updatedFormData?.insuredMemberDetails?.map(
          (member) => ({
            ...member,
            chronicDiseases:
              typeof member.chronicDiseases === "string" &&
              member.chronicDiseases.trim().length > 0
                ? member.chronicDiseases.split(",").reduce((acc, key) => {
                    acc[key] = true;
                    return acc;
                  }, {})
                : typeof member.chronicDiseases === "object" &&
                  member.chronicDiseases !== null
                ? member.chronicDiseases
                : {},
          })
        ),
      };

      console.log("Transformed Form Data:", updatedFormData);
      setDynamicFormData(transformedFormData);
      return updatedFormData;
    } catch (error) {
      console.error("Error in updateQuoteData:", error);
    }
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <View style={{ backgroundColor: "#fff", flex: 1 }}>
        <SafeAreaView style={styles.safeAreaView}>
          <Header
            title={"Get Quote"}
            onPress={handleBackNavigation}
            isDrawerNavigator={true}
          />
          <StatusBar style="dark" />

          {error && <NoDataFoundPage />}
          {formData && (
            <>
              <QuickQuoteYatra
                formJsonData={formData} // Pass parsed form data
                setFormJsonData={setFormData}
                formIndex={formSequenceIndex}
                setFormIndex={setFormSequenceIndex}
                setPrevFormData={setPrevFormData}
                prevFormData={prevFormData}
                productId={productId}
                partnerId={partnerId}
                formSequence={formSequence}
                pageLoading={pageLoading}
                scrollViewRef={scrollViewRef}
                validationMessages={validationMessages}
                setValidationMessages={setValidationMessages}
                selectedPremiumAmount={selectedPremium}
                dynamicFormData={dynamicFormData}
                setDynamicFormData={setDynamicFormData}
                handleSubmit={handleSubmit}
                updateQuoteData={updateQuoteData}
                defaultAddOnLocation={defaultAddOnLocation}
                covers={covers}
                setCovers={setCovers}
              />
            </>
          )}

          {!formData && !error && <Text>Loading...</Text>}
        </SafeAreaView>
      </View>
    </KeyboardAvoidingView>
  );
}
