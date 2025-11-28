import { useIsFocused, useNavigation } from "@react-navigation/native";
import React, { useEffect, useRef, useState } from "react";
import {
  Alert,
  Animated,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StatusBar,
  Vibration,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Toast from "react-native-toast-message";
import { AgentCodeState } from "../../../../apollo/GlobalState";
import GenericButton from "../../../components/ButtonsUIs/GenericButton";
import Header from "../../../components/Header/Header";
import FormProgressHeader from "../../../components/LeadsForm/FormProgressHeader";
import SuccessModal from "../../../components/Modal/SuccessModal";
import OverlayLoadingComponent from "../../../components/OverlayLoadingComponent";
import { spacingVerticalScale } from "../../../res/ScaledSheet";
import { moderateScale, verticalScale } from "../../../res/scaling-utils";
import {
  fetchPolicyMembers,
  fetchPolicyNumbers,
} from "../../EndorshmentModule/EndorsementRequest/endorsementService";
import {
  fetchHospitalDetails,
  getCityName,
  getMemberCovers,
  getStateName,
  saveClaim,
} from "../apis";
import ClaimFormFieldRenderer from "./ClaimFormFieldRenderer";
import formConfig from "./formConfig.json";
import { styles } from "./style";

export default function RaiseClaim() {
  const navigation = useNavigation();
  const [formIndex, setFormIndex] = useState(0);
  const [formData, setFormData] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [scrollOffset, setScrollOffset] = useState(0);
  const [errors, setErrors] = useState({});
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [claimNumber, setClaimNumber] = useState(null);
  const shakeAnimation = useRef(new Animated.Value(0)).current;
  const isFocused = useIsFocused();

  // Dont show "Add More Bills" section for the below coverId's
  const coverIdSet = [
    "52214106",
    "42214106",
    "42214101",
    "52214101",
    "42254109",
    "42214111",
    "52214111",
    "62124104",
    "62124110",
    "62124111",
    "62124139",
    "62124101",
    "42284101",
    "42284106",
    "52234101",
    "52234104",
    "52234108",
    "42234101",
    "42234104",
    "42234108",
    "42204122",
    "42264122",
    "42194122",
    "42274101",
    "42274106",
    "42274111",
    "42274112",
    "42274122",
    "42264106",
    "42264111",
    "42264112",
    "42204101",
    "42204106",
    "42204111",
    "42204112",
    "42264101",
    "42254101",
    "42254106",
    "42124101",
    "42124104",
    "42124123",
    "42194101",
    "42194106",
    "42194111",
    "42194112",
  ];

  useEffect(() => {
    const initializeFormData = () => {
      const initializedData = {};

      formConfig.formSections.forEach((section) => {
        section.formControls.forEach((control) => {
          initializedData[control.name] = {
            value: control.value || "",
            visible: control.visible,
            disabled: control.disabled ?? false,
            options: control.options || [],
            initialOptions: control.options || [],
            validators: control.validators || [],
          };
        });
      });

      setFormData(initializedData);
    };

    initializeFormData();
  }, []);

  const handleBackNavigation = () => {
    if (formIndex == 0) {
      setFormIndex(0);
      navigation.goBack();
    } else if (formIndex >= 1) {
      setFormIndex((prev) => prev - 1);
    }
  };

  const handleScroll = (event) => {
    const offset = event.nativeEvent.contentOffset.y;
    setScrollOffset(offset);
  };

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
  const createPayload = (formData) => {
    const formattedData = Object.keys(formData).reduce((acc, key) => {
      acc[key] = formData[key].value; // Extract only the 'value' property
      return acc;
    }, {});

    // console.log("Formatted Form Data:", JSON.stringify(formattedData, null, 2));
    return formattedData;
  };

  const handleSubmit = async () => {
    const currentSection = formConfig.formSections[formIndex];
    const newErrors = {};

    currentSection.formControls.forEach((control) => {
      const field = formData[control.name];

      if (!field.visible || field.disabled) return;

      const requiredValidator = control.validators?.find((v) => v.required);
      if (requiredValidator) {
        const value = field.value;

        const isEmpty =
          value === undefined ||
          value === null ||
          (typeof value === "string" && value.trim() === "") ||
          (typeof value === "number" && isNaN(value));

        if (isEmpty) {
          newErrors[control.name] = requiredValidator.message;
        }
      }

      const patternValidator = control.validators?.find((v) => v.pattern);
      if (patternValidator && field.value) {
        const regex = new RegExp(patternValidator.pattern);
        if (!regex.test(field.value)) {
          newErrors[control.name] = patternValidator.message;
        }
      }
    });

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      triggerShakeAnimation();
      return;
    }

    if (formIndex < formConfig.formSections.length - 1) {
      setFormIndex((prev) => prev + 1);
    } else {
      // console.log(
      //   "Form data:",
      //   JSON.stringify(
      //     Object.fromEntries(
      //       Object.entries(formData).map(([fieldName, fieldData]) => [
      //         fieldName,
      //         // Destructure out options and keep the rest
      //         (({ options, initialOptions, ...rest }) => rest)(fieldData),
      //       ])
      //     )
      //   )
      // );
      const raiseClaimPayload = createPayload(formData);
      setIsLoading(true);
      try {
        const response = await saveClaim(raiseClaimPayload);
        setIsLoading(false);
        if (response?.claim_Number != null && response?.claim_Number != "") {
          setClaimNumber(response.claim_Number);
          setShowSuccessModal(true);
          // navigation.goBack();
        } else {
          Alert.alert(
            "Error",
            response?.message || "Something went wrong. Please try again."
          );
        }
      } catch (error) {
        console.error("Error saving claim:", error);
        Toast.show({
          type: "error",
          position: "bottom",
          text1: `Failed to raise claim !!`,
          visibilityTime: 3000,
          bottomOffset: 100,
          swipeable: false,
        });
      } finally {
        setIsLoading(false);
      }
      // !showSuccessModal && setFormIndex(0);
    }
  };

  const handleFieldChange = async (fieldName, value) => {
    const currentPolicyNumber = formData.policyNumber.value;

    setFormData((prev) => {
      const newFormData = {
        ...prev,
        [fieldName]: {
          ...prev[fieldName],
          value: value,
        },
      };

      // Reset dependent fields when policyNumber/memberName changes
      if (fieldName === "policyNumber" || fieldName === "memberName") {
        const policyNumberValue = newFormData.policyNumber.value;
        const memberNameValue = newFormData.memberName.value;
        const bothSelected = policyNumberValue && memberNameValue;

        newFormData.claimType = {
          ...newFormData.claimType,
          disabled: !bothSelected,
          ...(!bothSelected && { value: "" }), // Reset if dependencies change
        };

        newFormData.coverName = {
          ...newFormData.coverName,
          value: "",
          options: newFormData.coverName.initialOptions,
          disabled: true,
        };
        newFormData.billsArray = {
          ...newFormData.billsArray,
          value: [],
          visible: false,
        };
      }

      // Reset coverName when claimType changes
      if (fieldName === "claimType") {
        newFormData.coverName = {
          ...newFormData.coverName,
          value: "",
          options: newFormData.coverName.initialOptions,
          disabled: true,
        };
        newFormData.billsArray = {
          ...newFormData.billsArray,
          value: [],
          visible: false,
        };
      }

      // Enable coverName only if all dependencies are selected
      const allThreeSelected = !!(
        newFormData.policyNumber.value &&
        newFormData.memberName.value &&
        newFormData.claimType.value
      );
      newFormData.coverName.disabled = !allThreeSelected;
      newFormData.coverName.visible = allThreeSelected;
      return newFormData;
    });

    // Clear errors for the current field
    setErrors((prev) => ({
      ...prev,
      [fieldName]: null,
    }));

    // Fetch members when policyNumber changes
    if (fieldName === "policyNumber") {
      try {
        setIsLoading(true);
        const response = await fetchPolicyMembers(value);
        const members = response.map((item) => ({
          name: item.memberName,
          value: item.memberName,
          code: item.memberId,
        }));
        setFormData((prev) => ({
          ...prev,
          memberName: {
            ...prev.memberName,
            options: members,
            disabled: false,
            value: "",
          },
          memberId: "",
        }));
      } catch (error) {
        console.error("Failed to fetch members:", error);
      } finally {
        setIsLoading(false);
      }
    }

    if (fieldName === "memberName") {
      const currentMemberID = formData.memberName.options.find(
        (item) => item.value === value
      ).code;
      setFormData((prev) => ({
        ...prev,
        memberId: {
          ...prev.memberId,
          value: currentMemberID,
        },
      }));
    }

    if (fieldName === "claimType") {
      setIsLoading(true);

      try {
        let coverOptions = [];
        let admissionFieldsVisible = value !== "Reimbursement";

        if (value === "Reimbursement") {
          const currentMemberID =
            formData?.memberName?.options?.find(
              (option) => option.value === formData?.memberName?.value
            )?.code ?? "";

          const response = await getMemberCovers(
            currentMemberID,
            currentPolicyNumber
          );

          if (response?.length > 0) {
            coverOptions = response.map((item) => ({
              name: item?.cover_Name,
              value: item?.cover_Name,
              code: item?.cover_Code,
            }));
          } else {
            Toast.show({
              type: "error",
              position: "bottom",
              text1: "No member covers found for the selected member",
              visibilityTime: 3000,
              bottomOffset: 100,
              swipeable: false,
            });
          }
        } else {
          // Cashless
          coverOptions = [
            { name: "Hospitalisation", value: "Hospitalisation" },
            { name: "Day Care Treatments", value: "Day Care Treatments" },
          ];
        }

        setFormData((prev) => ({
          ...prev,
          coverName: {
            ...prev.coverName,
            value: "",
            options: coverOptions,
            disabled: !(
              prev.policyNumber.value &&
              prev.memberName.value &&
              prev.claimType.value
            ),
          },
          coverCode: { ...prev.coverCode, value: "" },
          admissionDate: {
            ...prev.admissionDate,
            value: "",
            visible: admissionFieldsVisible,
          },
          admissionTime: {
            ...prev.admissionTime,
            value: "",
            visible: admissionFieldsVisible,
          },
          dischargeDate: {
            ...prev.dischargeDate,
            value: "",
            visible: admissionFieldsVisible,
          },
          dischargeTime: {
            ...prev.dischargeTime,
            value: "",
            visible: admissionFieldsVisible,
          },
          state: { ...prev.state, value: "", visible: admissionFieldsVisible },
          city: { ...prev.city, value: "", visible: false, disabled: true },
          hospitalName: {
            ...prev.hospitalName,
            value: "",
            visible: false,
            disabled: true,
          },
          hospitalCode: "",
          hospitalAddress: {
            ...prev.hospitalAddress,
            value: "",
            visible: false,
          },
        }));
      } catch (error) {
        console.error("Failed to fetch member covers:", error);
      } finally {
        setIsLoading(false);
      }
    }

    if (fieldName === "state") {
      try {
        setIsLoading(true);
        const response = await getCityName(value);
        const cityList = response.map((item) => ({
          name: item.cityName,
          value: item.cityID,
        }));
        setFormData((prev) => ({
          ...prev,
          city: {
            ...prev.city,
            visible: true,
            options: cityList,
            disabled: false,
            value: "",
          },
          hospitalName: {
            ...prev.hospitalName,
            visible: false,
            disabled: false,
            value: "",
          },
          otherHospitalName: {
            ...prev.otherHospitalName,
            visible: false,
            disabled: false,
            value: "",
          },
          hospitalCode: "",
          hospitalAddress: {
            ...prev.hospitalAddress,
            value: "",
            visible: false,
          },
        }));
      } catch (error) {
        console.error("Failed to fetch cities:", error);
      } finally {
        setIsLoading(false);
      }
    }

    if (fieldName === "city") {
      const cityName = formData.city.options.find(
        (item) => item.value === value
      ).name;
      const stateName = formData.state.options.find(
        (item) => item.value === formData.state.value
      ).name;
      try {
        setIsLoading(true);
        const response = await fetchHospitalDetails(cityName, stateName);
        const hospitalOptions =
          response?.length > 0 || response != undefined
            ? [
                ...response.map((party) => {
                  const partyDetails = party.partydetails;
                  const partyName =
                    partyDetails.find((item) => item.name === "Party Name")
                      ?.value || "";
                  const addressLine1 =
                    partyDetails.find((item) => item.name === "Address Line 1")
                      ?.value || "";
                  const hospitalCode =
                    partyDetails.find((item) => item.name === "Party Code")
                      ?.value || "";

                  return {
                    name: partyName,
                    value: partyName,
                    address: addressLine1,
                    code: hospitalCode,
                  };
                }),
                { name: "Others", value: "others", address: "", code: "" },
              ]
            : [{ name: "Others", value: "others", address: "", code: "" }];

        setFormData((prev) => ({
          ...prev,
          hospitalName: {
            ...prev.hospitalName,
            visible: true,
            options: hospitalOptions,
            disabled: false,
            value: "",
          },
          otherHospitalName: {
            ...prev.otherHospitalName,
            visible: false,
            disabled: false,
            value: "",
          },
          hospitalCode: "",
          hospitalAddress: {
            ...prev.hospitalAddress,
            value: "",
            visible: false,
          },
        }));
      } catch (error) {
        console.error("Failed to fetch hospital details:", error);
      } finally {
        setIsLoading(false);
      }
    }

    if (fieldName === "hospitalName") {
      const hospitalDetails = formData.hospitalName.options.find(
        (item) => item.value === value
      );
      setFormData((prev) => ({
        ...prev,
        hospitalAddress: {
          ...prev.hospitalAddress,
          visible: true,
          value: hospitalDetails?.address || "",
        },
        otherHospitalName: {
          ...prev.otherHospitalName,
          visible: value === "others" ? true : false,
          disabled: false,
          value: "",
        },
        hospitalCode: {
          ...prev.hospitalCode,
          value: hospitalDetails?.code || "",
        },
      }));
    }
    if (fieldName === "otherHospitalName") {
      setFormData((prev) => ({
        ...prev,
        otherHospitalName: {
          ...prev.otherHospitalName,
          value: value,
        },
        hospitalCode: {
          ...prev.hospitalCode,
          value: "others",
        },
      }));
    }

    if (fieldName === "coverName") {
      const coverCodeId = formData?.coverName?.options?.find(
        (item) => item.value === value
      )?.code;
      if (
        coverIdSet.includes(coverCodeId) ||
        value === "Hospitalisation" ||
        value === "Day Care Treatments"
      ) {
        setFormData((prev) => ({
          ...prev,
          billsArray: {
            ...prev.billsArray,
            value: [],
            visible: false,
          },
          admissionDate: {
            ...prev.admissionDate,
            value: "",
            visible: true,
          },
          admissionTime: {
            ...prev.admissionTime,
            value: "",
            visible: true,
          },
          coverCode: {
            ...prev.coverCode,
            value: coverCodeId,
          },
          dischargeDate: {
            ...prev.dischargeDate,
            value: "",
            visible: true,
          },
          dischargeTime: {
            ...prev.dischargeTime,
            value: "",
            visible: true,
          },
          state: {
            ...prev.state,
            value: "",
            visible: true,
          },
          city: {
            ...prev.city,
            value: "",
            visible: false,
            disabled: true,
          },
          hospitalName: {
            ...prev.hospitalName,
            value: "",
            visible: false,
            disabled: true,
          },
          hospitalCode: "",
          hospitalAddress: {
            ...prev.hospitalAddress,
            value: "",
            visible: false,
          },
        }));
      } else {
        setFormData((prev) => ({
          ...prev,
          billsArray: {
            ...prev.billsArray,
            value: [],
            visible: true,
            validators: [
              {
                validatorName: "required",
                validate: (value) =>
                  value.length > 0 && value.every((bill) => bill.billNo),
                message: "At least one valid bill is required",
              },
            ],
          },
          admissionDate: {
            ...prev.admissionDate,
            value: "",
            visible: false,
          },
          admissionTime: {
            ...prev.admissionTime,
            value: "",
            visible: false,
          },
          dischargeDate: {
            ...prev.dischargeDate,
            value: "",
            visible: false,
          },
          dischargeTime: {
            ...prev.dischargeTime,
            value: "",
            visible: false,
          },
          state: {
            ...prev.state,
            value: "",
            visible: false,
          },
          city: {
            ...prev.city,
            value: "",
            visible: false,
            disabled: true,
          },
          coverCode: {
            ...prev.coverCode,
            value: coverCodeId,
          },
          hospitalName: {
            ...prev.hospitalName,
            value: "",
            visible: false,
            disabled: true,
          },
          hospitalCode: "",
          hospitalAddress: {
            ...prev.hospitalAddress,
            value: "",
            visible: false,
          },
        }));
      }
    }
  };

  useEffect(() => {
    const onComponentMount = async () => {
      setIsLoading(true);
      const policyNumberList = await fetchPolicyNumbers(AgentCodeState());
      const response = await getStateName();
      const stateList = response.map((item) => ({
        name: item.stateName,
        value: item.stateID,
      }));
      setFormData((prev) => ({
        ...prev,
        policyNumber: {
          ...prev.policyNumber,
          options: policyNumberList,
        },
        state: {
          ...prev.state,
          options: stateList,
        },
      }));
      setIsLoading(false);
    };
    isFocused && onComponentMount();
  }, []);

  const allDocumentsSuccess =
    formData?.documentsArray?.value?.every(
      (doc) => doc?.status === "success"
    ) ?? false;

  return (
    <>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <View style={{ backgroundColor: "#ffffff", flex: 1 }}>
          <SafeAreaView style={styles.safeAreaView}>
            <StatusBar barStyle={"dark-content"} />
            <Header title={"Raise New Claim"} onPress={handleBackNavigation} />
            <View style={{ gap: moderateScale(16), flex: 1 }}>
              <FormProgressHeader
                currentBarHeader={
                  formConfig.formSections[formIndex]?.sectionTitle
                }
                currentBar={formIndex}
                totalBars={formConfig.formSections?.length}
              />
              <ScrollView
                showsVerticalScrollIndicator={false}
                onScroll={handleScroll}
                scrollEventThrottle={16}
              >
                <View
                  style={{
                    gap: verticalScale(16),
                    marginBottom: verticalScale(36),
                    paddingVertical: verticalScale(5),
                    // borderWidth: 1,
                  }}
                >
                  {formConfig.formSections[formIndex]?.formControls.map(
                    (item) => {
                      const fieldConfig = item;
                      const fieldState = formData[fieldConfig.name];
                      const isRequired = item.validators?.some(
                        (validator) => validator?.required
                      );

                      return (
                        <ClaimFormFieldRenderer
                          key={fieldConfig.name}
                          fieldConfig={fieldConfig}
                          fieldState={fieldState}
                          errors={errors}
                          shakeAnimation={shakeAnimation}
                          onChange={handleFieldChange}
                          scrollOffset={scrollOffset}
                          formData={formData}
                          setFormData={setFormData}
                          setIsLoading={setIsLoading}
                          isRequired={isRequired}
                        />
                      );
                    }
                  )}
                </View>
              </ScrollView>
            </View>
            <View style={{ marginBottom: spacingVerticalScale.space_10 }}>
              <GenericButton
                title={
                  formIndex < formConfig.formSections.length - 1
                    ? "Continue"
                    : "Submit Request"
                }
                onPress={handleSubmit}
                disabled={
                  allDocumentsSuccess
                    ? false
                    : formIndex === 1 &&
                      formData?.claimType?.value === "Reimbursement"
                    ? true
                    : false
                }
                disabledBackgroundColor="#767D93"
              />
            </View>
            <OverlayLoadingComponent
              isVisible={isLoading}
              errorMessage={"Loading..."}
            />
          </SafeAreaView>
        </View>
        <SuccessModal
          openModal={showSuccessModal}
          setOpenModal={setShowSuccessModal}
          customStyle={{
            backgroundColor: "#1F874C",
            borderTopLeftRadius: moderateScale(40),
            borderTopRightRadius: moderateScale(40),
          }}
          isGoBackButton={true}
          navigateToBack={false}
          headerText1={"Congratulations !!"}
          headerText2={"Your claim is raised successfully"}
          buttonText={"Track Their claim status"}
          buttonAction={() => navigation.goBack()}
          infoHeaderText={"Claim Number"}
          infoSubHeaderText={
            claimNumber != null && claimNumber != ""
              ? claimNumber
              : "-- -- -- -- -- -- --"
          }
        />
      </KeyboardAvoidingView>
    </>
  );
}
