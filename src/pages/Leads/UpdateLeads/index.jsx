import React, { useState, useRef, useEffect } from "react";
import {
  View,
  Text,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Animated,
  Vibration,
  StatusBar,
} from "react-native";

//Syles
import { styles } from "./style";

import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { moderateScale, verticalScale } from "../../../res/scaling-utils";

// Data
import formJsonData from "./data/newLeads.json";
import FormProgressHeader from "../../../components/LeadsForm/FormProgressHeader";
import GenericButton from "../../../components/ButtonsUIs/GenericButton";
import GenericInput from "../../../components/TextInputUIs/GenericInput";
import Toast from "react-native-toast-message";
import Header from "../../../components/Header/Header";
import DateInput from "../../../components/TextInputUIs/DateInput";
import DropdownComponent from "../../../components/TextInputUIs/Dropdown";
import { spacingVerticalScale } from "../../../res/ScaledSheet";
import {
  getPincodeAndSIDetails,
  getPincodeDetails,
} from "../../../utils/apis/global/globalAPI";
import {
  addNotes,
  createLeads,
  fetchactivitytype,
  getLeadByLeadNumber,
  getNoteListByLeadNumber,
  getProductList,
  getProposerOccupation,
} from "./apis";
import { differenceInYears, parse } from "date-fns";
import { AgentCodeState } from "../../../../apollo/GlobalState";
import Loader from "../../../components/Loader";
import Notes from "./Notes";

const RenderInput = ({
  item,
  onChange,
  shakeAnimation,
  hasError,
  scrollOffset,
  proposerOccupationData,
  productDetails,
  sumInsuredArray,
  policyTypeOptions,
  sourcePage,
  leadNumber,
  leadInProgress,
  formIndex,
  activityType,
  setFieldVisibility,
}) => {
  const { type, label, value, name, options, message, disabled } = item;

  if (
    !item.visible ||
    ![
      "text",
      "select",
      "date",
      "time",
      "email",
      "phonenumber",
      "number",
    ].includes(type)
  )
    return null;

  const handleProductName = () => {
    return productDetails.map((product) => ({
      name: product.productName,
      value: product.productName,
    }));
  };

  const handleChange = (text) => {
    if (name === "occupation") {
      // Find the item where the value matches
      const matchedOccupation = proposerOccupationData.find(
        (item) => item.value === text
      );

      if (matchedOccupation) {
        onChange(name, JSON.stringify(matchedOccupation.setValue)); // Return full occupation object
      }
    } else if (name === "isWhatsapp") {
      if (text == "Y") {
        onChange(name, true);
      } else onChange(name, false);
    } else if (name === "maritalStatus") {
      onChange(name, text);
      if (text === "Married" || text === "Divorced") {
        setFieldVisibility("numberOfKids", true);
      } else {
        setFieldVisibility("numberOfKids", false);
        onChange("numberOfKids", "");
      }
    } else {
      let filteredText = text;

      if (["phoneNumber", "pincode", "numberOfKids"].includes(name)) {
        filteredText = text.replace(/[^0-9]/g, "").slice(0, 10);
      } else if (["firstName", "lastName", "middleName"].includes(name)) {
        filteredText = text.replace(/[^a-zA-Z ]/g, "");
      }

      onChange(name, filteredText);
    }
  };

  const getOptions = () => {
    switch (name) {
      case "occupation":
        return proposerOccupationData || [];
      case "interestedProductName":
        return handleProductName() || [];
      case "sumInsured":
        return sumInsuredArray || [];
      case "activitytype":
        return activityType || [];
      case "policyType":
        return policyTypeOptions;
      default:
        return options || [];
    }
  };

  const shouldEnable = () => {
    if (sourcePage === "MyLeads-Notes") {
      // if (formIndex === 1) return true; // Enable components
      // if (formIndex === 0) return false; // Disable components
      if (formIndex === 0) return true; // Disable components
    }
    return null; // No specific override
  };

  const isEditable = () => {
    const enableOverride = shouldEnable();
    if (enableOverride !== null) return enableOverride;

    // Default conditions
    return (
      !leadInProgress &&
      (name === "pincode" ||
        (item?.required && leadNumber != null && sourcePage === "MyLeads-Update"
          ? false
          : !disabled))
    );
  };

  const isDisabled = () => {
    const enableOverride = shouldEnable();
    if (enableOverride !== null) return !enableOverride;

    // Preserve default conditions for `leadPriority`
    if (name === "leadPriority") {
      return false;
    }

    // Default condition for other cases
    return leadInProgress;
  };

  const renderInputComponent = () => {
    switch (type) {
      case "text":
      case "email":
      case "phonenumber":
      case "number":
        return (
          <GenericInput
            placeholder={label}
            value={value}
            onChangeText={handleChange}
            multiline={name === "note" ? true : false}
            isEditable={isEditable()}
            required={item?.required}
            maxLength={item?.maxlength || 150}
          />
        );
      case "date":
        return (
          <DateInput
            placeholder={label}
            value={value}
            onChangeText={handleChange}
            selectedDate={value}
            isDisabled={isDisabled()}
            isYatra={true}
            required={item?.required}
          />
        );
      case "time":
        return (
          <DateInput
            placeholder={label}
            value={value}
            onChangeText={handleChange}
            selectedDate={value}
            isDisabled={isDisabled()}
            mode="time"
            required={item?.required}
          />
        );
      case "select":
        return (
          <DropdownComponent
            label={label}
            onValueChange={handleChange}
            options={getOptions()}
            selectedValue={name == "isWhatsapp" ? (value ? "N" : "Y") : value}
            scrollOffset={scrollOffset}
            isDisabled={isDisabled()}
            required={item?.required}
          />
        );
      default:
        return null;
    }
  };

  return (
    <Animated.View style={{ transform: [{ translateX: shakeAnimation }] }}>
      {renderInputComponent()}
      {hasError && <Text style={styles.errorText}>{message}</Text>}
    </Animated.View>
  );
};

