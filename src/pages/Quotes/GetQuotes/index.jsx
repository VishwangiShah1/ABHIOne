import React, { useEffect, useRef, useState } from "react";
import {
  KeyboardAvoidingView,
  ScrollView,
  View,
  Alert,
  Text,
  Keyboard,
} from "react-native";
import { StatusBar } from "expo-status-bar";
import { SafeAreaView } from "react-native-safe-area-context";
import { Platform } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { styles } from "./style";
import Header from "../../../components/Header/Header";
import SelectPolicyType from "../../CreateLeads/SelectPolicyType/SelectPolicyType";
import PersonalDetails from "../../CreateLeads/PersonalDetails/PersonalDetails";
import MemberDetails from "../../CreateLeads/MemberDetails/MemberDetails";
import SumInsuredSlider from "../../CreateLeads/SumInsuredSlider";
import SelectChronicCondition from "../../CreateLeads/SelectChronicCondition/SelectChronicCondition";
import ChronicConditonModal from "../../../components/TextInputUIs/ChronicConditionModal";
import GenericButton from "../../../components/ButtonsUIs/GenericButton";
import {
  AgentCodeDataVar,
  AgentCodeState,
  AgentPortabilityAndCategoryDetails,
  filteredCartItemsVar,
  quotesFormDataVar,
} from "../../../../apollo/GlobalState";
import { getPincodeDetails } from "../../../utils/apis/global/globalAPI";
import GenericCheckBox from "../../../components/TextInputUIs/GenericCheckBox";
import { moderateScale, verticalScale } from "../../../res/scaling-utils";
import Toast from "react-native-toast-message";
import { getQuoteRelationShipViaPolicyType, getQuoteSumInsured } from "../apis";
import { useReactiveVar } from "@apollo/client";
import OverlayLoadingComponent from "../../../components/OverlayLoadingComponent";

