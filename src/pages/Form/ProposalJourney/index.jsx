import {
  Animated,
  BackHandler,
  InteractionManager,
  KeyboardAvoidingView,
  Platform,
  Text,
  Vibration,
  View,
} from "react-native";

import { useReactiveVar } from "@apollo/client";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useNavigation, useRoute } from "@react-navigation/native";
import { StatusBar } from "expo-status-bar";
import _ from "lodash";
import React, { useEffect, useMemo, useRef, useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import Toast from "react-native-toast-message";
import {
  AgentCodeDataVar,
  AgentCodeState,
  AgentPortabilityAndCategoryDetails,
  filteredCartItemsVar,
  quotesFormDataVar,
} from "../../../../apollo/GlobalState";
import {
  jsonParse,
  parseFullName,
} from "../../../components/CommonJS/commonJS";
import Header from "../../../components/Header/Header";
import fetchWithEncryption from "../../../services/fetchWithEncryption";
import { getPincodeAndSIDetails } from "../../../utils/apis/global/globalAPI";
import { styles } from "../../../utils/commonStyle";
import { apisUrls } from "../../../utils/constants";
import {
  createLeads,
  getLeadByLeadNumber,
  getProductList,
} from "../../Leads/UpdateLeads/apis";
import Yatra from "../Yatra";
import { getFormSequence, getHalfQuote } from "../api";
import PremiumDetailComponent from "../../../components/PremiumDetailComponent";
import NoDataFoundPage from "../../../components/noDataFound/NoDataFoundPage";

const ProposalJourney = () => {
  const navigation = useNavigation();
  // When we come from individual buy journey, we need product id to track filterdata[productID]
  const route = useRoute();
  const partnerId = route?.params?.partnerId || AgentCodeDataVar()?.partnerId;
  const productId = route?.params?.productId;
  const formId = route?.params?.formId;
  const proposalNumber = route?.params?.proposalNumber;
  const isLead = route?.params?.isLead || false;
  const currentFormSequence = parseInt(route?.params?.currentFormSequence);
  const leadId = route?.params?.leadId;
  const allInitialCovers = route?.params?.allInitialCovers || null;
  const [isResumeJourney, setIsResumeJourney] = useState(!!leadId);
  const sourcePage = route?.params?.sourcePage;
  const [verifyKYCStatus, setVerifyKYCStatus] = useState(
    route?.params?.verifyKyc || false
  );
  const [leadCreated, setLeadCreated] = useState(false);
  const hasFetchedData = useRef(false);
  const requiredData = useReactiveVar(quotesFormDataVar);
  // console.log("Product ID passed:", productId);
  const allFilteredCartItems = useReactiveVar(filteredCartItemsVar);
  const selectedProductData = allFilteredCartItems.find(
    (item) => item.proposalNum === proposalNumber
  );
  const parsedQuoteData =
    selectedProductData && JSON.parse(selectedProductData?.quoteData);
  // console.log("RequiredData", requiredData);
  // const temp =
  //   proposalNumber != null && proposalNumber != undefined
  //     ? proposalNumber
  //     : selectedProductData?.proposalNum;
  // console.log("Prosposal num ", productId, temp);
  const [insuredMembers, setInsuredMembers] = useState({});
  const [quoteInsuredMemberDetails, setQuoteInsuredMemberDetails] = useState(
    []
  );
  const [hasMembersQuoteRun, setHasMembersQuoteRun] = useState(false);
  const [hasMembersLeadRun, setHasMembersLeadRun] = useState(false);

  const [modalVisible, setModalVisible] = useState(false);
  const [formData, setFormData] = useState(null);
  const [error, setError] = useState(null);
  const [validationMessages, setValidationMessages] = useState({});
  const [formSequenceIndex, setFormSequenceIndex] =
    useState(currentFormSequence);
  const [prevFormData, setPrevFormData] = useState("");
  const [initializeFormFlag, setInitializeFormFlag] = useState(false);
  const [dynamicFormData, setDynamicFormData] = useState(null);
  const [cacheDynamicFormData, setCacheDynamicFormData] = useState(null);
  const [saveCompleted, setSaveCompleted] = useState(false);
  const [leadID, setLeadID] = useState(leadId);
  const [proposerPincodeData, setProposerPincodeData] = useState(null);
  const [correspondentPincode, setCorrespondentPincode] = useState(null);
  const [formSequence, setFormSequence] = useState({});
  const [pincodeData, setPincodeData] = useState(null);
  const [hasQuoteRun, setHasQuoteRun] = useState(false);
  const [nextBtn, setNextBtn] = useState(null);
  const shakeAnimation = useRef(new Animated.Value(0)).current;
  const [pageLoading, setPageLoading] = useState(false);
  const proposerName =
    parsedQuoteData && parseFullName(parsedQuoteData["proposerName"]);
  const initialLoadCompleted = useRef(false); // Track if initial data is fetched
  const scrollViewRef = useRef(null);
  const yatraInputRefs = useRef({});
  const [selectedTab, setSelectedTab] = useState(0);
  const [selectedPremium, setSelectedPremium] = useState(null);
  const [defaultAddOnLocation, setDefaultAddOnLocation] = useState("backward");
  const [hospiCashData, setHospiCashData] = useState({
    familyGroup: "",
    selectedFamilyMembers: [],
    hospiCashSelected: false,
    hospiCashTab: -1,
  });

  const [tenureAmount, setTenureAmount] = useState([]);
  const [covers, setCovers] = useState([]);

  useEffect(() => {
    console.log(
      "Navigationg params recieved in ProposalJourney",
      partnerId,
      productId,
      formId,
      proposalNumber,
      isLead,
      currentFormSequence,
      leadId,
      sourcePage
    );
  }, []);

  useEffect(() => {
    const fetchInitialData = async () => {
      try {
        console.log("Fetching Product Details...");
        const productDetailsPayload = { agentCode: AgentCodeState() };
        const productData = await getProductList(productDetailsPayload);

        if (!productData || productData.length === 0) {
          console.error("No product data found.");
          return;
        }

        const productItem = productData.find(
          (item) => item.productId == productId
        );
        if (!productItem) {
          console.error("Product not found for given productId.");
          return;
        }
        if (selectedProductData) {
          setDynamicFormData((prev) => ({
            ...prev,
            productName: productItem.productName,
            proposalNumber: proposalNumber,
            tenure: selectedProductData?.tenure,
            totalPremium: selectedProductData?.selectedPremiumAmount,
          }));
        } else {
          setDynamicFormData((prev) => ({
            ...prev,
            productName: productItem.productName,
            proposalNumber: proposalNumber,
          }));
        }

        if (isLead) {
          console.log(`Fetching Lead Details for leadId: ${leadId}`);
          const leadData = await getLeadByLeadNumber(leadId);
          if (!leadData) {
            console.error("Lead data not found for given leadId.");
            return;
          }

          const updatedLeadData = {
            ...leadData[0],
            interestedProductName: productItem.productName,
            isUpdate: 1,
            proposalNumber: proposalNumber,
          };

          console.log("Creating Lead...");
          await createLeads(updatedLeadData);
          setLeadCreated(true);
        }

        console.log("Fetching Form Sequence...");
        let data = await getFormSequence(partnerId, productId);
        data = JSON.parse(data?.formSequence);
        setFormSequence(data);

        // Mark initial load as completed
        initialLoadCompleted.current = true;

        // Now, call fetchGetFormData only after initial data load
        if (formSequenceIndex == 0) {
          fetchGetFormData();
        }
      } catch (error) {
        console.error("Error in fetchInitialData:", error);
      }
    };

    if (formSequenceIndex === 0 && !initialLoadCompleted.current) {
      fetchInitialData();
    }
  }, [formSequenceIndex]);

  const fetchGetFormData = async () => {
    const url = apisUrls.GET_FORM;
    const bodyData = {
      partnerId: partnerId.toString(),
      productId: productId.toString(),
      formId: formId.toString(),
      proposalNum:
        proposalNumber != null && proposalNumber !== undefined
          ? proposalNumber
          : selectedProductData?.proposalNum,
      agentCode: AgentCodeState(),
      currentFormSequence: formSequenceIndex?.toString(),
      isLead: isLead,
      leadId: leadId ? leadId : "",
    };
    if (isLead) {
      bodyData.leadId = leadId;
    }

    setPageLoading(true);

    try {
      // console.log("Calling getFormAPI().....", bodyData);
      const response = await fetchWithEncryption(url, {
        method: "POST",
        body: JSON.stringify(bodyData),
      });
      // console.log("Executed getFormAPI().....");
      if (response?.data?.formConfig) {
        const data = JSON.parse(response?.data?.formConfig);
        setFormSequence(data);
      }

      if (response?.data?.formData) {
        const length = Object.keys(response?.data?.formData).length;
        if (length > 32) {
          const data = JSON.parse(response?.data?.formData);
          setDynamicFormData((prev) => ({
            ...data,
            ...prev,
          }));
          setCacheDynamicFormData(() => ({
            ...data,
            ...dynamicFormData,
          }));
        }
      }

      if (response?.data?.jsonFormData) {
        setFormData(JSON.parse(response?.data?.jsonFormData));
        setPrevFormData(JSON.parse(response?.data?.jsonFormData));
      }

      setError(null);
      setPageLoading(false);
    } catch (err) {
      setError(err.message);
      setFormData(null);
      setPageLoading(false);
    }
  };

  useEffect(() => {
    console.log("formSequenceIndex: ", formSequenceIndex);

    // if (!initialLoadCompleted.current) return; // Ensures fetchInitialData finishes before calling fetchGetFormData

    if (formSequenceIndex !== 0 && formSequenceIndex < 9) {
      fetchGetFormData();
    } else if (formSequenceIndex >= 9) {
      navigation.navigate("CartSummary", { dynamicFormData });
    }
  }, [formSequenceIndex]);

  const triggerShakeAnimation = () => {
    Vibration.vibrate(500);
    Animated.sequence([
      Animated.timing(shakeAnimation, {
        toValue: 10,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(shakeAnimation, {
        toValue: -10,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(shakeAnimation, {
        toValue: 0,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();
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

            Object.keys(updatedMember).forEach((key) => {
              if (
                updatedFormData.insuredMemberDetails[index] &&
                updatedFormData.insuredMemberDetails[index][key] !== undefined
              ) {
                updatedMember[key] =
                  updatedFormData.insuredMemberDetails[index][key];
                updatedMember["covers"] = updatedMember["covers"] ?? [];
                const target =
                  Array.isArray(updatedMember["covers"]) &&
                  updatedMember["covers"]?.find(
                    (item) => item?.coverId?.toUpperCase?.() === "DEDUCTSTUB"
                  );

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

      setDynamicFormData(transformedFormData);

      return updatedFormData;
    } catch (error) {
      console.error("Error in updateQuoteData:", error);
    }
  };

  const verifyPanNumberDetails = async (reqData) => {
    try {
      const response = await fetchWithEncryption(apisUrls?.VERIFYPAN, {
        method: "POST",
        body: JSON.stringify(reqData),
      });

      if (!response.isSuccess) {
        throw new Error("Network response was not ok");
      }

      return response;
    } catch (error) {
      console.error("PAN verification error:", error);
      throw error;
    }
  };

  const verifyPanCardDetails = async () => {
    const pan = dynamicFormData?.panNo || "";
    const dob = dynamicFormData?.memberDobProposer || "";
    const firstName = dynamicFormData?.firstName || "";
    const middleName = dynamicFormData?.middleName || "";
    const lastName = dynamicFormData?.lastName || "";

    const fullName = middleName.trim()
      ? `${firstName} ${middleName} ${lastName}`
      : `${firstName} ${lastName}`;

    if (!pan || !dob || !fullName) {
      Toast.show({
        type: "error",
        text1: "PAN, DOB, or Name is missing",
        swipeable: false,
        visibilityTime: 3000,
        bottomOffset: 100,
        position: "bottom",
      });
      return false;
    }

    const reqData = {
      nameOnCard: fullName,
      pan: pan,
      dateOfBirth: dob,
    };

    setPageLoading(true);
    try {
      const response = await verifyPanNumberDetails(reqData);
      const data = response?.data;

      if (!data?.isPanValid) {
        Toast.show({
          type: "error",
          text1: "The PAN number provided does not match with PAN records.",
          swipeable: false,
          visibilityTime: 3000,
          bottomOffset: 100,
          position: "bottom",
        });
        return false;
      }

      if (!data?.isNameValid) {
        Toast.show({
          type: "error",
          text1:
            "The name entered does not match the PAN details. Please verify the name as per the PAN card.",
          swipeable: false,
          visibilityTime: 5000,
          bottomOffset: 100,
          position: "bottom",
        });
        return false;
      }

      if (!data?.isDobValid) {
        Toast.show({
          type: "error",
          text1:
            "The DOB entered does not match the PAN records. Please ensure it's correct as per the PAN card.",
          swipeable: false,
          visibilityTime: 5000,
          bottomOffset: 100,
          position: "bottom",
        });
        return false;
      }

      return true;
    } catch (error) {
      setPageLoading(false);
      Toast.show({
        type: "error",
        text1: "PAN verification failed",
        swipeable: false,
        visibilityTime: 2000,
        bottomOffset: 100,
        position: "bottom",
      });
      return false;
    }
  };

  const saveOrUpdateFormData = async (formSubmit = true) => {
    const bodyData = {
      proposalNum:
        proposalNumber != null && proposalNumber != undefined
          ? proposalNumber
          : selectedProductData?.proposalNum,
      // proposalNum: "UPP301224122088772",
      partnerId: partnerId.toString(),
      agentCode: AgentCodeState(),
      formData: JSON.stringify(dynamicFormData),
      formName: formSequence[formSequenceIndex]?.formName,
      formConfig: JSON.stringify(formSequence),
      productId: productId.toString(),
      formId: formSequence[formSequenceIndex]?.formId,
      jsonForm: JSON.stringify(formData),
      formSequence: formSequenceIndex,
      leadNumber: leadID.toString() || dynamicFormData?.leadNumber || "",
      quoteNumber: selectedProductData?.quoteNumber
        ? selectedProductData?.quoteNumber
        : "",
    };

    console.log("BodyData", dynamicFormData?.leadNumber);

    setPageLoading(true);

    try {
      const response = await fetchWithEncryption(
        apisUrls.SAVE_UPDATE_FORM_DATA,
        {
          method: "POST",
          body: JSON.stringify(bodyData),
        }
      );
      // console.log(response, "response");

      if (response?.data) {
        console.log(response?.data, "LEAD ID");
        setLeadID(response?.data);
      }
    } catch (error) {
      console.log(error, "Error in save or update form data");
    } finally {
      if (formSubmit === true) {
        setFormSequenceIndex((prev) => prev + 1);
        initialLoadCompleted.current = false;
        await AsyncStorage.setItem(
          "formIndex",
          (formSequenceIndex + 1).toString()
        );
      } else {
        setPageLoading(false);
      }
    }
  };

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
      if (formSequenceIndex === formSequence?.length - 1) {
        console.log("Resetting quotesFormDataVar and navigating to BottomTabs");
        quotesFormDataVar({
          agentCode: AgentCodeState(), // ensure AgentCodeState is defined before this call
          sumInsured: 500000,
          quoteData: {
            proposerPincode: "",
            proposerName: "",
            mobileNumber: "",
            proposerGender: "",
            typeOfBusiness: "NB",
            zoneValue: "",
            currentZone: "",
            upgradableZones: [],
            zone: "",
            isEmployee: false,
            sumInsured: 500000,
            numberOfInsuredMembers: null,
            familySize: "",
            memberPolicyType: "Family Floater",
            memberDobProposer: "",
            memberAgeProposer: null,
            isPortability: "No",
            isChronicCare: "N",
            insuredMembers: {},
            insuredMemberDetails: [],
          },
        });
        filteredCartItemsVar([]);
        navigation.navigate("BottomTabs");
        // if (sourcePage === "GetQuotes") {
        //   navigation.navigate("BottomTabs");
        // } else {
        //   navigation.goBack();
        // }
      } else if (!pageLoading) {
        // if (dynamicFormData?.hasOwnProperty("otpField")) {
        //   // * Remove otpField while going back from OTP screen
        //   setDynamicFormData((prev) => {
        //     const updatedData = { ...prev };
        //     delete updatedData.otpField;
        //     return updatedData;
        //   });
        // }
        setTenureAmount([]);
        setCovers([]);
        // console.log(cacheDynamicFormData, "cacheDynamicFormData");
        setDynamicFormData(cacheDynamicFormData);
        setDefaultAddOnLocation("backward"); // * To stop the calling of defaultAddOn function while clicking back
        setFormSequenceIndex((prev) => prev - 1);
      }
    }
  };

  // Disable swipe gesture (iOS)
  useEffect(() => {
    navigation.setOptions({
      gestureEnabled: false,
    });
  }, [navigation]);

  // Disable Android back button
  useEffect(() => {
    const backHandler = BackHandler.addEventListener(
      "hardwareBackPress",
      () => true
    );
    return () => backHandler.remove(); // Cleanup on unmount
  }, []);

  const initializeDynamicControlsState = (controls) => {
    if (!Array.isArray(controls)) return [];

    // Iterate through each inner array in `controls`
    return controls.map((innerArray) => {
      if (!Array.isArray(innerArray)) return {}; // Handle invalid inner arrays

      // Reduce the inner array to a single object with name-value pairs
      return innerArray.reduce((acc, ctr) => {
        if (ctr?.name) acc[ctr.name] = ctr.value || null; // Ensure key and value exist
        return acc;
      }, {});
    });
  };

  // mappingForQuestionnaire
  const mappingForQuestionnaire = async () => {
    try {
      const updatedInsuredMembers = [
        ...(dynamicFormData.insuredMemberDetails || []),
      ];

      // Step 1: Show warning and return false if chronicCare is selected for POS login
      if (
        AgentCodeState().startsWith("POS") &&
        formData?.formTitle === "Health & Lifestyle"
      ) {
        const chronicCare = dynamicFormData.chronicCare;
        if (chronicCare?.addOnCover === true) {
          Toast.show({
            type: "error",
            text1: "Warning! Please contact branch",
            position: "bottom",
            bottomOffset: 100,
            swipeable: false,
            visibilityTime: 3000,
          });
          return false;
        }
      }

      // Step 2: Check if POS agent has any disease marked as true in product/chronic questions
      if (AgentCodeState().startsWith("POS")) {
        let hasMemberWithDisease = false;

        Object.keys(dynamicFormData).forEach((key) => {
          if (
            key.startsWith("productQuestions") ||
            key.startsWith("chronicQuestions")
          ) {
            const questionData = dynamicFormData[key];
            Object.keys(questionData).forEach((relation) => {
              if (questionData[relation] === true) {
                hasMemberWithDisease = true;
              }
            });
          }
        });

        if (hasMemberWithDisease) {
          Toast.show({
            type: "error",
            text1:
              "Warning! Please contact branch, as Health & Lifestyle questions are not applicable for this login.",
            swipeable: false,
            position: "bottom",
            bottomOffset: 100,
            visibilityTime: 5000,
          });
          return false;
        }
      }

      // Step 3: Clear old productQuestionnaire
      updatedInsuredMembers.forEach((member) => {
        delete member.productQuestionnaire;
      });

      // Step 4: Mapping questionnaire data
      formData?.formSections?.forEach((section) => {
        section?.formControls?.forEach((control) => {
          const questionName = control.name;
          const questionId = control.idProperty;

          if (control.type === "questionnaire") {
            updatedInsuredMembers.forEach((member) => {
              const matchingSubControl = control.subControls?.find(
                (sc) => sc.name === member.relation
              );
              const optionsArray = [];

              if (matchingSubControl?.innerArrayControl?.[0]) {
                matchingSubControl.innerArrayControl[0].forEach(
                  (innerControl) => {
                    if (
                      innerControl?.name === "diseaseName" &&
                      innerControl?.options
                    ) {
                      optionsArray.push(...innerControl.options);
                    }
                  }
                );
              }

              const productQuestionnaire = [];
              const dynamicEntry = dynamicFormData[questionName];
              if (dynamicEntry && typeof dynamicEntry === "object") {
                const answerList = dynamicEntry[member.relation];
                if (Array.isArray(answerList)) {
                  answerList.forEach((answer) => {
                    const result = { ...answer };

                    if (!result.subQuestionCode) result.subQuestionCode = "";

                    if (result.diseaseName) {
                      const matchedOption = optionsArray.find(
                        (opt) => opt.value === result.diseaseName
                      );
                      if (matchedOption) {
                        result.subQuestionCode = matchedOption.value;
                        result.diseaseName = matchedOption.name;
                      }
                    }

                    const allEmpty = Object.values(result).every(
                      (v) => v === ""
                    );

                    if (
                      (result.diseaseName && !allEmpty) ||
                      (result.conditionDetails && !allEmpty) ||
                      !allEmpty
                    ) {
                      if (!result.conditionDetails && !result.diseaseName) {
                        result.harmfulSubstances = true;
                      }
                      result.parentQuestionCode = questionId;
                      productQuestionnaire.push(result);
                    }
                  });
                }
              }

              if (Array.isArray(member.productQuestionnaire)) {
                member.productQuestionnaire =
                  member.productQuestionnaire.concat(productQuestionnaire);
              } else {
                member.productQuestionnaire = productQuestionnaire;
              }
            });
          }

          // Chronic Questionnaire Section
          else if (control.type === "chronicquestionnaire") {
            updatedInsuredMembers.forEach((member) => {
              const dynamicEntry = dynamicFormData[questionName];
              const productQuestionnaire = [];

              if (dynamicEntry && typeof dynamicEntry === "object") {
                const response = dynamicEntry[member.relation];
                if (response && typeof response === "object") {
                  const chronicObj = { ...response };
                  chronicObj.parentQuestionCode = questionId;
                  if (chronicObj.subIdProperty) {
                    chronicObj.subQuestionCode = chronicObj.subIdProperty;
                  }
                  productQuestionnaire.push(chronicObj);
                }
              }

              if (Array.isArray(member.productQuestionnaire)) {
                member.productQuestionnaire =
                  member.productQuestionnaire.concat(productQuestionnaire);
              } else {
                member.productQuestionnaire = productQuestionnaire;
              }
            });
          }
        });
      });

      // Step 5: Update dynamicFormData with new productQuestionnaire
      const finalInsuredMembers = updatedInsuredMembers.map((member) => ({
        ...member,
        productQuestionnaire: JSON.stringify(member.productQuestionnaire || []),
      }));

      setDynamicFormData((prev) => ({
        ...prev,
        insuredMemberDetails: finalInsuredMembers,
      }));

      return true;
    } catch (err) {
      console.error("mappingForQuestionnaire error:", err);
      return false;
    }
  };

  // DON'T REMOVE: ---- OLD UPDATION FUNCTION THAT IS WORKING FINE BUT OVERRITING THE VALUES IF FORMDATA IS BEING UPDATED
  // useEffect(() => {
  //   const initializeState = (controls, state = {}) => {
  //     if (!Array.isArray(controls)) return state;

  //     controls.forEach((control) => {
  //       if (control.dynamicControls) {
  //         state[control.name] = initializeDynamicControlsState(
  //           control.dynamicControls
  //         );
  //       } else {
  //         if (control.name) {
  //           if (control?.name === "productName")
  //             console.log("HELLO name", control.value);
  //           state[control.name] = control.value;
  //         }
  //       }
  //     });

  //     return state;
  //   };

  //   const generatedState =
  //     formData?.formSections?.reduce(
  //       (acc, section) =>
  //         section?.formControls && section?.sectionTitle != "Bottom Section"
  //           ? {
  //               ...acc,
  //               ...initializeState(section.formControls),
  //             }
  //           : acc,
  //       {}
  //     ) || {};

  //   const mergedState = { ...dynamicFormData, ...generatedState };

  //   // Merge deeply for nested objects if needed
  //   Object.keys(generatedState).forEach((key) => {
  //     if (
  //       typeof generatedState[key] === "object" &&
  //       generatedState[key] !== null &&
  //       !Array.isArray(generatedState[key]) &&
  //       dynamicFormData?.[key]
  //     ) {
  //       mergedState[key] = {
  //         ...dynamicFormData[key],
  //         ...generatedState[key],
  //       };
  //     }
  //   });

  //   // if (!resumeJourneyFlag) {
  //   //   setDynamicFormData(mergedState);
  //   // }
  //   setDynamicFormData(mergedState);

  //   console.log(
  //     "\n\n\n\n\n\n------------------------\n\n",
  //     // generatedState,
  //     // resumeJourneyFlag,
  //     "\n\nMerged State:\n",
  //     // mergedState,
  //     "\n\n---------------------------------\n\n"
  //   );
  // }, [formData]);

  // *DON'T REMOVE: ---- NEW UPDATION FUNCTION THAT IS WORKING FINE
  // const initializeState = (controls, state = {}) => {
  //   if (!Array.isArray(controls)) return state;

  //   controls.forEach((control) => {
  //     if (control.dynamicControls) {
  //       // state[control.name] = initializeDynamicControlsState(
  //       //   control.dynamicControls
  //       // );
  //       state[control.name] = [];
  //     } else if (control.name) {
  //       state[control.name] = control.value;
  //     }
  //   });

  //   return state;
  // };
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

    return state;
  };

  useEffect(() => {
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

    let mergedState = _.cloneDeep(dynamicFormData);

    // Ensure keys in mergedState take values from generatedState only if not already present
    Object.keys(generatedState).forEach((key) => {
      if (leadID) {
        mergedState["leadNumber"] = leadID;
      }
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
      if (key === "insuredMemberDetails" && formData?.formTitle !== "Leads") {
        const generatedMembers = generatedState?.insuredMemberDetails || [];
        const mergedMembers = mergedState?.insuredMemberDetails || [];

        const updatedMembers = mergedMembers.map((member, index) => {
          if (dynamicFormData?.memberPolicyType === "Family Floater") {
            if (generatedMembers?.[index]?.city === "") {
              generatedMembers[index].city = dynamicFormData?.city;
            }
            if (generatedMembers?.[index]?.state === "") {
              generatedMembers[index].state = dynamicFormData?.state;
            }
          }
          const previousCurrentPolicyDetails =
            member?.previousCurrentPolicyDetails;
          const previousPolicyDetails = member?.previousPolicyDetails;

          const generated =
            generatedMembers?.[index]?.previousCurrentPolicyDetails;
          const generatedPreviousPolicyDetails =
            generatedMembers?.[index]?.previousPolicyDetails;

          const isPreviousMissing =
            !Array.isArray(previousCurrentPolicyDetails) ||
            previousCurrentPolicyDetails.length === 0;

          const isPreviousPolicyDetailsMissing =
            !Array.isArray(previousPolicyDetails) ||
            previousPolicyDetails.length === 0;

          const isGeneratedLonger =
            Array.isArray(generated) &&
            Array.isArray(previousCurrentPolicyDetails) &&
            generated.length > previousCurrentPolicyDetails.length;

          const isGeneratedPreviousPolicyDetailsLonger =
            Array.isArray(generatedPreviousPolicyDetails) &&
            Array.isArray(previousPolicyDetails) &&
            generatedPreviousPolicyDetails.length >
              previousPolicyDetails.length;

          if (isPreviousMissing && Array.isArray(generated)) {
            return {
              ...member,
              previousCurrentPolicyDetails: generated,
            };
          } else if (
            isPreviousPolicyDetailsMissing &&
            Array.isArray(generatedPreviousPolicyDetails)
          ) {
            return {
              ...member,
              previousPolicyDetails: generatedPreviousPolicyDetails,
            };
          }

          if (isGeneratedLonger && isGeneratedPreviousPolicyDetailsLonger) {
            return {
              ...member,
              previousCurrentPolicyDetails: [
                ...previousCurrentPolicyDetails,
                ...generated.slice(previousCurrentPolicyDetails.length),
              ],
              previousPolicyDetails: [
                ...previousPolicyDetails,
                ...generatedPreviousPolicyDetails.slice(
                  previousPolicyDetails.length
                ),
              ],
            };
          } else if (
            isGeneratedLonger &&
            !isGeneratedPreviousPolicyDetailsLonger
          ) {
            return {
              ...member,
              previousCurrentPolicyDetails: [
                ...previousCurrentPolicyDetails,
                ...generated.slice(previousCurrentPolicyDetails.length),
              ],
            };
          } else if (
            !isGeneratedLonger &&
            isGeneratedPreviousPolicyDetailsLonger
          ) {
            return {
              ...member,
              previousPolicyDetails: [
                ...previousPolicyDetails,
                ...generatedPreviousPolicyDetails.slice(
                  previousPolicyDetails.length
                ),
              ],
            };
          }

          // if (!member.hasOwnProperty("hospiCashCoverDetails")) return member;
          // const hospiDetails = member?.hospiCashCoverDetails;
          // const isEmptyHospiDetails =
          //   !Array.isArray(hospiDetails) || hospiDetails.length === 0;

          // if (isEmptyHospiDetails) {
          //   return {
          //     ...member,
          //     hospiCashCoverDetails:
          //       generatedMembers?.[index]?.hospiCashCoverDetails || [],
          //   };
          // }
          // return member;

          const generatedMember = generatedMembers[index] || {};
          const mergedMember = _.cloneDeep(member);

          Object.keys(generatedMember).forEach((genKey) => {
            if (!(genKey in mergedMember)) {
              mergedMember[genKey] = _.cloneDeep(generatedMember[genKey]);
            }
          });

          if (!mergedMember.hasOwnProperty("hospiCashCoverDetails"))
            return mergedMember;

          const hospiDetails = mergedMember?.hospiCashCoverDetails;
          const isEmptyHospiDetails =
            !Array.isArray(hospiDetails) || hospiDetails.length === 0;

          if (isEmptyHospiDetails) {
            return {
              ...mergedMember,
              hospiCashCoverDetails:
                generatedMembers?.[index]?.hospiCashCoverDetails || [],
            };
          }

          return mergedMember;
        });

        mergedState.insuredMemberDetails = updatedMembers;
      }
      if (key == "members") {
        const insuredKeys = Object.keys(dynamicFormData?.insuredMembers).filter(
          (key) => dynamicFormData?.insuredMembers[key] === true
        );
        const insuredString = insuredKeys.join(", ");

        mergedState.members = insuredString;
      }
    });

    // Update state only if mergedState changes
    if (!_.isEqual(mergedState, dynamicFormData)) {
      setDynamicFormData(mergedState);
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
    if (
      Object.keys(dynamicFormData || {}).length <
        Object.keys(selectedProductData || {}).length &&
      (hasQuoteRun || dynamicFormData === null) //!
    )
      return;
    if (selectedProductData) {
      Object.keys(selectedProductData).forEach((key) => {
        if (
          dynamicFormData?.hasOwnProperty(key) &&
          (dynamicFormData[key] === undefined ||
            dynamicFormData[key] === null ||
            dynamicFormData[key] === "") &&
          key !== "mobileNumber"
        ) {
          if (selectedProductData?.proposalNum) {
            dynamicFormData["proposalNumber"] =
              selectedProductData["proposalNum"];
          }
          setHasQuoteRun(true);
          dynamicFormData[key] = selectedProductData[key];
        }
      });

      if (parsedQuoteData) {
        if (selectedProductData?.selectedPremiumAmount) {
          setSelectedPremium(selectedProductData?.selectedPremiumAmount);
        }
        Object.keys(parsedQuoteData).forEach((key) => {
          if (
            dynamicFormData.hasOwnProperty(key) &&
            (dynamicFormData[key] === undefined ||
              dynamicFormData[key] === null ||
              dynamicFormData[key] === "" ||
              dynamicFormData[key] === false ||
              dynamicFormData[key]?.length == 0 ||
              key === "typeOfBusiness")
          ) {
            setHasQuoteRun(true);
            if (key == "insuredMembers") {
              setInsuredMembers(parsedQuoteData[key]);
              dynamicFormData[key] = parsedQuoteData[key];
            } else if (key == "insuredMemberDetails") {
              setQuoteInsuredMemberDetails(parsedQuoteData[key]);

              const existingMembers = Array.isArray(dynamicFormData[key])
                ? dynamicFormData[key]
                : [];

              const newMembers = Array.isArray(parsedQuoteData[key])
                ? parsedQuoteData[key]
                : [];

              let updatedMembers = [...existingMembers];

              newMembers.forEach((newMember) => {
                const existingIndex = updatedMembers.findIndex(
                  (m) => m.relation === newMember.relation
                );

                if (existingIndex !== -1) {
                  updatedMembers[existingIndex] = {
                    ...updatedMembers[existingIndex],
                    ...Object.fromEntries(
                      Object.entries(newMember).filter(
                        ([_, v]) => v !== undefined && v !== null && v !== ""
                      )
                    ),
                  };
                } else {
                  updatedMembers.push(newMember);
                }
              });

              dynamicFormData[key] =
                updatedMembers.length > 0
                  ? updatedMembers
                  : parsedQuoteData[key];
            } else {
              dynamicFormData[key] = parsedQuoteData[key]?.toString() ?? "";
              if (key === "proposerGender") {
                dynamicFormData["preFix"] =
                  parsedQuoteData[key] === "M" ? "Mr" : "Mrs";
              }
            }
          } else {
            if (allInitialCovers?.includes(key)) {
              dynamicFormData[key] = parsedQuoteData[key];
            }
          }
        });
      }
    }

    if (proposerName) {
      Object.keys(proposerName).forEach((key) => {
        if (
          dynamicFormData?.hasOwnProperty(key) &&
          (dynamicFormData[key] === undefined ||
            dynamicFormData[key] === null ||
            dynamicFormData[key] === "")
        ) {
          setHasQuoteRun(true);
          dynamicFormData[key] = proposerName[key];
        }
      });
    }
  }, [dynamicFormData, selectedProductData, proposerName, hasQuoteRun]);

  useEffect(() => {
    if (dynamicFormData?.addressTitle1) {
      setDynamicFormData((prev) => ({
        ...prev,
        proposerAddress1: prev.permanentAddress1,
        proposerAddress2: prev.permanentAddress2,
        proposerAddress3: prev.permanentAddress3,
        correspondentPincode: prev?.proposerPincode,
        correspondingCity: prev?.city,
        correspondingState: prev?.state,
      }));
      setValidationMessages((prevErrors) => ({
        ...prevErrors,
        proposerAddress1: false,
        proposerAddress2: false,
        proposerAddress3: false,
        correspondentPincode: false,
        correspondingCity: false,
        correspondingState: false,
      }));
      if (formData) {
        setFormData((prevState) => {
          return {
            ...prevState,
            formSections: prevState?.formSections.map((section) => {
              return {
                ...section,
                formControls: section?.formControls.map((control) => {
                  if (
                    control.name === "proposerAddress1" ||
                    control.name === "proposerAddress2" ||
                    control.name === "proposerAddress3" ||
                    control.name === "correspondentPincode"
                  ) {
                    return {
                      ...control,
                      disabled: true,
                    };
                  }
                  return control;
                }),
              };
            }),
          };
        });
      }
    } else {
      setDynamicFormData((prev) => ({
        ...prev,
        proposerAddress1: "",
        proposerAddress2: "",
        proposerAddress3: "",
        correspondentPincode: "",
        correspondingCity: "",
        correspondingState: "",
      }));
      if (formData) {
        setFormData((prevState) => {
          return {
            ...prevState,
            formSections: prevState?.formSections.map((section) => {
              return {
                ...section,
                formControls: section?.formControls.map((control) => {
                  if (
                    control.name === "proposerAddress1" ||
                    control.name === "proposerAddress2" ||
                    control.name === "proposerAddress3" ||
                    control.name === "correspondentPincode"
                  ) {
                    return {
                      ...control,
                      disabled: false,
                    };
                  }
                  return control;
                }),
              };
            }),
          };
        });
      }
    }
  }, [dynamicFormData?.addressTitle1]);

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

  // !REMOVE IT
  // useEffect(() => {
  //   const fetchData = async () => {
  //     if (dynamicFormData?.correspondentPincode?.length === 6) {
  //       try {
  //         const data = await getPincodeDetails(
  //           dynamicFormData?.correspondentPincode
  //         );
  //         setCorrespondentPincode(data);

  //         if (data) {
  //           const updatedFormData = { ...dynamicFormData };

  //           for (const key in data) {
  //             if (key == "city") {
  //               updatedFormData["correspondingCity"] = data[key];
  //             } else if (key == "state") {
  //               updatedFormData["correspondingState"] = data[key];
  //             }
  //           }

  //           setDynamicFormData(updatedFormData);
  //         }
  //       } catch (error) {
  //         console.error("Error fetching pincode details:", error);
  //       }
  //     } else {
  //       const updatedFormData = { ...dynamicFormData };

  //       for (const key in updatedFormData) {
  //         if (key == "city") {
  //           updatedFormData["correspondingCity"] = "";
  //         } else if (key == "state") {
  //           updatedFormData["correspondingState"] = "";
  //         }
  //       }

  //       setCorrespondentPincode(null);
  //       setDynamicFormData(updatedFormData);
  //     }
  //   };

  //   fetchData();
  // }, [dynamicFormData?.correspondentPincode]);

  // ! REMOVE THIS ONCE setForSelfMember FUNCTION INTEGRATION IS DONE.
  // useEffect(() => {
  //   // if (formSequenceIndex > 1) return;
  //   const insuredMemberDetails = dynamicFormData?.insuredMemberDetails || [];
  //   const updatedMembers = [...insuredMemberDetails];

  //   insuredMemberDetails.forEach((member, index) => {
  //     if (member?.relation === "Self") {
  //       Object.keys(dynamicFormData).forEach((key) => {
  //         if (
  //           member.hasOwnProperty(key) &&
  //           dynamicFormData.hasOwnProperty(key)
  //         ) {
  //           updatedMembers[index][key] = dynamicFormData[key];
  //           // console.log(key, "HEY: K");
  //         }
  //       });
  //     }
  //   });

  //   if (
  //     JSON.stringify(updatedMembers) !== JSON.stringify(insuredMemberDetails)
  //   ) {
  //     setDynamicFormData((prev) => ({
  //       ...prev,
  //       insuredMemberDetails: updatedMembers,
  //     }));
  //   }
  // }, [dynamicFormData?.insuredMemberDetails, dynamicFormData]);

  const lastFormSection = useMemo(() => {
    return formData?.formSections?.[formData?.formSections?.length - 1];
  }, [formData?.formSections]);

  useEffect(() => {
    const next = lastFormSection?.formControls?.find(
      (obj) => obj.name == "next"
    );
    if (next) {
      // console.log("setting next: ", next, "\n\n -");
      setNextBtn((prev) => {
        // saveOrUpdateFormData(true);
        return { ...next, prevFormName: formData?.formTitle };
      });
    }
  }, [lastFormSection]);

  const validateChronicFormData = (dynamicFormData, subControls) => {
    let errorMessages = {};

    const validateField = (field, value, section) => {
      if (!field.validators) return;
      if (!field?.visible) {
        return;
      }
      for (const validator of field.validators) {
        if (
          validator.validatorName === "required" &&
          (!value || value.toString().trim() === "")
        ) {
          // if (!errorMessages[section]) errorMessages[section] = [];
          if (!errorMessages[section]) errorMessages[section] = {};
          errorMessages[section][field.name] = validator.message;
          break;
        }

        if (
          validator.validatorName === "maxlength" &&
          value &&
          value.length > validator.maxLength
        ) {
          // if (!errorMessages[section]) errorMessages[section] = [];
          if (!errorMessages[section]) errorMessages[section] = {};
          errorMessages[section][field.name] = validator.message;
          break;
        }

        if (validator.validatorName === "pattern" && value) {
          const regex = new RegExp(validator.pattern);
          if (!regex.test(value)) {
            // if (!errorMessages[section]) errorMessages[section] = [];
            if (!errorMessages[section]) errorMessages[section] = {};
            errorMessages[section][field.name] = validator.message;
            break;
          }
        }
      }
    };
    subControls?.map((subControl, index) => {
      if (index > 1 && subControl?.innerControls) {
        if (Array.isArray(subControl.innerControls)) {
          subControl.innerControls.forEach((field) => {
            const section = subControl.name; // Example: "Self"
            const value = dynamicFormData?.[section]?.[field.name];
            validateField(field, value, section);
          });
        }
      }
    });

    return errorMessages;
  };

  const handleSubmit = async () => {
    if (formData?.formTitle == "Leads") {
      let memberDetails = dynamicFormData?.insuredMemberDetails || [];
      if (memberDetails.length > 0) {
        let isNationalityInValid = false;
        memberDetails.forEach((member, index) => {
          if (member?.nationality) {
            if (
              JSON.parse(member.nationality).value !== "Indian" &&
              JSON.parse(member.nationality).value !== "Non Resident Indian"
            ) {
              isNationalityInValid = true;
            }
          }
        });
        if (isNationalityInValid) {
          Toast.show({
            type: "error",
            text1: "Indian/NRI residency is only being accepted",
            swipeable: false,
            position: "bottom",
            bottomOffset: 100,
            visibilityTime: 4000,
          });
          return;
        }
      }
      if (productId === 83) {
        let isFemaleAvailableForFit = false;

        for (const member of memberDetails ?? []) {
          if (
            member?.memberGender === "F" &&
            !/^daughter/i.test(member?.relation ?? "")
          ) {
            isFemaleAvailableForFit = true;
            break;
          }
        }

        if (!isFemaleAvailableForFit) {
          Toast.show({
            type: "error",
            text1:
              "Please select an adult female either as SPOUSE or as PROPOSER to proceed further",
            swipeable: false,
            position: "bottom",
            bottomOffset: 100,
            visibilityTime: 3000,
          });
          return;
        }
      }

      setDynamicFormData((prevData) => {
        const updatedMembers = prevData.insuredMemberDetails.map(
          (member, index) => {
            if (member.relation === "Self") {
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
      if (dynamicFormData?.productName === "Activ Secure") {
        const priorityOrder = ["ACCD", "CIL", "CANC"];
        const hasEmptyRequiredCovers =
          dynamicFormData?.insuredMemberDetails?.some((member) => {
            const age = member.memberAge;
            if (age >= 5 && age <= 65) {
              const validCovers = member.covers.filter((cover) =>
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
    const isAgentAsProposer = dynamicFormData?.agentDetailsCheck;
    if (!isAgentAsProposer) {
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
          text1:
            "Proposer mobile number cannot be same as agent mobile number.",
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

      if (firstInvalidField && yatraInputRefs.current[firstInvalidField]) {
        InteractionManager.runAfterInteractions(() => {
          yatraInputRefs.current[firstInvalidField].measureLayout(
            scrollViewRef.current,
            (x, y, width, height) => {
              scrollViewRef.current.measure(
                (scrollX, scrollY, scrollWidth, scrollHeight, pageX, pageY) => {
                  const scrollTop = pageY;
                  const scrollBottom = pageY + scrollHeight;

                  if (y < scrollTop || y + height > scrollBottom) {
                    scrollViewRef.current.scrollTo({
                      y: y - 100,
                      animated: true,
                    });
                  }
                }
              );
            }
          );
        });
      }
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
      const isValid = await verifyPanCardDetails();
      // if (!isValid) return; //! uncomment before production
    }

    setDefaultAddOnLocation("next");
    if (
      formData?.saveBtnFunction &&
      typeof global[formData?.saveBtnFunction] === "function"
    ) {
      console.log(formData?.saveBtnFunction);
      try {
        await global[formData?.saveBtnFunction]();
        setInitializeFormFlag(false);
        await saveOrUpdateFormData();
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
    } else {
      setInitializeFormFlag(false);
      await saveOrUpdateFormData();
      setValidationMessages({});
    }
    // }
  };

  useEffect(() => {
    if (hasQuoteRun) {
      return;
    }

    if (
      dynamicFormData?.insuredMemberDetails &&
      dynamicFormData?.insuredMemberDetails[0]?.sumInsured &&
      dynamicFormData?.memberPolicyType === "Multi Individual"
    ) {
      setDynamicFormData((prev) => ({
        ...prev,
        sumInsured: dynamicFormData?.insuredMemberDetails[0]?.sumInsured,
      }));
    }
  }, [dynamicFormData?.insuredMemberDetails]);

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <View style={{ backgroundColor: "#fff", flex: 1 }}>
        <SafeAreaView style={styles.safeAreaView}>
          <Header
            title={"Proposal"}
            onPress={handleBackNavigation}
            isDrawerNavigator={true}
          />
          <StatusBar style="dark" />
          {/* <GenericButton
              title={"Leads Form"}
              onPress={() => {
                setModalVisible(true);
              }}
            /> */}
          {/* <PremiumDetailComponent
            proposalNum={proposalNumber}
            productName={dynamicFormData?.productName}
            // selectedPremium={dynamicFormData?.totalPremium || 0}
            selectedPremium={
              dynamicFormData?.totalPremium
                ? dynamicFormData?.totalPremium
                : tenureAmount?.length > 0
                ? tenureAmount[
                    dynamicFormData?.tenure
                      ? dynamicFormData?.tenure - 1
                      : tenureAmount?.length - 1
                  ]
                : selectedPremium
            }
          /> */}
          {error && <NoDataFoundPage />}
          {formData && (
            <>
              <Yatra
                sourcePage={sourcePage}
                formJsonData={formData} // Pass parsed form data
                setFormJsonData={setFormData}
                formIndex={formSequenceIndex}
                setFormIndex={setFormSequenceIndex}
                setPrevFormData={setPrevFormData}
                prevFormData={prevFormData}
                initializeFormFlag={initializeFormFlag}
                setInitializeFormFlag={setInitializeFormFlag}
                productId={productId}
                dynamicFormData={dynamicFormData}
                setDynamicFormData={setDynamicFormData}
                validationMessages={validationMessages}
                setValidationMessages={setValidationMessages}
                proposalNum={selectedProductData?.proposalNum}
                updateQuoteData={updateQuoteData}
                partnerId={partnerId}
                saveOrUpdateFormData={saveOrUpdateFormData}
                pincodeData={pincodeData}
                pageLoading={pageLoading}
                setPageLoading={setPageLoading}
                handleSubmit={handleSubmit}
                nextBtn={nextBtn}
                formSequence={formSequence}
                insuredMembers={insuredMembers}
                quoteInsuredMemberDetails={quoteInsuredMemberDetails}
                hasMembersQuoteRun={hasMembersQuoteRun}
                setHasMembersQuoteRun={setHasMembersQuoteRun}
                isResumeJourney={isResumeJourney}
                setIsResumeJourney={setIsResumeJourney}
                scrollViewRef={scrollViewRef}
                inputRefs={yatraInputRefs}
                selectedTab={selectedTab}
                setSelectedTab={setSelectedTab}
                hasMembersLeadRun={hasMembersLeadRun}
                setHasMembersLeadRun={setHasMembersLeadRun}
                selectedPremiumAmount={selectedPremium}
                defaultAddOnLocation={defaultAddOnLocation}
                tenureAmount={tenureAmount}
                setTenureAmount={setTenureAmount}
                hospiCashData={hospiCashData}
                setHospiCashData={setHospiCashData}
                verifyKYCStatus={verifyKYCStatus}
                setVerifyKYCStatus={setVerifyKYCStatus}
                parsedQuoteData={parsedQuoteData}
                validateChronicFormData={validateChronicFormData}
                covers={covers}
                setCovers={setCovers}
              />
              {/* {formSequence.length - 1 !== formSequenceIndex &&
                !pageLoading && (
                  <View style={{ marginBottom: spacingVerticalScale.space_10 }}>
                    <GenericButton title={"Continue"} onPress={handleSubmit} />
                  </View>
                )} */}
            </>
          )}
          {!formData && !error && <Text>Loading...</Text>}

          {/* Uncomment to display error or form data */}
          {/* <View>
              {error && <Text>Error: {error}</Text>}
              {formData ? (
                <View>
                  <Text>
                    Form Title: {JSON.parse(formData.jsonFormData).formTitle}
                  </Text>
                </View>
              ) : (
                <Text>Loading...</Text>
              )}
            </View> */}
        </SafeAreaView>
      </View>
    </KeyboardAvoidingView>
  );
};

export default ProposalJourney;
