import React, { useEffect, useState } from "react";
import {
  View,
  TouchableOpacity,
  TextInput,
  Text,
  Animated,
  Platform,
  Alert,
} from "react-native";
import styles from "./style";
import { StatusBar, ScrollView } from "react-native";
import { moderateScale, verticalScale } from "../../../res/scaling-utils";
import fetchWithEncryption from "../../../services/fetchWithEncryption";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  fetchPolicyNumbers,
  fetchPolicyMembers,
  fetchPolicyDetails,
} from "./endorsementService";
import { assignedTeamOptions } from "./endorsementOptions";
import endorsementFields from "./endorsementFields";
import { endorsementTypeOptions } from "./endorsementOptions";
import GenericButton from "../../../components/ButtonsUIs/GenericButton";
import FormProgressHeader from "../../../components/LeadsForm/FormProgressHeader";
import { SafeAreaView } from "react-native-safe-area-context";
import GenericInput from "../../../components/TextInputUIs/GenericInput";
import Header from "../../../components/Header/Header";
import EndorshmentOTPModule from "../../../components/EndorshmentComponent/EndorsementOTP";
import { KeyboardAvoidingView } from "react-native";
import { useNavigation } from "@react-navigation/native";
import DropdownComponent from "../../../components/TextInputUIs/Dropdown";
import { apisUrls, method } from "../../../utils/constants";
import { AgentCodeState } from "../../../../apollo/GlobalState";
import Loader from "../../../components/Loader";
import CommonSuccessModal from "../../../components/Modal/CommonSuccessModal";