const GetQuotes = () => {
  const navigation = useNavigation();
  const [members, setMembers] = useState([]);
  const formData = {
    ...useReactiveVar(quotesFormDataVar),
    agentCode: AgentCodeState(),
  };
  // const [openChronicConditon, setOpenChronicCondition] = useState(false);
  // const [selectedConditions, setSelectedConditions] = useState([]);
  // const [updatedChronicDisease, setUpdatedChronicDisease] = useState([]);
  // const [canUpdateChronicConditions, setCanUpdateChronicConditions] = useState(false);
  const [pincodeData, setPincodeData] = useState(null);
  const [validationErrors, setValidationErrors] = useState({});
  const [isProductPorting, setIsProductPorting] = useState(false);
  const [latestToast, setLatestToast] = useState([]);
  const [isChronic, setIsChronic] = useState(false);
  const [sumInsuredArray, setSumInsuredArray] = useState([]);
  const [isOverlayLoading, setIsOverlayLoading] = useState(false);

  const sumInsured = [
    {
      value: 700000,
    },
    {
      value: 1000000,
    },
    {
      value: 1500000,
    },
    {
      value: 2000000,
    },
    {
      value: 2500000,
    },
    {
      value: 5000000,
    },
    {
      value: 7500000,
    },
    {
      value: 10000000,
    },
    {
      value: 20000000,
    },
  ];

  const nonAgencySumInsured = [
    {
      value: 500000,
    },
    {
      value: 700000,
    },
    {
      value: 1000000,
    },
    {
      value: 1500000,
    },
    {
      value: 2000000,
    },
    {
      value: 2500000,
    },
    {
      value: 5000000,
    },
    {
      value: 7500000,
    },
    {
      value: 10000000,
    },
    {
      value: 20000000,
    },
  ];
  const posPartnerSumInsured = [
    {
      value: 200000,
    },
    {
      value: 300000,
    },
    {
      value: 400000,
    },
    {
      value: 500000,
    },
  ];

  useEffect(() => {
    const fetchQuoteRelationShipViaPolicyType = async () => {
      const data = await getQuoteRelationShipViaPolicyType(
        formData?.quoteData?.memberPolicyType
      );
      setMembers(data);
      return data;
    };

    if (formData?.quoteData?.memberPolicyType) {
      fetchQuoteRelationShipViaPolicyType();
    }
  }, [formData?.quoteData?.memberPolicyType]);

  const handlePersonalDetailsChange = (key, value) => {
    const prev = quotesFormDataVar();

    quotesFormDataVar({
      ...prev,
      quoteData: {
        ...prev.quoteData,
        [key]: value,
      },
    });

    setValidationErrors((prevErrors) => {
      const updatedErrors = { ...prevErrors };
      delete updatedErrors[key];
      return updatedErrors;
    });
  };

  const handleSumInsuredChange = (value) => {
    const prev = quotesFormDataVar();
    quotesFormDataVar({
      ...prev,
      sumInsured: value,
      quoteData: {
        ...prev.quoteData,
        sumInsured: value,
      },
    });
  };

  const handlePolicyTypeChange = (value) => {
    const prev = quotesFormDataVar();

    quotesFormDataVar({
      ...prev,
      quoteData: {
        ...prev.quoteData,
        memberPolicyType: value,
      },
    });
  };

  const handleMemberDetailsChange = (members) => {
    const prev = quotesFormDataVar();

    const updatedInsuredMembers = members.reduce((acc, member) => {
      acc[member.relation] = true;
      return acc;
    }, {});

    const isSelfSelected = members.some((member) => member.relation === "Self");
    // setCanUpdateChronicConditions(isSelfSelected); // if you still want this logic elsewhere

    const updatedMemberDetails = members.map((member) => {
      const existingMember = prev.quoteData.insuredMemberDetails.find(
        (m) => m.relation === member.relation
      );
      return {
        ...member,
        chronicDiseases: existingMember ? existingMember.chronicDiseases : "",
      };
    });

    quotesFormDataVar({
      ...prev,
      quoteData: {
        ...prev.quoteData,
        numberOfInsuredMembers: Object.keys(updatedInsuredMembers).length,
        familySize: `${Object.keys(updatedInsuredMembers).length}A`,
        insuredMembers: updatedInsuredMembers,
        insuredMemberDetails: updatedMemberDetails,
      },
    });
  };

  // const handleChronicConditionChange = (selectedConditions, isChronic) => {
  //   setUpdatedChronicDisease(selectedConditions);
  //   const chronicStatus = selectedConditions.length > 0 ? "Yes" : "No";
  //   const selectedConditionsString = selectedConditions.join(", ");
  //   const chronicDiseases =
  //     chronicStatus === "Yes" ? selectedConditionsString : "";

  //   setFormData((prev) => {
  //     return {
  //       ...prev,
  //       quoteData: {
  //         ...prev.quoteData,
  //         insuredMemberDetails: prev.quoteData.insuredMemberDetails.map(
  //           (member) =>
  //             member.relation === "Self"
  //               ? {
  //                   ...member,
  //                   isChronic: chronicStatus,
  //                   chronicDiseases: chronicDiseases,
  //                 }
  //               : member
  //         ),
  //       },
  //     };
  //   });
  // };

  const handleNavigation = () => {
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

    filteredCartItemsVar([]); // reset cart
    navigation.goBack();
  };

  const hasHandledBack = useRef(false);

  useEffect(() => {
    const unsubscribe = navigation.addListener("beforeRemove", (e) => {
      if (hasHandledBack.current) return;

      e.preventDefault();
      hasHandledBack.current = true;
      handleNavigation();
    });

    return unsubscribe;
  }, [navigation]);

  useEffect(() => {
    if (
      formData?.quoteData?.insuredMemberDetails &&
      formData?.quoteData?.insuredMemberDetails.length > 0
    ) {
      const selfMember = formData.quoteData.insuredMemberDetails.find(
        (member) => member.relation === "Self"
      );

      if (selfMember) {
        quotesFormDataVar({
          ...formData,
          quoteData: {
            ...formData.quoteData,
            zoneValue: selfMember.zoneValue,
            currentZone: selfMember.zone,
            upgradableZones: selfMember.upgradableZones,
            zone: selfMember.zone,
            memberDobProposer: selfMember.memberdob,
            memberAgeProposer: selfMember.memberAge,
          },
        });
      }
    }
  }, [formData?.quoteData?.insuredMemberDetails]);

  // useEffect(() => {
  //   if (formData?.quoteData?.insuredMemberDetails) {
  //     const selfMember = formData.quoteData.insuredMemberDetails.find(
  //       (member) => member.relation === "Self"
  //     );
  //     if (selfMember && !selfMember.chronicDiseases) {
  //       setFormData((prev) => ({
  //         ...prev,
  //         quoteData: {
  //           ...prev.quoteData,
  //           insuredMemberDetails: prev.quoteData.insuredMemberDetails.map(
  //             (member) =>
  //               member.relation === "Self"
  //                 ? { ...member, chronicDiseases: selectedConditions }
  //                 : member
  //           ),
  //         },
  //       }));
  //     }
  //   }
  // }, [formData?.quoteData?.insuredMemberDetails]);

  useEffect(() => {
    const fetchPincodeDetails = async () => {
      try {
        setIsOverlayLoading(true);
        const data = await getPincodeDetails(
          formData?.quoteData?.proposerPincode
        );
        if (data) {
          setPincodeData(data);
        }
      } catch (error) {
        console.error("Error fetching pincode details:", error);
        const errorMessage =
          error?.message === "Property 'value' doesn't exist"
            ? "Please enter a valid 6-digit pincode"
            : error?.message ||
              "Failed to fetch pincode details. Please try again later.";

        Toast.show({
          type: "error",
          text1: errorMessage,
          position: "bottom",
          swipeable: false,
          bottomOffset: 100,
          visibilityTime: 2500,
        });
        handlePersonalDetailsChange("proposerPincode", "");
      } finally {
        setIsOverlayLoading(false);
      }
    };

    if (formData?.quoteData?.proposerPincode.length == 6) {
      fetchPincodeDetails();
    } else {
      setPincodeData(null);
    }
  }, [formData?.quoteData?.proposerPincode]);

  const validateForm = () => {
    const errors = {};
    const { quoteData } = formData;

    // proposer name
    // if (!quoteData.proposerName) {
    // } else if (
    //   !/^[A-Za-z]+(?:[ '][-A-Za-z]+)*$/.test(quoteData.proposerName.trim())
    // ) {
    //   errors.proposerName =
    //     "Please enter a valid name (letters, spaces, hyphens, and apostrophes only).";
    // }

    // mobile number
    // if (!quoteData.mobileNumber) {
    // } else if (!/^[6789]\d{9}$/.test(quoteData.mobileNumber)) {
    //   errors.mobileNumber = "Please enter a valid mobile number.";
    // }

    // Proposer Name validation
    if (quoteData.proposerName?.trim()) {
      if (
        !/^[A-Za-z]+(?:[ '][-A-Za-z]+)*$/.test(quoteData.proposerName.trim())
      ) {
        errors.proposerName =
          "Please enter a valid name (letters, spaces, hyphens, and apostrophes only).";
      } else {
        delete errors.proposerName;
      }
    } else {
      delete errors.proposerName;
    }

    // Mobile Number validation
    if (quoteData.mobileNumber?.trim()) {
      if (!/^[6789]\d{9}$/.test(quoteData.mobileNumber.trim())) {
        errors.mobileNumber = "Please enter a valid mobile number.";
      } else {
        delete errors.mobileNumber;
      }
    } else {
      delete errors.mobileNumber;
    }

    // Gender
    if (!quoteData.proposerGender) {
      errors.proposerGender = "Select Gender";
    }

    // pincode
    if (!quoteData.proposerPincode)
      errors.proposerPincode = "Pincode is required.";
    else if (quoteData.proposerPincode?.length !== 6)
      errors.proposerPincode = "Pincode should be of length 6.";

    // Check to know ===> if the right number of members are selected based on the policy type
    const insuredMembersCount = Object.keys(quoteData.insuredMembers).length;
    if (quoteData.memberPolicyType === "Family Floater") {
      // For Family Floater, at least 2 members should be selected
      if (insuredMembersCount < 2) {
        errors.insuredMemberDetails =
          "Minimum number of selected member should be two";
      }
    } else {
      // at least 1 member should be selected
      if (insuredMembersCount < 1) {
        errors.insuredMemberDetails =
          "Minimum number of selected member should be one";
      }
    }

    // memberDob (date of birth)
    const memberDetails = quoteData.insuredMemberDetails;
    memberDetails.forEach((member, index) => {
      if (!member.memberdob) {
        errors[
          `memberdob_${index}`
        ] = `Date of birth is required for ${member.relation}.`;
      }
    });

    //product porting
    if (isProductPorting && quoteData?.sumInsured < 1000000) {
      errors.isPortability =
        "Please select a Sum Insured greater than or equal to 10L for port scenario.";
    }

    setValidationErrors(errors);

    return errors;
  };

  const CheckBoxContent = ({ item }) => {
    const checkBoxContentStyles = {
      color: "#2E2E2E",
      fontWeight: "600",
      fontSize: moderateScale(14),
      lineHeight: verticalScale(16.8),
    };

    return <Text style={checkBoxContentStyles}>{item}</Text>;
  };

  const productPorting = "Select if you want product porting";

  useEffect(() => {
    const value = isProductPorting ? "Yes" : "No";
    const prev = quotesFormDataVar();

    quotesFormDataVar({
      ...prev,
      quoteData: {
        ...prev.quoteData,
        isPortability: value,
        typeOfBusiness: isProductPorting ? "Roll Over" : "NB",
      },
    });
  }, [isProductPorting]);

  useEffect(() => {
    const value = isChronic ? "Y" : "N";
    const chronicStatus = isChronic ? "Yes" : "No";
    const prev = quotesFormDataVar();

    quotesFormDataVar({
      ...prev,
      quoteData: {
        ...prev.quoteData,
        isChronicCare: value,
        insuredMemberDetails: prev.quoteData.insuredMemberDetails.map(
          (member) => ({
            ...member,
            isChronic: chronicStatus,
            chronicDiseases: null,
          })
        ),
      },
    });
  }, [isChronic]);

  const formatSumInsuredData = (data) => {
    return data.map((item) => {
      // const num = Number(item);  //! uncomment sum insured api when needed again
      const num = Number(item?.value);
      let label = "";

      if (num >= 10000000) {
        label = `${num / 10000000}Cr`;
      } else if (num >= 100000) {
        label = `${num / 100000}L`;
      } else {
        label = num.toString();
      }

      return { label, value: num };
    });
  };

  const getSumInsuredListViaAgentCode = () => {
    // console.log(
    //   "Data of agent ",
    //   AgentCodeDataVar()?.agentCode,
    //   AgentCodeDataVar()?.partnerId
    // );
    return AgentCodeDataVar()?.partnerId == 18
      ? sumInsured
      : AgentCodeDataVar()?.agentCode?.startsWith("POS")
      ? posPartnerSumInsured
      : nonAgencySumInsured || 0;
  };

  const fetchSumInsured = async () => {
    setIsOverlayLoading(true);

    try {
      // const data = await getQuoteSumInsured();  //! uncomment sum insured api when needed again
      // const formattedData = formatSumInsuredData(data); //! uncomment sum insured api when needed again
      const data = getSumInsuredListViaAgentCode();
      // console.log("Sum insured data fetched: ", data);
      const formattedData = formatSumInsuredData(data);
      setSumInsuredArray(formattedData);
    } catch (err) {
      console.error("getQuoteSumInsured(): API call failed:", err);
    } finally {
      setIsOverlayLoading(false);
    }
  };

  useEffect(() => {
    fetchSumInsured();
  }, []);

  return (
    // <KeyboardAvoidingView
    //   style={{ flex: 1 }}
    //   behavior={Platform.OS === "ios" ? "padding" : "height"}
    // >
    <View style={{ backgroundColor: "#fff", flex: 1 }}>
      <SafeAreaView style={styles.safeAreaView}>
        <Header title={"New Quote"} onPress={handleNavigation} />
        <StatusBar style="dark" />
        <OverlayLoadingComponent
          isVisible={isOverlayLoading}
          errorMessage={"Loading..."}
        />
        <ScrollView showsVerticalScrollIndicator={false}>
          <View style={{ gap: 18 }}>
            <SelectPolicyType
              select={formData?.quoteData?.memberPolicyType}
              setSelect={handlePolicyTypeChange}
            />
            <PersonalDetails
              personalDetailsData={formData?.quoteData}
              setPersonalDetailsData={handlePersonalDetailsChange}
              pincodeData={pincodeData}
              validationErrors={validationErrors}
            />
            {formData?.quoteData?.proposerGender && (
              <MemberDetails
                policyType={formData?.quoteData?.memberPolicyType}
                initialInsuredMembers={formData?.quoteData?.insuredMembers}
                onChangeMemberDetails={handleMemberDetailsChange}
                title={"Member Details"}
                pincodeData={pincodeData}
                sumInsured={formData?.sumInsured}
                members={members}
                setMembers={setMembers}
                proposerGender={formData?.quoteData?.proposerGender}
                setLatestToast={setLatestToast}
                isChronic={isChronic}
                insuredMemberDetails={formData?.quoteData?.insuredMemberDetails}
                selectedPolicyType={formData?.quoteData?.memberPolicyType}
              />
            )}
            {sumInsuredArray.length > 0 && (
              <SumInsuredSlider
                sumInsured={formData?.sumInsured}
                setSumInsured={handleSumInsuredChange}
                sumInsuredArray={sumInsuredArray}
              />
            )}
            {/* <SelectChronicCondition
              setOpenChronicCondition={setOpenChronicCondition}
              openChronicConditon={openChronicConditon}
              selectedConditions={
                formData?.quoteData?.insuredMemberDetails?.find(
                  (member) => member.relation === "Self"
                )?.chronicDiseases || []
              }
              // disabled={!canUpdateChronicConditions}
              disabled={true}
            />
            <ChronicConditonModal
              openModal={openChronicConditon}
              setOpenModal={setOpenChronicCondition}
              updateSelectedConditions={handleChronicConditionChange}
              selectedConditions={updatedChronicDisease}
              isGoBackButton={true}
              disabled={!canUpdateChronicConditions}
            /> */}
            <View>
              <GenericCheckBox
                checked={isChronic}
                setChecked={setIsChronic}
                RenderInsideComponent={CheckBoxContent}
                item={"Select if chronic conditions?"}
                type={"type5"}
                borderColor={"#2E2E2E"}
              />
            </View>

            {!AgentPortabilityAndCategoryDetails()?.isPortabilityRestricted && (
              <View>
                <GenericCheckBox
                  checked={isProductPorting}
                  setChecked={setIsProductPorting}
                  RenderInsideComponent={CheckBoxContent}
                  item={productPorting}
                  type={"type5"}
                  borderColor={"#2E2E2E"}
                />
              </View>
            )}
          </View>
        </ScrollView>
        <View style={{ paddingTop: 33 }}>
          <GenericButton
            title={"Continue"}
            onPress={() => {
              Keyboard.dismiss();
              const hasErrors = validateForm();
              if (Object.keys(hasErrors).length > 0) {
                const formattedErrors = Object.values(hasErrors);

                Toast.show({
                  type: "error",
                  position: "bottom",
                  text1: formattedErrors[0],
                  visibilityTime: 3000,
                  bottomOffset: 110,
                  swipeable: false,
                });
                return;
              } else if (
                Array.isArray(latestToast) &&
                latestToast?.some((toast) => toast.type === "error")
              ) {
                const errorMembers = latestToast
                  .filter((toast) => toast.type === "error")
                  .map((toast) => toast.member)
                  .join(", ");

                Toast.show({
                  type: "error",
                  position: "bottom",
                  text1: `Enter valid age for : ${errorMembers}`,
                  visibilityTime: 3000,
                  bottomOffset: 110,
                  swipeable: false,
                });

                return;
              } else {
                // console.log("My form Data", JSON.stringify(formData));
                navigation.navigate("QuoteProducts", {
                  handlePolicyTypeChange,
                  handleMemberDetailsChange,
                  handleSumInsuredChange,
                  setIsChronic,
                  setIsProductPorting,
                  pincodeData,
                  sumInsured: formData?.sumInsured.toString(),
                  members,
                  setMembers,
                });
              }
            }}
          />
        </View>
      </SafeAreaView>
    </View>
    // </KeyboardAvoidingView>
  );
};

export default GetQuotes;