export default function UpdateLeads({ route }) {
  const navigation = useNavigation();
  const leadNumber = route?.params?.leadNumber || null;
  const sourcePage = route?.params?.sourcePage || null;

  const toShowSection =
    sourcePage === "MyLeads-Notes"
      ? ["Notes"]
      : [
          "Lead Details",
          "Address",
          "Product Details",
          ...(sourcePage === "MyLeads-Update" ? ["Update Lead Status"] : []),
        ];

  const [filteredSections, setFilteredSections] = useState([]);

  // const filteredSections = formJsonData?.formSections.filter((section) =>
  //   toShowSection.includes(section.sectionTitle)
  // );

  useEffect(() => {
    if (formJsonData?.formSections && toShowSection?.length) {
      const filtered = formJsonData.formSections.filter((section) =>
        toShowSection.includes(section.sectionTitle)
      );
      setFilteredSections(filtered);
    }
  }, [formJsonData]);

  const [formIndex, setFormIndex] = useState(0);
  const [formData, setFormData] = useState({});
  const [errors, setErrors] = useState({});
  const [proposalNum, setProposalNum] = useState(null);
  const [proposerOccupationData, setProposerOccupationData] = useState([]);
  const [productDetails, setProductDetails] = useState([]);
  const [sumInsuredArray, setSumInsuredArray] = useState([]);
  const [policyTypeOptions, setPolicyTypeOptions] = useState([
    {
      name: "FAMILY FLOATER",
      value: "Family Floater",
    },
    {
      name: "MULTI INDIVIDUAL",
      value: "Multi Individual",
    },
  ]);

  const [scrollOffset, setScrollOffset] = useState(0);
  const shakeAnimation = useRef(new Animated.Value(0)).current;
  const [isLoading, setIsLoading] = useState(false);
  const [loadMssg, setLoadMssg] = useState("Loading...");
  const [leadInProgress, setLeadInprogress] = useState(false);
  const [notesData, setNotesData] = useState([]);
  const [activityType, setActivityType] = useState([]);
  const scrollViewRef = useRef(null);
  const inputRefs = useRef({});

  useEffect(() => {
    const fetchLeadData = async () => {
      try {
        setIsLoading(true);
        console.log("Navigated from:", sourcePage);
        if (
          leadNumber != null &&
          (sourcePage === "MyLeads-Update" || sourcePage === "MyLeads-Notes")
        ) {
          console.log("Lead Number received on UpdateLeads:", leadNumber);
          const leadData = await getLeadByLeadNumber(leadNumber);
          console.log(`Retrieved lead data for ${leadNumber}`);

          Object.keys(leadData[0]).forEach((key) => {
            handleFormDataChange(key, leadData[0][key]);
            if (key === "leadStatus" && leadData[0][key] === "In progress") {
              setLeadInprogress(true);
            }
          });

          if (sourcePage === "MyLeads-Notes") {
            const notesData = await getNoteListByLeadNumber(leadNumber);
            setNotesData(notesData);
            const response = await fetchactivitytype({});
            const activityTypeResponse = response?.activityName?.map(
              (activity) => ({
                name: activity,
                value: activity,
              })
            );
            setActivityType(activityTypeResponse);
          }
        }
      } catch (error) {
        console.error("Error fetching lead data", error.message || error);
      } finally {
        setIsLoading(false);
      }
    };
    if (
      leadNumber != null &&
      (sourcePage === "MyLeads-Update" || sourcePage === "MyLeads-Notes")
    ) {
      fetchLeadData();
    }
  }, [leadNumber, sourcePage]);

  const getData = async () => {
    setIsLoading(true);

    try {
      const proposerOccupationResponse = await getProposerOccupation().catch(
        (error) => {
          console.error("Error fetching proposer occupation:", error);
          return [];
        }
      );
      const occupationArray = proposerOccupationResponse.map((occupation) => ({
        name: occupation.name,
        value: occupation.value,
        setValue: occupation,
      }));

      setProposerOccupationData(occupationArray);
    } catch (error) {
      console.error("Unexpected error in proposer occupation:", error);
    }

    try {
      const productDetailsPayload = { agentCode: AgentCodeState() };
      const productDetailsResponse = await getProductList(
        productDetailsPayload
      );
      setProductDetails(productDetailsResponse);
    } catch (error) {
      console.error("Error fetching product details:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const initializeFormData = () => {
      const data = formJsonData.formSections.reduce((acc, section) => {
        section.formControls.forEach((control) => {
          if (
            [
              "text",
              "select",
              "date",
              "time",
              "email",
              "phonenumber",
              "number",
            ].includes(control.type)
          ) {
            acc[control.name] = control.value || "";
          }
        });
        return acc;
      }, {});
      setFormData(data);
    };

    initializeFormData();
    getData();
  }, [formJsonData]);

  const handleScroll = (event) => {
    const offset = event.nativeEvent.contentOffset.y;
    setScrollOffset(offset);
  };

  const handleFormDataChange = (key, value) => {
    setFormData((prevData) => ({
      ...prevData,
      [key]: value,
    }));

    if (errors[key]) {
      setErrors((prevErrors) => ({ ...prevErrors, [key]: false }));
    }
  };

  const batchUpdateFormData = (fields) => {
    setFormData((prevData) => ({
      ...prevData,
      ...fields,
    }));

    const clearedErrors = {};
    Object.keys(fields).forEach((key) => {
      if (errors[key]) clearedErrors[key] = false;
    });

    if (Object.keys(clearedErrors).length > 0) {
      setErrors((prevErrors) => ({ ...prevErrors, ...clearedErrors }));
    }
  };

  const setFieldVisibility = (fieldName, isVisible) => {
    setFilteredSections((prevSections) => {
      const updated = updateFieldVisibility(prevSections, fieldName, isVisible);
      // console.log("Updated Sections:", updated);
      return updated;
    });
  };

  const updateFieldVisibility = (sections, fieldName, isVisible) => {
    return sections.map((section) => ({
      ...section,
      formControls:
        section.formControls?.map((control) =>
          control.name === fieldName
            ? { ...control, visible: isVisible }
            : control
        ) || [],
    }));
  };

  const handleBackNavigation = () => {
    if (formIndex == 0) {
      const resetData = formJsonData.formSections.reduce((acc, section) => {
        section.formControls.forEach((control) => {
          if (
            [
              "text",
              "select",
              "date",
              "time",
              "email",
              "phonenumber",
              "number",
            ].includes(control.type)
          ) {
            acc[control.name] = control.value || "";
          }
        });
        return acc;
      }, {});
      setFormData(resetData);
      setFormIndex(0);
      setLeadInprogress(false);
      setNotesData([]);
      navigation.goBack();
    } else if (formIndex >= 1) {
      setFormIndex((prev) => prev - 1);
    }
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

  const handleSubmit = async () => {
    let errorKeys = [];
    const newErrors = filteredSections[formIndex].formControls.reduce(
      (acc, item) => {
        const { name, type, validators, visible } = item;

        if (
          ![
            "text",
            "select",
            "date",
            "time",
            "email",
            "phonenumber",
            "number",
          ].includes(type) ||
          !visible
        )
          return acc;

        const requiredValidator = validators?.find((v) => v.required);
        if (requiredValidator && !formData[name]) {
          acc[name] = {
            message: requiredValidator.message,
          };
          errorKeys.push(name);
        }

        if (name === "pincode") {
          if (!formData[name] || formData?.zone === undefined) {
            acc[name] = {
              message: "Invalid Pincode !",
            };
            errorKeys.push(name);
          }
        }

        const patternValidator = validators?.find((v) => v.pattern);
        if (
          patternValidator &&
          formData[name] &&
          !new RegExp(patternValidator.pattern).test(formData[name])
        ) {
          acc[name] = {
            message: patternValidator.message || "Invalid format.",
          };
          errorKeys.push(name);
        }
        return acc;
      },
      {}
    );

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);

      // ✅ Scroll to the first unresolved error
      const firstUnresolvedError = errorKeys.find(
        (key) => inputRefs.current[key]
      );
      if (firstUnresolvedError) {
        setTimeout(() => {
          inputRefs.current[firstUnresolvedError].measureLayout(
            scrollViewRef.current.getInnerViewNode(),
            (x, y) => {
              scrollViewRef.current.scrollTo({ y: y - 50, animated: true });
            },
            () => console.log("Error: measureLayout failed")
          );
        }, 200);
      }

      triggerShakeAnimation();
      return;
    }

    if (formIndex < filteredSections.length - 1) {
      // console.log("Continue presess !!");
      setFormIndex((prev) => prev + 1);
    } else {
      // console.log("Save Pressed !! \nForm submitted successfully", formData);

      // setLoadMssg("Fetching Proposal Number....");
      // const response = await fetchProposalNum();
      // setProposalNum(response);

      if (leadNumber != null && sourcePage === "MyLeads-Notes") {
        const addNotePayload = {
          activityenddate: formData?.activityenddate,
          activityName: formData?.activityName,
          activitystartdate: formData?.activitystartdate,
          activitytype: formData?.activitytype,
          agentcode: AgentCodeState(),
          createdat: "2025-01-27T11:20:24.381Z",
          isupdate: 0,
          leadnumber: leadNumber,
          mobilenumber: formData?.phoneNumber,
          name: formData?.note,
          note: formData?.note,
        };

        const isNoteAdded = await addNotes(addNotePayload);
        console.log("Note added successfully:", isNoteAdded);

        isNoteAdded
          ? Toast.show({
              type: "success",
              position: "bottom",
              text1: `Note added Successfull!!`,
              visibilityTime: 3000,
              bottomOffset: 100,
            })
          : Toast.show({
              type: "error",
              position: "bottom",
              text1: `Failed to add Note!!`,
              visibilityTime: 3000,
              bottomOffset: 100,
            });

        // console.log("FInaly actiyty name ", formData);
        navigation.goBack();
        setFormData(resetData);
        setLeadInprogress(false);
        setNotesData([]);
        setFormIndex(0);
        return;
      }

      const payload = generatePayload(formData);
      // console.log("Calling Create Leads API with this formData", payload);
      const isLeadUpdated = await handleCreateLead(payload);

      isLeadUpdated
        ? Toast.show({
            type: "success",
            position: "bottom",
            text1: `Successfully ${
              sourcePage === "MyLeads-Update" ? "Update" : "Create"
            } Lead !!`,
            visibilityTime: 3000,
            bottomOffset: 100,
          })
        : Toast.show({
            type: "error",
            position: "bottom",
            text1: `Failed to ${
              sourcePage === "MyLeads-Update" ? "Update" : "Create"
            } Lead !!`,
            visibilityTime: 3000,
            bottomOffset: 100,
          });

      const resetData = formJsonData.formSections.reduce((acc, section) => {
        section.formControls.forEach((control) => {
          if (
            [
              "text",
              "select",
              "date",
              "time",
              "email",
              "phonenumber",
              "number",
            ].includes(control.type)
          ) {
            acc[control.name] = control.value || "";
          }
        });
        return acc;
      }, {});

      if (leadNumber != null && sourcePage === "MyLeads-Update") {
        if (isLeadUpdated === true) {
          setFormData(resetData);
          setFormIndex(0);
          setLeadInprogress(false);
          navigation.goBack();
        }
      } else {
        if (isLeadUpdated === true) {
          setFormData(resetData);
          setFormIndex(0);
          setLeadInprogress(false);
          navigation.navigate("BottomTabs", { screen: "MyLead" });
        }
      }
    }
  };

  // useEffect(() => {
  //   console.log("FormIndex", formIndex);
  // }, [formIndex]);

  const defaultPayload = {
    campaignname: "Self",
    campaignnumber: "",
    duePremiun: null,
    familyConstruct: "",
    isUpdate: leadNumber != null && sourcePage === "MyLeads-Update" ? 1 : 0,
    leadSubStatus: "",
    leadType: "",
    leadVintage: "",
    leadnumber:
      leadNumber != null && sourcePage === "MyLeads-Update" ? leadNumber : "",
    planType: "",
    policyEndDate: "",
    policyNumber: null,
    premium: null,
    // proposalNumber: proposalNum,
    source: "",
    subSource: "",
  };

  const generatePayload = (formData) => {
    const payload = {
      ...defaultPayload,
      AgentCode: AgentCodeState(),
      phoneNumber: formData?.phoneNumber,
      middleName: formData?.middleName,
      address1: formData?.address1,
      address2: formData?.address2,
      address3: formData?.address3,
      age: formData?.age,
      city: formData?.city,
      dob: formData?.dob,
      education: formData?.education,
      email: formData?.email,
      firstName: formData?.firstName,
      gender: formData?.gender,
      interestedProductName: formData?.interestedProductName,
      isWhatsapp: formData?.isWhatsapp
        ? JSON.parse(formData.isWhatsapp)
        : false,
      lastName: formData?.lastName,
      leadAssignee: formData?.leadAssignee,
      leadPriority: formData?.leadPriority,
      leadStatus: formData?.leadStatus,
      maritalStatus: formData?.maritalStatus,
      mobilenumber: formData?.phoneNumber,
      numberOfKids: formData?.numberOfKids,
      occupation: formData?.occupation,
      pincode: formData?.pincode,
      policyType: formData?.policyType,
      salutation: formData?.salutation,
      state: formData?.state,
      sumInsured: formData?.sumInsured?.toString(),
      zone: formData?.zone,
      zoneCode: formData?.zoneCode,
    };

    return payload;
  };

  const handleCreateLead = async (payload) => {
    try {
      setIsLoading(true);
      // console.log("Calling createLeads API...");
      // leadNumber != null &&
      //   sourcePage === "MyLeads-Update" &&
      //   console.log("Updated payload", payload);
      setLoadMssg(
        leadNumber != null && sourcePage === "MyLeads-Update"
          ? "Updating Leads..."
          : "Creating Leads..."
      );
      await createLeads(payload);
      return true;
      // console.log("Create lead process complete.");
    } catch (error) {
      console.error("Error while calling createLeads:", error.message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const handlePolicyType = () => {
      if (formData?.interestedProductName === "Activ Fit Preferred") {
        setPolicyTypeOptions([
          {
            name: "FAMILY FLOATER",
            value: "Family Floater",
          },
        ]);
        handleFormDataChange("policyType", "Family Floater");
      } else if (formData?.interestedProductName === "Global Health Secure") {
        setPolicyTypeOptions([
          {
            name: "MULTI INDIVIDUAL",
            value: "Multi Individual",
          },
        ]);
        handleFormDataChange("policyType", "Multi Individual");
      } else if (formData?.interestedProductName === "Activ Secure") {
        setPolicyTypeOptions([
          {
            name: "MULTI INDIVIDUAL",
            value: "Multi Individual",
          },
        ]);
        handleFormDataChange("policyType", "Multi Individual");
      } else {
        setPolicyTypeOptions([
          {
            name: "FAMILY FLOATER",
            value: "Family Floater",
          },
          {
            name: "MULTI INDIVIDUAL",
            value: "Multi Individual",
          },
        ]);
      }
    };
    const handleSumInsured = async () => {
      // console.log(
      //   "Updating suminsured",
      //   formData.interestedProductName,
      //   formData.sumInsured
      // );
      !(leadNumber != null && sourcePage === "MyLeads-Update") &&
        handleFormDataChange("sumInsured", "");
      const selectedProductName = formData.interestedProductName;

      const selectedProduct = productDetails.find(
        (product) => product.productName === selectedProductName
      );

      const payload = {
        pincode: formData?.pincode,
        agentcode: AgentCodeState(),
        productId: selectedProduct?.productId,
        partnerId: selectedProduct?.partnerId.toString(),
      };
      const response = await getPincodeAndSIDetails(payload);
      setSumInsuredArray(response?.sumInsuredList);
    };
    if (formData?.interestedProductName && formData?.pincode) {
      handleSumInsured();
    }
    handlePolicyType();
  }, [formData?.interestedProductName, productDetails]);

  useEffect(() => {
    const handlePinCode = async () => {
      try {
        setIsLoading(true);
        const pinCodeResponse = await getPincodeDetails(formData?.pincode);
        batchUpdateFormData({
          city: pinCodeResponse?.city,
          state: pinCodeResponse?.state,
          zone: pinCodeResponse?.zone,
          zoneCode: pinCodeResponse?.zoneValue,
        });
        setErrors((prev) => ({ ...prev, pincode: false }));
      } catch (error) {
        setErrors((prev) => ({
          ...prev,
          pincode: error ? error : "Invalid Pincode!",
        }));
        handleFormDataChange("zone", undefined);
      } finally {
        setIsLoading(false);
      }
    };

    if (formData?.pincode?.length === 6) {
      handlePinCode();
    } else if (formData?.pincode?.length === 5) {
      batchUpdateFormData({
        city: "",
        state: "",
        zone: "",
        zoneCode: "",
      });
    }
  }, [formData?.pincode]);

  useEffect(() => {
    const calculateAge = (dob) => {
      const birthDate = parse(dob, "yyyy-MM-dd", new Date());
      const age = differenceInYears(new Date(), birthDate);
      handleFormDataChange("age", `${age}`);
    };
    if (formData.dob != undefined && formData.dob != "") {
      calculateAge(formData?.dob);
    }
  }, [formData.dob]);

  return (
    <View style={{ backgroundColor: "#ffffff", flex: 1 }}>
      <SafeAreaView style={styles.safeAreaView}>
        <StatusBar barStyle={"dark-content"} />
        <Header
          title={
            sourcePage === "MyLeads-Update"
              ? "Update Lead"
              : sourcePage === "MyLeads-Notes"
              ? "Add Notes"
              : "Create Lead"
          }
          onPress={handleBackNavigation}
        />
        <View style={{ gap: moderateScale(16), flex: 1 }}>
          <FormProgressHeader
            currentBarHeader={filteredSections[formIndex]?.sectionTitle}
            currentBar={formIndex}
            totalBars={filteredSections?.length}
          />
          {isLoading ? (
            <Loader loading={true} text={loadMssg} />
          ) : (
            <>
              <ScrollView
                showsVerticalScrollIndicator={false}
                onScroll={handleScroll}
                ref={scrollViewRef}
                scrollEventThrottle={16}
              >
                <View
                  style={{
                    gap: verticalScale(16),
                    marginBottom: verticalScale(16),
                    paddingVertical: verticalScale(5),
                  }}
                >
                  {filteredSections[formIndex]?.formControls?.map(
                    (item, index) => {
                      const isVisible = item?.visible;
                      const value = formData[item.name];
                      const isRequired = item.validators?.some(
                        (validator) => validator?.required
                      );
                      const errorMessage =
                        errors[item.name]?.message ||
                        item.validators?.find((v) => v.required)?.message;
                      const hasError = errors[item.name];
                      const shakeAnim = hasError
                        ? shakeAnimation
                        : new Animated.Value(0);

                      return (
                        isVisible && (
                          <View
                            key={index}
                            ref={(ref) => (inputRefs.current[item.name] = ref)}
                          >
                            <RenderInput
                              item={{
                                ...item,
                                value,
                                required: isRequired,
                                message: errorMessage,
                              }}
                              onChange={handleFormDataChange}
                              shakeAnimation={shakeAnim}
                              hasError={hasError}
                              scrollOffset={scrollOffset}
                              proposerOccupationData={proposerOccupationData}
                              productDetails={productDetails}
                              sumInsuredArray={sumInsuredArray}
                              policyTypeOptions={policyTypeOptions}
                              sourcePage={sourcePage}
                              leadNumber={leadNumber}
                              leadInProgress={leadInProgress}
                              formIndex={formIndex}
                              activityType={activityType}
                              setFieldVisibility={setFieldVisibility}
                            />
                          </View>
                        )
                      );
                    }
                  )}
                </View>
                {sourcePage === "MyLeads-Notes" && notesData?.length > 0 && (
                  <View
                    style={{
                      marginBottom: verticalScale(36),
                    }}
                  >
                    <Notes notes={notesData} />
                  </View>
                )}
              </ScrollView>
            </>
          )}
        </View>
        <View
          style={{
            marginBottom: spacingVerticalScale.space_10,
            justifyContent: "flex-end",
          }}
        >
          <GenericButton
            title={
              formIndex < filteredSections.length - 1
                ? "Continue"
                : sourcePage === "MyLeads-Notes"
                ? "Add Notes"
                : "Save"
            }
            onPress={handleSubmit}
          />
        </View>
      </SafeAreaView>
    </View>
  );
}