const EndorsementRequest = () => {
  const navigation = useNavigation();

  const [selectedPolicy, setSelectedPolicy] = useState(null);
  const [requestID, setRequestID] = useState();
  // const [isInitialRender, setIsInitialRender] = useState(true);
  const [isFormValid, setIsFormValid] = useState(false);
  const [otpData, setOtpData] = useState({});
  const [validatedOTP, setValidatedOTP] = useState(null);
  const [isOtpEnabled, setIsOtpEnabled] = useState(false);
  const [assignedTeam, setAssignedTeam] = useState(
    assignedTeamOptions[0].value
  );
  const [policyNumbers, setPolicyNumbers] = useState([]);
  const [openEndorsementPopup, setOpenEndorsementPopup] = useState(false);
  const [notesValue, setNotesValue] = useState();
  const [currentDetails, setCurrentDetails] = useState("");
  // const [currentDetailsPolicy, setCurrentDetailsPolicy] = useState("");
  const [currentDetailValue, setCurrentDetailValue] = useState("");
  const [policyMembers, setPolicyMembers] = useState([]);
  const [isFocused, setIsFocused] = useState(false);
  const [animatedPlaceholder] = useState(new Animated.Value(0));
  const [inputHeight, setInputHeight] = useState(0);
  const [validationErrors, setValidationErrors] = useState({});
  const [endorsementType, setEndorsementType] = useState(null);
  const [selectedMember, setSelectedMember] = useState(null);
  const [dynamicFields, setDynamicFields] = useState({});

  const [isOtpRefresed, setIsOtpRefresed] = useState(false);

  const toggleModal = () => setIsOtpRefresed((prev) => !prev);
  const [isNotesFocused, setIsNotesFocused] = useState(false);
  const [isCurrentPolicyFocused, setIsCurrentPolicyFocused] = useState(false);
  const [isOTPVerified, setOTPVerified] = useState(false);

  const [loadMssg, setLoadMssg] = useState("Loading...");
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [caseId, setCaseId] = useState(null);
  const [isSuccessOTPModalVisible, setSuccessOTPModalVisible] = useState(false);
  const [isPolicyNumberLoading, setPolicyNumberLoading] = useState(false);
  const [isPolicyMembersLoading, setPolicyMembersLoading] = useState(false);
  const [isPolicyDetailsLoading, setPolicyDetailsLoading] = useState(false);
  const [isSendOTPLoading, setSendOTPLoading] = useState(false);
  const [isSubmitRequestLoading, setSubmitRequestLoading] = useState(false);
  const [nomineeRelationshipOptions, setNomineeRelationshipOptions] =
    useState(null);

  const handleBackNavigation = () => {
    navigation.goBack();
  };

  const getFieldsForType = () => {
    return endorsementFields[endorsementType] || endorsementFields.default;
  };

  const handleFieldChange = (key, value) => {
    if (buttonPress) setButtonPress(false);

    const maxLengths = {
      aadhaarNumber: 12,
      pancardNumber: 10,
      primaryNumber: 10,
      alternateNumber: 10,
      primaryRegisteredNumber: 10,
      alternateNumberMember: 10,
      contactNumberInternation: 10,
      nomineeContact: 10,
    };

    if (maxLengths[key] && value.length > maxLengths[key]) return;

    setDynamicFields((prev) => ({ ...prev, [key]: value }));

    setValidationErrors((prev) => {
      const updatedErrors = { ...prev };
      if (
        (key === "aadhaarNumber" && validateAadhaar(value)) ||
        (key === "pancardNumber" && validatePAN(value)) ||
        ([
          "primaryNumber",
          "alternateNumber",
          "primaryRegisteredNumber",
          "alternateNumberMember",
          "contactNumberInternation",
          "nomineeContact",
        ].includes(key) &&
          validatePhoneNumber(value)) ||
        ([
          "emailId",
          "alternateEmailId",
          "emailIdMember",
          "alternateEmailIdMember",
        ].includes(key) &&
          validateEmail(value))
      ) {
        delete updatedErrors[key];
      }
      return updatedErrors;
    });
  };

  useEffect(() => {
    const loadPolicyNumbers = async () => {
      setPolicyNumberLoading(true);
      try {
        const policies = await fetchPolicyNumbers(AgentCodeState());
        setPolicyNumbers(policies);
        // console.log("Policy numbers:", policies);
      } catch (error) {
        console.error("Error fetching policies:", error);
      } finally {
        setPolicyNumberLoading(false);
      }
    };

    loadPolicyNumbers();
  }, []);

  useEffect(() => {
    if (selectedPolicy) {
      const loadPolicyMembers = async () => {
        setPolicyMembersLoading(true);
        // setLoadMssg("Loading Policy Members..");
        try {
          const members = await fetchPolicyMembers(selectedPolicy);
          setPolicyMembers(members);
          // console.log("policy members", members);
        } catch (error) {
          console.error("Error fetching policies:", error);
        } finally {
          setPolicyMembersLoading(false);
        }
      };
      loadPolicyMembers();
    }
  }, [selectedPolicy]);

  useEffect(() => {
    if (selectedPolicy && selectedMember) {
      const loadPolicyDetails = async () => {
        setPolicyDetailsLoading(true);
        // setLoadMssg("Loading Policy Details..");
        try {
          const details = await fetchPolicyDetails(
            selectedPolicy,
            selectedMember?.memberId
          );
          // console.log("current  poliocy details", details);
          setCurrentDetails(details);
        } catch (error) {
          console.error("Error fetching policies:", error);
        } finally {
          setPolicyDetailsLoading(false);
        }
      };

      loadPolicyDetails();
    }
  }, [selectedPolicy, selectedMember]);

  useEffect(() => {
    const phoneNumber =
      dynamicFields["primaryNumber"] ||
      dynamicFields["alternateNumber"] ||
      dynamicFields["contactNumber"] ||
      dynamicFields["primaryRegisteredNumber"] ||
      dynamicFields["alternateNumberMember"] ||
      dynamicFields["contactNumberInternation"] ||
      dynamicFields["nomineeContact"];
    const email =
      dynamicFields["emailId"] ||
      dynamicFields["alternateEmailId"] ||
      dynamicFields["emailIdMember"] ||
      dynamicFields["alternateEmailIdMember"];

    const isPhoneNumberValid = validatePhoneNumber(phoneNumber);
    const isEmailValid = validateEmail(email);

    setIsOtpEnabled(isPhoneNumberValid || isEmailValid);
  }, [dynamicFields]);

  const placeholderStyle = {
    position: "absolute",
    left: 16,
    top: animatedPlaceholder.interpolate({
      inputRange: [0, 1],
      outputRange: [inputHeight / 2 - 8, -6],
    }),
    fontSize: animatedPlaceholder.interpolate({
      inputRange: [0, 1],
      outputRange: [14, 12],
    }),
    color: animatedPlaceholder.interpolate({
      inputRange: [0, 1],
      outputRange: ["#979CAE", "#2E2E2E"],
    }),
    fontWeight: animatedPlaceholder.interpolate({
      inputRange: [0, 1],
      outputRange: ["600", "400"],
    }),
  };

  useEffect(() => {
    if (isNotesFocused || notesValue) {
      Animated.timing(animatedPlaceholder, {
        toValue: 1,
        duration: 200,
        useNativeDriver: false,
      }).start();
    } else {
      Animated.timing(animatedPlaceholder, {
        toValue: 0,
        duration: 200,
        useNativeDriver: false,
      }).start();
    }
  }, [isNotesFocused, notesValue]);

  useEffect(() => {
    if (isCurrentPolicyFocused || currentDetailValue) {
      Animated.timing(animatedPlaceholder, {
        toValue: 1,
        duration: 200,
        useNativeDriver: false,
      }).start();
    } else {
      Animated.timing(animatedPlaceholder, {
        toValue: 0,
        duration: 200,
        useNativeDriver: false,
      }).start();
    }
  }, [isCurrentPolicyFocused, currentDetailValue]);

  const handleNotesChange = (text) => {
    if (buttonPress) setButtonPress(false);
    setNotesValue(text);
  };

  const validateAadhaar = (aadhaar) =>
    aadhaar && /^[2-9]{1}[0-9]{3}[0-9]{4}[0-9]{4}$/.test(aadhaar);

  const validatePAN = (pan) => pan && /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(pan);

  const validatePhoneNumber = (phone) => phone && /^[6-9]\d{9}$/.test(phone);

  const validateEmail = (email) =>
    email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const validateForm = () => {
    const errors = {};

    // Required fields validation
    if (!selectedPolicy) errors.selectedPolicy = "Policy Number is required.";
    if (!selectedMember) errors.selectedMember = "Policy Member is required.";
    if (!endorsementType)
      errors.endorsementType = "Endorsement Type is required.";

    // Dynamic fields validation
    const requiredFields = getFieldsForType();
    requiredFields.forEach(({ key, placeholder }) => {
      const value = dynamicFields[key];
      if (!value) {
        errors[key] = `${placeholder} is required.`;
      } else {
        // Specific validations
        if (key === "aadhaarNumber" && !validateAadhaar(value))
          errors[key] = "Invalid Aadhaar number.";
        if (key === "pancardNumber" && !validatePAN(value))
          errors[key] = "Invalid PAN card number.";
        if (
          [
            "primaryNumber",
            "alternateNumber",
            "primaryRegisteredNumber",
            "alternateNumberMember",
            "contactNumberInternation",
            "nomineeContact",
          ].includes(key) &&
          !validatePhoneNumber(value)
        )
          errors[key] = "Invalid phone number.";
        if (
          [
            "emailId",
            "alternateEmailId",
            "emailIdMember",
            "alternateEmailIdMember",
          ].includes(key) &&
          !validateEmail(value)
        )
          errors[key] = "Invalid email address.";
      }
    });

    setValidationErrors(errors);
    const isValid = Object.keys(errors).length === 0;

    if (
      endorsementType !== "Aadhaar Card Update" &&
      endorsementType !== "Pancard Update" &&
      !isOTPVerified &&
      endorsementType !== "Change of Nominee"
    ) {
      setIsFormValid(false);
      return false;
    }

    setIsFormValid(isValid);
    return isValid;
  };

  useEffect(() => {
    // if (isInitialRender) {
    //   setIsInitialRender(false);
    //   return;
    // }
    validateForm();
  }, [selectedPolicy, selectedMember, endorsementType, dynamicFields]);

  const getOTPResponse = async (bodyData) => {
    setSendOTPLoading(true);
    try {
      let response = await fetchWithEncryption(apisUrls.SEND_OTP_ENDORSEMENT, {
        method: method.POST,
        body: JSON.stringify(bodyData),
      });

      if (typeof response === "string") {
        response = JSON.parse(response);
      }

      if (response?.data?.requestId) {
        setRequestID(response.data.requestId);
        console.log("OTP request successful:", response);
        return response;
      } else {
        console.error(
          "Error fetching OTP response:",
          response?.message || "Unexpected response structure"
        );
        return null;
      }
    } catch (error) {
      console.error("API Error:", error.message);
      return null;
    } finally {
      setSendOTPLoading(false);
    }
  };

  const handleOTPClick = async () => {
    const phoneNumber =
      dynamicFields["primaryNumber"] ||
      dynamicFields["alternateNumber"] ||
      dynamicFields["contactNumber"] ||
      dynamicFields["primaryRegisteredNumber"] ||
      dynamicFields["alternateNumberMember"] ||
      dynamicFields["contactNumberInternation"];
    const email =
      dynamicFields["emailId"] ||
      dynamicFields["alternateEmailId"] ||
      dynamicFields["emailIdMember"] ||
      dynamicFields["alternateEmailIdMember"];

    if (!validatePhoneNumber(phoneNumber) && !validateEmail(email)) {
      console.error("Please provide a valid phone number or email.");
      return;
    }

    const bodyData = {
      agentCode: AgentCodeState(),
      EmailId: validateEmail(email) ? email : null,
      MobileNumber: validatePhoneNumber(phoneNumber) ? phoneNumber : null,
    };
    setOtpData();
    setIsOtpRefresed(false);
    const response = await getOTPResponse(bodyData);
    if (response) {
      setOtpData(bodyData);
      setOpenEndorsementPopup(true);
      setIsOtpRefresed(true);
    } else {
      setOpenEndorsementPopup(false);
      setOtpData();
      setIsOtpRefresed(false);
      console.error("Failed to send OTP. Please try again.");
    }
  };

  const endorsementTypeToIdMap = {
    "Aadhaar Card Update": 5,
    "Pancard Update": 4,
    "Change my Primary Registered Number": 15,
    "Change my Alternate number": 8,
    "Change in my Email ID": 10,
    "Change my Alternate Email ID": 6,
    "Change of Nominee": 2,
  };

  const [buttonPress, setButtonPress] = useState(false);

  const handleContinue = async () => {
    setButtonPress(true);
    if (Object.keys(validationErrors)?.length > 0) {
      console.log("====", validationErrors);
      return;
    }
    if (validateForm()) {
      // Map dynamicFields values into the predefined structure
      const endorsementDetails = {
        AadharCardNo: dynamicFields.aadhaarNumber || null,
        PanCardNo: dynamicFields.pancardNumber || null,
        PrimaryContactNumber: dynamicFields.primaryNumber || null,
        AlternateContactNumber: dynamicFields.alternateNumber || null,
        Email: dynamicFields.emailId || null,
        AlternateEmail: dynamicFields.alternateEmailId || null,
        NomineeName: dynamicFields.nomineeName || null,
        NomineeRelationship: dynamicFields.nomineeRelationship || null,
        NomineeContact: dynamicFields.nomineeContact || null,
        Address: dynamicFields.address || null,
        MemberPrimaryContactNumber:
          currentDetails?.data?.policyDetails?.primaryMobile,
        MemberAlternateContactNumber:
          dynamicFields.alternateNumberMember || null,
        InternationalContactNumber:
          dynamicFields.contactNumberInternation || null,
        MemberEmail: currentDetails?.data?.policyDetails?.memberEmailID,
        MemberAlternateEmail: dynamicFields.alternateEmailIdMember || null,
        Country: dynamicFields.country || null,
      };

      const endorsementId = endorsementTypeToIdMap[endorsementType] || "";

      const request = {
        AgentCode: AgentCodeState(),
        MemberName: selectedMember?.memberName,
        MobileNumber: currentDetails?.data?.policyDetails?.memberMobileNo,
        MemberRelation: selectedMember?.relationWithProposer,
        EndorsementRequest: {
          ActivityDescription: null,
          ActivitySubject: null,
          AssignedTeam: "Endorsement - Non financial",
          AssignedUser: null,
          AttachmentContent: null,
          AttachmentName: null,
          AttachmentType: null,
          CaseSubSubType: endorsementType || "",
          CtstID: `ABHI_Endorsement_Request${endorsementId}`,
          Source: "Seller_Portal",
          CaseSubType: "Endorsement",
          CaseTitle: null,
          CaseType: "Endorsement",
          Category: "Request",
          Comments: null,
          CreatedOn: null,
          Customer: selectedMember?.memberId || null,
          CustomerID: null,
          CustomerType: "Retail Customer",
          IsClosed: "Yes",
          ModifiedOn: null,
          NotesDescription: notesValue,
          NotesTitle: null,
          Origin: "USP-ABHICONNECT",
          Policy: selectedPolicy || "31-24-0006105-00",
          PolicyStatus: null,
          Priority: null,
          Product: currentDetails?.data?.policyDetails?.productName,
          Status: null,
          CreateAttachment: null,
          EndorsementDetails: endorsementDetails,
        },
      };

      console.log("Payload request", request);

      if (
        endorsementType === "Aadhaar Card Update" ||
        endorsementType === "Pancard Update"
      ) {
        try {
          navigation.navigate("EndorsementDocuments", {
            endorsementRequest: request,
            policyDetails: currentDetails,
          });
        } catch (error) {
          console.error("Error saving to AsyncStorage:", error);
          Alert.alert("Error", "Unable to save data. Please try again.");
        }
      } else {
        submitEndorsementRequest(request);
      }
    }
  };

  const submitEndorsementRequest = async (request) => {
    console.log("request", request);

    try {
      setSubmitRequestLoading(true);
      setLoadMssg("Submitting Request...");
      let response = await fetchWithEncryption(apisUrls.CREATE_ENDORSEMENT, {
        method: method.POST,
        body: JSON.stringify(request),
      });
      console.log(response, "submit response");

      if (typeof response === "string") {
        response = JSON.parse(response);
      }
      console.log("case ID", response);
      if (response) {
        const caseIdFromResponse = response?.data?.response?.caseId;

        if (caseIdFromResponse) {
          setCaseId(caseIdFromResponse);
          setShowSuccessModal(true);
        } else {
          Alert.alert("Error", "Failed to generate Case ID. Please try again.");
        }
      } else {
        Alert.alert(
          "Error",
          response?.message || "Failed to submit endorsement."
        );
      }
    } catch (error) {
      console.error("API Error:", error.message);
      Alert.alert("Error", error.message);
    } finally {
      setSubmitRequestLoading(false);
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const storedData = await AsyncStorage.getItem("otpVerificationData");
        if (storedData) {
          setValidatedOTP(JSON.parse(storedData));
        }
      } catch (error) {
        console.error("Error fetching OTP data:", error.message);
      }
    };
    fetchData();
  }, []);

  const handleVerificationStatusChange = (status) => {
    console.log("status chang", status);
    if (status) {
      console.log("OTP Verification Successful");
      setOpenEndorsementPopup(false);
      setIsOtpEnabled(false);
      setOTPVerified(true);
      setIsFormValid(true);
      setSuccessOTPModalVisible(true);
    } else {
      console.log("OTP Verification Failed");
      setOpenEndorsementPopup(true);
      setIsOtpEnabled(true);
      setOTPVerified(false);
      setIsFormValid(false);
    }
  };

  const handleEndorsementTypeChange = (value) => {
    setEndorsementType(value);
    setDynamicFields({});
    setValidationErrors((prev) => ({
      ...prev,
      endorsementType: false,
    }));
    const email =
      currentDetails?.data?.policyDetails?.memberEmailID ||
      "No policy data available";
    const phone =
      currentDetails?.data?.policyDetails?.memberMobileNo ||
      "No policy data available";

    let updatedDetails;
    switch (value) {
      case "Change my Primary Registered Number":
        updatedDetails = `${phone}`;
        break;
      case "Change in my Email ID":
        updatedDetails = `${email}`;
        break;
      default:
        updatedDetails = "No policy data available";
    }

    setCurrentDetailValue(updatedDetails);
  };

  const getNomineeRelationShip = async () => {
    try {
      let response = await fetchWithEncryption(
        apisUrls.GET_NOMINEE_RELATIONSHIP,
        {
          method: method.GET,
        }
      );

      if (response?.data) {
        setNomineeRelationshipOptions(response?.data);
      }
    } catch (error) {
      console.error("API Error:", error.message);
      return null;
    }
  };

  useEffect(() => {
    getNomineeRelationShip();
  }, []);

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <View style={{ backgroundColor: "#fff", flex: 1 }}>
        <SafeAreaView style={styles.safeAreaView}>
          <Header
            title={"New endorsement request"}
            onPress={handleBackNavigation}
          />
          <StatusBar barStyle={"dark-content"} />
          <View style={{ gap: moderateScale(16), flex: 1 }}>
            <FormProgressHeader
              currentBarHeader={"Endorsement details"}
              currentBar={0}
              totalBars={
                endorsementType === "Aadhaar Card Update" ||
                endorsementType === "Pancard Update"
                  ? 2
                  : 1
              }
            />
            <ScrollView
              showsVerticalScrollIndicator={false}
              contentContainerStyle={{
                gap: moderateScale(20),
                paddingBottom: verticalScale(20),
              }}
            >
              <View>
                <TouchableOpacity style={styles.inputContainer}>
                  <DropdownComponent
                    label="Select Policy Number"
                    options={policyNumbers}
                    selectedValue={selectedPolicy}
                    onValueChange={(value) => {
                      setSelectedPolicy(value);
                      setValidationErrors((prev) => ({
                        ...prev,
                        selectedPolicy: false,
                      }));
                      setSelectedMember(null);
                      setEndorsementType(null);
                      setCurrentDetailValue("");
                    }}
                    required
                  />
                </TouchableOpacity>

                {validationErrors?.selectedPolicy && buttonPress && (
                  <Text style={styles.errorText}>
                    {validationErrors.selectedPolicy}
                  </Text>
                )}
                <TouchableOpacity style={styles.inputContainer}>
                  <DropdownComponent
                    label="Select Policy Members"
                    options={policyMembers.map((member) => ({
                      name: `${member.memberName} (${member.relationWithProposer})`,
                      value: `${member.memberId}-${member.relationWithProposer}`,
                    }))}
                    selectedValue={
                      selectedMember &&
                      selectedMember.memberId &&
                      selectedMember.relationWithProposer
                        ? `${selectedMember.memberId}-${selectedMember.relationWithProposer}`
                        : ""
                    }
                    onValueChange={(value) => {
                      const selected = policyMembers.find(
                        (member) =>
                          `${member.memberId}-${member.relationWithProposer}` ===
                          value
                      );
                      setSelectedMember(selected);
                      setDynamicFields({});
                      setValidationErrors((prev) => ({
                        ...prev,
                        selectedMember: false,
                      }));
                      console.log("Selected Member:", selected);
                    }}
                    required
                  />
                </TouchableOpacity>

                {validationErrors?.selectedMember && buttonPress && (
                  <Text style={styles.errorText}>
                    {validationErrors.selectedMember}
                  </Text>
                )}
                <TouchableOpacity style={styles.inputContainer}>
                  <DropdownComponent
                    label="Endorsement Type"
                    options={endorsementTypeOptions}
                    selectedValue={endorsementType}
                    onValueChange={handleEndorsementTypeChange}
                    required
                  />
                </TouchableOpacity>
                {validationErrors?.endorsementType && buttonPress && (
                  <Text style={styles.errorText}>
                    {validationErrors.endorsementType}
                  </Text>
                )}

                {endorsementType &&
                  getFieldsForType().map((field) => (
                    <>
                      <View key={field.key} style={styles.rowContainer}>
                        <TouchableOpacity style={styles.inputContainer}>
                          {field.key === "nomineeRelationship" ? (
                            <DropdownComponent
                              options={nomineeRelationshipOptions || []}
                              label={field.placeholder}
                              selectedValue={dynamicFields[field.key] || ""}
                              onValueChange={(value) => {
                                value = JSON.parse(value);
                                handleFieldChange(field.key, value.value);
                              }}
                            />
                          ) : (
                            <GenericInput
                              key={field.key}
                              placeholder={field.placeholder}
                              value={dynamicFields[field.key]}
                              onChangeText={(value) =>
                                handleFieldChange(field.key, value)
                              }
                              keyboardType={field?.keyboardType}
                              maxLength={field?.maxLength}
                            />
                          )}
                        </TouchableOpacity>
                        <View
                          style={{
                            marginLeft: 8,
                          }}
                        >
                          {field.key === "primaryNumber" ||
                          field.key === "alternateNumber" ||
                          field.key === "emailId" ||
                          field.key === "contactNumber" ||
                          field.key === "primaryRegisteredNumber" ||
                          field.key === "alternateNumberMember" ||
                          field.key === "contactNumberInternation" ||
                          field.key === "alternateEmailId" ||
                          field.key === "emailIdMember" ||
                          field.key === "alternateEmailIdMember" ? (
                            <TouchableOpacity
                              style={[
                                styles.otpContainer,
                                !isOtpEnabled && {
                                  backgroundColor: "#AFB3C0",
                                },
                              ]}
                              onPress={isOtpEnabled ? handleOTPClick : null}
                              disabled={!isOtpEnabled}
                            >
                              <Text style={styles.otpButton}>Send OTP</Text>
                            </TouchableOpacity>
                          ) : null}
                        </View>
                      </View>
                      {validationErrors[field.key] && buttonPress && (
                        <Text style={styles.errorText}>
                          {validationErrors[field.key]}
                        </Text>
                      )}
                    </>
                  ))}

                <TouchableOpacity style={styles.inputContainer}>
                  <DropdownComponent
                    label="Assigned Team"
                    options={assignedTeamOptions}
                    selectedValue={assignedTeam}
                    onValueChange={(value) => {
                      if (buttonPress) setButtonPress(false);
                      setAssignedTeam(value);
                    }}
                  />
                </TouchableOpacity>

                {/* <View
                  style={styles.notesContainer}
                  onLayout={(event) => {
                    const { height } = event.nativeEvent.layout;
                    setInputHeight(height);
                  }}
                >
                  <Animated.Text style={placeholderStyle}>
                    {"Notes"}
                  </Animated.Text>
                  <TextInput
                    style={styles.notesInput}
                    placeholderTextColor={"transparent"}
                    onChangeText={handleNotesChange}
                    multiline
                    numberOfLines={4}
                    onFocus={() => setIsNotesFocused(true)}
                    onBlur={() => setIsNotesFocused(false)}
                    editable={true}
                    value={notesValue}
                  />
                </View> */}
                <View style={{ marginTop: 14 }}>
                  <GenericInput
                    placeholder={"Notes"}
                    value={notesValue}
                    onChangeText={handleNotesChange}
                    multiline
                  />
                </View>
                <View style={{ marginTop: 14 }}>
                  <GenericInput
                    value={currentDetailValue}
                    placeholder={"Current Details in Policy"}
                    multiline
                    onChangeText={() => {}}
                    isEditable={false}
                  />
                </View>
                {/* <View
                  style={styles.currentPolicyContainer}
                  onLayout={(event) => {
                    const { height } = event.nativeEvent.layout;
                    setInputHeight(height);
                  }}
                >
                  <Animated.Text style={placeholderStyle}>
                    {"Current Details in Policy"}
                  </Animated.Text>
                  <TextInput
                    style={styles.currentPolicyInput}
                    placeholderTextColor={"transparent"}
                    multiline
                    numberOfLines={4}
                    onFocus={() => setIsCurrentPolicyFocused(true)}
                    onBlur={() => setIsCurrentPolicyFocused(false)}
                    editable={false}
                    value={currentDetailValue}
                  />
                </View> */}
              </View>
            </ScrollView>
            {(isPolicyNumberLoading ||
              isPolicyMembersLoading ||
              isPolicyDetailsLoading ||
              isSendOTPLoading ||
              isSubmitRequestLoading) && (
              <View
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  right: 0,
                  bottom: 0,
                  backgroundColor: "rgba(255, 255, 255, 0.8)",
                  justifyContent: "center",
                  alignItems: "center",
                  zIndex: 10,
                }}
              >
                <Loader loading={true} text={loadMssg} />
              </View>
            )}

            <View style={styles.fixedButtonsContainer}>
              <GenericButton
                title={
                  endorsementType === "Aadhaar Card Update" ||
                  endorsementType === "Pancard Update"
                    ? "Continue"
                    : "Submit"
                }
                onPress={handleContinue}
                // disabled={
                //   !isFormValid ||
                //   (endorsementType !== "Aadhaar Card Update" &&
                //     endorsementType !== "Pancard Update" &&
                //     !isOTPVerified &&
                //     endorsementType !== "Change of Nominee")
                // }
                disabledBackgroundColor="#AFB3C0"
              />
            </View>
          </View>
          <EndorshmentOTPModule
            openModal={openEndorsementPopup}
            requestID={requestID}
            otpData={otpData}
            setOpenModal={setOpenEndorsementPopup}
            isGoBackButton={true}
            onVerificationStatusChange={handleVerificationStatusChange}
            isOtpRefresed={isOtpRefresed}
            setIsOtpRefresed={setIsOtpRefresed}
            handleOTPClick={handleOTPClick}
          />
          <CommonSuccessModal
            openModal={isSuccessOTPModalVisible}
            setOpenModal={setSuccessOTPModalVisible}
            isGoBackButton={true}
            bgColorTrasparent={true}
            showOTPModule={true}
            RequestID={requestID}
            SelectedMobileNumber={
              dynamicFields["primaryNumber"] ||
              dynamicFields["alternateNumber"] ||
              dynamicFields["contactNumber"] ||
              dynamicFields["primaryRegisteredNumber"] ||
              dynamicFields["alternateNumberMember"] ||
              dynamicFields["contactNumberInternation"]
            }
            SelectedEmailId={
              dynamicFields["emailId"] ||
              dynamicFields["alternateEmailId"] ||
              dynamicFields["emailIdMember"] ||
              dynamicFields["alternateEmailIdMember"]
            }
          />
        </SafeAreaView>
      </View>
      <CommonSuccessModal
        openModal={showSuccessModal}
        setOpenModal={setShowSuccessModal}
        isGoBackButton={true}
        caseId={caseId}
        bgColorTrasparent={true}
        navigateToBack={false}
      />
    </KeyboardAvoidingView>
  );
};

export default EndorsementRequest;
