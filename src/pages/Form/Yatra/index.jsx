import React, { forwardRef, useEffect, useMemo, useRef, useState } from "react";
import {
  Animated,
  FlatList,
  Image,
  Linking,
  Platform,
  ScrollView,
  Text,
  TouchableOpacity,
  Vibration,
  View,
} from "react-native";
// import formJsonData from "./formData.json";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useNavigation } from "@react-navigation/native";
import * as FileSystem from "expo-file-system";
import { LinearGradient } from "expo-linear-gradient";
import * as WebBrowser from "expo-web-browser";
import _ from "lodash";
import Toast from "react-native-toast-message";
import {
  AgentCodeState,
  AgentPortabilityAndCategoryDetails,
  modifiedInsuredMembersVar,
  coversOptionsVar,
  OTPTimerVar,
  showDeclPdfVar,
  removeCoversOptionsVar,
} from "../../../../apollo/GlobalState";
import DELETE_ICON_RED from "../../../assets/Img/icon_delete_red2.svg";
import GenericButton from "../../../components/ButtonsUIs/GenericButton";
import {
  calculateAge,
  isJsonObject,
  jsonParse,
  modifyFileName,
} from "../../../components/CommonJS/commonJS";
import FormProgressHeader from "../../../components/LeadsForm/FormProgressHeader";
import Loader from "../../../components/Loader";
import CommonBottomSheet from "../../../components/Modal/BottomSheetModal/BottomSheetModal";
import OverlayLoadingComponent from "../../../components/OverlayLoadingComponent";
import PaymentType from "../../../components/PaymentType";
import CheckBoxInput from "../../../components/TextInputUIs/CheckBoxInput";
import CombinedCheckbox from "../../../components/TextInputUIs/CombinedCheckbox";
import CustomMultipleCheckbox from "../../../components/TextInputUIs/CustomMultipleCheckbox";
import CustomRadio from "../../../components/TextInputUIs/CustomRadio";
import DateInput from "../../../components/TextInputUIs/DateInput";
import DropdownComponent from "../../../components/TextInputUIs/Dropdown";
import FileUpload from "../../../components/TextInputUIs/FileUpload";
import GenericCheckBox from "../../../components/TextInputUIs/GenericCheckBox";
import GenericInput from "../../../components/TextInputUIs/GenericInput";
import ProposerCheckBox from "../../../components/TextInputUIs/ProposerCheckBox";
import Questionnaire from "../../../components/TextInputUIs/Questionnaire";
import RadioButtonComponent from "../../../components/TextInputUIs/RadioButtonComponent";
import {
  spacingModerateScale,
  spacingVerticalScale,
} from "../../../res/ScaledSheet";
import {
  moderateScale,
  scale,
  verticalScale,
} from "../../../res/scaling-utils";
import colors from "../../../res/theme/colors";
import fetchWithEncryption from "../../../services/fetchWithEncryption";
import {
  getPincodeAndSIDetails,
  getPincodeDetails,
  getNatureOfDuty,
  getSumInsuredList,
} from "../../../utils/apis/global/globalAPI";
import { apisUrls } from "../../../utils/constants";
import YatraMemberDetails from "../../CreateLeads/YatraMemberDetails";
import FeedbackModalView from "../../PolicyConfirmationFlow/FeedbackModalView";
import DownloadApp from "../YatraComponents/DownloadApp";
import EditableInfo from "../YatraComponents/EditableInfo";
import {
  feedbackApi,
  getBankCity,
  getBankDetailsViaIfscCode,
  getBranchDetails,
  getFullQuoteViaOfflinePayment,
  getHalfQuote,
  getKycStatusApi,
  getPaymentDetailsByProposalNo,
  getPinCodeByCity,
  getVerifylink,
  initiateKycURL,
  insertFullQuoteJsonApi,
  insertProposerDocumentId,
  insertProposerDocuments,
  jusPayApi,
  pennyDropVerification,
  pennyDropVerificationViaOcr,
  sendCisLink,
  sendEmailLink,
  sendOTP,
  shareKycLink,
  sharePaymentLink,
  skipKycLinkApi,
  uploadDocument,
  verifyOTP,
} from "../api";
import { styles } from "./style";
import { useReactiveVar } from "@apollo/client";
import { Divider } from "react-native-paper";
import PremiumDetailComponent from "../../../components/PremiumDetailComponent";
import TimerComponent from "../../../components/Timer";
import PdfModal from "../../../components/PdfModal";
// import CustomizeSelect from "../../../components/TextInputUIs/CustomizeSelect";

const RenderInput = forwardRef(
  (
    {
      item,
      onChange,
      shakeAnimation,
      hasError,
      scrollOffset,
      setFormData,
      formData,
      proposerOccupationData,
      images,
      juspayUrl,
      handleFileUpload,
      handleFileDelete,
      selectedBtn,
      setSelectedBtn,
      setOpenBottomSheet,
      showOverlay,
      allErrors,
      setValidationMessages,
      insuredMemberIndex = false,
      setOverlayLoading,
      selectedFile,
      updateAddCovers,
      premiumLoading,
      selectedTab,
      setSelectedTab,
      formIndex,
      covers,
      chronicMember,
      coverName,
      setCoversValidations,
      selectedPremiumAmount,
      checkBoxType,
      renderItemPayload,
      hospiCashData,
      setHospiCashData,
      setFormJsonData,
      updateChronicQuestions,
      userQuestion,
      isHealthAndLifestyle = false,
      formJsonData,
      parentIndex = false,
      familyPair,
      setFamilyPair,
      selectedFamilyPair,
      setSelectedFamilyPair,
      kidCount,
      partnerId,
      productId,
      showOverlayLoadingInTimeout,
    },
    ref // Accept the ref here
  ) => {
    const {
      type,
      label,
      value,
      name,
      options,
      message,
      radioOptions,
      disabled,
      dynamicControls,
      methodName,
      onChangeMethod,
      required,
      visible,
      minLength,
      maxLength,
      validators,
      subControls,
    } = item;
    // const [idTypeData, setIdTypeData] = useState([]);
    // const [educationTypeData, setEducationTypeData] = useState([]);
    // const [maritalStatusData, setMaritalStatusData] = useState([]);
    const [memberKey, setMemberKey] = useState(null);
    const [errors, setErrors] = useState({});
    const [addOns, setAddOns] = useState([]);
    // const [apiData, setApiData] = useState({});

    // if (name === "previousCurrentPolicy") {
    //   console.log("previousCurrentPolicy", item);
    // }

    // !Hide and remove data from dynamicFormData for hlth Meter if tenure is 1
    // useEffect(() => {
    //   if (formData?.tenure == 1) {
    //     global.changeControlVisibility("hlthMeter", true);
    //   } else if (formData?.tenure != 1) {
    //     if (item?.visible == true && item?.name == "hlthMeter") {
    //       global.changeControlVisibility("hlthMeter", false);

    //       const hasHLMTRCover = Object.values(covers || {}).some(
    //         (memberCovers) =>
    //           Array.isArray(memberCovers) &&
    //           memberCovers.some((cover) => cover?.coverId === "HLMTR")
    //       );

    //       if (hasHLMTRCover) {
    //         const checked = { marked: false };
    //         handleCheckbox(checked, "addOnCover");
    //       }
    //     }
    //   }
    // }, [formData?.tenure]);

    useEffect(() => {
      if (item?.type === "displaycovers" && item?.methodName) {
        resolveMethod(item?.methodName, item)
          .then((data) => {
            setAddOns((prevAddOns) =>
              prevAddOns.length === 0 ? [...data] : prevAddOns
            );
          })
          .catch((error) => {
            console.error("Error resolving method:", error);
          });
      }
    }, [item]);

    if (
      ![
        "text",
        "select",
        "date",
        "email",
        "phonenumber",
        "idnumber",
        "radio",
        "button",
        "multiSelectCheckbox",
        "tabview",
        "paragraph",
        "number",
        "custom-radio",
        "combinedCheckbox",
        "questionnaire",
        "details",
        "fileupload",
        "summary",
        "banner",
        "checkbox",
        "image",
        "editableInfo",
        "password",
        "displaycovers",
        "multipleselect",
        "hospiCashInfo",
        "claimInfo",
        "chronicquestionnaire",
        "activePolicyInfo",
        "line",
        "questionnaireSummary",
        "textarea",
        // "customizeSelect",
        "portabilityInfo",
        "timer",
        "basbaButton",
      ].includes(type)
    )
      return null;

    // global.getPolicyDetails = async () => {
    //   const url = apisUrls.GET_CUSTOMER_POLICY_DETAILS_VIA_POLICY_NUM;
    //   const payload = {
    //     policyNumber: formData?.getPolicyNumber,
    //   };
    //   try {
    //     setOverlayLoading(true);
    //     const response = await fetchWithEncryption(url, {
    //       method: "POST",
    //       body: JSON.stringify(payload),
    //     });

    //     const data = response?.data;

    //     setFormData((prev) => ({
    //       ...prev,
    //       ...data,
    //     }));
    //     setOverlayLoading(false);
    //     Toast.show({
    //       type: "success",
    //       position: "bottom",
    //       text1: data?.message,
    //       visibilityTime: 4000,
    //       bottomOffset: 100,
    //       swipeable: false,
    //     });
    //   } catch (error) {
    //     setOverlayLoading(false);
    //     console.log("Error calling getPolicyDetails api ", error?.message);
    //     Toast.show({
    //       type: "error",
    //       position: "bottom",
    //       text1: error?.message,
    //       visibilityTime: 4000,
    //       bottomOffset: 100,
    //       swipeable: false,
    //     });
    //   }
    // };

    // global.uploadPolicyDocument = async () => {
    //   const url = apisUrls.GET_CUSTOMER_POLICY_DETAILS_FROM_POLICY_DOCUMENT;
    //   const insurerName = formData?.getInsurerDetails?.trim();
    //   console.log(formData?.getInsurerDetails?.trim(), "INSURER NAME");

    //   if (!selectedFile || !insurerName) {
    //     Toast.show({
    //       type: "error",
    //       position: "bottom",
    //       text1: "Invalid file selected or insurer not chosen.",
    //       visibilityTime: 3000,
    //       bottomOffset: 100,
    //       swipeable: false,
    //     });
    //     return;
    //   }

    //   const fileData = new FormData();
    //   fileData.append("Files", {
    //     uri: selectedFile.uri.startsWith("file://")
    //       ? selectedFile.uri
    //       : `file://${selectedFile.uri}`,
    //     type: selectedFile.mimeType || "application/pdf",
    //     name: selectedFile.name,
    //   });
    //   fileData.append("NameOfInsuranceCompany", insurerName);

    //   try {
    //     setOverlayLoading(true);
    //     const token = await AsyncStorage.getItem("token");
    //     const headers = {
    //       Authorization: token ? `Bearer ${token}` : "",
    //       Accept: "*/*",
    //       "Content-Type": "multipart/form-data",
    //     };
    //     console.log(fileData?._parts[0]);

    //     const response = await fetchWithEncryption(url, {
    //       method: "POST",
    //       headers: headers,
    //       body: fileData,
    //     });

    //     const responseData = await response.json();

    //     // if (responseData?.data?.insuredMemberDetails?.length > 0) {
    //     //   fileData["insuredMemberDetails"] =
    //     //     responseData.data.insuredMemberDetails;

    //     //   const insuredMembers = {};
    //     //   responseData.data.insuredMemberDetails.forEach((member) => {
    //     //     insuredMembers[member.relation] = true;
    //     //   });
    //     //   fileData["insuredMembers"] = insuredMembers;
    //     // }

    //     // Object.keys(responseData.data).forEach((key) => {
    //     //   if (dynamicFormGroup[key]) {
    //     //     setDynamicFormGroup((prev) => ({
    //     //       ...prev,
    //     //       [key]: responseData.data[key],
    //     //     }));
    //     //   }

    //     //   if (key === "memberPolicyType") {
    //     //     handlePolicyTypeChange(responseData.data["memberPolicyTypeChange"]);
    //     //   }
    //     // });

    //     Toast.show({
    //       type: "success",
    //       position: "bottom",
    //       text1: "Success",
    //       text2: responseData.message,
    //       visibilityTime: 3000,
    //       bottomOffset: 100,
    //       swipeable: false,
    //     });
    //   } catch (error) {
    //     Toast.show({
    //       type: "error",
    //       position: "bottom",
    //       text1: "Failed to fetch Policy Details",
    //       text2: error.message,
    //       visibilityTime: 3000,
    //       bottomOffset: 100,
    //       swipeable: false,
    //     });
    //   } finally {
    //     setOverlayLoading(false);
    //   }
    // };

    const handleHospiCashChange = (coverIndex, fieldName, value) => {
      setFormData((prevData) => {
        const updatedData = { ...prevData };

        if (!updatedData.insuredMemberDetails) {
          updatedData.insuredMemberDetails = [];
        }

        if (!updatedData.insuredMemberDetails[insuredMemberIndex]) {
          updatedData.insuredMemberDetails[insuredMemberIndex] = {
            hospiCashCoverDetails: [],
          };
        }

        if (
          !Array.isArray(
            updatedData.insuredMemberDetails[insuredMemberIndex]
              .hospiCashCoverDetails
          )
        ) {
          updatedData.insuredMemberDetails[
            insuredMemberIndex
          ].hospiCashCoverDetails = [];
        }

        if (
          !updatedData.insuredMemberDetails[insuredMemberIndex]
            .hospiCashCoverDetails[coverIndex]
        ) {
          updatedData.insuredMemberDetails[
            insuredMemberIndex
          ].hospiCashCoverDetails[coverIndex] = {};
        }

        updatedData.insuredMemberDetails[
          insuredMemberIndex
        ].hospiCashCoverDetails[coverIndex][fieldName] = value;
        if (fieldName === "hospiCashCoverDOB") {
          const age = calculateAge(value);
          if (isNaN(age)) {
            updatedData.insuredMemberDetails[
              insuredMemberIndex
            ].hospiCashCoverDetails[coverIndex].hospiCashCoverAge = "";
          } else {
            updatedData.insuredMemberDetails[
              insuredMemberIndex
            ].hospiCashCoverDetails[coverIndex].hospiCashCoverAge = age;
          }
        }

        return updatedData;
      });
    };

    const hasTrueValue = (memberIndex) => {
      let chronicCover = Object.keys(formData || {})
        .filter((key) => key.startsWith("productQuestions"))
        .some((key) =>
          Object.values(formData[key] || {}).some((value) => value === true)
        );
      // let chronicQuestionnaire = Object.keys(
      //   formData?.insuredMemberDetails[memberIndex] || {}
      // )
      //   .filter((key) => key.startsWith("productQuestionnaire"))
      //   .some((key) =>
      //     Object.values(
      //       formData?.insuredMemberDetails[memberIndex]?.[key] || {}
      //     ).some(
      //       (value) =>
      //         value !== "" &&
      //         value !== null &&
      //         !(Array.isArray(value) && value.length === 0) &&
      //         value !== "[]"
      //     )
      //   );
      const member = formData?.insuredMemberDetails?.[memberIndex] ?? {};

      const chronicQuestionnaire = Object.keys(member)
        .filter((key) => key.startsWith("productQuestionnaire"))
        .some((key) => {
          const v = member[key];

          // If values might be JSON strings like "[]", normalize them first
          let value = v;
          if (typeof v === "string") {
            const trimmed = v.trim();
            if (trimmed === "[]") return false; // treat stringified empty array as empty
            // Optionally parse JSON when applicable
            // try { value = JSON.parse(trimmed); } catch { /* leave as string */ }
          }

          // Non-empty checks
          if (value === "" || value === null || value === undefined)
            return false;
          if (Array.isArray(value) && value.length === 0) return false;

          return true;
        });
      console.log(chronicCover, chronicQuestionnaire, "hasTrue value");
      return Boolean(chronicCover || chronicQuestionnaire);
    };

    const handleChange = (text) => {
      if (
        name == "nationality" ||
        (name == "pincode" && formData?.productVariant !== "Active Secure") ||
        name == "sumInsured" ||
        (name == "memberdob" && formData?.productVariant !== "Active Secure")
      ) {
        global.changeControlVisibility("next", false);
        global.changeControlVisibility("recalculate", true);
      }
      if (
        onChangeMethod &&
        onChangeMethod !== "setForAllOtherMember" &&
        onChangeMethod !== "alterOccupationAndNatureOfDuty" &&
        onChangeMethod !== "getNatureOfWorkByOccupation" &&
        onChangeMethod !== "autoSelectControlValueForAllMembers" &&
        onChangeMethod !== "alterSumInsuredOptions" &&
        onChangeMethod !== "getSumInsured"
      ) {
        // Needs to be removed once setFormSelfMember is implemented
        // if (onChangeMethod !== "setForSelfMember") {
        // Sent insuredMemberIndex as we need it in dynamicControlsForm
        resolveMethod(
          onChangeMethod,
          name,
          text,
          item,
          insuredMemberIndex,
          parentIndex
        );
        return;
        // }
      }
      if (insuredMemberIndex >= 0 && insuredMemberIndex !== false) {
        onChange(insuredMemberIndex, name, text);

        if (name === "pincode" && text.length == 6) {
          updateZoneAndSumInsured(insuredMemberIndex, text);
        }
        if (name === "mobileNumber" && text.length == 10) {
          let proposerNum = formData?.mobileNumber;
          if (proposerNum === text) {
            global.displayMobileNumberReplicatePopUp(true);
          }
        }
      } else {
        onChange(name, text);
      }
    };

    const handleMemberDetailsChange = (members) => {
      setFormData((prev) => {
        const updatedInsuredMembers = members?.reduce((acc, member) => {
          acc[member.relation] = member?.isChecked;
          return acc;
        }, {});

        // const updatedMemberDetails = members?.map((member) => {
        //   const existingMember = prev?.insuredMemberDetails?.find(
        //     (m) => m?.relation === member?.relation
        //   );
        //   return {
        //     ...member,
        //     chronicDiseases: existingMember ? existingMember.chronicDiseases : [],
        //   };
        // });

        const numberOfInsuredMembers = Object.values(
          updatedInsuredMembers
        ).filter(Boolean).length;

        return {
          ...prev,
          insuredMembers: updatedInsuredMembers,
          // insuredMemberDetails: updatedMemberDetails,
          numberOfInsuredMembers: numberOfInsuredMembers,
        };
      });

      setValidationMessages((prevState) => ({
        ...prevState,
        insuredMembers: false,
      }));
    };

    // const handleMemberDetailsChange = (members) => {
    //   console.log("Selected Member: ", members[members?.length - 1]?.relation);

    //   setFormData((prev) => {
    //     // Create a mapping of selected relations for easier lookup
    //     const selectedRelations = members?.reduce((acc, member) => {
    //       acc[member?.relation] = member;
    //       return acc;
    //     }, {});

    //     // Update `insuredMembers` based on the selected members
    //     const updatedInsuredMembers = members?.reduce((acc, member) => {
    //       acc[member.relation] = true;
    //       return acc;
    //     }, {});

    //     // Update `insuredMemberDetails` with the selected member details
    //     const updatedMemberDetails = prev?.insuredMemberDetails?.map(
    //       (existingMember) => {
    //         const selectedMember = selectedRelations[existingMember?.relation];
    //         if (selectedMember) {
    //           return {
    //             ...existingMember,
    //             ...selectedMember, // Merge the selected member's details
    //             chronicDiseases: existingMember?.chronicDiseases || [], // Preserve existing chronicDiseases
    //           };
    //         }
    //         return existingMember; // If not selected, retain the existing details
    //       }
    //     );

    //     // Add new members that aren't already in `insuredMemberDetails`
    //     members?.forEach((member) => {
    //       const isExisting = updatedMemberDetails?.some(
    //         (existingMember) => existingMember?.relation === member.relation
    //       );
    //       if (!isExisting) {
    //         updatedMemberDetails?.push({
    //           ...member,
    //           chronicDiseases: [],
    //         });
    //       }
    //     });

    //     return {
    //       ...prev,
    //       insuredMembers: updatedInsuredMembers,
    //       insuredMemberDetails: updatedMemberDetails,
    //       numberOfInsuredMembers: updatedMemberDetails.length - 1,
    //     };
    //   });
    // };

    // useEffect(() => {
    //   // if(methodName){
    //   //   console.log(methodName);
    //   //   resolveMethod(methodName, item);
    //   // }
    //   // if(type == "tabview" && dynamicControls){
    //   //   extendTabsForm()
    //   // }
    //   getData();
    // }, []);

    // useEffect(() => {
    //   const getOccupation = async () => {
    //     const url = "https://usp.monocept.ai/api/yatra/getproposeroccupation";
    // try {
    //   const response = await fetchWithEncryption(url, {
    //     method: "GET",
    //   });
    //   setProposerOccupationData(response?.data);
    // } catch (error) {
    //   console.log("Error fetching occupation, ", error.message);
    // }
    //   };

    //   getOccupation();
    // }, []);

    //   const getOptions = () => {
    //     switch (label) {
    //       case "Occupation":
    //         return proposerOccupationData || [];
    //       case "Bank Name":
    //         return bankNames || [];
    //       case "Bank City":
    //         return bankCity || [];
    //       case "Bank Branch":
    //         return bankBranch || [];
    //       default:
    //         return options || [];
    //     }
    //   };
    // if (hasError) {
    // console.log(allErrors, "hasError");
    // }

    // Function to handle changes to input fields in the individual insured member details
    // const handleInputChange = (fieldName, value) => {
    //   setFormData((prevFormData) => {
    //     let updatedDetails;
    //     if (Array.isArray(prevFormData?.insuredMemberDetails)) {
    //       updatedDetails = prevFormData?.insuredMemberDetails?.map((member) =>
    //         member?.relation === memberKey
    //           ? { ...member, [fieldName]: value }
    //           : member
    //       );
    //     } else {
    //       const keys = Object.keys(prevFormData?.insuredMemberDetails);
    //       updatedDetails = keys.map((member) =>
    //         member?.relation === memberKey
    //           ? { ...member, [fieldName]: value }
    //           : member
    //       );
    //     }

    //     return {
    //       ...prevFormData,
    //       insuredMemberDetails: updatedDetails,
    //     };
    //   });
    // };

    const handleInputChange = (index, fieldName, value) => {
      setFormData((prevFormData) => {
        if (!Array.isArray(prevFormData?.insuredMemberDetails)) {
          return prevFormData;
        }

        const updatedDetails = [...prevFormData.insuredMemberDetails];

        if (fieldName === "memberdob") {
          const age = value ? calculateAge(value) : null;

          const isInDays = typeof age === "string" && age.includes("days");
          const numericAge = !isNaN(parseInt(age, 10))
            ? parseInt(age, 10)
            : null;

          updatedDetails[index] = {
            ...updatedDetails[index],
            [fieldName]: value,
            memberAge: isInDays
              ? age
              : numericAge !== null
              ? numericAge.toString()
              : "",
          };
        } else {
          updatedDetails[index] = {
            ...updatedDetails[index],
            [fieldName]: value,
          };
        }

        return {
          ...prevFormData,
          insuredMemberDetails: updatedDetails,
        };
      });
      setValidationMessages((prevState) => {
        if (!Array.isArray(prevState?.insuredMemberDetails)) {
          return prevState;
        }

        let updatedValidationMessages = [...prevState.insuredMemberDetails];

        if (
          fieldName === "chronicDiseases" &&
          formData?.hasOwnProperty("productName") &&
          formData?.productName?.includes("VYTL")
        ) {
          const updatedValidationMessages = Array.isArray(
            prevState?.insuredMemberDetails
          )
            ? prevState.insuredMemberDetails.map((obj) => {
                if (typeof obj !== "object" || obj === null) return obj;

                return {
                  ...obj,
                  chronicDiseases: Object.prototype.hasOwnProperty.call(
                    obj,
                    "chronicDiseases"
                  )
                    ? obj.chronicDiseases
                    : false,
                };
              })
            : [];
        } else if (fieldName === "memberdob") {
          // Added bcoz error mssg in memberAge is not getting updated
          updatedValidationMessages[index] = {
            ...updatedValidationMessages[index], // Preserve existing messages
            [fieldName]: false,
            memberAge: false,
          };
        } else {
          updatedValidationMessages[index] = {
            ...updatedValidationMessages[index], // Preserve existing messages
            [fieldName]: false,
          };
        }

        return {
          ...prevState,
          insuredMemberDetails: updatedValidationMessages,
        };
      });
    };

    const handleCheckbox = (checked, keyToUpdate) => {
      // console.log(
      //   "-\n\n",
      //   name,
      //   checked?.marked,
      //   keyToUpdate,
      //   "\n\n-______handleCheckbox-"
      // );
      showOverlayLoadingInTimeout();
      if (checked?.marked == false) {
        global.changeControlVisibility("next", false);
        global.changeControlVisibility("recalculate", true);
      }
      updateAddCovers(
        name,
        keyToUpdate,
        checked?.marked,
        null,
        item?.subControls
      );
      if (checked?.marked) {
        showOverlay(item.name);
      } else {
        global.modifyCoversOfAS(name, false);
        if (item?.dependentAddOnControls) {
          // changeAddOnDependentControl(item, false); //! add this line to reset dependent addoncontrols

          const dependentCheckedMembers = [];

          Object.entries(formData[name]?.["addOnDetails"] || {}).forEach(
            ([member, fields]) => {
              const checkbox = fields.find(
                (field) => "memberCheckbox" in field
              );

              console.log(member, "member");
              if (checkbox?.memberCheckbox !== true) return;

              // const isCheckedInDependent = item?.dependentAddOnControls?.some(
              //   (dep) => {
              //     const depKey = dep?.dependentAddOnName;
              //     const depMemberData =
              //       formData?.[depKey]?.[keyToUpdate]?.[member];
              //     return depMemberData?.some(
              //       (depField) => depField?.memberCheckbox === true
              //     );
              //   }
              // );

              // if (isCheckedInDependent) {
              dependentCheckedMembers.push(member);
              // }
            }
          );

          // *Enable members who are checked in the current addOn for other addOns which are in dependentAddOnControls
          dependentCheckedMembers.forEach((member) => {
            disableSelectedMembersInDependent(
              item?.dependentAddOnControls,
              member,
              false
            );
          });
        }
      }
    };

    const handleUpload = (file, control) => {
      if (insuredMemberIndex >= 0 && insuredMemberIndex !== false) {
        handleFileUpload(file, control, insuredMemberIndex);
      } else {
        handleFileUpload(file, control);
      }
    };

    const handleUploadDelete = (control) => {
      if (insuredMemberIndex >= 0 && insuredMemberIndex !== false) {
        handleFileDelete(control, insuredMemberIndex);
      } else {
        handleFileDelete(control);
      }
    };

    const renderInputComponent = () => {
      switch (type) {
        case "text":
        case "email":
        case "phonenumber":
        case "idnumber":
          return (
            <GenericInput
              name={name}
              type={type}
              placeholder={label}
              value={value}
              onChangeText={handleChange}
              isEditable={!disabled}
              required={required}
              maxLength={maxLength || 150}
              validators={validators}
              setValidationMessages={setValidationMessages}
            />
          );
        case "number":
          return (
            <GenericInput
              name={name}
              type={type}
              placeholder={label}
              value={value}
              onChangeText={handleChange}
              isEditable={!disabled}
              required={required}
              keyboardType="numeric"
              maxLength={maxLength}
              validators={validators}
              setValidationMessages={setValidationMessages}
              onBlur={() => {
                // * TO HANDLE CONFIRM ACCOUNT NUMBER VALIDATION
                if (name === "confAccountNumber" || name === "accountNumber") {
                  if (formData?.accountNumber !== formData?.confAccountNumber) {
                    handleChange("");
                    Toast.show({
                      type: "error",
                      position: "bottom",
                      text1:
                        "AccountNumber and Confirm AccountNumber should be matched",
                      visibilityTime: 3000,
                      bottomOffset: 100,
                      swipeable: false,
                    });
                  }
                } else null;
              }}
            />
          );
        case "textarea":
          return (
            <GenericInput
              name={name}
              type={type}
              placeholder={label}
              value={value}
              onChangeText={handleChange}
              isEditable={!disabled}
              required={required}
              maxLength={maxLength}
              validators={validators}
              setValidationMessages={setValidationMessages}
              // multiline={true}
            />
          );
        case "password":
          return (
            <GenericInput
              name={name}
              type={type}
              placeholder={label}
              value={value}
              onChangeText={handleChange}
              isEditable={!disabled}
              required={required}
              secureTextEntry
              keyboardType="numeric"
              maxLength={maxLength}
              validators={validators}
              setValidationMessages={setValidationMessages}
            />
          );
        case "date":
          return (
            <DateInput
              key={value}
              placeholder={label}
              value={value}
              onChangeText={
                formIndex != 0
                  ? handleChange
                  : (text) => setForSelfMember([name, text])
              }
              selectedDate={value}
              required={required}
              minimumDate={item?.minDateLength && item?.minDateLength}
              maximumDate={item?.maxDateLength && item?.maxDateLength}
              isYatra={true}
              isDisabled={disabled}
            />
          );
        case "select":
          return (
            // <PickerInput
            //   label={label}
            //   onValueChange={(item) => handleChange(item)}
            //   options={getOptions()}
            //   selectedValue={value}
            // />
            <DropdownComponent
              label={label}
              onValueChange={
                // Needs to be removed once setForSelfMember is implemented
                item.onChangeMethod &&
                item.onChangeMethod !== "setForAllOtherMember" &&
                item.onChangeMethod !== "alterOccupationAndNatureOfDuty" &&
                item.onChangeMethod !== "getNatureOfWorkByOccupation" &&
                item.onChangeMethod !== "autoSelectControlValueForAllMembers" &&
                item.onChangeMethod !== "alterSumInsuredOptions" &&
                item.onChangeMethod !== "getSumInsured"
                  ? (type) => {
                      console.log(
                        item.onChangeMethod,
                        "on Change method in dropdown"
                      );
                      if (
                        insuredMemberIndex >= 0 &&
                        insuredMemberIndex !== false
                      ) {
                        resolveMethod(
                          item.onChangeMethod,
                          name,
                          type,
                          insuredMemberIndex,
                          item,
                          parentIndex
                        );
                      } else if (
                        item?.onChangeMethod === "getSumInsuredListByPincode"
                      ) {
                        let topUpFlag = formData?.["benefitTopUpPlan"] || false;
                        let policyType = formData?.["memberPolicyType"] || "";
                        let pinCode =
                          formData?.["proposerPincode"]?.toString() || "0";

                        resolveMethod(
                          item.onChangeMethod,
                          name,
                          type,
                          item,
                          topUpFlag,
                          policyType,
                          pinCode
                        );
                      } else {
                        resolveMethod(item.onChangeMethod, name, type, item); // ! changed type, name to name, type in parameters might need to change it again
                      }
                    }
                  : handleChange
              }
              // options={getOptions()}
              options={options}
              selectedValue={value}
              scrollOffset={scrollOffset}
              required={required}
              isDisabled={disabled}
            />
          );

        // case "customizeSelect":
        //   return (
        //     <CustomizeSelect
        //       label={label}
        //       options={options}
        //       onValueChange={(value) => {
        //         handleChange(value);
        //       }}
        //       selectedValue={value}
        //       required={required}
        //     />
        //   );
        case "radio":
          const handleOnValueChange = (prop) => {
            if (item?.onChangeMethod && global[item.onChangeMethod]) {
              if (
                item?.onChangeMethod === "changeHospiCoverDependentControls"
              ) {
                renderItemPayload.selectedObj = prop;
                global[item.onChangeMethod](renderItemPayload);
              } else if (
                item?.onChangeMethod === "changePreviousCurrentPolicyDetails"
              ) {
                global[item.onChangeMethod](prop, insuredMemberIndex);
              } else if (item?.name === "personalHabitDetail") {
                global[item.onChangeMethod](
                  prop,
                  null,
                  null,
                  null,
                  insuredMemberIndex + 1
                );

                const parentValue = prop?.value;

                if (
                  parentValue === "N" ||
                  parentValue?.toLowerCase() === "no"
                ) {
                  prop?.dependentControls?.forEach((dep, index) => {
                    setTimeout(() => {
                      onChange(insuredMemberIndex, dep?.name, "");
                    }, index * 100); // ??delay each call by 100ms to update the state smoothly
                  });
                }
              } else {
                if (item.name === "EIAaccount") {
                  const applyForeiaAccountControl = "applyForeiaAccount";
                  setFormJsonData((prevState) => {
                    return {
                      ...prevState,
                      formSections: prevState.formSections.map((section) => {
                        return {
                          ...section,
                          formControls: section.formControls.map((control) => {
                            if (control.name === applyForeiaAccountControl) {
                              return {
                                ...control,
                                visible: prop.value === "Y" ? false : true,
                              };
                            }
                            return control;
                          }),
                        };
                      }),
                    };
                  });
                }
                global[item.onChangeMethod](prop);
                // handleChange(prop);
              }
            } else if (item?.onChangeMethod) {
              console.log(item?.onChangeMethod, "clicked");
            } else {
              if (item?.dependentControls) {
                if (prop?.value == "Y") {
                  global.changeMainFormDependentControls(
                    item,
                    true,
                    renderItemPayload?.member,
                    renderItemPayload?.questionName
                  );
                } else {
                  global.changeMainFormDependentControls(
                    item,
                    false,
                    renderItemPayload?.member,
                    renderItemPayload?.questionName
                  );
                }
              }
              // ! sends whole object to handleChange
              // handleChange(prop);
            }
          };
          return (
            <RadioButtonComponent
              placeholder={label}
              value={value}
              onValueChange={handleOnValueChange}
              radioOptions={radioOptions}
              name={name}
              handleValueChange={(key, value) => {
                if (insuredMemberIndex >= 0 && insuredMemberIndex !== false) {
                  onChange(insuredMemberIndex, key, value);
                } else {
                  onChange(key, value);
                }
              }}
              required={required}
              type={renderItemPayload?.radioBtnType ?? null}
            />
          );
        case "checkbox":
          return (
            <GenericCheckBox
              checked={value}
              setChecked={(checkboxItem) => {
                // ! Needs to be changed for insuredMembers
                if (checkboxItem?.name === "declPdf" && !checkboxItem?.marked) {
                  showDeclPdfVar(true);
                }
                if (checkboxItem?.name === "agentDetailsCheck") {
                  global.displayAgentDetailsPopUp(!checkboxItem?.marked);
                }
                if (checkboxItem?.name === "mobileNumberCheck") {
                  global.displayMobileNumberReplicatePopUp(
                    !checkboxItem?.marked
                  );
                }
                if (
                  setFormData &&
                  setValidationMessages &&
                  (insuredMemberIndex < 0 || insuredMemberIndex === false)
                ) {
                  setFormData((prev) => {
                    const newValue = !prev[checkboxItem?.name];
                    const updatedFormData = {
                      ...prev,
                      [checkboxItem?.name]: newValue,
                      ...(checkboxItem?.name === "checkForWhatsAppNum" && {
                        whatsAppNumber: newValue ? prev?.mobileNumber : "",
                      }),
                    };

                    if (newValue) {
                      setValidationMessages((prevErrors) => ({
                        ...prevErrors,
                        [checkboxItem?.name]: false,
                        ...(checkboxItem?.name === "checkForWhatsAppNum" && {
                          whatsAppNumber: false,
                        }),
                      }));
                    }

                    return updatedFormData;
                  });
                } else if (
                  insuredMemberIndex >= 0 &&
                  insuredMemberIndex !== false
                ) {
                  if (
                    renderItemPayload?.coverMemberName &&
                    (hospiCashData?.familyGroup === item?.group ||
                      hospiCashData?.familyGroup === "")
                  ) {
                    if (!checkboxItem.marked) {
                      const updated = {
                        ...hospiCashData,
                        familyGroup: item?.group,
                        selectedFamilyMembers: [
                          ...hospiCashData?.selectedFamilyMembers,
                          item?.label,
                        ],
                        hospiCashSelected: !checkboxItem.marked,
                        hospiCashTab: renderItemPayload?.memberIndex,
                      };
                      const key = item?.name;
                      const value = !checkboxItem.marked;
                      onChange(renderItemPayload?.coverIndex, key, value);

                      setHospiCashData(updated);

                      setFormData((prev) => ({
                        ...prev,
                        insuredMemberDetails: prev?.insuredMemberDetails?.map(
                          (member, index) => {
                            if (index === renderItemPayload?.memberIndex) {
                              return {
                                ...member,
                                ...updated,
                              };
                            }
                            return member;
                          }
                        ),
                      }));
                    } else {
                      const updated = {
                        ...hospiCashData,
                        familyGroup:
                          hospiCashData?.selectedFamilyMembers?.length > 1
                            ? item?.group
                            : "",
                        selectedFamilyMembers:
                          hospiCashData?.selectedFamilyMembers?.filter(
                            (member) => member !== item?.label
                          ),
                        hospiCashSelected:
                          hospiCashData?.selectedFamilyMembers?.length > 1
                            ? !checkboxItem.marked
                            : false,
                        hospiCashTab:
                          hospiCashData?.selectedFamilyMembers?.length > 1
                            ? renderItemPayload?.memberIndex
                            : -1,
                      };

                      setHospiCashData(updated);
                      const key = item?.name;
                      const value = !checkboxItem.marked;
                      onChange(renderItemPayload?.coverIndex, key, value);

                      setFormData((prev) => ({
                        ...prev,
                        insuredMemberDetails: prev?.insuredMemberDetails?.map(
                          (member, index) => {
                            if (index === renderItemPayload?.memberIndex) {
                              return {
                                ...member,
                                ...updated,
                              };
                            }
                            return member;
                          }
                        ),
                      }));
                    }
                  } else {
                    const prevValue = formData?.insuredMemberDetails?.[
                      insuredMemberIndex
                    ]?.[item?.name]
                      ? true
                      : false;
                    if (item.hasOwnProperty("group")) {
                      onChange(insuredMemberIndex, item?.name, true);
                      setTimeout(() => {
                        onChange(insuredMemberIndex, item?.name, false);
                      }, 0);
                    } else {
                      onChange(insuredMemberIndex, item?.name, !prevValue);
                    }
                  }
                } else if (chronicMember) {
                  onChange(item?.name, !!!checkboxItem.marked);
                } else if (isHealthAndLifestyle) {
                  onChange(item?.name, !!!checkboxItem.marked);
                }
                if (item?.dependentControls) {
                  if (chronicMember) {
                    global.changeMainFormDependentControls(
                      item,
                      !!!checkboxItem.marked,
                      chronicMember,
                      coverName
                    );
                  } else if (renderItemPayload?.coverMemberName) {
                    // console.log("hey member", checkboxItem.marked, member);
                    if (
                      hospiCashData?.familyGroup === item?.group ||
                      hospiCashData?.familyGroup === ""
                    ) {
                      global.changeMainFormDependentControls(
                        item,
                        !!!checkboxItem.marked,
                        renderItemPayload?.coverMemberName,
                        null,
                        renderItemPayload?.memberIndex + 1
                      );
                    }
                  } else {
                    global.changeMainFormDependentControls(
                      item,
                      !!!checkboxItem.marked
                    );
                  }
                }
              }}
              item={item}
              RenderInsideComponent={({ item }) => (
                <View style={styles.checkboxContentContainer}>
                  <Text>{label}</Text>
                </View>
              )}
              type={checkBoxType ?? "type4.1"}
              disabled={disabled}
            />
          );
        case "button":
          let buttonStyle = {};
          if (styles[name]) {
            buttonStyle = styles[name];
          } else {
            buttonStyle = styles.btnContainer;
          }
          let className = item.class;
          return className.includes("paymentBtn") ? (
            <PaymentType
              title={item.name}
              id={item.name}
              isSelected={selectedBtn === item.name}
              onSelect={() => {
                if (methodName && global[methodName]) {
                  setSelectedBtn(item.name);
                  global[methodName](item);
                } else {
                  console.log("Method not found, performing fallback");
                }
              }}
            />
          ) : (
            <GenericButton
              title={label}
              onPress={() => {
                if (methodName && global[methodName]) {
                  if (
                    methodName == "addMoreClaimPolicies" ||
                    methodName == "addMorePortabilityPolicies" ||
                    methodName == "duplicatePortabilityPolicyForAllMembers"
                  ) {
                    global[methodName](
                      renderItemPayload?.controlName,
                      renderItemPayload?.memberIndex,
                      renderItemPayload?.innerControlIndex
                    );
                  } else if (methodName == "duplicateForAllMembers") {
                    global[methodName](renderItemPayload?.memberIndex);
                  } else {
                    global[methodName](item);
                  }
                } else {
                  console.log(
                    "Method not found, performing fallback",
                    methodName
                  );
                }
              }}
              mainContainerStyle={buttonStyle}
              textStyles={styles.btnText}
              disabled={disabled}
              disabledBackgroundColor="#767D93"
            />
          );
        case "basbaButton":
          return (
            <PaymentType
              title={item.name}
              id={item.name}
              isSelected={selectedBtn === item.name}
              onSelect={() => {
                if (methodName && global[methodName]) {
                  setSelectedBtn(item.name);
                  global[methodName](item);
                } else {
                  console.log("Method not found, performing fallback");
                }
              }}
              tooltip={item?.toolTipMessage}
            />
          );
        case "multiSelectCheckbox":
          return (
            <YatraMemberDetails
              key={formData?.insuredMembers}
              initialInsuredMembers={formData?.insuredMembers}
              insuredMemberDetailsDummy={formData?.insuredMemberDetails}
              onChangeMemberDetails={handleMemberDetailsChange}
              logSelection={logSelection}
              control={item}
              checkboxOptions={item.selectCheckboxOptions}
              formIndex={formIndex}
              appendInsuredMember={appendInsuredMember}
              dynamicFormData={formData}
              familyPair={familyPair}
              setFamilyPair={setFamilyPair}
              selectedFamilyPair={selectedFamilyPair}
              setSelectedFamilyPair={setSelectedFamilyPair}
              kidCount={kidCount}
              partnerId={partnerId}
              productId={productId}
              proposerGender={formData?.proposerGender}
            />
          );
        case "questionnaire":
          if (item?.subControls) {
            return (
              <>
                <Questionnaire
                  name={name}
                  label={label}
                  setOpenBottomSheet={setOpenBottomSheet}
                  handleSelect={showOverlay}
                  formData={formData} // *To show Self Spouse or any other member that has answered questions
                />
              </>
            );
          } else if (item?.innerControls) {
            return (
              <View
                style={{
                  gap: 16,
                  borderWidth: 0.5,
                  borderColor: "#999",
                  borderRadius: 14,
                  paddingVertical: scale(13),
                  paddingHorizontal: scale(8),
                }}
              >
                {item?.innerControls?.map((innerControl) => {
                  const isVisible = innerControl?.visible ?? true;
                  if (!isVisible) return null;

                  const value = formData?.[coverName]?.["addOnDetails"]?.[
                    chronicMember
                  ]?.find((itemObj) =>
                    Object.keys(itemObj?.[item?.name] ?? {}).includes(
                      innerControl?.name
                    )
                  )?.[item?.name]?.[innerControl?.name];
                  const isRequired = innerControl?.validators?.some(
                    (validator) => validator?.required
                  );
                  const errorMessage =
                    allErrors[chronicMember]?.[item?.name]?.[innerControl?.name]
                      ?.message ||
                    innerControl?.validators?.find((v) => v.required)?.message;
                  const hasError =
                    allErrors[chronicMember]?.[item?.name]?.[
                      innerControl?.name
                    ];
                  const shakeAnim = hasError
                    ? shakeAnimation
                    : new Animated.Value(0);

                  return (
                    <RenderInput
                      key={innerControl?.name} // Ensure a unique key
                      item={{
                        ...innerControl,
                        value,
                        required: isRequired,
                        message: errorMessage,
                      }}
                      shakeAnimation={shakeAnim}
                      setFormData={setFormData}
                      formData={formData}
                      hasError={hasError}
                      onChange={(key, value) => {
                        setCoversValidations((prev) => ({
                          ...prev,
                          [chronicMember]: {
                            ...prev?.[chronicMember],
                            [item?.name]: {
                              ...prev?.[chronicMember]?.[item?.name],
                              [key]: false,
                            },
                          },
                        }));
                        updateAddCovers(
                          coverName,
                          key,
                          value,
                          chronicMember,
                          null,
                          item?.name
                        );
                      }}
                    />
                  );
                })}
              </View>
            );
          }
        case "chronicquestionnaire":
          return (
            <ChronicQuestionnaireComponent
              name={name}
              label={label}
              subControls={item?.subControls}
              formData={formData}
              setFormData={setFormData}
              errors={allErrors}
              setFormJsonData={setFormJsonData}
              updateChronicQuestions={updateChronicQuestions}
              shakeAnimation={shakeAnimation}
              setValidationMessages={setValidationMessages}
            />
          );
        case "paragraph":
          let paragraphStyle = {};
          if (styles[name]) {
            paragraphStyle = styles[name];
          } else {
            paragraphStyle = styles.paragraph;
          }
          if (label?.includes("{{emailId}}")) {
            const parts = label.split("{{emailId}}");

            return (
              <Text style={paragraphStyle}>
                {parts[0]}
                {formData?.emailId && (
                  <Text style={styles.highlightedText}>{formData.emailId}</Text>
                )}
                {parts[1]}
              </Text>
            );
          }

          return <Text style={paragraphStyle}>{label}</Text>;
        case "custom-radio":
          return (
            <CustomRadio
              value={value || selectedPremiumAmount}
              name={name}
              radioOptions={radioOptions}
              formData={formData}
              setFormData={setFormData}
              premiumLoading={premiumLoading}
            />
          );
        case "combinedCheckbox":
          let checkboxControl = item?.subControls?.find(
            (obj) => obj?.type == "checkbox"
          );
          // console.log(
          //   formData?.[item?.name]?.[checkboxControl?.name],
          //   " ::: Heyyy"
          // );
          return item?.visible && item?.name === "waitingPED" ? (
            <DropdownComponent
              label={item?.subControls[0]?.label}
              onValueChange={(value) => {
                setFormData((prev) => ({
                  ...prev,
                  [item?.name]: {
                    ...prev?.[item?.name],
                    [item?.subControls[0]?.name]: value,
                  },
                }));
                global.changeControlVisibility("next", false);
                global.changeControlVisibility("recalculate", true);
              }}
              options={item?.subControls[0]?.options}
              selectedValue={
                formData?.[item?.name]?.[item?.subControls[0]?.name]
              }
            />
          ) : (
            <CombinedCheckbox
              key={formData?.[item?.name]?.[checkboxControl?.name]}
              formControl={item}
              showOverlay={showOverlay}
              checked={formData?.[item?.name]?.[checkboxControl?.name]}
              setChecked={(checked) =>
                handleCheckbox(checked, checkboxControl?.name)
              }
            />
          );
        case "fileupload":
          return (
            <FileUpload
              handleUpload={handleUpload}
              control={item}
              fileName={formData?.[item?.name]}
              handleUploadDelete={handleFileDelete}
              value={value}
            />
          );
        case "editableInfo":
          return <EditableInfo label={label} value={juspayUrl} />;
        case "image":
          const imageStyle = {
            width: "100%",
            resizeMode: "contain",
            marginTop: 10,
          };
          if (item.name === "confirmation") {
            imageStyle.height = 200;
          }
          return images[item.images[0].src] &&
            item.images[0].src === "assets/Img/mobileScreen.png" ? (
            <DownloadApp image={images[item.images[0].src]} />
          ) : (
            images[item.images[0].src] && (
              <Image source={images[item.images[0].src]} style={imageStyle} />
            )
          );
        case "summary":
          return (
            <View style={styles.policyDetailItem}>
              <Text style={styles.policyLabel}>{label}</Text>
              <Text style={styles.policyValue}>
                {value && value != "" && value != " " ? value : "---"}
              </Text>
            </View>
          );
        case "displaycovers":
          return addOns?.length > 0 ? (
            <View>
              <Text style={styles.policyLabel}>{label}</Text>
              <View style={styles.coversContainer}>
                {addOns.map((cover, index) => (
                  <View key={index} style={styles.coverBox}>
                    <Text style={styles.coverText}>{cover}</Text>
                  </View>
                ))}
              </View>
            </View>
          ) : null;
        case "banner":
          return (
            <View style={{ gap: 22 }}>
              {dynamicControls?.map(
                (allSubForm, dyIndex) =>
                  dyIndex != 0 && (
                    <View style={styles.proposerCard}>
                      <View style={styles.proposerCardHeader}>
                        <Text style={styles.proposerHeaderText}>
                          {formData.insuredMemberDetails[dyIndex - 1]?.relation}
                        </Text>
                      </View>
                      <View style={styles.infoGrid}>
                        {allSubForm.map((subControl, index) => {
                          const isVisible = subControl?.visible;

                          if (!isVisible) return null;
                          if (subControl?.innerArrayControl) {
                            return null; // skip if innerArrayControl is present
                          } else if (subControl?.type === "paragraph") {
                            return null; // skip if type is paragraph
                          }

                          // If no innerArrayControl
                          return (
                            <View key={index} style={styles.infoColumn}>
                              <Text style={styles.infoGridLabel}>
                                {subControl.label}
                              </Text>
                              <Text style={styles.infoGridValue}>
                                {value[dyIndex - 1]
                                  ? subControl?.questionCondition
                                    ? hasTrueValue(dyIndex - 1)
                                      ? "Yes"
                                      : "No"
                                    : value[dyIndex - 1]?.[subControl?.name] ||
                                      "-"
                                  : "-"}
                              </Text>
                            </View>
                          );
                        })}
                        {/* Used to show pan Card for self*/}
                        {allSubForm &&
                          formData?.insuredMemberDetails &&
                          (() => {
                            const selfMemberIndex =
                              formData.insuredMemberDetails.findIndex(
                                (member) => member?.relation === "Self"
                              );

                            return dyIndex === selfMemberIndex + 1 ? (
                              <View style={styles.infoColumn}>
                                <Text style={styles.infoGridLabel}>
                                  PAN Number
                                </Text>
                                <Text style={styles.infoGridValue}>
                                  {formData?.panNo}
                                </Text>
                              </View>
                            ) : null;
                          })()}
                      </View>
                      <View style={styles.infoGrid}>
                        {allSubForm.map((subControl, index) => {
                          const isVisible = subControl?.visible;
                          if (!isVisible) return null;

                          if (subControl?.innerArrayControl) {
                            return subControl.innerArrayControl.flatMap(
                              (innerArrayItem, outerIndex) => {
                                if (outerIndex === 0) return null; // Skip the first item
                                const innerViews = innerArrayItem.map(
                                  (innerControl, innerIndex) => {
                                    const innerVisible = innerControl?.visible;
                                    if (!innerVisible) return null;
                                    return (
                                      <View
                                        key={`${index}-${outerIndex}-${innerIndex}`}
                                        style={styles.infoColumn}
                                      >
                                        <Text style={styles.infoGridLabel}>
                                          {innerControl.label}
                                        </Text>
                                        <Text style={styles.infoGridValue}>
                                          {value[dyIndex - 1]
                                            ? innerControl?.questionCondition
                                              ? hasTrueValue(dyIndex - 1)
                                                ? "Yes"
                                                : "No"
                                              : value[dyIndex - 1]?.[
                                                  subControl?.name
                                                ]?.[outerIndex - 1]?.[
                                                  innerControl?.name
                                                ] || "No"
                                            : "-"}
                                        </Text>
                                      </View>
                                    );
                                  }
                                );
                                const separator = (
                                  <View
                                    style={{
                                      width: "100%",
                                      marginVertical: 15,
                                    }}
                                    key={`separator-${outerIndex}`}
                                  >
                                    <Divider bold style={styles.divider} />
                                  </View>
                                );

                                return [...innerViews, separator];
                              }
                            );
                          } else if (subControl?.type === "paragraph") {
                            return (
                              <View
                                style={{ marginBottom: 18, width: "100%" }}
                                key={index}
                              >
                                <Text style={styles.bannerParagraph}>
                                  {subControl.label}
                                </Text>
                                <View
                                  style={{
                                    width: "100%",
                                    marginTop: 5,
                                  }}
                                  key={index}
                                >
                                  <Divider bold style={styles.divider} />
                                </View>
                              </View>
                            );
                          }

                          // If no innerArrayControl
                          return null;
                        })}
                      </View>
                      {allSubForm &&
                        formData?.insuredMemberDetails &&
                        (() => {
                          if (
                            formData?.insuredMemberDetails?.[dyIndex - 1]
                              ?.covers
                          ) {
                            return (
                              <View
                                style={{
                                  paddingHorizontal: 14,
                                  paddingBottom: 14,
                                }}
                              >
                                <Text style={styles.policyLabel}>
                                  Optional Covers
                                </Text>
                                <View style={styles.coversContainer}>
                                  {formData?.insuredMemberDetails?.[
                                    dyIndex - 1
                                  ]?.covers?.map((cover, index) => (
                                    <View key={index} style={styles.coverBox}>
                                      <Text style={styles.coverText}>
                                        {cover?.coverName}
                                      </Text>
                                    </View>
                                  ))}
                                </View>
                              </View>
                            );
                          } else return null;
                        })()}
                    </View>
                  )
              )}
            </View>
          );
        case "tabview":
          return (
            <TabView
              dynamicControls={dynamicControls}
              selectedTab={selectedTab}
              setSelectedTab={setSelectedTab}
              shakeAnimation={shakeAnimation}
              errors={allErrors}
              scrollOffset={scrollOffset}
              onChange={handleInputChange}
              formData={formData}
              setMemberKey={setMemberKey}
              hospiCashData={hospiCashData}
              setHospiCashData={setHospiCashData}
              setFormData={setFormData}
              setFormJsonData={setFormJsonData}
              setValidationMessages={setValidationMessages}
              formJsonData={formJsonData}
              handleFileUpload={handleFileUpload}
              handleFileDelete={handleFileDelete}
            />
          );
        case "details":
          return (
            <View style={{ gap: 16 }}>
              {dynamicControls?.map((allSubForm, formIndex) => {
                const foundObject = allSubForm.find(
                  (item) => item.name === "relation"
                );
                let matchingIndex;
                if (foundObject?.value) {
                  matchingIndex = formData?.insuredMemberDetails?.findIndex(
                    (member) => member?.relation === foundObject?.value
                  );
                }

                return (
                  formIndex != 0 &&
                  allSubForm.map((subControl, index) => {
                    // console.log(allErrors[subControl?.name], "HELLO ERROR");
                    const isVisible = subControl?.visible;
                    // const value = formData[subControl.name];
                    const value =
                      formData?.insuredMemberDetails?.[matchingIndex]?.[
                        subControl.name
                      ];
                    const isRequired = subControl.validators?.some(
                      (validator) => validator.required
                    );
                    const errorMessage =
                      allErrors?.[name]?.[formIndex - 1]?.[subControl?.name]
                        ?.message ||
                      subControl.validators?.find((v) => v.required)?.message;
                    const hasError =
                      allErrors?.[name]?.[formIndex - 1]?.[subControl?.name];
                    const shakeAnim = hasError
                      ? shakeAnimation
                      : new Animated.Value(0);

                    return (
                      isVisible && (
                        <RenderInput
                          key={index}
                          item={{
                            ...subControl,
                            value: value,
                            required: isRequired,
                            message: errorMessage,
                          }}
                          shakeAnimation={shakeAnimation}
                          hasError={hasError}
                          setValidationMessages={setValidationMessages}
                          scrollOffset={scrollOffset}
                          onChange={handleInputChange}
                          formData={formData}
                          insuredMemberIndex={matchingIndex}
                        />
                      )
                    );
                  })
                );
              })}
            </View>
          );
        case "hospiCashInfo":
          let memberKey;
          // console.log("heyy index ", hospiCashData, insuredMemberIndex);
          if (
            hospiCashData?.hospiCashTab === insuredMemberIndex ||
            hospiCashData?.hospiCashTab == -1
          ) {
            return (
              <View style={{ gap: 16 }}>
                <Text style={styles.title}>{item?.label}</Text>
                {subControls?.map((allSubForm, index) => (
                  <View key={index} style={styles.mainHospitalCashCoverCard}>
                    {allSubForm.map((subControl, idx) => {
                      if (subControl?.name === "memberCover") {
                        memberKey = subControl?.label;
                      }
                      const isVisible = subControl?.visible;
                      const value =
                        formData?.insuredMemberDetails[insuredMemberIndex]
                          ?.hospiCashCoverDetails[index]?.[subControl.name];
                      const isRequired = subControl.validators?.some(
                        (validator) => validator.required
                      );
                      const errorMessage =
                        allErrors?.[name]?.[index]?.[subControl?.name]
                          ?.message ||
                        subControl.validators?.find((v) => v.required)?.message;
                      const hasError =
                        allErrors?.[name]?.[index]?.[subControl?.name];
                      const shakeAnim = hasError
                        ? shakeAnimation
                        : new Animated.Value(0);

                      return (
                        isVisible && (
                          <RenderInput
                            key={idx}
                            item={{
                              ...subControl,
                              value,
                              required: isRequired,
                              message: errorMessage,
                            }}
                            shakeAnimation={shakeAnim}
                            hasError={hasError}
                            scrollOffset={scrollOffset}
                            onChange={handleHospiCashChange}
                            formData={formData}
                            insuredMemberIndex={index}
                            checkBoxType={"type6"}
                            setFormData={setFormData}
                            renderItemPayload={{
                              memberIndex: insuredMemberIndex,
                              coverMemberName: memberKey,
                              radioBtnType: "type6",
                              coverIndex: index,
                            }}
                            hospiCashData={hospiCashData}
                            setHospiCashData={setHospiCashData}
                          />
                        )
                      );
                    })}
                  </View>
                ))}
              </View>
            );
          } else {
            return null;
          }

        case "multipleselect":
          const onChangeMethod = (value) => {
            if (insuredMemberIndex >= 0) {
              onChange(insuredMemberIndex, name, value);
            } else {
              onChange(name, value);
            }
          };
          return (
            <CustomMultipleCheckbox
              value={value}
              label={label}
              options={options}
              handleChangeupdate={onChangeMethod}
              scrollOffset={scrollOffset}
              required={required}
            />
          );
        case "line":
          if (label) {
            return (
              <View style={styles.dividerContainer}>
                <Text style={styles.dividerLabel}>{label}</Text>
                <Divider bold style={styles.divider} />
              </View>
            );
          } else if (
            formJsonData &&
            formJsonData?.formTitle === "Insurance Details"
          ) {
            return <Divider bold style={styles.divider} />;
          }
          break;
        case "claimInfo":
          const handleDelete = (index, memberIndex, controlName) => {
            // console.log("claimIndex: ", index, controlName, insuredMemberIndex);
            setFormData((prev) => {
              const updatedFormData = {
                ...prev,
                insuredMemberDetails: prev?.insuredMemberDetails?.map(
                  (member, index) => {
                    if (index === insuredMemberIndex) {
                      const updatedParentArray = [
                        ...(member[controlName] || []),
                      ];
                      updatedParentArray.splice(index - 1, 1);
                      return {
                        ...member,
                        [controlName]: updatedParentArray,
                      };
                    }
                    return member;
                  }
                ),
              };
              return updatedFormData;
            });
            setFormJsonData((prevState) => {
              let updatedFormData = {
                ...prevState,
                formSections: prevState?.formSections?.map((section) => {
                  return {
                    ...section,
                    formControls: section?.formControls?.map((control) => {
                      if (
                        control?.dynamicControls &&
                        memberIndex != null &&
                        memberIndex != undefined &&
                        control?.dynamicControls?.length > memberIndex
                      ) {
                        if (control?.dynamicControls[memberIndex + 1]) {
                          return {
                            ...control,
                            dynamicControls: control?.dynamicControls?.map(
                              (dynamicControl, dIndex) => {
                                if (dIndex === memberIndex + 1) {
                                  const newDynamicControl = _.cloneDeep(
                                    dynamicControl
                                  ).map((dynamicInnerControl) => {
                                    if (
                                      dynamicInnerControl?.name ===
                                        controlName &&
                                      Array.isArray(
                                        dynamicInnerControl?.innerArrayControl
                                      )
                                    ) {
                                      if (
                                        index ===
                                        dynamicInnerControl.innerArrayControl
                                          .length -
                                          1
                                      ) {
                                        const tempControl = _.cloneDeep(
                                          dynamicInnerControl
                                            .innerArrayControl[0]
                                        );

                                        const secondLastIndex =
                                          dynamicInnerControl.innerArrayControl
                                            .length - 2;
                                        dynamicInnerControl.innerArrayControl[
                                          secondLastIndex
                                        ]?.push(
                                          tempControl.find(
                                            (item) =>
                                              item?.name === "addPolicies"
                                          )
                                        );
                                      }
                                      dynamicInnerControl.innerArrayControl.splice(
                                        index,
                                        1
                                      );
                                    }
                                    return dynamicInnerControl;
                                  });

                                  return newDynamicControl;
                                }

                                return _.cloneDeep(dynamicControl);
                              }
                            ),
                          };
                        }
                      }
                      return control;
                    }),
                  };
                }),
              };
              return updatedFormData;
            });
          };
          const handleClaimInfoChange = (key, value, parent, claimIndex) => {
            // console.log("claimIndex: ", claimIndex);
            setFormData((prev) => {
              const updatedFormData = {
                ...prev,
                insuredMemberDetails: prev?.insuredMemberDetails?.map(
                  (member, index) => {
                    if (index === insuredMemberIndex) {
                      const updatedParentArray = [...(member[parent] || [])];
                      const updatedClaim = {
                        ...updatedParentArray[claimIndex - 1],
                        [key]: value,
                      };
                      updatedParentArray[claimIndex - 1] = updatedClaim;

                      return {
                        ...member,
                        [parent]: updatedParentArray,
                      };
                    }
                    return member;
                  }
                ),
              };
              return updatedFormData;
            });
          };
          if (item?.innerArrayControl) {
            return (
              <View
                style={{
                  gap: 16,
                }}
              >
                {item?.innerArrayControl?.map((innerControls, idx) => {
                  if (idx > 0) {
                    return (
                      <View
                        key={`innerControlGroup-${idx}`}
                        style={{
                          gap: 16,
                          position: "relative",
                        }}
                      >
                        {idx > 1 && (
                          <View style={styles.claimInfoDeleteButtonContainer}>
                            <TouchableOpacity
                              style={styles.claimInfoDeleteButton}
                              onPress={() =>
                                handleDelete(
                                  idx,
                                  insuredMemberIndex,
                                  item?.name
                                )
                              }
                            >
                              <DELETE_ICON_RED />
                            </TouchableOpacity>
                          </View>
                        )}

                        {innerControls?.map((innerControl, index) => {
                          const isVisible = innerControl?.visible ?? true;
                          if (!isVisible) return null;
                          const value =
                            formData?.insuredMemberDetails[
                              insuredMemberIndex
                            ]?.[item?.name]?.[idx - 1]?.[innerControl?.name];
                          const isRequired = innerControl.validators?.some(
                            (validator) => validator.required
                          );
                          const errorMessage =
                            allErrors?.[innerControl?.name]?.message ||
                            innerControl?.validators?.find((v) => v.required)
                              ?.message;
                          const hasError = allErrors?.[innerControl?.name];
                          const shakeAnim = hasError
                            ? shakeAnimation
                            : new Animated.Value(0);
                          let claimInfoPayload = {
                            selectedObj: {},
                            visibility: null,
                            controlName: item?.name,
                            memberIndex: insuredMemberIndex,
                            innerControlIndex: idx,
                          };

                          return (
                            <RenderInput
                              // key={innerControl?.name}
                              key={`${innerControl?.name}-${index}`}
                              item={{
                                ...innerControl,
                                value,
                                required: isRequired,
                                message: errorMessage,
                              }}
                              shakeAnimation={shakeAnim}
                              setFormData={setFormData}
                              formData={formData}
                              hasError={hasError}
                              onChange={(key, value) => {
                                // console.log(
                                //   "key, value",
                                //   key,
                                //   value,
                                //   "insuredMemberDetails",
                                //   item?.name,
                                //   idx,
                                //   innerControl?.name
                                // );
                                handleClaimInfoChange(
                                  key,
                                  value,
                                  item?.name,
                                  idx
                                );
                              }}
                              renderItemPayload={claimInfoPayload}
                            />
                          );
                        })}
                      </View>
                    );
                  }
                })}
              </View>
            );
          }
          break;
        case "activePolicyInfo":
          const handleActivePolicyInfoChange = (
            key,
            value,
            parent,
            policyInfoIndex
          ) => {
            // console.log("policyInfoIndex: ", policyInfoIndex);
            setFormData((prev) => {
              const updatedFormData = {
                ...prev,
                insuredMemberDetails: prev?.insuredMemberDetails?.map(
                  (member, index) => {
                    if (index === insuredMemberIndex) {
                      const updatedParentArray = [...(member[parent] || [])];
                      const updatedPolicyInfo = {
                        ...updatedParentArray[policyInfoIndex - 1],
                        [key]: value,
                      };
                      updatedParentArray[policyInfoIndex - 1] =
                        updatedPolicyInfo;

                      return {
                        ...member,
                        [parent]: updatedParentArray,
                      };
                    }
                    return member;
                  }
                ),
              };
              return updatedFormData;
            });
            setValidationMessages((prev) => {
              const updatedErrors = {
                ...prev,
                insuredMemberDetails: prev?.insuredMemberDetails?.map(
                  (member, index) => {
                    if (index === insuredMemberIndex) {
                      const updatedParentArray = [...(member[parent] || [])];
                      const updatedPolicyInfo = {
                        ...updatedParentArray[policyInfoIndex],
                        [key]: false,
                      };
                      updatedParentArray[policyInfoIndex] = updatedPolicyInfo;

                      return {
                        ...member,
                        [parent]: updatedParentArray,
                      };
                    }
                    return member;
                  }
                ),
              };
              return updatedErrors;
            });
          };
          if (item?.innerArrayControl) {
            return (
              <View
                style={{
                  gap: 16,
                }}
              >
                {item?.innerArrayControl?.map((innerControls, idx) => {
                  if (idx > 0) {
                    return (
                      <View
                        key={`innerControlGroup-${idx}`}
                        style={{
                          gap: 16,
                        }}
                      >
                        {innerControls?.map((innerControl, index) => {
                          const isVisible = innerControl?.visible ?? true;
                          if (!isVisible) return null;
                          const value =
                            formData?.insuredMemberDetails[
                              insuredMemberIndex
                            ]?.[item?.name]?.[idx - 1]?.[innerControl?.name];
                          const isRequired = innerControl.validators?.some(
                            (validator) => validator.required
                          );
                          const errorMessage =
                            allErrors?.["activePolicyDetails"]?.[idx]?.[
                              innerControl?.name
                            ]?.message ||
                            innerControl?.validators?.find((v) => v.required)
                              ?.message;
                          const hasError =
                            allErrors?.["activePolicyDetails"]?.[idx]?.[
                              innerControl?.name
                            ];
                          const shakeAnim = hasError
                            ? shakeAnimation
                            : new Animated.Value(0);
                          let activePolicyInfoPayload = {
                            memberIndex: insuredMemberIndex,
                          };
                          return (
                            <RenderInput
                              // key={innerControl?.name}
                              key={`${innerControl?.name}-${index}`}
                              item={{
                                ...innerControl,
                                value,
                                required: isRequired,
                                message: errorMessage,
                              }}
                              shakeAnimation={shakeAnim}
                              setFormData={setFormData}
                              formData={formData}
                              hasError={hasError}
                              onChange={(insuredMemberIndex, key, value) => {
                                // console.log(
                                //   "key, value",
                                //   key,
                                //   value,
                                //   "insuredMemberDetails",
                                //   item?.name,
                                //   innerControl?.name,
                                //   insuredMemberIndex
                                // );
                                handleActivePolicyInfoChange(
                                  key,
                                  value,
                                  item?.name,
                                  idx
                                );
                                if (key === "portingABHIPolicy") {
                                  if (value == "Y") {
                                    Toast.show({
                                      type: "error",
                                      position: "bottom",
                                      text1: `Port will not be allowed for the proposal.`,
                                      visibilityTime: 2000,
                                      bottomOffset: 100,
                                      swipeable: false,
                                    });
                                    global.changeControlDisability(
                                      "next",
                                      true
                                    );
                                  } else if (value == "N") {
                                    global.changeControlDisability(
                                      "next",
                                      false
                                    );
                                  }
                                }
                              }}
                              insuredMemberIndex={insuredMemberIndex}
                              renderItemPayload={activePolicyInfoPayload}
                            />
                          );
                        })}
                      </View>
                    );
                  }
                })}
              </View>
            );
          }
          break;
        case "portabilityInfo":
          const handlePortabilityPolicyDelete = (
            policyIndex,
            memberIndex,
            controlName
          ) => {
            // console.log(
            //   "claimIndex: ",
            //   policyIndex,
            //   controlName,
            //   insuredMemberIndex
            // );
            setFormData((prev) => {
              const updatedFormData = {
                ...prev,
                insuredMemberDetails: prev?.insuredMemberDetails?.map(
                  (member, index) => {
                    if (index === insuredMemberIndex) {
                      const updatedParentArray = [
                        ...(member[controlName] || []),
                      ];
                      updatedParentArray.splice(policyIndex - 1, 1);
                      return {
                        ...member,
                        [controlName]: updatedParentArray,
                      };
                    }
                    return member;
                  }
                ),
              };
              return updatedFormData;
            });
            setFormJsonData((prevState) => {
              let updatedFormData = {
                ...prevState,
                formSections: prevState?.formSections?.map((section) => {
                  return {
                    ...section,
                    formControls: section?.formControls?.map((control) => {
                      if (
                        control?.dynamicControls &&
                        memberIndex != null &&
                        memberIndex != undefined &&
                        control?.dynamicControls?.length > memberIndex
                      ) {
                        if (control?.dynamicControls[memberIndex + 1]) {
                          return {
                            ...control,
                            dynamicControls: control?.dynamicControls?.map(
                              (dynamicControl, dIndex) => {
                                if (dIndex === memberIndex + 1) {
                                  const newDynamicControl = _.cloneDeep(
                                    dynamicControl
                                  ).map((dynamicInnerControl) => {
                                    if (
                                      dynamicInnerControl?.name ===
                                        controlName &&
                                      Array.isArray(
                                        dynamicInnerControl?.innerArrayControl
                                      )
                                    ) {
                                      if (
                                        policyIndex ===
                                        dynamicInnerControl.innerArrayControl
                                          .length -
                                          1
                                      ) {
                                        const tempControl = _.cloneDeep(
                                          dynamicInnerControl
                                            .innerArrayControl[0]
                                        );

                                        const secondLastIndex =
                                          dynamicInnerControl.innerArrayControl
                                            .length - 2;
                                        dynamicInnerControl.innerArrayControl[
                                          secondLastIndex
                                        ]?.push(
                                          tempControl.find(
                                            (item) =>
                                              item?.name === "addPolicies"
                                          )
                                        );
                                      }
                                      dynamicInnerControl.innerArrayControl.splice(
                                        policyIndex,
                                        1
                                      );
                                    }
                                    return dynamicInnerControl;
                                  });

                                  return newDynamicControl;
                                }

                                return _.cloneDeep(dynamicControl);
                              }
                            ),
                          };
                        }
                      }
                      return control;
                    }),
                  };
                }),
              };
              return updatedFormData;
            });
          };
          if (item?.innerArrayControl) {
            return (
              <View
                style={{
                  gap: 16,
                }}
              >
                {item?.innerArrayControl?.map((innerControls, idx) => {
                  if (idx > 0) {
                    return (
                      <View
                        key={`innerControlGroup-${idx}`}
                        style={{
                          gap: 16,
                          position: "relative",
                        }}
                      >
                        {idx > 1 && (
                          <View
                            style={styles.portabilityInfoDeleteButtonContainer}
                          >
                            <TouchableOpacity
                              style={styles.deleteButton}
                              onPress={() =>
                                handlePortabilityPolicyDelete(
                                  idx,
                                  insuredMemberIndex,
                                  item?.name
                                )
                              }
                            >
                              <DELETE_ICON_RED />
                            </TouchableOpacity>
                          </View>
                        )}
                        {innerControls?.map((innerControl, index) => {
                          const isVisible = innerControl?.visible ?? true;
                          if (!isVisible) return null;
                          const value =
                            formData?.insuredMemberDetails[
                              insuredMemberIndex
                            ]?.[item?.name]?.[idx - 1]?.[innerControl?.name];
                          const isRequired = innerControl.validators?.some(
                            (validator) => validator.required
                          );
                          const errorMessage =
                            allErrors?.["previousPolicyDetails"]?.[idx]?.[
                              innerControl?.name
                            ]?.message ||
                            innerControl?.validators?.find((v) => v.required)
                              ?.message;
                          const hasError =
                            allErrors?.["previousPolicyDetails"]?.[idx]?.[
                              innerControl?.name
                            ];
                          const shakeAnim = hasError
                            ? shakeAnimation
                            : new Animated.Value(0);
                          let activePolicyInfoPayload = {
                            memberIndex: insuredMemberIndex,
                          };
                          return (
                            <RenderInput
                              // key={innerControl?.name}
                              key={`${innerControl?.name}-${index}`}
                              item={{
                                ...innerControl,
                                value,
                                required: isRequired,
                                message: errorMessage,
                              }}
                              shakeAnimation={shakeAnim}
                              setFormData={setFormData}
                              formData={formData}
                              hasError={hasError}
                              onChange={(insuredMemberIndex, key, value) => {
                                // console.log(
                                //   "key, value",
                                //   key,
                                //   value,
                                //   "insuredMemberDetails",
                                //   item?.name,
                                //   innerControl?.name,
                                //   insuredMemberIndex
                                // );
                                global.handlePortabilityInfoChange(
                                  key,
                                  value,
                                  item?.name,
                                  idx - 1,
                                  insuredMemberIndex
                                );
                              }}
                              insuredMemberIndex={insuredMemberIndex}
                              renderItemPayload={{
                                selectedObj: {},
                                visibility: null,
                                controlName: item?.name,
                                memberIndex: insuredMemberIndex,
                                innerControlIndex: idx,
                              }}
                              formJsonData={formJsonData}
                              parentIndex={idx - 1}
                            />
                          );
                        })}
                      </View>
                    );
                  }
                })}
              </View>
            );
          }
          break;
        case "questionnaireSummary":
          return <MedicalQuestionnaireSummary userQuestion={userQuestion} />;
        case "timer":
          return <TimerComponent />;
        default:
          return null;
      }
    };

    return type != "button" ? (
      <Animated.View
        ref={ref}
        style={{ transform: [{ translateX: shakeAnimation }], width: "100%" }}
      >
        {renderInputComponent()}
        {hasError && <Text style={styles.errorText}>{message}</Text>}
      </Animated.View>
    ) : (
      renderInputComponent()
    );
  }
);

const TabView = ({
  dynamicControls,
  selectedTab,
  setSelectedTab,
  shakeAnimation,
  errors,
  scrollOffset,
  onChange,
  formData,
  setMemberKey,
  hospiCashData,
  setHospiCashData,
  setFormData,
  setFormJsonData,
  setValidationMessages,
  formJsonData,
  handleFileUpload,
  handleFileDelete,
}) => {
  const imageMapping = {
    "assets/Self.png": require("../../../assets/Self.png"),
    "assets/Spouse.png": require("../../../assets/Spouse.png"),
    "assets/Son.png": require("../../../assets/Son.png"),
    "assets/Daughter.png": require("../../../assets/Daughter.png"),
    "assets/Father.png": require("../../../assets/Father.png"),
    "assets/Mother.png": require("../../../assets/Mother.png"),
  };

  let updateMember = [];
  updateMember = formData?.insuredMemberDetails.map((member) => {
    return {
      name: member?.relation,
      imagePath: member?.relationshipType
        ? JSON.parse(member?.relationshipType)?.imagePath
        : "",
    };
  });
  const memberDetails = useMemo(() => {
    if (
      Array.isArray(formData?.insuredMemberDetails) &&
      formData?.insuredMemberDetails.length > selectedTab
    ) {
      return formData?.insuredMemberDetails[selectedTab] || {};
    }
    return {};
  }, [formData, selectedTab]);

  const getImageSource = (member) => {
    if (member.imagePath && imageMapping[member.imagePath]) {
      return imageMapping[member.imagePath];
    }

    const relationMatch = Object.keys(imageMapping).find((key) => {
      const extractedName = key.replace("assets/", "").replace(".png", "");
      return member?.name?.includes(extractedName) || null;
    });

    return relationMatch ? imageMapping[relationMatch] : null;
  };

  // console.log("ERRORS", errors);

  // Updating member key whenever the selected tab changes
  useEffect(() => {
    setMemberKey(updateMember[selectedTab]?.name || null);
  }, [selectedTab, updateMember, setMemberKey]);

  return (
    <View>
      <View style={{ gap: 16 }}>
        <ScrollView
          showsHorizontalScrollIndicator={false}
          horizontal
          contentContainerStyle={{
            paddingVertical: verticalScale(8),
            paddingLeft: scale(2),
            paddingRight: scale(12),
            gap: moderateScale(15),
          }}
        >
          {updateMember?.map((member, index) => (
            <TouchableOpacity
              key={index}
              onPress={() => setSelectedTab(index)}
              style={[
                styles.tab,
                {
                  backgroundColor:
                    selectedTab === index ? "#FEE0DD" : "#F1F3F6",
                },
              ]}
            >
              <Image
                style={{
                  width: spacingModerateScale.m5,
                  height: spacingModerateScale.m5,
                }}
                source={getImageSource(member)}
              />
              <Text
                style={[
                  styles.tabText,
                  {
                    color:
                      selectedTab === index
                        ? colors.primaryColors.vibrantRed
                        : colors.primaryColors.darkGray,
                  },
                ]}
              >
                {member.name}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
        {dynamicControls.map(
          (allSubForm, index) =>
            selectedTab + 1 === index &&
            allSubForm.map((subControl, idx) => {
              const isVisible = subControl?.visible;
              const value = memberDetails[subControl?.name];
              const isRequired = subControl.validators?.some(
                (validator) => validator.required
              );
              const errorMessage =
                errors?.["insuredMemberDetails"]?.[index - 1]?.[
                  subControl?.name
                ]?.message ||
                subControl.validators?.find((v) => v.required)?.message;
              const hasError =
                errors?.["insuredMemberDetails"]?.[index - 1]?.[
                  subControl?.name
                ];
              const memberErrors =
                errors?.["insuredMemberDetails"]?.[index - 1];
              const shakeAnim = hasError
                ? shakeAnimation
                : new Animated.Value(0);

              return (
                isVisible && (
                  <RenderInput
                    key={idx}
                    item={{
                      ...subControl,
                      value,
                      required: isRequired,
                      message: errorMessage,
                    }}
                    shakeAnimation={shakeAnim}
                    hasError={hasError}
                    scrollOffset={scrollOffset}
                    onChange={onChange}
                    formData={formData}
                    setFormData={setFormData}
                    insuredMemberIndex={selectedTab}
                    hospiCashData={hospiCashData}
                    setHospiCashData={setHospiCashData}
                    setFormJsonData={setFormJsonData}
                    allErrors={memberErrors}
                    setValidationMessages={setValidationMessages}
                    formJsonData={formJsonData}
                    handleFileUpload={handleFileUpload}
                    handleFileDelete={handleFileDelete}
                  />
                )
              );
            })
        )}
      </View>
    </View>
  );
};

const ChronicQuestionnaireComponent = ({
  name,
  label,
  subControls,
  formData,
  setFormData,
  errors,
  updateChronicQuestions,
  shakeAnimation,
  setValidationMessages,
}) => {
  // console.log("ChronicQuestionnaireComponent", name, subControls);
  return (
    <View>
      {subControls?.map((subControl, index) => {
        if (index > 1) {
          return (
            <View key={index} style={{ gap: 18 }}>
              {subControl?.type === "checkbox" && (
                <View style={{ marginBottom: 10 }}>
                  <ProposerCheckBox
                    checked={!!formData?.[name]?.[subControl?.name]}
                    setChecked={(item) => {}}
                    item={subControl}
                    RenderInsideComponent={({ item }) => (
                      <View style={styles.checkboxContentContainer}>
                        <Text style={styles.diseaseCheckboxLabel}>
                          {label + "/" + subControl?.label}
                        </Text>
                      </View>
                    )}
                    type={"type6"}
                    disabled={subControl?.disabled}
                  />
                </View>
              )}

              {subControl?.innerControls && subControl.visible && (
                <View style={{ gap: 18 }}>
                  {subControl?.innerControls.map((innerControl, idx) => {
                    const isVisible = innerControl?.visible;
                    const value =
                      formData[name]?.[subControl?.name]?.[innerControl.name];
                    const isRequired = innerControl.validators?.some(
                      (validator) => validator.required
                    );
                    const errorMessage =
                      errors?.[name]?.[subControl?.name]?.[innerControl.name] ||
                      innerControl.validators?.find((v) => v.required)?.message;
                    const hasError =
                      errors?.[name]?.[subControl?.name]?.[innerControl.name];
                    const shakeAnim = hasError
                      ? shakeAnimation
                      : new Animated.Value(0);

                    return (
                      isVisible && (
                        <RenderInput
                          key={idx}
                          item={{
                            ...innerControl,
                            value,
                            required: isRequired,
                            message: errorMessage,
                          }}
                          shakeAnimation={shakeAnim}
                          setFormData={setFormData}
                          formData={formData}
                          hasError={hasError}
                          onChange={(key, value) => {
                            // console.log(
                            //   "key, value",
                            //   key,
                            //   value,
                            //   name,
                            //   subControl?.name
                            // );
                            updateChronicQuestions(
                              name,
                              key,
                              value,
                              subControl?.name
                            );
                          }}
                          renderItemPayload={{
                            questionName: name,
                            member: subControl?.name,
                          }}
                          setValidationMessages={setValidationMessages}
                        />
                      )
                    );
                  })}
                </View>
              )}
            </View>
          );
        }
      })}
    </View>
  );
};

const HealthAndLifestyleContent = ({
  name,
  subControls,
  formData,
  setFormData,
  errors,
  setErrors,
  setFormJsonData,
  setOpenBottomSheet,
  updateProductQuestions,
  shakeAnimation,
  validateHealthAndLifestyleFormData,
}) => {
  const handleCheckbox = (checked, index, name) => {
    updateProductQuestions(name, subControls[index]?.name, checked);
    setFormJsonData((prevState) => {
      return {
        ...prevState,
        formSections: prevState.formSections.map((section) => {
          return {
            ...section,
            formControls: section.formControls.map((control) => {
              if (
                control?.subControls &&
                control?.type == "questionnaire" &&
                control?.name == name
              ) {
                control.subControls[index + 1].visible = checked;
                if (checked == true) {
                  return {
                    ...control,
                    subControls: control.subControls.map(
                      (subControl, subIndex) => {
                        if (subIndex === index + 1) {
                          // to select the control thats one ahead (current control => checkbox | next control => form)
                          let newInnerArrayControl =
                            subControl.innerArrayControl.map((innerArray) => {
                              return innerArray.map((innerItem) => ({
                                ...innerItem,
                              }));
                            });
                          if (newInnerArrayControl?.length <= 1) {
                            let updatedInnerArrayControl = [
                              ...newInnerArrayControl[0],
                            ];
                            // updatedInnerArrayControl[0].label = `label-${index}`;
                            newInnerArrayControl.push(updatedInnerArrayControl);
                            return {
                              ...subControl,
                              innerArrayControl: newInnerArrayControl,
                            };
                          } else {
                            return {
                              ...subControl,
                            };
                          }
                        }
                        return {
                          ...subControl,
                        };
                      }
                    ),
                  };
                } else {
                  return {
                    ...control,
                    subControls: control.subControls.map(
                      (subControl, subIndex) => {
                        if (subIndex === index + 1) {
                          // let newInnerArrayControl = [
                          //   ...subControl.innerArrayControl,
                          // ];
                          let updatedInnerArrayControl = [
                            [...subControl.innerArrayControl[0]],
                          ];
                          // updatedInnerArrayControl[0].label = `label-${index}`;
                          return {
                            ...subControl,
                            innerArrayControl: updatedInnerArrayControl,
                          };
                        }
                        return {
                          ...subControl,
                        };
                      }
                    ),
                  };
                }
              }
              return {
                ...control,
              };
            }),
          };
        }),
      };
    });
  };
  const handleAddDiseaseForm = (index, name) => {
    setFormJsonData((prevState) => {
      return {
        ...prevState,
        formSections: prevState.formSections.map((section) => {
          return {
            ...section,
            formControls: section.formControls.map((control) => {
              if (
                control?.subControls &&
                control?.type == "questionnaire" &&
                control?.name == name
              ) {
                return {
                  ...control,
                  subControls: control.subControls.map(
                    (subControl, subIndex) => {
                      if (subIndex === index) {
                        // let newInnerArrayControl = [
                        //   ...subControl.innerArrayControl,
                        // ];
                        // let newInnerArrayControl = [
                        //   ...subControl.innerArrayControl.map((innerArray) => {
                        //     return [...innerArray];
                        //   }),
                        // ];
                        let newInnerArrayControl =
                          subControl.innerArrayControl.map((innerArray) => {
                            return innerArray.map((innerItem) => ({
                              ...innerItem,
                            }));
                          });
                        let updatedInnerArrayControl = [
                          ...newInnerArrayControl[0],
                        ];
                        // updatedInnerArrayControl[0].label = `label-${Math.random()}`;
                        newInnerArrayControl.push(updatedInnerArrayControl);
                        return {
                          ...subControl,
                          innerArrayControl: newInnerArrayControl,
                        };
                      }
                      return {
                        ...subControl,
                      };
                    }
                  ),
                };
              }
              return {
                ...control,
              };
            }),
          };
        }),
      };
    });
  };
  const appendInnerArrayControls = (subcontrolName, index, name) => {
    // formData?.[name]?.[subcontrolName].forEach((form, idx) => {
    //   handleAddDiseaseForm(index + 1, name);
    // });
  };
  const handleDelete = (index, formCardIndex, subcontrolName) => {
    setFormData((prev) => {
      let updatedData = { ...prev[name] };

      if (Array.isArray(updatedData[subcontrolName])) {
        let updatedArray = [...updatedData[subcontrolName]];
        let deleteIndex = formCardIndex - 1;

        if (deleteIndex >= 0 && deleteIndex < updatedArray.length) {
          updatedArray.splice(deleteIndex, 1);
        } else {
          console.error(
            `Index ${deleteIndex} is out of bounds for ${subcontrolName}`
          );
          return prev;
        }

        return {
          ...prev,
          [name]: {
            ...updatedData,
            [subcontrolName]: updatedArray,
          },
        };
      } else {
        console.error(`${subcontrolName} is not an array`);
        return prev;
      }
    });
    setFormJsonData((prevState) => {
      return {
        ...prevState,
        formSections: prevState.formSections.map((section) => {
          return {
            ...section,
            formControls: section.formControls.map((control) => {
              if (control?.subControls && control?.type == "questionnaire") {
                return {
                  ...control,
                  subControls: control.subControls.map(
                    (subControl, subIndex) => {
                      if (subIndex === index) {
                        let newInnerArrayControl =
                          subControl.innerArrayControl.map((innerArray) =>
                            innerArray.map((innerItem) => ({
                              ...innerItem, // Ensure deep cloning of innerItem
                            }))
                          );
                        newInnerArrayControl.splice(formCardIndex, 1);
                        return {
                          ...subControl,
                          innerArrayControl: newInnerArrayControl,
                        };
                      }
                      return {
                        ...subControl,
                      };
                    }
                  ),
                };
              }
              return {
                ...control,
              };
            }),
          };
        }),
      };
    });
  };
  const handleDoneButton = (dynamicFormData, subControls) => {
    let errors = validateHealthAndLifestyleFormData(
      dynamicFormData,
      subControls
    );
    if (Object.keys(errors).length !== 0) {
      setErrors(errors);
      return;
    } else {
      setErrors({});
    }
    setOpenBottomSheet(false);
  };
  const checkboxCalled = useRef({});
  return (
    <View style={styles.bottomSheetContainer}>
      <View style={styles.bottomSheetHeaderSection}>
        <Text style={styles.bottomSheetHeading}>Add Disease</Text>
      </View>
      <View style={styles.bottomSheetFormSection}>
        {subControls?.map((subControl, index) => {
          if (index > 1) {
            if (subControl?.type === "checkbox") {
              let checkBoxValue = formData?.[name]?.[subControl?.name];
              if (
                checkBoxValue == true &&
                !checkboxCalled.current[subControl?.name]
              ) {
                // handleCheckbox(checkBoxValue, index, name);
                appendInnerArrayControls(
                  subControls[index + 1]?.name,
                  index,
                  name
                );
                checkboxCalled.current[subControl?.name] = true;
              }
              return (
                <View>
                  <ProposerCheckBox
                    checked={!!checkBoxValue}
                    setChecked={(item) =>
                      handleCheckbox(item?.marked, index, name)
                    }
                    item={subControl}
                    RenderInsideComponent={({ item }) => (
                      <View style={styles.checkboxContentContainer}>
                        <Text style={styles.diseaseCheckboxLabel}>
                          {subControl?.label}
                        </Text>
                      </View>
                    )}
                    type={"type6"}
                  />
                </View>
              );
            }
            if (subControl?.innerArrayControl && subControl.visible) {
              // console.log(subControl?.label, index);
              return (
                <View style={{ gap: 18 }}>
                  {subControl?.innerArrayControl.map(
                    (allSubForm, formCardIndex) => {
                      if (formCardIndex > 0) {
                        return (
                          <View style={styles.diseaseFormCard}>
                            {formCardIndex > 1 && (
                              <View style={styles.deleteButtonContainer}>
                                <TouchableOpacity
                                  style={styles.deleteButton}
                                  onPress={() =>
                                    handleDelete(
                                      index,
                                      formCardIndex,
                                      subControl?.name
                                    )
                                  }
                                >
                                  <DELETE_ICON_RED />
                                  {/* <Text style={styles.deleteButtonText}>
                                    Delete
                                  </Text> */}
                                </TouchableOpacity>
                              </View>
                            )}
                            {allSubForm.map((innerControl, idx) => {
                              // console.log("ssssssssss ", innerControl);
                              const isVisible = innerControl?.visible;

                              const value =
                                formData[name]?.[subControl?.name]?.[
                                  formCardIndex - 1
                                ]?.[innerControl.name];
                              const isRequired = innerControl.validators?.some(
                                (validator) => validator.required
                              );
                              const errorMessage =
                                errors[subControl?.name]?.[formCardIndex - 1]?.[
                                  innerControl.name
                                ]?.message ||
                                innerControl.validators?.find((v) => v.required)
                                  ?.message;
                              const hasError =
                                errors[subControl?.name]?.[formCardIndex - 1]?.[
                                  innerControl.name
                                ];
                              const shakeAnim = hasError
                                ? shakeAnimation
                                : new Animated.Value(0);
                              return (
                                isVisible && (
                                  <RenderInput
                                    key={idx}
                                    item={{
                                      ...innerControl,
                                      value,
                                      required: isRequired,
                                      message: errorMessage,
                                    }}
                                    shakeAnimation={shakeAnim}
                                    setFormData={setFormData}
                                    formData={formData}
                                    hasError={hasError}
                                    onChange={(key, value) => {
                                      setErrors((prevErrors) => ({
                                        ...prevErrors,
                                        [subControl?.name]: prevErrors[
                                          subControl?.name
                                        ]?.map((entry, idx) =>
                                          idx === formCardIndex - 1
                                            ? {
                                                ...entry,
                                                [innerControl?.name]: false,
                                              }
                                            : entry
                                        ),
                                      }));
                                      updateProductQuestions(
                                        name,
                                        key,
                                        value,
                                        subControl?.name,
                                        formCardIndex - 1
                                      );
                                    }}
                                    isHealthAndLifestyle={true}
                                  />
                                )
                              );
                            })}
                          </View>
                        );
                      }
                    }
                  )}
                  {subControl?.innerArrayControl.length > 1 && (
                    <View style={styles.bottomSheetAddBtnContainer}>
                      <GenericButton
                        title={"Add"}
                        onPress={() => handleAddDiseaseForm(index, name)}
                        mainContainerStyle={styles.smallBtnContainer}
                        textStyles={styles.btnText}
                        disabled={false}
                        disabledBackgroundColor="#767D93"
                      />
                    </View>
                  )}
                </View>
              );
            }
            if (subControl?.type === "button") {
              return (
                <View style={styles.bottomSheetDoneBtnContainer}>
                  <GenericButton
                    title={"Done"}
                    onPress={() =>
                      handleDoneButton(formData[name], subControls)
                    }
                    mainContainerStyle={styles.smallBtnContainer}
                    textStyles={styles.btnText}
                    disabled={false}
                    disabledBackgroundColor="#767D93"
                  />
                </View>
              );
            }
          }
        })}
      </View>
    </View>
  );
};

const AddCovers = ({
  name,
  subControls,
  formData,
  setFormData,
  errors,
  coversValidations,
  setCoversValidations,
  setFormJsonData,
  setOpenBottomSheet,
  handleFormDataChangeFunction,
  updateAddCovers,
  covers,
  setCovers,
  setChronicDiseases,
  disabledCovers,
  validationRules,
  formJsonData,
  validateNonQuestionnaireFormData,
  coverControl,
}) => {
  let member; // this will always have last value of form
  const handleCheckbox = (item, coreControl, member) => {
    // console.log("-\n\n", name, item, coreControl, member, "\n\n-______-");
    updateAddCovers(name, coreControl.name, item?.marked, member);
    if (coreControl.onChangeMethod) {
      resolveMethod(
        coreControl.onChangeMethod,
        item?.marked,
        coreControl,
        name
      );
    }
    if (coreControl?.dependentControls) {
      global.changeMainFormDependentControls(
        coreControl,
        item?.marked,
        member,
        name
      );
    }
  };

  const createChronicQuestionnaireState = (
    key,
    member,
    receivedObject,
    checkedValue
  ) => {
    let formattedData;
    if (checkedValue) {
      formattedData = receivedObject.innerControls.reduce((acc, control) => {
        acc[control.name] = control.value;
        return acc;
      }, {});
    } else {
      formattedData = {};
    }
    setFormData((prevData) => ({
      ...prevData,
      [key]: {
        ...prevData[key],
        addOnDetails: {
          ...prevData[key].addOnDetails,
          [member]: prevData[key].addOnDetails[member].map((fieldObj) => {
            if (fieldObj[receivedObject.name] !== undefined) {
              return { [receivedObject.name]: formattedData };
            }
            return fieldObj;
          }),
        },
      },
    }));
  };

  function validateCoversFormData(dynamicFormData, jsonData) {
    let errors = {};
    Object.keys(dynamicFormData).forEach((member) => {
      const memberData = dynamicFormData[member];
      const memberJson = jsonData.find((m) => m.name === member);
      if (!memberJson) return;

      const coreControls = memberJson.coreControls || [];

      memberData.forEach((fieldObj) => {
        const fieldName = Object.keys(fieldObj)[0];
        const fieldValue = fieldObj[fieldName];

        const diseaseControl = coreControls.find(
          (control) => control.name === fieldName
        );

        if (!diseaseControl || typeof fieldValue !== "object") return;
        if (Object.keys(fieldValue).length === 0) return;

        const diseaseForm = fieldValue;
        const diseaseFormDefinition = diseaseControl;
        if (!diseaseFormDefinition || !diseaseFormDefinition.innerControls)
          return;

        let diseaseErrors = {};

        diseaseFormDefinition.innerControls.forEach((innerControl) => {
          const innerFieldName = innerControl.name;
          const innerFieldValue = diseaseForm[innerFieldName];
          const fieldValidators = innerControl.validators || [];
          let fieldErrors = {};

          // Required validation
          const requiredValidator = fieldValidators.find(
            (v) => v.validatorName === "required"
          );
          if (requiredValidator && innerFieldValue == "") {
            fieldErrors.message = requiredValidator.message;
          }

          // Pattern validation
          const patternValidator = fieldValidators.find((v) => v.pattern);
          if (patternValidator && innerFieldValue) {
            try {
              const regex = new RegExp(`^${patternValidator.pattern}$`);
              if (!regex.test(innerFieldValue)) {
                fieldErrors.message =
                  patternValidator.message || "Invalid format.";
              }
            } catch (error) {
              console.error(
                "Invalid regex pattern:",
                patternValidator.pattern,
                error
              );
              fieldErrors.message = "Invalid pattern provided.";
            }
          }

          if (Object.keys(fieldErrors).length > 0) {
            diseaseErrors[innerFieldName] = fieldErrors;
          }
        });

        if (Object.keys(diseaseErrors).length > 0) {
          if (!errors[member]) {
            errors[member] = {};
          }
          errors[member][diseaseControl?.name] = diseaseErrors;
        }
      });
    });
    return errors;
  }

  return (
    <View style={styles.bottomSheetContainer}>
      <View style={styles.bottomSheetHeaderSection}>
        <Text style={styles.bottomSheetHeading}>Select Member</Text>
      </View>
      <View style={styles.bottomSheetFormSection}>
        {subControls?.map((subControl, index) => {
          // console.log(subControl?.name, " ===--- \n");
          return (
            <View key={index}>
              {subControl?.type === "overlayControl" ? (
                subControl?.innerSubControls?.length <= 2 ? (
                  <View style={{ gap: 18 }}>
                    <Text
                      style={[
                        styles.paragraph,
                        {
                          marginTop: 10,
                          marginBottom: 30,
                          marginHorizontal: 6,
                        },
                      ]}
                    >
                      No eligible member
                    </Text>
                  </View>
                ) : (
                  subControl?.innerSubControls?.map(
                    (innerSubControl, innerIndex) => {
                      member = innerSubControl?.name;
                      // Render coreControls if available
                      if (innerSubControl?.coreControls && innerIndex > 0) {
                        return (
                          <View key={innerIndex} style={{ gap: 18 }}>
                            {innerSubControl?.coreControls?.map(
                              (coreControl, idx) => {
                                if (
                                  coreControl?.type === "checkbox" &&
                                  idx == 0
                                ) {
                                  let tempValue = !!formData[name]?.[
                                    subControl?.name
                                  ]?.[member]?.find((obj) =>
                                    obj?.hasOwnProperty(coreControl?.name)
                                  )?.[coreControl?.name];
                                  const memberCopy = member;
                                  // console.log(
                                  //   tempValue,
                                  //   memberCopy,
                                  //   "jhghhhjgfhhg"
                                  // );
                                  let shouldHideUI =
                                    formData?.insuredMemberDetails?.some(
                                      (member) => {
                                        return (
                                          member?.relation === memberCopy &&
                                          name === "hlthMeter" &&
                                          (Number(member?.memberAge) < 18 ||
                                            member?.memberAge
                                              ?.toString()
                                              .includes("days"))
                                        );
                                      }
                                    );

                                  let disableMember =
                                    formData?.insuredMemberDetails?.some(
                                      (member) => {
                                        if (member?.relation !== memberCopy) {
                                          return false;
                                        }

                                        if (!Array.isArray(validationRules)) {
                                          return false;
                                        }

                                        // Check for age validation rule
                                        return validationRules?.some((rule) => {
                                          if (rule?.type === "ageValidation") {
                                            const memberAge = Number(
                                              member?.memberAge
                                            );
                                            return (
                                              (typeof rule?.minAge ===
                                                "number" &&
                                                memberAge < rule.minAge) ||
                                              (typeof rule?.maxAge ===
                                                "number" &&
                                                memberAge > rule.maxAge)
                                            );
                                          }
                                          return false;
                                        });
                                      }
                                    );

                                  if (shouldHideUI) return null;
                                  // console.log(coreControl, "itemf", formJsonData);
                                  return (
                                    <View>
                                      <ProposerCheckBox
                                        key={tempValue}
                                        checked={tempValue}
                                        setChecked={(item) =>
                                          handleCheckbox(
                                            item,
                                            coreControl,
                                            memberCopy
                                          )
                                        }
                                        item={subControl}
                                        RenderInsideComponent={({ item }) => (
                                          <View
                                            style={
                                              styles.checkboxContentContainer
                                            }
                                          >
                                            <Text
                                              style={
                                                styles.diseaseCheckboxLabel
                                              }
                                            >
                                              {coreControl?.label}
                                            </Text>
                                          </View>
                                        )}
                                        type={"type6"}
                                        disabled={
                                          coreControl?.disabled ||
                                          ((disableMember ||
                                            disabledCovers.includes(name)) &&
                                            innerIndex != 1)
                                        }
                                        coverPayload={{
                                          coreControl: coreControl,
                                          member: memberCopy,
                                          name: name,
                                        }}
                                        formData={formData}
                                        setFormData={setFormData}
                                      />
                                    </View>
                                  );
                                } else if (idx > 0) {
                                  let tempValue =
                                    formData[name]?.[subControl?.name]?.[
                                      member
                                    ] &&
                                    _.find(
                                      formData[name]?.[subControl?.name]?.[
                                        member
                                      ],
                                      (obj) =>
                                        obj?.hasOwnProperty(coreControl?.name)
                                    )?.[coreControl?.name];
                                  const memberCopy = member;
                                  const isVisible =
                                    coreControl.type == "text" &&
                                    formData?.productName !== "Activ Secure"
                                      ? false
                                      : coreControl?.visible ?? true;

                                  const value = tempValue || coreControl?.value;
                                  // console.log(value, " :: cover data");

                                  // const value = formData[name]?.[subControl?.name]
                                  const isRequired =
                                    coreControl.validators?.some(
                                      (validator) => validator.required
                                    );
                                  const errorMessage =
                                    errors[coreControl.name]?.message ||
                                    coreControl.validators?.find(
                                      (v) => v.required
                                    )?.message ||
                                    errors?.[memberCopy]?.[coreControl?.name];
                                  const hasError =
                                    errors[coreControl.name] ||
                                    errors?.[memberCopy]?.[coreControl?.name];
                                  const shakeAnim = new Animated.Value(0);

                                  let disableMember =
                                    formData?.insuredMemberDetails?.some(
                                      (member) => {
                                        if (member?.relation !== memberCopy) {
                                          return false;
                                        }

                                        if (!Array.isArray(validationRules)) {
                                          return false;
                                        }

                                        // Check for age validation rule
                                        return validationRules?.some((rule) => {
                                          if (rule?.type === "ageValidation") {
                                            const memberAge = Number(
                                              member?.memberAge
                                            );
                                            return (
                                              (typeof rule?.minAge ===
                                                "number" &&
                                                memberAge < rule.minAge) ||
                                              (typeof rule?.maxAge ===
                                                "number" &&
                                                memberAge > rule.maxAge)
                                            );
                                          }
                                          return false;
                                        });
                                      }
                                    );

                                  return (
                                    isVisible && (
                                      <RenderInput
                                        key={idx}
                                        item={{
                                          ...coreControl,
                                          value,
                                          required: isRequired,
                                          message: errorMessage,
                                          disabled:
                                            coreControl?.disabled ||
                                            ((disableMember ||
                                              disabledCovers.includes(name)) &&
                                              innerIndex !== 1),
                                        }}
                                        shakeAnimation={shakeAnim}
                                        allErrors={coversValidations}
                                        setCoversValidations={
                                          setCoversValidations
                                        }
                                        setFormData={setFormData}
                                        formData={formData}
                                        hasError={hasError}
                                        chronicMember={memberCopy}
                                        coverName={name}
                                        onChange={(key, value) => {
                                          if (coreControl.onChangeMethod) {
                                            resolveMethod(
                                              coreControl.onChangeMethod,
                                              value,
                                              coreControl,
                                              name,
                                              memberCopy
                                            );
                                          }
                                          updateAddCovers(
                                            name,
                                            key,
                                            value,
                                            memberCopy
                                          );
                                          if (
                                            coreControl.type === "checkbox" &&
                                            innerSubControl?.coreControls[
                                              idx + 1
                                            ]?.type === "questionnaire"
                                          ) {
                                            createChronicQuestionnaireState(
                                              name,
                                              memberCopy,
                                              innerSubControl?.coreControls[
                                                idx + 1
                                              ],
                                              value
                                            );
                                          }
                                        }}
                                        updateAddCovers={updateAddCovers}
                                      />
                                    )
                                  );
                                }
                              }
                            )}
                          </View>
                        );
                      }
                      // Render button if type is "button"
                      if (innerSubControl?.type === "button") {
                        const handleDoneButton = () => {
                          // setOpenBottomSheet(false);
                          // console.log(
                          //   subControls, '- ',
                          //   formData[name]?.[subControl?.name],
                          //   "addOn details"
                          // );
                          let errors = validateCoversFormData(
                            formData[name]?.[subControl?.name],
                            subControl?.["innerSubControls"]
                          );
                          if (Object.keys(errors).length !== 0) {
                            setCoversValidations(errors);
                            return;
                          } else {
                            setCoversValidations({});
                          }
                          let selectedMembers = Object.values(
                            formData[name]?.[subControl?.name] ?? {}
                          )
                            ?.map((member) => member[0]?.["memberCheckbox"])
                            .filter((val) => val === true).length;
                          errors = {};
                          errors = validateNonQuestionnaireFormData(
                            formData[name],
                            null,
                            subControl
                          );
                          // console.log(selectedMembers, " - selcted mems");
                          if (Object.keys(errors)?.length) {
                            return;
                          }
                          updateCoversWithSubControl(
                            subControls,
                            formData[name]?.[subControl?.name],
                            name
                          );
                          if (selectedMembers) {
                            updateAddCovers(name, "addOnCover", true);
                            changeControlVisibility("next", false);
                            changeControlVisibility("recalculate", true);
                            global.modifyCoversOfAS(name, true);
                            if (coverControl?.dependentAddOnControls) {
                              // changeAddOnDependentControl(coverControl, true);
                              Object.entries(
                                formData[name]?.[subControl?.name]
                              )?.forEach(([member, fields]) => {
                                const memberData =
                                  formData?.[name]?.[subControl?.name]?.[
                                    member
                                  ];
                                const planField = memberData?.find?.((mem) =>
                                  mem?.hasOwnProperty("plan")
                                );

                                let isPAPremier = false;

                                if (planField?.plan) {
                                  try {
                                    const parsedPlan = JSON.parse(
                                      planField.plan
                                    );
                                    isPAPremier =
                                      parsedPlan?.name === "PA Premier";
                                  } catch (error) {
                                    console.warn(
                                      "Invalid plan JSON:",
                                      planField.plan
                                    );
                                  }
                                }

                                const checkbox = fields.find((field) =>
                                  field.hasOwnProperty("memberCheckbox")
                                );
                                if (
                                  (checkbox?.memberCheckbox === true &&
                                    formData?.productName !== "Activ Secure") ||
                                  (checkbox?.memberCheckbox === true &&
                                    formData?.productName === "Activ Secure" &&
                                    isPAPremier)
                                ) {
                                  disableSelectedMembersInDependent(
                                    coverControl?.dependentAddOnControls,
                                    member,
                                    true,
                                    isPAPremier ? coverControl?.name : null
                                  );
                                } else if (checkbox?.memberCheckbox !== true) {
                                  let isMemberChecked = false;

                                  coverControl?.dependentAddOnControls?.forEach(
                                    (item) => {
                                      const key = item?.dependentAddOnName;

                                      if (formData?.hasOwnProperty(key)) {
                                        Object.entries(
                                          formData[key]?.[subControl?.name]
                                        )?.forEach(
                                          ([innerMember, innerFields]) => {
                                            if (innerMember === member) {
                                              const innerCheckbox =
                                                innerFields.find((innerField) =>
                                                  innerField.hasOwnProperty(
                                                    "memberCheckbox"
                                                  )
                                                );
                                              if (
                                                innerCheckbox &&
                                                innerCheckbox?.memberCheckbox ===
                                                  true
                                              ) {
                                                isMemberChecked = true;
                                              }
                                            }
                                          }
                                        );
                                      }
                                    }
                                  );
                                  if (!isMemberChecked) {
                                    disableSelectedMembersInDependent(
                                      coverControl?.dependentAddOnControls,
                                      member,
                                      false,
                                      isPAPremier ? coverControl?.name : null
                                    );
                                  }
                                }
                              });

                              if (
                                formData?.insuredMemberDetails &&
                                selectedMembers ===
                                  formData?.insuredMemberDetails?.length
                              ) {
                                // changeAddOnDependentControl(coverControl, true); //! add this line to reset dependent addoncontrols
                              }
                            }
                          } else {
                            global.modifyCoversOfAS(name, false);
                            updateAddCovers(name, "addOnCover", false);
                            if (coverControl?.dependentAddOnControls) {
                              // changeAddOnDependentControl(coverControl, false); //! add this line to reset dependent addoncontrols

                              // Object.entries(
                              //   formData[name]?.[subControl?.name]
                              // )?.forEach(([member, fields]) => {
                              //   const checkbox = fields.find((field) =>
                              //     field.hasOwnProperty("memberCheckbox")
                              //   );
                              //   if (checkbox?.memberCheckbox !== true) {
                              //     let isMemberChecked = false;

                              //     coverControl?.dependentAddOnControls?.forEach(
                              //       (item) => {
                              //         const key = item?.dependentAddOnName;

                              //         if (formData?.hasOwnProperty(key)) {
                              //           Object.entries(
                              //             formData[key]?.[subControl?.name]
                              //           )?.forEach(
                              //             ([innerMember, innerFields]) => {
                              //               if (innerMember === member) {
                              //                 const innerCheckbox =
                              //                   innerFields.find((innerField) =>
                              //                     innerField.hasOwnProperty(
                              //                       "memberCheckbox"
                              //                     )
                              //                   );
                              //                 if (
                              //                   innerCheckbox &&
                              //                   innerCheckbox?.memberCheckbox ===
                              //                     true
                              //                 ) {
                              //                   isMemberChecked = true;
                              //                 }
                              //               }
                              //             }
                              //           );
                              //         }
                              //       }
                              //     );
                              //     if (!isMemberChecked) {
                              //       disableSelectedMembersInDependent(
                              //         coverControl?.dependentAddOnControls,
                              //         member,
                              //         false
                              //       );
                              //     }
                              //   }
                              // });

                              Object.entries(
                                formData[name]?.[subControl?.name] || {}
                              ).forEach(([member, fields]) => {
                                const checkbox = fields.find(
                                  (field) => "memberCheckbox" in field
                                );
                                if (checkbox?.memberCheckbox === true) return;

                                const isMemberCheckedInAnyDependent =
                                  coverControl?.dependentAddOnControls?.some(
                                    (item) => {
                                      const key = item?.dependentAddOnName;
                                      const dependentData =
                                        formData?.[key]?.[subControl?.name];
                                      if (
                                        !dependentData ||
                                        !dependentData[member]
                                      )
                                        return false;

                                      return dependentData[member].some(
                                        (innerField) =>
                                          innerField?.memberCheckbox === true
                                      );
                                    }
                                  );

                                if (!isMemberCheckedInAnyDependent) {
                                  disableSelectedMembersInDependent(
                                    coverControl?.dependentAddOnControls,
                                    member,
                                    false
                                  );
                                }
                              });
                            }
                          }

                          setOpenBottomSheet(false);
                        };
                        return (
                          <View
                            key={innerIndex}
                            style={styles.bottomSheetDoneBtnContainer}
                          >
                            <GenericButton
                              title={"Done"}
                              onPress={() => handleDoneButton()}
                              mainContainerStyle={styles.smallBtnContainer}
                              textStyles={styles.btnText}
                              disabled={false}
                              disabledBackgroundColor="#767D93"
                            />
                          </View>
                        );
                      }
                    }
                  )
                )
              ) : null}
            </View>
          );
        })}
      </View>
    </View>
  );
};

const MedicalQuestionnaireSummary = ({ userQuestion = [] }) => {
  return (
    <View style={styles.MedicalQuestionCard}>
      <View style={styles.MedicalQuestionHeaderRow}>
        <Text
          style={[
            styles.MedicalQuestionHeaderText,
            styles.MedicalQuestionQuestionCol,
          ]}
        >
          Question
        </Text>
        <Text
          style={[
            styles.MedicalQuestionHeaderText,
            styles.MedicalQuestionMembersCol,
          ]}
        >
          Members
        </Text>
      </View>

      {userQuestion.map((question, index) =>
        question.members ? (
          <View key={index} style={styles.MedicalQuestionDataRow}>
            <View style={styles.MedicalQuestionQuestionCol}>
              <Text style={styles.MedicalQuestionQuestionText}>
                {question.label}
              </Text>
            </View>
            <View style={styles.MedicalQuestionMembersCol}>
              <Text style={styles.MedicalQuestionMembersText}>
                {question.members}
              </Text>
            </View>
          </View>
        ) : null
      )}
    </View>
  );
};

const RenderMemberCopyControls = ({
  name,
  control,
  formData,
  memberIndex,
  setFormData,
  errors,
  setFormJsonData,
  setOpenBottomSheet,
  formJsonData,
}) => {
  const handleDoneButton = () => {
    let values = formData?.insuredMemberDetails?.[memberIndex]?.[name];
    let activePolicyDetailsToInsert =
      formData?.insuredMemberDetails?.[memberIndex]?.["activePolicyDetails"][0];
    setFormData((prev) => {
      return {
        ...prev,
        insuredMemberDetails: prev?.insuredMemberDetails?.map(
          (member, index) => {
            if (
              values.hasOwnProperty(member?.relation) &&
              values[member?.relation] === true
            ) {
              return {
                ...member,
                activePolicyDetails: [
                  {
                    ...member?.activePolicyDetails[0],
                    activePolicyName:
                      activePolicyDetailsToInsert?.["activePolicyName"],
                    activePolicyEndDate:
                      activePolicyDetailsToInsert?.["activePolicyEndDate"],
                    activePolicyNameOfTheInsurer:
                      activePolicyDetailsToInsert?.[
                        "activePolicyNameOfTheInsurer"
                      ],
                    activePolicyNumber:
                      activePolicyDetailsToInsert?.activePolicyNumber,
                    activePolicyStartDate:
                      activePolicyDetailsToInsert?.activePolicyStartDate,
                    activePolicySumInsured:
                      activePolicyDetailsToInsert?.activePolicySumInsured,
                    anyClaimInActivePolicy:
                      activePolicyDetailsToInsert?.anyClaimInActivePolicy,
                    portingABHIPolicy:
                      activePolicyDetailsToInsert?.portingABHIPolicy,
                  },
                ],
              };
            }
            return member;
          }
        ),
      };
    });
    setOpenBottomSheet(false);
  };
  const handleCheckbox = (item, memberName) => {
    setFormData((prev) => {
      return {
        ...prev,
        insuredMemberDetails: prev?.insuredMemberDetails?.map(
          (member, index) => {
            if (index === memberIndex) {
              return {
                ...member,
                [control?.name]: {
                  ...member[control?.name],
                  [memberName]: item?.marked,
                },
              };
            }
            return member;
          }
        ),
      };
    });
  };
  return (
    <View style={[styles.bottomSheetContainer]}>
      <View style={styles.bottomSheetHeaderSection}>
        <Text style={styles.bottomSheetHeading}>Duplicate policy details</Text>
      </View>
      <View style={styles.bottomSheetFormSection}>
        <View>
          {control?.type === "overlayControl" &&
            control?.innerSubControls?.map((innerSubControl, innerIndex) => {
              const member = innerSubControl?.name;

              if (innerSubControl?.type === "checkbox" && innerIndex > 0) {
                const memberCopy = member;
                let tempValue =
                  !!formData.insuredMemberDetails[memberIndex][control.name][
                    memberCopy
                  ];

                return (
                  <View key={innerIndex}>
                    <ProposerCheckBox
                      key={tempValue}
                      checked={tempValue}
                      setChecked={(item) => handleCheckbox(item, memberCopy)}
                      item={control}
                      RenderInsideComponent={({ item }) => (
                        <View style={styles.checkboxContentContainer}>
                          <Text style={styles.diseaseCheckboxLabel}>
                            {innerSubControl?.label}
                          </Text>
                        </View>
                      )}
                      type={"type6"}
                    />
                  </View>
                );
              }
              if (innerSubControl?.type === "button" && innerIndex > 0) {
                return (
                  <View
                    key={innerIndex}
                    style={styles.bottomSheetDoneBtnContainer}
                  >
                    <GenericButton
                      title={"Done"}
                      onPress={() => handleDoneButton()}
                      mainContainerStyle={styles.smallBtnContainer}
                      textStyles={styles.btnText}
                      disabled={false}
                      disabledBackgroundColor="#767D93"
                    />
                  </View>
                );
              }
              return null;
            })}
        </View>
      </View>
    </View>
  );
};

export default function Yatra({
  sourcePage,
  formJsonData,
  formIndex,
  setFormIndex,
  setFormJsonData,
  setPrevFormData,
  prevFormData,
  initializeFormFlag,
  setInitializeFormFlag,
  productId,
  parentState,
  dynamicFormData,
  setDynamicFormData,
  validationMessages,
  setValidationMessages,
  proposalNum,
  updateQuoteData,
  partnerId,
  saveOrUpdateFormData,
  pageLoading,
  setPageLoading,
  handleSubmit,
  nextBtn,
  formSequence,
  insuredMembers,
  quoteInsuredMemberDetails,
  hasMembersQuoteRun,
  setHasMembersQuoteRun,
  scrollViewRef,
  inputRefs,
  isResumeJourney,
  setIsResumeJourney,
  selectedTab,
  setSelectedTab,
  hasMembersLeadRun,
  setHasMembersLeadRun,
  selectedPremiumAmount = null,
  defaultAddOnLocation,
  tenureAmount,
  setTenureAmount,
  hospiCashData,
  setHospiCashData,
  verifyKYCStatus,
  setVerifyKYCStatus,
  parsedQuoteData,
  validateChronicFormData,
  covers,
  setCovers,
}) {
  //   const [formIndex, setFormIndex] = useState(1);
  const [proposerOccupationData, setProposerOccupationData] = useState([]);
  // const [covers, setCovers] = useState([]);
  const [chronicDiseases, setChronicDiseases] = useState([]);
  const [premiumLoading, setPremiumLoading] = useState(false);
  const [disabledCovers, setDisabledCovers] = useState([]);
  const modifiedInsuredMembers = useReactiveVar(modifiedInsuredMembersVar);
  const coversOptions = useReactiveVar(coversOptionsVar);
  const removeCoversOptions = useReactiveVar(removeCoversOptionsVar);
  const [hiddenAddOns, setHiddenAddOns] = useState([]);
  const [visibleAddOns, setVisibleAddOns] = useState([]);
  const [designationOptionsByRelation, setDesignationOptionsByRelation] =
    useState({});
  const [isPortAndChronicValueChanged, setIsPortAndChronicValueChanged] =
    useState(false);
  const [callFeedback, setCallFeedback] = useState(false);
  const [removeCover, setRemoveCover] = useState(null);
  const isOtpVerifiedRef = useRef(false);
  const latestPremiumCallToken = useRef(null);

  const isTimerRunningRef = useRef(false);
  const timerIdRef = useRef(null);
  // const tenureAmount = [15000, 28000, 48000];
  const navigation = useNavigation();
  const members = [
    { name: "Self", imagePath: "assets/Self.png" },
    { name: "Spouse", imagePath: "assets/Spouse.png" },
  ];

  useEffect(() => {
    modifiedInsuredMembersVar([{}]);
    coversOptionsVar({});
  }, [formIndex]);

  // *To remove covers from the dynamicFormData after recalculation
  useEffect(() => {
    // console.log(removeCover, " : removeCover useEff");
    if (!removeCover) return;

    setDynamicFormData((prevData) => {
      const updatedData = _.cloneDeep(prevData);

      updatedData.insuredMemberDetails = updatedData.insuredMemberDetails.map(
        (member) => {
          if (Array.isArray(member.covers)) {
            return {
              ...member,
              covers: member.covers.filter(
                (cover) => cover.coverId !== removeCover
              ),
            };
          }
          return member;
        }
      );

      return updatedData;
    });

    setRemoveCover(null);
  }, [removeCover]);

  useEffect(() => {
    // console.log(removeCoversOptions, " : removeCoversOptions");
    if (removeCoversOptions.length <= 0) return;

    // setDynamicFormData((prevData) => {
    //   const updatedData = _.cloneDeep(prevData);

    //   updatedData.insuredMemberDetails = updatedData.insuredMemberDetails.map(
    //     (member) => {
    //       if (Array.isArray(member.covers)) {
    //         return {
    //           ...member,
    //           covers: member.covers.filter(
    //             (cover) => !removeCoversOptions.includes(cover.coverId)
    //           ),
    //         };
    //       }
    //       return member;
    //     }
    //   );

    //   return updatedData;
    // });

    // removeCoversOptionsVar([]);
  }, [removeCoversOptions]);

  useEffect(() => {
    if (hasMembersQuoteRun) return;
    else if (
      quoteInsuredMemberDetails?.length == 0 ||
      insuredMembers?.length == 0
    )
      return;

    let insuredMemberControl = {};

    formJsonData?.formSections?.forEach((section) => {
      section?.formControls?.forEach((control) => {
        if (control?.type == "multiSelectCheckbox") {
          insuredMemberControl = control;
        }
      });
    });

    if (insuredMemberControl?.selectCheckboxOptions?.length == 0) return;

    const updatedCheckboxOptions = [
      ...insuredMemberControl?.selectCheckboxOptions,
    ];

    Object.keys(insuredMembers).forEach((relation) => {
      if (!updatedCheckboxOptions.some((option) => option.value === relation)) {
        const baseRelation = relation.replace(/\d+$/, "") + "1";
        const baseTemplateIndex = updatedCheckboxOptions.findIndex(
          (option) => option.value === baseRelation
        );

        if (baseTemplateIndex !== -1) {
          const baseTemplate = updatedCheckboxOptions[baseTemplateIndex];

          // *isIncrement set to false for the base template
          if (baseTemplate.isIncrement !== false) {
            updatedCheckboxOptions[baseTemplateIndex] = {
              ...baseTemplate,
              isIncrement: false,
            };
          }

          // *Adding new Dynamic Member
          updatedCheckboxOptions.push({
            ...baseTemplate,
            value: relation,
            name: relation,
          });
        }
      }
    });

    // *Updating the formJsonData with the new Checkbox Options
    insuredMemberControl.selectCheckboxOptions = updatedCheckboxOptions;

    let members = {};
    quoteInsuredMemberDetails?.forEach((member, index) => {
      members[member.relation] = true;

      if (member?.pincode && member?.pincode?.length == 6) {
        updateZoneAndSumInsured(index, member?.pincode);
      }
      const relationshipType =
        insuredMemberControl?.selectCheckboxOptions?.find(
          (obj) => obj?.value === member?.relation
        );

      if (relationshipType) {
        logSelection(
          member?.relation,
          insuredMemberControl,
          true,
          relationshipType,
          1
        );
        setTimeout(() => {
          setDynamicFormData((prevData) => ({
            ...prevData,
            insuredMemberDetails: prevData?.insuredMemberDetails.map(
              (insuredMember) => {
                const matchingQuoteMember = quoteInsuredMemberDetails?.find(
                  (quoteMember) =>
                    quoteMember?.relation === insuredMember?.relation
                );

                if (!matchingQuoteMember) return insuredMember;

                return {
                  ...insuredMember,
                  ...Object.keys(matchingQuoteMember)?.reduce(
                    (updatedMember, key) => {
                      if (insuredMember.hasOwnProperty(key)) {
                        updatedMember[key] = matchingQuoteMember[key];
                      }

                      return updatedMember;
                    },
                    {}
                  ),
                };
              }
            ),
          }));
        }, 1000);
      }
    });
    setHasMembersQuoteRun(true);
  }, [insuredMembers, quoteInsuredMemberDetails, formJsonData]);
  useEffect(() => {
    if (sourcePage?.name === "MyLeads" && sourcePage?.flag === "Open") {
      const leadsInsuredMemberDetails = dynamicFormData?.insuredMemberDetails;

      if (hasMembersLeadRun) return;
      else if (
        leadsInsuredMemberDetails?.length == 0 ||
        insuredMembers?.length == 0
      )
        return;
      let insuredMemberControl = {};

      formJsonData?.formSections?.forEach((section) => {
        section?.formControls?.forEach((control) => {
          if (control?.type == "multiSelectCheckbox") {
            insuredMemberControl = control;
          }
        });
      });
      if (insuredMemberControl?.selectCheckboxOptions?.length == 0) return;
      let members = {};
      leadsInsuredMemberDetails?.forEach((member, index) => {
        members[member.relation] = true;

        if (member?.pincode && member?.pincode?.length == 6) {
          updateZoneAndSumInsured(index, member?.pincode);
        }
        const relationshipType =
          insuredMemberControl?.selectCheckboxOptions?.find(
            (obj) => obj?.value === member?.relation
          );

        if (relationshipType) {
          logSelection(
            member?.relation,
            insuredMemberControl,
            true,
            relationshipType
          );
        }
      });
      setHasMembersLeadRun(true);
    }
  }, [formJsonData, insuredMembers, sourcePage]);

  // ! Set Covers to the initial value of covers for every member (RESUME JOURNEY)
  useEffect(() => {
    if (dynamicFormData?.insuredMemberDetails?.length > 0) {
      // console.log("inside setCover useEff");
      dynamicFormData?.insuredMemberDetails?.map((member, index) => {
        const relation = member?.relation;
        if (member?.covers?.length > 0) {
          // console.log(member.covers, " - ", relation, " - - ", covers);
          setCovers((prevCovers) => ({
            ...prevCovers,
            [relation]: member?.covers,
          }));
        }
      });
    }
  }, [dynamicFormData?.insuredMemberDetails]);

  // Recursive function to initialize state for nested formControls
  // const initializeState = (controls, state = {}) => {
  //   controls.forEach((control) => {
  //     // Check for nested controls and process them recursively
  //     if (Array.isArray(control.dynamicControls)) {
  //       state = {
  //         ...state,
  //         ...initializeState(control.dynamicControls, state),
  //       };
  //     } else {
  //       if (control.name) {
  //         // Initialize the state with the control's name and default value
  //         state[control.name] = control.value || null;
  //       }
  //     }
  //   });

  //   return state;
  // };

  // Recursive function to update nested state
  const updateStateRecursively = (state, key, value) => {
    let updatedState = { ...state };

    const recursiveUpdate = (obj) => {
      for (const k in obj) {
        if (k === key) {
          obj[k] = value;
          return true;
        }

        if (typeof obj[k] === "object" && obj[k] !== null) {
          if (recursiveUpdate(obj[k])) {
            return true;
          }
        }
      }
      return false;
    };

    recursiveUpdate(updatedState);
    return updatedState;
  };

  // Handle form data change, including nested updates
  const handleFormDataChangeFunction = (name, value) => {
    // const updatedState = updateStateRecursively(dynamicFormData, name, value);

    // setDynamicFormData(updatedState);

    setDynamicFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    setValidationMessages((prevErrors) => ({ ...prevErrors, [name]: false }));
  };

  // function updateAddCovers(coverName, keyToUpdate, newValue, member = null) {
  //   let cover = { ...dynamicFormData[coverName] };

  //   if (!member) {
  //     if (cover.hasOwnProperty(keyToUpdate)) {
  //       cover[keyToUpdate] = newValue;
  //     } else {
  //       console.error(
  //         `Key "${keyToUpdate}" not found in cover "${coverName}".`
  //       );
  //     }
  //     return;
  //   }

  //   if (!cover.addOnDetails?.[member]) {
  //     console.error(`Member "${member}" not found in cover "${coverName}".`);
  //     return;
  //   }

  //   let memberData = cover.addOnDetails[member];

  //   if (Array.isArray(memberData)) {
  //     memberData.forEach((item) => {
  //       if (item.hasOwnProperty(keyToUpdate)) {
  //         item[keyToUpdate] = newValue;
  //       }
  //     });
  //   }
  //   console.log(cover.addOnDetails, "updated updateAddCovers");
  //   // setDynamicFormData((prev) => ({
  //   //   ...prev,
  //   //   coverName: { ...cover },
  //   // }));
  // }

  // useEffect(() => {
  //   console.log(
  //     "BELOW IS USER UPDATED DATA\n............................................\n\n\n\n\n\n\n",
  //     dynamicFormData,
  //     "\n\n\n\n\n.\n\n",
  //     dynamicFormData?.insuredMembers,
  //     "\n\n",
  //     dynamicFormData?.insuredMemberDetails,
  //     "\n\n",
  //     "number of insured members ",
  //     dynamicFormData?.numberOfInsuredMembers,
  //     "\n\n\n\n\n\n\n\n\n.........................................\n\n"
  //   );
  // }, [dynamicFormData]);

  // function updateAddCovers(coverName, keyToUpdate, newValue, member = null) {
  //   console.log(newValue, "newValue");
  //   setDynamicFormData((prev) => {
  //     let cover = { ...prev[coverName] };

  //     if (!cover) {
  //       console.error(`Cover "${coverName}" not found.`);
  //       return prev;
  //     }

  //     if (!member) {
  //       if (cover.hasOwnProperty(keyToUpdate)) {
  //         cover[keyToUpdate] = newValue;
  //       } else {
  //         console.error(
  //           `Key "${keyToUpdate}" not found in cover "${coverName}".`
  //         );
  //       }
  //       return { ...prev, [coverName]: cover };
  //     }

  //     if (!cover.addOnDetails?.[member]) {
  //       console.error(`Member "${member}" not found in cover "${coverName}".`);
  //       return prev;
  //     }

  //     let memberData = [...cover.addOnDetails[member]];

  //     if (Array.isArray(memberData)) {
  //       memberData = memberData.map((item) =>
  //         item.hasOwnProperty(keyToUpdate)
  //           ? { ...item, [keyToUpdate]: newValue }
  //           : item
  //       );
  //     }

  //     cover.addOnDetails[member] = memberData;

  //     console.log(cover.addOnDetails, "updated updateAddCovers");

  //     return { ...prev, [coverName]: cover };
  //   });
  // }

  const showOverlayLoadingInTimeout = () => {
    setOverlayLoading(true);

    if (timeoutRef.current) clearTimeout(timeoutRef.current);

    timeoutRef.current = setTimeout(() => {
      setOverlayLoading(false);
      timeoutRef.current = null;
    }, 500);
  };

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  function updateAddCovers(
    coverName,
    keyToUpdate,
    newValue,
    member = null,
    cover,
    parentKey
  ) {
    // console.log(
    //   coverName,
    //   keyToUpdate,
    //   newValue,
    //   member,
    //   cover,
    //   parentKey,
    //   ": Cover details in updateAddCovers "
    // );

    if (
      keyToUpdate === "addOnCover" &&
      newValue === false &&
      !member &&
      cover
    ) {
      const coverId = cover?.find((item) => item.name === "addOnId");
      // console.log(
      //   coverId.value,
      //   coverId,
      //   " : coverId to be removed in updateAddCoverss"
      // );
      if (coverId.value) {
        // setRemoveCover(coverId.value);
        // removeCoversOptionsVar([...removeCoversOptionsVar(), coverId.value]);
      }
    }

    const isActivSecure = dynamicFormData?.productName === "Activ Secure";
    const isAccidentCover = coverName === "accident";
    const isSelf = member === "Self";
    const isAddOnSumInsured = keyToUpdate === "addOnSumInsured";

    // * BELOW IF BLOCK IS WRITTEN TO RESET PLAN AND ADDONSUMINSURED VALUE OF OTHER MEMBERS IN PA OF ACTIV SECURE IF THE ADDONSUMINSURED VALUE OF SELF IS BEING CHANGED
    const updatedAddOnDetails = _.cloneDeep(
      dynamicFormData[coverName]?.addOnDetails
    );
    if (
      isActivSecure &&
      isAccidentCover &&
      isSelf &&
      isAddOnSumInsured &&
      dynamicFormData?.[coverName]?.addOnDetails
    ) {
      Object.keys(updatedAddOnDetails).forEach((memberKey) => {
        if (
          memberKey !== "Self" &&
          Array.isArray(updatedAddOnDetails[memberKey])
        ) {
          updatedAddOnDetails[memberKey] = updatedAddOnDetails[memberKey].map(
            (fieldObj) => {
              const newFieldObj = { ...fieldObj };
              if (newFieldObj.hasOwnProperty("plan")) newFieldObj["plan"] = "";
              if (newFieldObj.hasOwnProperty("addOnSumInsured"))
                newFieldObj["addOnSumInsured"] = "";
              return newFieldObj;
            }
          );
        }
      });
    }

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
    if (matchedCover) {
      // Remove the object from covers where coverId === matchedCover.value
      setCovers((prevCovers) => {
        if (!prevCovers || typeof prevCovers !== "object") {
          console.error("prevCovers is not an object", prevCovers);
          return {}; // Ensure we return a valid object
        }

        const updatedCovers = Object.keys(prevCovers).reduce((acc, member) => {
          const filteredCovers = Array.isArray(prevCovers[member])
            ? prevCovers[member].filter((c) => c.coverId !== matchedCover.value)
            : [];

          acc[member] = filteredCovers;
          return acc;
        }, {});

        return updatedCovers;
      });
    }
    setDynamicFormData((prev) => {
      let cover = { ...prev[coverName] };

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
          [coverName]: {
            ...cover,
            addOnCover: false,
            addOnDetails: resetAddOnDetails, // Reset member details with type preservation
          },
        };
      }

      if (!member) {
        return {
          ...prev,
          [coverName]: {
            ...cover,
            [keyToUpdate]: newValue, // Ensure direct update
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
      const updatedInsuredMembers = prev.insuredMemberDetails?.map(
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

      if (natureOfDutyObject && coverName === "accident") {
        const parsedData = isJsonObject(natureOfDutyObject?.occupationRisk)
          ? JSON.parse(natureOfDutyObject.occupationRisk)
          : false;
        if (parsedData) {
          const updatedData = _.cloneDeep(formJsonData);

          updatedData?.formSections?.forEach((section) => {
            section?.formControls?.forEach((formControl) => {
              if (formControl?.subControls && formControl?.name === coverName) {
                formControl.subControls?.forEach((subControl) => {
                  subControl?.innerSubControls?.forEach((innerSubControl) => {
                    if (innerSubControl?.name === member) {
                      innerSubControl?.coreControls?.forEach((coreControl) => {
                        if (coreControl?.name === "plan") {
                          let newOptions = _.cloneDeep(coreControl?.options);
                          const paPremierOption = {
                            id: "5",
                            value: "4111000006", // * 6 needs to be 5 in the end of the value as PA Premier needs to be same as P5 so we are making it 5 on insertFullQuoteJSON function
                            name: "PA Premier",
                          };
                          const exists = coreControl.options.some(
                            (opt) => opt.name === paPremierOption.name
                          );

                          if (
                            !exists &&
                            (parsedData?.id == "1" || parsedData?.id == "2")
                          ) {
                            newOptions.push(paPremierOption);
                            // Set The options that Includes 'PA Premier'
                            setOptions(
                              newOptions,
                              coreControl.name,
                              member,
                              coverName
                            );
                          } else if (
                            parsedData?.id != "1" &&
                            parsedData?.id != "2"
                          ) {
                            newOptions = newOptions.filter(
                              (opt) => opt.name !== "PA Premier"
                            );
                            // Set The options after removing 'PA Premier'
                            setOptions(
                              newOptions,
                              coreControl.name,
                              member,
                              coverName
                            );
                          }
                        }
                      });
                    }
                  });
                });
              }
            });
          });
        }
      }

      return {
        ...prev,
        [coverName]: {
          ...cover,
          addOnDetails: {
            ...updatedAddOnDetails,
            [member]: updatedMemberData, // Update member details properly
          },
        },
        insuredMemberDetails:
          updatedInsuredMembers || prev.insuredMemberDetails, // Keep existing if undefined
      };
    });
  }

  function updateProductQuestions(
    section,
    keyToUpdate,
    newValue,
    member = null,
    index = 0
  ) {
    setDynamicFormData((prev) => {
      let sectionData = { ...prev[section] };

      if (!sectionData) {
        console.error(`Section "${section}" not found.`);
        return prev;
      }

      // For updating a top-level field (for "self" or "spouse")
      if (!member) {
        return {
          ...prev,
          [section]: {
            ...sectionData,
            [keyToUpdate]: newValue,
          },
        };
      }

      // if (typeof sectionData[member] === "boolean") {
      //     return {
      //         ...prev,
      //         [section]: {
      //             ...sectionData,
      //             [member]: newValue,
      //         },
      //     };
      // }

      if (Array.isArray(sectionData[member])) {
        // console.log(
        //   "length of the innerArrayControl: ",
        //   sectionData[member].length,
        //   index
        // );
        let updatedMemberData = [...sectionData[member]];

        if (updatedMemberData[index]) {
          updatedMemberData[index] = {
            ...updatedMemberData[index],
            [keyToUpdate]: newValue,
          };
        } else {
          console.error(
            `Index "${index}" out of bounds for member "${member}" in section "${section}".`
          );
          return prev;
        }

        return {
          ...prev,
          [section]: {
            ...sectionData,
            [member]: updatedMemberData,
          },
        };
      }

      console.error(
        `Invalid member type for "${member}" in section "${section}".`
      );
      return prev;
    });
  }

  function updateChronicQuestions(
    section,
    keyToUpdate,
    newValue,
    member = null
  ) {
    setDynamicFormData((prev) => {
      let sectionData = { ...prev[section] };

      if (!sectionData) {
        console.error(`Section "${section}" not found.`);
        return prev;
      }

      if (sectionData[member]) {
        return {
          ...prev,
          [section]: {
            ...sectionData,
            [member]: {
              ...sectionData[member],
              [keyToUpdate]: newValue,
            },
          },
        };
      }

      console.log(
        `Invalid member type for "${member}" in section "${section}".`
      );
      return prev;
    });
    setValidationMessages((prevErrors) => {
      let sectionData = { ...prevErrors[section] };
      return {
        ...prevErrors,
        [section]: {
          ...sectionData,
          [member]: {
            ...sectionData[member],
            [keyToUpdate]: false,
          },
        },
      };
    });
  }

  const images = {
    "assets/Img/icon_success_green_tick.gif": require("../../../assets/Img/icon_success_green_tick.gif"),
    "assets/Img/mobileScreen.png": require("../../../assets/Download_App.png"),
    "assets/Img/apple.svg": require("../../../assets/apple_icon.png"),
    "assets/Img/google.svg": require("../../../assets/playstore_icon.png"),
    "assets/Img/SetUp_AutoDebitImage.png": require("../../../assets/Img/SetUp_AutoDebitImage.png"),
    "assets/Img/AbhaID_Image.png": require("../../../assets/Id_Card.png"),
  };

  // useEffect(() => {
  //   setFormDataState(() => {
  //     return { ...dynamicFormData };
  //   });
  // }, [dynamicFormData]);

  // console.log("============> formDta\n", formData);

  const timerRef = useRef(null);
  const [errors, setErrors] = useState({});
  const [coversValidations, setCoversValidations] = useState({});
  const shakeAnimation = useRef(new Animated.Value(0)).current;
  const [formMemberData, setFormMemberData] = useState(null);
  const [policyType, setPolicyType] = useState("Multi Individual");
  const [checkedStates, setCheckedStates] = useState([]);
  const [dynamicFormGroup, setDynamicFormGroup] = useState();
  const [isFeedbackModalVisible, setIsFeedbackModalVisible] = useState(false);
  const [juspayUrl, setJuspayUrl] = useState();
  const [selectedFile, setSelectedFile] = useState();
  const [selectedBtn, setSelectedBtn] = useState();
  const [openBottomSheet, setOpenBottomSheet] = useState(false);
  const [openReplicateAgentDetails, setOpenReplicateAgentDetails] =
    useState(false);
  const [replicateMobileNumberPopUp, setReplicateMobileNumberPopUp] =
    useState(false);
  const [selectedControlName, setSelectedControlName] = useState();
  const [overlayLoading, setOverlayLoading] = useState(false);
  const [loadingMessage, setLoadingMessage] = useState(false);
  const [pennyDropModal, setPennyDropModal] = useState(false);
  const [pennyUploadModal, setPennyUploadModal] = useState(false);
  const [isNeftSuccessful, setIsNeftSuccessful] = useState(false);
  const showDeclPdf = useReactiveVar(showDeclPdfVar);
  const timeoutRef = useRef(null);

  const [scrollOffset, setScrollOffset] = useState(0);

  const [quoteNumbers, setQuoteNumbers] = useState([]);
  // const [tenureAmount, setTenureAmount] = useState([]);
  const [discountList, setDiscountList] = useState([]);
  const [taxList, setTaxList] = useState([]);
  const [basePremiumList, setBasePremiumList] = useState([]);
  const [otpRequestId, setOtpRequestId] = useState([]);
  const [fullQuoteDocRelated, setFullQuoteDocRelated] = useState([]);
  const [userQuestion, setUserQuestion] = useState([]);
  const [familyPair, setFamilyPair] = useState("");
  const [selectedFamilyPair, setSelectedFamilyPair] = useState([]);
  const [kidCount, setKidCount] = useState(0);

  // !NEEDS CHANGES
  useEffect(() => {
    setDynamicFormData((prev) => ({
      ...prev,
      paymentMode: selectedBtn || "",
    }));
  }, [selectedBtn]);

  useEffect(() => {
    if (defaultAddOnLocation === "backward" && initializeFormFlag) {
      // setTimeout(() => {
      const totalPremiumControl = _.cloneDeep(
        formJsonData?.formSections
          ?.flatMap((formSection) =>
            formSection.formControls?.find(
              (control) => control.name === "totalPremium"
            )
          )
          .find(Boolean)
      );

      if (formIndex === 0) {
        setOverlayLoading(true);
      }

      setPremiumLoading(true);
      // console.log("setPremiumAmount called from defaultAddOnLocation");
      setPremiumAmount([totalPremiumControl]);
      // }, 0);
    }
  }, [defaultAddOnLocation, initializeFormFlag]);

  global.modifyJsonControl = (newControl) => {
    const { name } = newControl;
    if (!name) return;
    setFormJsonData((prevState) => ({
      ...prevState,
      formSections: prevState.formSections.map((section) => {
        return {
          ...section,
          formControls: section.formControls.map((control) => {
            if (control.name === name) {
              return newControl;
            }
            return control;
          }),
        };
      }),
    }));
  };

  global.checkGHSPolicyEndDate = (props) => {
    let [key, value, control, memberIndex] = props;
    if (value?.length < 10) {
      return;
    }
    const policyEndDate = new Date(value);
    const currentDate = new Date();

    // Check if policy end date is in the future
    if (policyEndDate <= currentDate) {
      Toast.show({
        type: "error",
        position: "bottom",
        text1: "Policy end date should be greater than the current date.",
        visibilityTime: 2000,
        bottomOffset: 100,
        swipeable: false,
      });
      setDynamicFormData((prev) => {
        const updatedFormData = {
          ...prev,
          insuredMemberDetails: prev?.insuredMemberDetails?.map(
            (member, index) => {
              if (index === memberIndex) {
                const updatedParentArray = [
                  ...(member["activePolicyDetails"] || []),
                ];
                const updatedPolicyInfo = {
                  ...updatedParentArray[0],
                  [key]: updatedParentArray[0][key] == null ? "" : null,
                };
                updatedParentArray[0] = updatedPolicyInfo;

                return {
                  ...member,
                  ["activePolicyDetails"]: updatedParentArray,
                };
              }
              return member;
            }
          ),
        };
        return updatedFormData;
      });
      return;
    }
    setDynamicFormData((prev) => {
      const updatedFormData = {
        ...prev,
        insuredMemberDetails: prev?.insuredMemberDetails?.map(
          (member, index) => {
            if (index === memberIndex) {
              const updatedParentArray = [
                ...(member["activePolicyDetails"] || []),
              ];
              const updatedPolicyInfo = {
                ...updatedParentArray[0],
                [key]: value,
              };
              updatedParentArray[0] = updatedPolicyInfo;

              return {
                ...member,
                ["activePolicyDetails"]: updatedParentArray,
              };
            }
            return member;
          }
        ),
      };
      return updatedFormData;
    });
  };

  const showOverlay = (name) => {
    // console.log("showOverlayy: ", name);
    setOpenBottomSheet((prev) => !prev);
    setSelectedControlName(name);
  };

  // ! ADDED return data to this method
  global.resolveMethod = async (methodName, ...args) => {
    let filteredArgs = args?.filter((arg) => arg !== undefined && arg !== null);
    let data = "";
    if (typeof global[methodName] === "function") {
      data = global[methodName](filteredArgs);
    }
    return data;
  };

  global.displaySelectedAddons = (controls) => {
    const coverNames = Object.keys(dynamicFormData || {})
      .filter(
        (key) =>
          typeof dynamicFormData[key] === "object" &&
          dynamicFormData[key] !== null &&
          dynamicFormData[key]?.addOnCover === true
      )
      .map(
        (key) =>
          dynamicFormData[key]?.optionalCoverName ||
          dynamicFormData[key]?.additionalCoverName
      )
      .filter(Boolean);

    return coverNames || [];
  };

  global.verifyKYC = async () => {
    const dateOfBirth = dynamicFormData?.memberDobProposer;
    const panNumber = dynamicFormData?.panNo;

    if (!dateOfBirth || !panNumber) {
      Toast.show({
        type: "error",
        position: "bottom",
        text1: `Both DOB and Pan No are mandatory for KYC`,
        visibilityTime: 2000,
        bottomOffset: 100,
        swipeable: false,
      });
      return;
    }

    const url = apisUrls.GET_KYC_DETAILS;

    const payload = {
      dateOfBirth: dateOfBirth,
      panNumber: panNumber,
    };

    try {
      const response = await fetchWithEncryption(url, {
        method: "POST",
        body: JSON.stringify(payload),
      });
    } catch (error) {
      // console.log("Error calling the pankyc api ");
      Toast.show({
        type: "error",
        position: "bottom",
        text1: "Failed to fetch KYC Details",
        visibilityTime: 2000,
        bottomOffset: 100,
        swipeable: false,
      });
    }
  };

  // useEffect(() => {
  //   // Check if dynamicFormData and insuredMemberDetails are available
  //   if (dynamicFormData?.insuredMemberDetails) {
  //     const selfMemberIndex = dynamicFormData.insuredMemberDetails.findIndex(
  //       (member) => member.relation === "Self"
  //     );

  //     // If the 'Self' member exists in the insuredMemberDetails array
  //     if (selfMemberIndex !== -1) {
  //       const selfMember =
  //         dynamicFormData.insuredMemberDetails[selfMemberIndex];

  //       // Track if any keys are updated
  //       let hasChanges = false;

  //       // Loop through each key in selfMember to check for matching keys in dynamicFormData
  //       Object.keys(selfMember).forEach((key) => {
  //         if (
  //           dynamicFormData.hasOwnProperty(key) &&
  //           dynamicFormData[key] !== selfMember[key]
  //         ) {
  //           selfMember[key] = dynamicFormData[key];
  //           hasChanges = true; // Mark that we have changes
  //         }
  //       });

  //       // If there are changes, update the insuredMemberDetails
  //       if (hasChanges) {
  //         setDynamicFormData((prev) => ({
  //           ...prev,
  //           insuredMemberDetails: [
  //             ...prev.insuredMemberDetails.slice(0, selfMemberIndex),
  //             selfMember, // Updated selfMember
  //             ...prev.insuredMemberDetails.slice(selfMemberIndex + 1),
  //           ],
  //         }));
  //       }
  //     }
  //   }
  // }, [dynamicFormData?.insuredMemberDetails]);

  global.appendInsuredMember = (updatedInsuredMembers) => {
    setFormJsonData((prevState) => {
      const updatedFormSections = prevState.formSections.map((section) => ({
        ...section,
        formControls: section.formControls.map((control) =>
          control.name === "insuredMembers"
            ? { ...control, selectCheckboxOptions: updatedInsuredMembers }
            : control
        ),
      }));

      return { ...prevState, formSections: updatedFormSections };
    });
  };

  global.logSelection = (
    name,
    controls,
    checked,
    relationshipType,
    isQuote = false
  ) => {
    if (!isQuote && dynamicFormData?.productVariant !== "Active Secure") {
      global.changeControlVisibility("next", false);
      global.changeControlVisibility("recalculate", true);
    }
    // const isSpouse = relationshipType.memberRelationCode === "13";
    // const isLiveInPartner = relationshipType.memberRelationCode === "110";
    // const spouseSelected = dynamicFormData?.insuredMembers?.["Spouse"];
    // const liveInPartnerSelected =
    //   dynamicFormData?.insuredMembers?.["Live-In-Partner"];
    // if (
    //   (isSpouse && liveInPartnerSelected) ||
    //   (isLiveInPartner && spouseSelected)
    // ) {
    //   setTimeout(() => {
    //     setDynamicFormData((prev) => ({
    //       ...prev,
    //       insuredMembers: {
    //         ...prev.insuredMembers,
    //         [relationshipType.name]: false,
    //       },
    //     }));
    //   }, 0);
    //   Toast.show({
    //     type: "error",
    //     position: "bottom",
    //     text1: "Cannot select Spouse and Live-In-Partner together",
    //     visibilityTime: 2000,
    //     bottomOffset: 100,
    //     swipeable: false,
    //   });
    //   return;
    // }

    // if (relationshipType.pairKey) {
    //   if (familyPair == "" || relationshipType.pairKey == familyPair) {
    //     if (checked == true) {
    //       setFamilyPair(relationshipType.pairKey);
    //       if (!selectedFamilyPair.includes(relationshipType.name)) {
    //         setSelectedFamilyPair([
    //           ...selectedFamilyPair,
    //           relationshipType.name,
    //         ]);
    //       }
    //     } else {
    //       const labelIndex = selectedFamilyPair.indexOf(relationshipType.name);
    //       if (labelIndex > -1) {
    //         setSelectedFamilyPair((prev) => {
    //           prev.splice(labelIndex, 1);
    //           return [...prev];
    //         });
    //       }
    //       // console.log(
    //       //   selectedFamilyPair,
    //       //   familyPair,
    //       //   labelIndex,
    //       //   "selectedFamilyPair"
    //       // );
    //       if (selectedFamilyPair.length === 0) {
    //         setFamilyPair("");
    //       }
    //     }
    //   } else {
    //     setTimeout(() => {
    //       setDynamicFormData((prev) => ({
    //         ...prev,
    //         insuredMembers: {
    //           ...prev.insuredMembers,
    //           [relationshipType.name]: false,
    //         },
    //       }));
    //     }, 0);
    //     Toast.show({
    //       type: "error",
    //       position: "bottom",
    //       text1: "Invalid family combination",
    //       visibilityTime: 2000,
    //       bottomOffset: 100,
    //       swipeable: false,
    //     });
    //     return;
    //   }
    // }

    // if (
    //   dynamicFormData?.partnerId === 57 &&
    //   dynamicFormData.productId === 46 &&
    //   kidCount > 1 &&
    //   checked &&
    //   (relationshipType.id == "R004" || relationshipType.id == "R003")
    // ) {
    //   setTimeout(() => {
    //     setDynamicFormData((prev) => ({
    //       ...prev,
    //       insuredMembers: {
    //         ...prev.insuredMembers,
    //         [relationshipType.name]: false,
    //       },
    //     }));
    //   }, 0);
    //   Toast.show({
    //     type: "error",
    //     position: "bottom",
    //     text1: "Cannot select more than 2 childrens",
    //     visibilityTime: 2000,
    //     bottomOffset: 100,
    //     swipeable: false,
    //   });
    //   return;
    // }

    // if (
    //   kidCount >= 4 &&
    //   checked &&
    //   (relationshipType.name.includes("Son") ||
    //     relationshipType.name.includes("Daughter")) &&
    //   dynamicFormData?.memberPolicyType == "Family Floater"
    // ) {
    //   setTimeout(() => {
    //     setDynamicFormData((prev) => ({
    //       ...prev,
    //       insuredMembers: {
    //         ...prev.insuredMembers,
    //         [relationshipType.name]: false,
    //       },
    //     }));
    //   }, 0);
    //   Toast.show({
    //     type: "error",
    //     position: "bottom",
    //     text1: "Cannot select more than 4 childrens",
    //     visibilityTime: 2000,
    //     bottomOffset: 100,
    //     swipeable: false,
    //   });
    //   return;
    // }
    setFormJsonData((prevState) => {
      const updatedFormSections = prevState.formSections.map((section) => {
        const updatedControls = section.formControls.map((control) => {
          if (
            control.name == controls.idProperty &&
            control.dynamicControls &&
            control.visible == true
          ) {
            if (checked) {
              if (
                relationshipType.value.includes("Son") ||
                relationshipType.value.includes("Daughter")
              ) {
                setKidCount((prevCount) => prevCount + 1);
              }
              section.visible = true;
              let tempControl = control.dynamicControls[0].map((element) => ({
                ...element,
              }));
              tempControl[1].value = name;

              // * Disable memberdob and memberAge fields for "Self"
              if (name === "Self") {
                const memberdobIndex = tempControl?.findIndex(
                  (item) => item?.name === "memberdob"
                );
                const memberAgeIndex = tempControl?.findIndex(
                  (item) => item?.name === "memberAge"
                );

                if (memberdobIndex !== -1) {
                  tempControl[memberdobIndex].disabled = true;
                }

                if (memberAgeIndex !== -1) {
                  tempControl[memberAgeIndex].disabled = true;
                }
              }

              const genderIndex = tempControl?.findIndex(
                (item) => item?.name === "memberGender"
              );

              if (genderIndex !== -1) {
                if (name === "Spouse" || name === "Live-In-Partner") {
                  const selfGender = dynamicFormData?.proposerGender;
                  tempControl[genderIndex].value =
                    selfGender == "M" ? "F" : "M";
                  tempControl[genderIndex].disabled = true;
                } else {
                  tempControl[genderIndex].value = relationshipType?.gender;
                  tempControl[genderIndex].disabled = true;
                }
              }

              // console.log(tempControl[1].value, "HELLO VALUE");
              // tempControl[0].value = JSON.stringify(option);
              if (relationshipType?.validationRule) {
                try {
                  const validationRule = JSON.parse(
                    relationshipType.validationRule
                  );
                  if (!validationRule || typeof validationRule !== "object")
                    return;

                  if (!Array.isArray(tempControl)) return;

                  const foundObject = tempControl.find(
                    (item) => item && item.name === "memberAge"
                  );
                  if (!foundObject || !Array.isArray(foundObject.validators))
                    return;

                  // Replace matching validator based on validatorName
                  foundObject.validators = foundObject.validators.map(
                    (validator) =>
                      validator?.validatorName === validationRule.validatorName
                        ? validationRule
                        : validator
                  );
                } catch (error) {
                  return;
                }
              }
              control.dynamicControls?.push(tempControl);
              control.dynamicControls = control.dynamicControls?.filter(
                (subArray, index) =>
                  !(
                    index !== 0 &&
                    subArray?.some(
                      (item) => item?.name === "relation" && item?.value === ""
                    )
                  )
              );

              const result = {};
              tempControl.forEach((item) => {
                if (item.name && item.hasOwnProperty("value")) {
                  result[item.name] = item.value;
                }
              });

              if (relationshipType) {
                if (relationshipType?.relationCode) {
                  result["memberRelationCode"] = Number(
                    relationshipType?.relationCode
                  );
                }
                if (relationshipType?.gender) {
                  result["memberGender"] = relationshipType.gender;
                  result["preFix"] =
                    relationshipType.gender == "M" ? "Mr" : "Mrs";
                } else if (
                  relationshipType?.name === "Spouse" ||
                  relationshipType?.name === "Live-In-Partner"
                ) {
                  result["memberGender"] =
                    dynamicFormData?.proposerGender === "M" ? "F" : "M";
                  result["preFix"] =
                    dynamicFormData?.proposerGender === "M" ? "Mrs" : "Mr";
                }
                if (typeof relationshipType === "object") {
                  result["relationshipType"] = JSON.stringify(relationshipType);
                } else {
                  result["relationshipType"] = relationshipType;
                  const memberRelationCode =
                    JSON.parse(relationshipType)?.relationCode;
                  result["memberRelationCode"] = memberRelationCode;
                }
              }

              if (
                result &&
                dynamicFormData?.memberPolicyType === "Family Floater" &&
                dynamicFormData
              ) {
                Object.keys(dynamicFormData).forEach((key) => {
                  if (key === "proposerPincode") {
                    result["pincode"] = dynamicFormData[key] ?? result[key];
                  } else if (key === "zone") {
                    result[key] = dynamicFormData[key] ?? result[key];
                  } else if (key === "zoneValue") {
                    result[key] = dynamicFormData[key] ?? result[key];
                  } else if (key === "sumInsured") {
                    result[key] = dynamicFormData[key] ?? result[key];
                  } else if (
                    key === "deductibleAmount" &&
                    dynamicFormData[key] != ""
                  ) {
                    result[key] = dynamicFormData[key];
                  }
                });
              }

              // !Below Code works fine withuot getQuote
              // setDynamicFormData((prev) => {
              //   const insuredMemberDetails = [
              //     ...prev.insuredMemberDetails,
              //     result,
              //   ];

              //   // If "Self" is selected, update its data
              //   if (name === "Self") {
              //     insuredMemberDetails.forEach((member, index) => {
              //       if (member.relation === "Self") {
              //         Object.keys(prev).forEach((key) => {
              //           if (
              //             member.hasOwnProperty(key) &&
              //             prev.hasOwnProperty(key)
              //           ) {
              //             insuredMemberDetails[index][key] = prev[key];
              //           } else if (key === "memberDobProposer") {
              //             insuredMemberDetails[index]["memberdob"] = prev[key];
              //           } else if (key === "memberAgeProposer") {
              //             insuredMemberDetails[index]["memberAge"] = prev[key];
              //           } else if (key === "proposerGender") {
              //             insuredMemberDetails[index]["memberGender"] =
              //               prev[key];
              //           } else if (
              //             key === "proposerPincode" &&
              //             prev[key] &&
              //             prev[key]?.length == 6
              //           ) {
              //             updateZoneAndSumInsured(index, prev[key]);
              //             insuredMemberDetails[index]["pincode"] = prev[key];
              //           } else if (key === "occupation") {
              //             insuredMemberDetails[index][
              //               "productMemberDesignation"
              //             ] = prev[key];
              //           }
              //         });
              //       }
              //     });
              //   }

              //   return {
              //     ...prev,
              //     insuredMemberDetails,
              //   };
              // });

              setDynamicFormData((prev) => {
                const insuredMemberDetails = [
                  ...(prev?.insuredMemberDetails ?? []),
                ];

                const existingIndex = insuredMemberDetails.findIndex(
                  (member) => member?.relation === name
                );

                if (existingIndex !== -1) {
                  Object.keys(result).forEach((key) => {
                    const existingValue =
                      insuredMemberDetails[existingIndex][key];
                    const newValue = result[key];

                    if (existingValue === undefined || existingValue === null) {
                      insuredMemberDetails[existingIndex][key] = newValue;
                    } else if (newValue !== "" && existingValue !== newValue) {
                      insuredMemberDetails[existingIndex][key] = newValue;
                    } else {
                      insuredMemberDetails[existingIndex][key] = result[key];
                    }
                  });
                } else {
                  const newMember = { ...result };

                  insuredMemberDetails.push(newMember);
                }

                // If "Self" is selected, update its data
                if (name === "Self" && isQuote) {
                  insuredMemberDetails.forEach((member, index) => {
                    if (member.relation === "Self") {
                      Object.keys(result).forEach((key) => {
                        if (key in prev) {
                          const existingValue =
                            insuredMemberDetails[index][key];
                          const newValue = prev[key];

                          if (
                            (existingValue === undefined ||
                              existingValue === null ||
                              existingValue === "") &&
                            newValue !== ""
                          ) {
                            insuredMemberDetails[index][key] = newValue;
                          } else if (
                            existingValue !== newValue &&
                            newValue !== ""
                          ) {
                            insuredMemberDetails[index][key] = newValue;
                          }

                          // Handle specific key renaming while updating
                          if (key === "memberDobProposer") {
                            insuredMemberDetails[index]["memberdob"] =
                              prev[key];
                          } else if (key === "memberAgeProposer") {
                            insuredMemberDetails[index]["memberAge"] =
                              prev[key];
                          } else if (key === "proposerGender") {
                            insuredMemberDetails[index]["memberGender"] =
                              prev[key];
                          } else if (
                            key === "proposerPincode" &&
                            prev[key] &&
                            prev[key]?.length == 6
                          ) {
                            updateZoneAndSumInsured(index, prev[key]);
                            insuredMemberDetails[index]["pincode"] = prev[key];
                          } else if (key === "occupation") {
                            insuredMemberDetails[index][
                              "productMemberDesignation"
                            ] = prev[key];
                          }
                        }
                      });
                    }
                  });
                } else if (name === "Self") {
                  insuredMemberDetails.forEach((member, index) => {
                    if (member.relation === "Self") {
                      Object.keys(prev).forEach((key) => {
                        if (
                          member.hasOwnProperty(key) &&
                          prev.hasOwnProperty(key)
                        ) {
                          insuredMemberDetails[index][key] = prev[key];
                        } else if (key === "memberDobProposer") {
                          insuredMemberDetails[index]["memberdob"] = prev[key];
                        } else if (key === "memberAgeProposer") {
                          insuredMemberDetails[index]["memberAge"] = prev[key];
                        } else if (key === "proposerGender") {
                          insuredMemberDetails[index]["memberGender"] =
                            prev[key];
                        } else if (
                          key === "proposerPincode" &&
                          prev[key] &&
                          prev[key]?.length == 6
                        ) {
                          updateZoneAndSumInsured(index, prev[key]);
                          insuredMemberDetails[index]["pincode"] = prev[key];
                        } else if (key === "occupation") {
                          insuredMemberDetails[index][
                            "productMemberDesignation"
                          ] = prev[key];
                        }
                      });
                    }
                  });
                }

                return {
                  ...prev,
                  insuredMemberDetails,
                };
              });
            } else {
              if (
                relationshipType.value.includes("Son") ||
                relationshipType.value.includes("Daughter")
              ) {
                setKidCount((prevCount) => prevCount - 1);
              }
              section.visible = true;
              control.dynamicControls = control.dynamicControls?.filter(
                (subArray) => subArray[1]?.value !== name
              );

              // Remove the deselected member from state
              setDynamicFormData((prev) => ({
                ...prev,
                insuredMemberDetails: prev.insuredMemberDetails.filter(
                  (item) => item["relation"] !== name
                ),
              }));
            }
          }
          return control;
        });

        return { ...section, formControls: updatedControls };
      });

      return { ...prevState, formSections: updatedFormSections };
    });
  };

  const fetchAgentDetails = () => {
    const controlsToChange = [
      "firstName",
      "middleName",
      "lastName",
      "emailId",
      "mobileNumber",
    ];
    const agentDetails = AgentPortabilityAndCategoryDetails();
    setDynamicFormData((prev) => ({
      ...prev,
      firstName: agentDetails?.firstName || "",
      middleName: agentDetails?.middleName || "",
      lastName: agentDetails?.lastName || "",
      emailId: agentDetails?.emailId || "",
      mobileNumber: agentDetails?.mobileNumber || "",
    }));
    setOpenReplicateAgentDetails(false);
    for (let controlName of controlsToChange) {
      changeControlDisability(controlName, true);
    }
  };

  global.displayAgentDetailsPopUp = (flag) => {
    if (flag) {
      setOpenReplicateAgentDetails(true);
    } else {
      closeAgentViewPopUp(false);
    }
  };

  global.displayMobileNumberReplicatePopUp = (flag) => {
    if (flag) {
      setReplicateMobileNumberPopUp(true);
    } else {
      // setReplicateMobileNumberPopUp(false);
      closeMobileViewPopUp();
    }
  };

  const mobileReplicateForAllMembers = () => {
    let proposerMobileNumber = dynamicFormData?.mobileNumber;
    setDynamicFormData((prev) => ({
      ...prev,
      insuredMemberDetails: prev?.insuredMemberDetails?.map((member, index) => {
        if (index === selectedTab) {
          return {
            ...member,
            mobileNumber: proposerMobileNumber,
          };
        } else {
          return member;
        }
      }),
    }));
    setFormJsonData((prevState) => {
      return {
        ...prevState,
        formSections: prevState?.formSections?.map((section) => {
          return {
            ...section,
            formControls: section?.formControls?.map((control) => {
              if (control?.dynamicControls) {
                return {
                  ...control,
                  dynamicControls: control?.dynamicControls?.map(
                    (dynamicControl, dIndex) => {
                      if (dIndex === selectedTab + 1) {
                        return dynamicControl.map((dynamicInnerControl) => {
                          if (dynamicInnerControl?.name === "mobileNumber") {
                            return {
                              ...dynamicInnerControl,
                              disabled: true,
                            };
                          }
                          return dynamicInnerControl;
                        });
                      }
                      return dynamicControl;
                    }
                  ),
                };
              }
              return control;
            }),
          };
        }),
      };
    });
    setReplicateMobileNumberPopUp(false);
  };

  const closeMobileViewPopUp = () => {
    setDynamicFormData((prev) => {
      const updatedState = {
        ...prev,
        insuredMemberDetails: prev?.insuredMemberDetails?.map(
          (member, index) => {
            if (index === selectedTab) {
              return {
                ...member,
                mobileNumber: "",
                mobileNumberCheck: false,
              };
            } else {
              return member;
            }
          }
        ),
      };
      // console.log(updatedState?.insuredMemberDetails, "updatedState");
      return updatedState;
    });
    setFormJsonData((prevState) => {
      return {
        ...prevState,
        formSections: prevState?.formSections?.map((section) => {
          return {
            ...section,
            formControls: section?.formControls?.map((control) => {
              if (control?.dynamicControls) {
                return {
                  ...control,
                  dynamicControls: control?.dynamicControls?.map(
                    (dynamicControl, dIndex) => {
                      if (dIndex === selectedTab + 1) {
                        return dynamicControl.map((dynamicInnerControl) => {
                          if (dynamicInnerControl?.name === "mobileNumber") {
                            return {
                              ...dynamicInnerControl,
                              disabled: false,
                            };
                          }
                          return dynamicInnerControl;
                        });
                      }
                      return dynamicControl;
                    }
                  ),
                };
              }
              return control;
            }),
          };
        }),
      };
    });
    setReplicateMobileNumberPopUp(false);
  };

  const closeAgentViewPopUp = (isFromCloseButton = true) => {
    const fields = [
      "firstName",
      "middleName",
      "lastName",
      "emailId",
      "mobileNumber",
    ];
    if (isFromCloseButton) {
      setDynamicFormData((prev) => ({
        ...prev,
        firstName: "",
        middleName: "",
        lastName: "",
        emailId: "",
        mobileNumber: "",
        agentDetailsCheck: !prev["agentDetailsCheck"],
      }));
    } else {
      setDynamicFormData((prev) => ({
        ...prev,
        firstName: "",
        middleName: "",
        lastName: "",
        emailId: "",
        mobileNumber: "",
      }));
    }

    setOpenReplicateAgentDetails(false);
    for (let controlName of fields) {
      changeControlDisability(controlName, false);
    }
  };

  const processSelectedObj = (selectedObj) => {
    if (Array.isArray(selectedObj)) {
      selectedObj = selectedObj[0];
      console.log("Updated selectedObj (Array):", selectedObj);
    } else {
      console.log("selectedObj is not an array, no changes made.");
    }

    return selectedObj;
  };

  // useEffect(() => {
  //   console.log(dynamicFormData, "dynamiccc");
  //   console.log(formJsonData, "jsonnn");
  // }, [dynamicFormData]);

  const setPreviousPolicyYears = (control, policyIndex) => {
    const currentYear = new Date().getFullYear();
    let yearOptions = [];
    if (policyIndex == 0) {
      yearOptions = [
        {
          value: `${currentYear - 1}-${currentYear}`,
          name: `${currentYear - 1}-${currentYear}`,
        },
      ];
    } else {
      const startYear = currentYear - 4; // The starting year for your ranges
      yearOptions = [];

      // Generate the year ranges
      for (let year = startYear; year < currentYear - 1; year++) {
        yearOptions.push({
          value: `${year}-${year + 1}`,
          name: `${year}-${year + 1}`,
        });
      }
    }
    control.options = yearOptions;
    return control;
  };

  global.addMorePortabilityPolicies = (controlName, memberIndex) => {
    // console.log(
    //   "inside addMorePortabilityPolicies: ",
    //   controlName,
    //   memberIndex
    // );
    setFormJsonData((prevState) => {
      let updatedFormData = {
        ...prevState,
        formSections: prevState?.formSections?.map((section) => {
          return {
            ...section,
            formControls: section?.formControls?.map((control) => {
              if (
                control?.dynamicControls &&
                memberIndex != null &&
                memberIndex !== undefined &&
                control?.dynamicControls?.length > memberIndex
              ) {
                if (control?.dynamicControls[memberIndex + 1]) {
                  return {
                    ...control,
                    dynamicControls: control?.dynamicControls?.map(
                      (dynamicControl, dIndex) => {
                        if (dIndex === memberIndex + 1) {
                          const newDynamicControl = _.cloneDeep(
                            dynamicControl
                          ).map((dynamicInnerControl) => {
                            if (
                              dynamicInnerControl?.name === controlName &&
                              Array.isArray(
                                dynamicInnerControl?.innerArrayControl
                              )
                            ) {
                              if (
                                dynamicInnerControl.innerArrayControl?.length <
                                5
                              ) {
                                const array =
                                  dynamicInnerControl.innerArrayControl;

                                const lastActualIndex = array.length - 1;

                                const lastItem = array[lastActualIndex];
                                const doneButtonIndex = lastItem.findIndex(
                                  (item) => item?.name === "addPolicies"
                                );
                                if (doneButtonIndex !== -1) {
                                  array[lastActualIndex].splice(
                                    doneButtonIndex,
                                    1
                                  );
                                }
                                let tempControl = _.cloneDeep(array[0]);
                                tempControl = tempControl.splice(3);
                                tempControl.forEach((innerArrayControl) => {
                                  if (innerArrayControl.name == "policyIndex") {
                                    innerArrayControl.label =
                                      "Policy " +
                                      dynamicInnerControl.innerArrayControl
                                        .length;
                                  } else if (
                                    innerArrayControl?.methodName ===
                                    "setPreviousPolicyYears"
                                  ) {
                                    innerArrayControl = setPreviousPolicyYears(
                                      innerArrayControl,
                                      1
                                    );
                                  }
                                });
                                array.push(tempControl);
                                dynamicInnerControl.innerArrayControl = array;
                              } else {
                                Toast.show({
                                  type: "error",
                                  position: "bottom",
                                  text1: "You can add a maximum of 4 policies.",
                                  visibilityTime: 2000,
                                  bottomOffset: 100,
                                  swipeable: false,
                                });
                              }
                            }

                            return dynamicInnerControl;
                          });
                          return newDynamicControl;
                        }
                        return _.cloneDeep(dynamicControl);
                      }
                    ),
                  };
                }
              }
              return control;
            }),
          };
        }),
      };
      return updatedFormData;
    });
  };

  global.duplicatePortabilityPolicyForAllMembers = (
    controlName,
    memberIndex,
    policyIndex
  ) => {
    // setInitializeFormFlag(false); // ! Add it back if initialize form is required
    try {
      formJsonData?.formSections?.forEach((section) => {
        section?.formControls?.forEach((control) => {
          if (
            control?.dynamicControls &&
            memberIndex != null &&
            memberIndex !== undefined &&
            control?.dynamicControls?.length > memberIndex
          ) {
            if (control?.dynamicControls[memberIndex + 1]) {
              control?.dynamicControls?.forEach((dynamicControl, dIndex) => {
                if (dIndex !== 0 && dIndex !== memberIndex + 1) {
                  dynamicControl.forEach((dynamicInnerControl) => {
                    if (
                      dynamicInnerControl?.name === controlName &&
                      Array.isArray(dynamicInnerControl?.innerArrayControl)
                    ) {
                      for (
                        let innerIndex = 0;
                        innerIndex <= policyIndex;
                        innerIndex++
                      ) {
                        if (
                          !dynamicInnerControl.innerArrayControl[innerIndex]
                        ) {
                          // console.log(
                          //   dIndex,
                          //   "dIndex",
                          //   innerIndex,
                          //   "innerIndex",
                          //   control.name
                          //   // dynamicFormData?.[control.name]?.[memberIndex]?.[
                          //   //   controlName
                          //   // ]
                          // );
                          addMorePortabilityPolicies(controlName, dIndex - 1);
                        }
                      }
                      setTimeout(() => {
                        setDynamicFormData((prevState) => ({
                          ...prevState,
                          insuredMemberDetails:
                            prevState.insuredMemberDetails.map(
                              (member, mIndex) => {
                                if (mIndex !== dIndex - 1) return member;

                                return {
                                  ...member,
                                  [controlName]: member[controlName]?.map(
                                    (policy, pIndex) => {
                                      if (pIndex !== policyIndex - 1)
                                        return policy;
                                      // console.log(
                                      //   "policyIndex",
                                      //   policy,
                                      //   policyIndex - 1,
                                      //   prevState.insuredMemberDetails?.[
                                      //     memberIndex
                                      //   ]?.[controlName]?.[policyIndex - 1]
                                      // );
                                      return {
                                        ...prevState.insuredMemberDetails?.[
                                          memberIndex
                                        ]?.[controlName]?.[policyIndex - 1],
                                      };
                                    }
                                  ),
                                };
                              }
                            ),
                        }));
                      }, 0);
                    }
                  });
                }
              });
            }
          }
        });
      });
      Toast.show({
        type: "error",
        position: "bottom",
        text1: "Details copied for all members.",
        visibilityTime: 2000,
        bottomOffset: 100,
        swipeable: false,
      });
    } catch (error) {}
    // setInitializeFormFlag(true);
    console.log("--------------");
    // dynamicFormData?.["insuredMemberDetails"]?.forEach((member, index) => {
    //   if (index !== memberIndex) {
    //     for (let innerIndex = 1; innerIndex <= policyIndex; innerIndex++) {
    //       if (
    //         !dynamicFormData?.["insuredMemberDetails"]?.[index]?.[
    //           controlName
    //         ]?.[innerIndex - 1]
    //       ) {
    //         console.log(
    //           index,
    //           "index",
    //           innerIndex,
    //           "innerIndex",
    //           controlName,
    //           policyIndex,
    //           dynamicFormData?.["insuredMemberDetails"]?.[memberIndex]?.[
    //             controlName
    //           ]?.[policyIndex - 1]
    //         );
    //         // addMorePortabilityPolicies(controlName, index);
    //       }
    //     }
    //     // setTimeout(() => {
    //     //   setDynamicFormData((prevState) => ({
    //     //     ...prevState,
    //     //     insuredMemberDetails: prevState.insuredMemberDetails.map(
    //     //       (member, mIndex) => {
    //     //         if (mIndex !== index) return member;

    //     //         return {
    //     //           ...member,
    //     //           [controlName]: member[controlName]?.map((policy, pIndex) => {
    //     //             if (pIndex !== policyIndex - 1) return policy;
    //     //             console.log(
    //     //               "policyIndex",
    //     //               policy,
    //     //               policyIndex - 1,
    //     //               prevState.insuredMemberDetails?.[memberIndex]?.[
    //     //                 controlName
    //     //               ]?.[policyIndex - 1]
    //     //             );
    //     //             return {
    //     //               ...prevState.insuredMemberDetails?.[memberIndex]?.[
    //     //                 controlName
    //     //               ]?.[policyIndex - 1],
    //     //             };
    //     //           }),
    //     //         };
    //     //       }
    //     //     ),
    //     //   }));
    //     // }, 0);
    //   }
    // });
  };

  global.addMoreClaimPolicies = (controlName, memberIndex) => {
    // console.log("inside addMoreClaimPolicies: ", dynamicFormData);
    // setInitializeFormFlag(false);  // ! Add it back if initialize form is required

    setFormJsonData((prevState) => {
      let updatedFormData = {
        ...prevState,
        formSections: prevState?.formSections?.map((section) => {
          return {
            ...section,
            formControls: section?.formControls?.map((control) => {
              if (
                control?.dynamicControls &&
                memberIndex != null &&
                memberIndex !== undefined &&
                control?.dynamicControls?.length > memberIndex
              ) {
                if (control?.dynamicControls[memberIndex + 1]) {
                  return {
                    ...control,
                    dynamicControls: control?.dynamicControls?.map(
                      (dynamicControl, dIndex) => {
                        if (dIndex === memberIndex + 1) {
                          const newDynamicControl = _.cloneDeep(
                            dynamicControl
                          ).map((dynamicInnerControl) => {
                            if (
                              dynamicInnerControl?.name === controlName &&
                              Array.isArray(
                                dynamicInnerControl?.innerArrayControl
                              )
                            ) {
                              const array =
                                dynamicInnerControl.innerArrayControl;

                              const lastActualIndex = array.length - 1;

                              const lastItem = array[lastActualIndex];
                              const doneButtonIndex = lastItem.findIndex(
                                (item) => item?.name === "addPolicies"
                              );
                              if (doneButtonIndex !== -1) {
                                array[lastActualIndex].splice(
                                  doneButtonIndex,
                                  1
                                );
                              }
                              const tempControl = _.cloneDeep(array[0]);
                              array.push(tempControl);
                              dynamicInnerControl.innerArrayControl = array;
                            }

                            return dynamicInnerControl;
                          });
                          return newDynamicControl;
                        }
                        return _.cloneDeep(dynamicControl);
                      }
                    ),
                  };
                }
              }
              return control;
            }),
          };
        }),
      };
      return updatedFormData;
    });

    // setInitializeFormFlag(true);
  };
  global.changeHospiCoverDependentControls = (props) => {
    const {
      selectedObj,
      visibility,
      controlName,
      memberIndex,
      innerControlIndex,
    } = props || {};
    // console.log(
    //   "inside changeHospiCoverDependentControls",
    //   "\n",
    //   selectedObj,
    //   "\n",
    //   visibility,
    //   "\n",
    //   controlName,
    //   "\n memberIndex",
    //   memberIndex,
    //   "\n",
    //   innerControlIndex
    // );
    if (selectedObj?.dependentControls) {
      const { dependentControls, ...rest } = selectedObj;
      setInitializeFormFlag(false);
      selectedObj.dependentControls.forEach((dependent) => {
        // Extract control name and visibility from either string or object
        const dependentName =
          typeof dependent === "string" ? dependent : dependent.name;
        const dependentVisibility =
          typeof dependent === "string" ? visibility : dependent.visibility;
        setFormJsonData((prevState) => {
          return {
            ...prevState,
            formSections: prevState?.formSections?.map((section) => {
              return {
                ...section,
                formControls: section?.formControls?.map((control) => {
                  if (
                    control?.dynamicControls &&
                    memberIndex != null &&
                    memberIndex != undefined &&
                    control?.dynamicControls?.length > memberIndex
                  ) {
                    if (control?.dynamicControls[memberIndex + 1]) {
                      console.log(
                        "has dynamic controls: ",
                        dependentName,
                        dependentVisibility
                      );
                      return {
                        ...control,
                        dynamicControls: control?.dynamicControls?.map(
                          (dynamicControl, dIndex) => {
                            if (dIndex == memberIndex + 1) {
                              return dynamicControl?.map(
                                (dynamicInnerControl) => {
                                  if (
                                    dynamicInnerControl?.name == controlName &&
                                    dynamicInnerControl?.innerArrayControl
                                  ) {
                                    return {
                                      ...dynamicInnerControl,
                                      innerArrayControl:
                                        dynamicInnerControl?.innerArrayControl?.map(
                                          (singleArrayControl, idx) => {
                                            if (idx == innerControlIndex) {
                                              return singleArrayControl?.map(
                                                (innerControl) => {
                                                  if (
                                                    innerControl?.name ===
                                                    dependentName
                                                  ) {
                                                    return {
                                                      ...innerControl,
                                                      visible:
                                                        dependentName ==
                                                        selectedObj?.name
                                                          ? false
                                                          : dependentVisibility,
                                                    };
                                                  } else {
                                                    return innerControl;
                                                  }
                                                }
                                              );
                                            } else {
                                              return singleArrayControl;
                                            }
                                          }
                                        ),
                                    };
                                  } else {
                                    return dynamicInnerControl;
                                  }
                                }
                              );
                            } else {
                              return dynamicControl;
                            }
                          }
                        ),
                      };
                    }
                  }
                  return control;
                }),
              };
            }),
          };
        });
      });
      setInitializeFormFlag(true);
    }
  };

  global.changeMainFormDependentControls = (
    selectedObj,
    visibility,
    member,
    coverName,
    memberIndex
  ) => {
    // ! Below code block is to call the getPremiumAmount
    if (
      selectedObj?.value === "N" &&
      selectedObj?.dependentControls?.some(
        (control) =>
          control.name === "employeeCalculate" && control.visibility === false
      )
    ) {
      if (
        dynamicFormData.hasOwnProperty("employeeId") &&
        dynamicFormData?.employeeId
      ) {
        setDynamicFormData((prevData) => ({
          ...prevData,
          employeeId: "",
        }));
        setTimeout(() => getPremiumAmount(), 200);
      }
      changeControlDisability("employeeCalculate", false);
    }

    let key;
    if (Array.isArray(selectedObj)) {
      key = selectedObj[0]; // ! made 0 to 1 as changed in DropDownComponent
      selectedObj = selectedObj[1]; // ! made 1 to 0 as changed in DropDownComponent
      if (isJsonObject(selectedObj)) {
        selectedObj = JSON.parse(selectedObj);
      }
    }

    if (key) {
      handleFormDataChangeFunction(key, JSON.stringify(selectedObj));
    }
    // if (member) console.log("member: ", member);
    // if (memberIndex >= 0) console.log("member Index: ", memberIndex);
    if (selectedObj?.dependentControls || selectedObj?.dependentAddOnControls) {
      const { dependentControls, dependentAddOnControls, ...rest } =
        selectedObj;
      let mapControls = dependentControls || dependentAddOnControls;
      console.log("mapControls", mapControls);
      setInitializeFormFlag(false);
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
        //   dependentName,
        //   dependentVisibility,
        //   "dependentName, dependentVisibility: "
        // );
        setFormJsonData((prevState) => {
          let updatedFormJson = {
            ...prevState,
            formSections: prevState?.formSections?.map((section) => {
              return {
                ...section,
                formControls: section?.formControls?.map((control) => {
                  if (control.name === dependentName) {
                    return {
                      ...control,
                      visible:
                        dependentName == selectedObj?.name
                          ? false
                          : dependentVisibility,
                    };
                  } else if (control?.dynamicControls && memberIndex) {
                    if (control?.dynamicControls[memberIndex]) {
                      // console.log(
                      //   "has dynamic controls: ",
                      //   dependentName,
                      //   dependentVisibility
                      // );
                      return {
                        ...control,
                        dynamicControls: control?.dynamicControls?.map(
                          (dynamicControl, dIndex) => {
                            if (dIndex == memberIndex) {
                              return dynamicControl?.map((innerControl) => {
                                if (innerControl?.name === dependentName) {
                                  if (
                                    innerControl?.name ==
                                    "previousCurrentPolicyDetails"
                                  ) {
                                    let newInnerControl =
                                      _.cloneDeep(innerControl);
                                    newInnerControl?.innerArrayControl?.splice(
                                      1
                                    );
                                    newInnerControl?.innerArrayControl?.push(
                                      _.cloneDeep(
                                        newInnerControl?.innerArrayControl[0]
                                      )
                                    );
                                    return {
                                      ...newInnerControl,
                                      visible:
                                        dependentName == selectedObj?.name
                                          ? false
                                          : dependentVisibility,
                                    };
                                  } else {
                                    return {
                                      ...innerControl,
                                      visible:
                                        dependentName == selectedObj?.name
                                          ? false
                                          : dependentVisibility,
                                    };
                                  }
                                } else if (
                                  innerControl.subControls &&
                                  innerControl?.type == "hospiCashInfo"
                                ) {
                                  return {
                                    ...innerControl,
                                    subControls: innerControl?.subControls?.map(
                                      (allSubForm) => {
                                        if (allSubForm[0]?.label === member) {
                                          return allSubForm?.map(
                                            (subControl) => {
                                              if (
                                                subControl?.name ===
                                                dependentName
                                              ) {
                                                return {
                                                  ...subControl,
                                                  visible: dependentVisibility,
                                                };
                                              }
                                              return subControl;
                                            }
                                          );
                                        } else {
                                          return allSubForm;
                                        }
                                      }
                                    ),
                                  };
                                } else {
                                  return innerControl;
                                }
                              });
                            } else {
                              return dynamicControl;
                            }
                          }
                        ),
                      };
                    }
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
                                    coreControls:
                                      innerSubControl?.coreControls?.map(
                                        (coreControl) => {
                                          if (
                                            coreControl.name === dependentName
                                          ) {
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
                }),
              };
            }),
          };
          // console.log("updatedFormJson", updatedFormJson);
          return updatedFormJson;
        });
      });
      // ! commented this to solve the issue of not showing the dependent controls for chronic
      // setInitializeFormFlag(true);
    }
  };

  global.setSIValues = async (props) => {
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
      dynamicFormData.insuredMemberDetails.forEach((member) => {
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
      productId: productId?.toString() || "",
      agentCode: AgentCodeState(),
      annualIncome: annualIncome || null,
      occupation: null,
      relation: parentControl?.name,
      riskClass: null,
      partnerId: partnerId?.toString(),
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

  global.changeAddOnDependentControl = (control, isCoverSelected) => {
    let visibility = isCoverSelected ? false : true;
    global.changeMainFormDependentControls(control, visibility);
    // if (!isCoverSelected) {
    //   updateAddCovers(
    //     control?.name,
    //     "addOnCover",
    //     false,
    //     null,
    //     control?.subControls
    //   );
    // }
  };

  global.modifyCoversOfAS = (coverName, checked) => {
    if (dynamicFormData.productName == "Activ Secure") {
      if (checked) {
        if (coverName == "cancerSecure") {
          setFormJsonData((prevState) => {
            return {
              ...prevState,
              formSections: prevState.formSections.map((section) => {
                if (section.sectionTitle === "Cancer Secure") {
                  return {
                    ...section,
                    formControls: section.formControls.map((control) => {
                      if (control.name == "csSecondOpinion") {
                        return {
                          ...control,
                          visible: true,
                        };
                      }
                      return control;
                    }),
                  };
                }
                return section;
              }),
            };
          });
        } else if (coverName == "criticalIllness") {
          setFormJsonData((prevState) => {
            return {
              ...prevState,
              formSections: prevState.formSections.map((section) => {
                if (section.sectionTitle === "Critical Illness") {
                  return {
                    ...section,
                    formControls: section.formControls.map((control) => {
                      if (control.name == "ciSecondOpinion") {
                        return {
                          ...control,
                          visible: true,
                        };
                      }
                      return control;
                    }),
                  };
                }
                return section;
              }),
            };
          });
        } else if (coverName == "accident" || coverName == "accidentPlus") {
          setTimeout(() => {
            setFormJsonData((prevState) => {
              return {
                ...prevState,
                formSections: prevState.formSections.map((section) => {
                  return {
                    ...section,
                    formControls: section.formControls.map((control) => {
                      if (
                        coverName === "accident" &&
                        control.name === "accidentPlus"
                      ) {
                        return {
                          ...control,
                          visible: false,
                        };
                      }
                      if (
                        coverName == "accidentPlus" &&
                        control.name == "accident"
                      ) {
                        return {
                          ...control,
                          visible: false,
                        };
                      }
                      if (
                        [
                          "accidentPatienthospitalization",
                          "temporaryTotalDisablementBenefit",
                          "brokenBonesBenefit",
                          "burnBenefit",
                          "adventureSports",
                          "medicalExpenses",
                          "emergencyAssistance",
                          "emiProtect",
                          "loanProtect",
                          "comaBenefits",
                        ].includes(control.name)
                      ) {
                        if (control.methodName) {
                          global.resolveMethod(
                            control.methodName,
                            control,
                            coverName
                          );
                        }
                        return {
                          ...control,
                          visible: true,
                        };
                      }
                      return control;
                    }),
                  };
                }),
              };
            });
          }, 0);
        }
      } else {
        formJsonData?.formSections?.forEach((section) => {
          if (section?.sectionTitle === "Personal Accident") {
            section?.formControls?.forEach((control) => {
              if (
                ((control?.name != "accident" ||
                  control?.name != "accidentPlus") &&
                  coverName == "accident") ||
                coverName == "accidentPlus"
              ) {
                updateAddCovers(
                  control?.name,
                  "addOnCover",
                  false,
                  null,
                  control?.subControls
                );
              }
            });
          } else if (section?.sectionTitle === "Cancer Secure") {
            section?.formControls?.forEach((control) => {
              if (
                control?.name != "cancerSecure" &&
                coverName == "cancerSecure"
              ) {
                updateAddCovers(
                  control?.name,
                  "addOnCover",
                  false,
                  null,
                  control?.subControls
                );
              }
            });
          } else if (
            section?.sectionTitle === "Critical Illness" &&
            coverName == "criticalIllness"
          ) {
            section?.formControls?.forEach((control) => {
              if (control?.name != "criticalIllness") {
                updateAddCovers(
                  control?.name,
                  "addOnCover",
                  false,
                  null,
                  control?.subControls
                );
              }
            });
          }
        });

        if (coverName == "cancerSecure") {
          setFormJsonData((prevState) => {
            return {
              ...prevState,
              formSections: prevState.formSections.map((section) => {
                if (section.sectionTitle === "Cancer Secure") {
                  return {
                    ...section,
                    formControls: section.formControls.map((control) => {
                      if (control.name == "csSecondOpinion") {
                        return {
                          ...control,
                          visible: false,
                        };
                      }
                      return control;
                    }),
                  };
                }
                return section;
              }),
            };
          });
        } else if (coverName == "criticalIllness") {
          setFormJsonData((prevState) => {
            return {
              ...prevState,
              formSections: prevState.formSections.map((section) => {
                if (section.sectionTitle === "Critical Illness") {
                  return {
                    ...section,
                    formControls: section.formControls.map((control) => {
                      if (control.name == "ciSecondOpinion") {
                        return {
                          ...control,
                          visible: false,
                        };
                      }
                      return control;
                    }),
                  };
                }
                return section;
              }),
            };
          });
        } else if (coverName == "accident" || coverName == "accidentPlus") {
          // console.log(dynamicFormData, "dynamicFormData");
          setFormJsonData((prevState) => {
            return {
              ...prevState,
              formSections: prevState.formSections.map((section) => {
                return {
                  ...section,
                  formControls: section.formControls.map((control) => {
                    if (
                      coverName === "accident" &&
                      control.name === "accidentPlus"
                    ) {
                      return {
                        ...control,
                        visible: true,
                      };
                    }
                    if (
                      coverName == "accidentPlus" &&
                      control.name == "accident"
                    ) {
                      return {
                        ...control,
                        visible: true,
                      };
                    }
                    if (
                      [
                        "accidentPatienthospitalization",
                        "temporaryTotalDisablementBenefit",
                        "brokenBonesBenefit",
                        "burnBenefit",
                        "adventureSports",
                        "medicalExpenses",
                        "emergencyAssistance",
                        "emiProtect",
                        "loanProtect",
                        "comaBenefits",
                      ].includes(control.name)
                    ) {
                      // if (control.methodName) {
                      //   global.resolveMethod(control.methodName, control, parentControl);
                      // }
                      return {
                        ...control,
                        visible: false,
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
    }
  };

  global.updateZoneAndSumInsured = async (index, pincode) => {
    try {
      const payload = {
        pincode: pincode,
        agentcode: AgentCodeState(),
        productId: productId,
        partnerId: partnerId,
      };
      setOverlayLoading(true);
      const data = await getPincodeAndSIDetails(payload);

      if (data && Array.isArray(dynamicFormData?.insuredMemberDetails)) {
        setDynamicFormData((prevData) => {
          const updatedMembers = [...prevData.insuredMemberDetails];

          if (updatedMembers[index]) {
            const dataKeys = Object.keys(data).sort();
            const itemKeys = Object.keys(updatedMembers[index]).sort();

            // Find common keys
            const matchingKeys = dataKeys.filter((key) =>
              itemKeys.includes(key)
            );

            matchingKeys.forEach((key) => {
              if (key !== "sumInsured") {
                updatedMembers[index][key] = data[key];
              }
            });

            if (data?.hasOwnProperty("city")) {
              updatedMembers[index]["city"] = data["city"];
            }

            if (
              updatedMembers[index].hasOwnProperty("upgradableSumInsured") &&
              data.hasOwnProperty("sumInsuredList")
            ) {
              updatedMembers[index]["upgradableSumInsured"] =
                data.sumInsuredList;
            }
          }

          return {
            ...prevData,
            insuredMemberDetails: updatedMembers,
          };
        });
      }

      setFormJsonData((prev) => ({
        ...prev,
        formSections: prev?.formSections?.map((section) => {
          return {
            ...section,
            formControls: section?.formControls?.map((control) => {
              if (control?.name === "insuredMemberDetails") {
                if (control?.dynamicControls && control?.visible) {
                  return {
                    ...control,
                    dynamicControls: control?.dynamicControls?.map(
                      (innerControl, idx) => {
                        if (idx === index + 1) {
                          return innerControl?.map((item) => {
                            if (item?.name === "zoneValue" && item?.visible) {
                              item.options = data["upgradableZones"];
                            } else if (item?.name === "sumInsured") {
                              item.options = data["sumInsuredList"];
                            }
                            return item;
                          });
                        } else {
                          return innerControl;
                        }
                      }
                    ),
                  };
                }
                return control;
              }
              return control;
            }),
          };
        }),
      }));
      setOverlayLoading(false);
    } catch (error) {
      setOverlayLoading(false);
      Toast.show({
        type: "error",
        position: "bottom",
        text1: `${error.message || "No data found for this pincode."}`,
        visibilityTime: 2000,
        bottomOffset: 100,
        swipeable: false,
      });
    }
  };
  // ! remove
  // useEffect(() => {
  //   console.log("-\n", dynamicFormData, "\ndynamicFormData");
  // }, [dynamicFormData]);

  global.updateCoversWithSubControl = (subControl, data, cover = null) => {
    // console.log(
    //   subControl,
    //   data,
    //   cover,
    //   "helloo data in updateCoversWithSubControl"
    // );
    let coverValue = null;
    let planDetails = null;
    let planName = null;

    setCovers((prevCovers) => {
      const updatedCovers = { ...prevCovers };

      Object.keys(data).forEach((member) => {
        const memberData = data[member];
        const memberChecked = memberData.some(
          (item) => item.memberCheckbox === true
        );

        if (!updatedCovers[member]) updatedCovers[member] = [];

        let coverId = null;
        let coverName = null;
        let addOnSumInsured = null;
        let weeklyCashLimit = null;
        let noOfDays = null;
        let plan = null;

        subControl.forEach((key) => {
          if (key.name === "addOnId") {
            coverId = key.value;
          } else if (key.name === "optionalCoverName") {
            coverName = key.value;
          }
        });

        memberData.forEach((item) => {
          if (item.addOnSumInsured) {
            addOnSumInsured = item.addOnSumInsured;
          } else if (item.roomType) {
            addOnSumInsured = item.roomType;
          } else if (item.plan) {
            plan = item.plan;
          }

          if (item?.weeklyCashLimit) {
            weeklyCashLimit = item.weeklyCashLimit;
          }
          if (item?.noOfDays) {
            noOfDays = item.noOfDays;
          }
        });

        let accdCover = covers?.[member]?.find((c) => c?.coverId === "ACCD");

        if (accdCover) {
          coverValue = accdCover.value;
          planDetails = JSON.parse(accdCover.plan);
          planName = planDetails.name;

          if (cover == "comaBenefits" || cover == "adventureSports") {
            addOnSumInsured = coverValue >= 1000000 ? 1000000 : coverValue;
          } else if (cover == "medicalExpenses") {
            addOnSumInsured =
              coverValue >= 10000000 ? 50000 : Number(coverValue) * 0.008;
          } else if (cover == "accidentPatienthospitalization") {
            let sum = coverValue * 0.01;
            addOnSumInsured = sum >= 100000 ? sum : 100000;
          } else if (cover == "temporaryTotalDisablementBenefit") {
            addOnSumInsured = Number(weeklyCashLimit) * 100;
          }
        }

        // If addOnSumInsured is still undefined, check in dynamicFormData.insuredMemberDetails
        if (!addOnSumInsured) {
          const insuredMember = dynamicFormData?.insuredMemberDetails?.find(
            (insured) => insured.relation === member
          );

          if (insuredMember && insuredMember?.sumInsured) {
            addOnSumInsured = insuredMember.sumInsured;
          }
        }

        if (coverId && coverName) {
          const existingCoverIndex = updatedCovers[member].findIndex(
            (cover) => cover.coverId === coverId
          );

          if (memberChecked) {
            const coverObject = {
              coverId,
              value: addOnSumInsured,
              coverName,
            };

            if (weeklyCashLimit !== null) {
              coverObject.weeklyCashLimit = weeklyCashLimit;
            }
            if (noOfDays !== null) {
              coverObject.noOfDays = noOfDays;
            }
            if (plan !== null) {
              coverObject.plan = plan;
            }

            if (existingCoverIndex !== -1) {
              updatedCovers[member][existingCoverIndex] = coverObject;
            } else {
              updatedCovers[member].push(coverObject);
            }
          } else {
            if (existingCoverIndex !== -1) {
              updatedCovers[member].splice(existingCoverIndex, 1);
            }
          }
        }
      });
      return updatedCovers;
    });

    setTimeout(() => {
      setFormJsonData((prevState) => {
        const updatedForm = _.cloneDeep(prevState);

        updatedForm.formSections?.forEach((section) => {
          section.formControls?.forEach((control) => {
            const isComaOrAdventure =
              control?.name === "comaBenefits" ||
              control?.name === "adventureSports";
            const isMedicalExpenses = control?.name === "medicalExpenses";
            const isAccidentHosp =
              control?.name === "accidentPatienthospitalization";

            if (isComaOrAdventure || isMedicalExpenses || isAccidentHosp) {
              control?.subControls?.forEach((subControl) => {
                if (subControl?.name !== "addOnDetails") return;

                subControl?.innerSubControls?.forEach((innerSubControl) => {
                  const memberData =
                    dynamicFormData?.["accident"]?.["addOnDetails"]?.[
                      innerSubControl?.name
                    ];

                  const memberCheckbox = memberData?.find(
                    (i) => i.memberCheckbox
                  )?.memberCheckbox;
                  const value = memberData?.find(
                    (i) => i.addOnSumInsured
                  )?.addOnSumInsured;

                  innerSubControl?.coreControls?.forEach((coreControl) => {
                    if (coreControl?.name !== "addOnSumInsured") return;

                    if (!memberCheckbox) {
                      coreControl.value = 0;
                      return;
                    }

                    if (value) {
                      if (isComaOrAdventure) {
                        coreControl.value = value >= 1000000 ? 1000000 : value;
                      } else if (isMedicalExpenses) {
                        coreControl.value =
                          value >= 10000000 ? 50000 : Number(value) * 0.008;
                      } else if (isAccidentHosp) {
                        const sum = value * 0.01;
                        coreControl.value = sum >= 100000 ? sum : 100000;
                      }
                    }
                  });
                });
              });
            }
          });
        });

        return updatedForm;
      });
    }, 0);

    if (
      dynamicFormData?.hasOwnProperty("isChronicCare") &&
      dynamicFormData?.isChronicCare == "Y"
    ) {
      setChronicDiseases((prevDiseases) => {
        const updatedDiseases = { ...prevDiseases };

        Object.keys(data).forEach((member) => {
          const memberData = data[member];
          const memberChecked = memberData.some(
            (item) => item.memberCheckbox === true
          );

          if (!updatedDiseases[member]) updatedDiseases[member] = "";

          if (memberChecked) {
            let diseases = [];

            memberData.forEach((item) => {
              if (typeof item === "object" && !Array.isArray(item)) {
                Object.keys(item).forEach((key) => {
                  if (item[key] === true && key !== "memberCheckbox") {
                    diseases.push(key);
                  }
                });
              }
            });

            updatedDiseases[member] = diseases.join(", ");
          }
        });
        return updatedDiseases;
      });
    }
  };

  global.getCityStateByPinByCorressponding = async (props) => {
    if (!props[0]) return;

    let key = props[0];
    let value = props[1] || "";

    setDynamicFormData((prev) => ({
      ...prev,
      [key]: value,
    }));

    if (value?.length === 6) {
      try {
        setOverlayLoading(true);
        const data = await getPincodeDetails(value);

        if (data) {
          setDynamicFormData((prev) => ({
            ...prev,
            correspondingCity: data.city || "",
            correspondingState: data.state || "",
          }));
        }
        setOverlayLoading(false);
      } catch (error) {
        setOverlayLoading(false);
        console.error("Error fetching pincode details:", error);
        Toast.show({
          type: "error",
          text1:
            error.message ||
            "Failed to fetch pincode details. Please try again later.",
          position: "bottom",
          swipeable: false,
          bottomOffset: 100,
          visibilityTime: 2500,
        });
      }
    } else {
      setDynamicFormData((prev) => ({
        ...prev,
        correspondingCity: "",
        correspondingState: "",
      }));
    }
  };

  global.duplicateForAllMembers = (memberIndex) => {
    setFormJsonData((prevState) => {
      return {
        ...prevState,
        formSections: prevState?.formSections?.map((section) => {
          return {
            ...section,
            formControls: section?.formControls?.map((control) => {
              if (control?.dynamicControls) {
                return {
                  ...control,
                  dynamicControls: control?.dynamicControls?.map(
                    (dynamicControl, idx) => {
                      if (idx === memberIndex + 1) {
                        dynamicControl = dynamicControl.map((control) => {
                          if (control.name === "otherMemberCopyControl") {
                            showOverlay(control.name);
                            return {
                              ...control,
                              visible: true,
                            };
                          }
                          return control;
                        });
                      }
                      return dynamicControl;
                    }
                  ),
                };
              }
              return control;
            }),
          };
        }),
      };
    });
  };

  global.setActivePolicyField = (props) => {
    const [fieldName, value, item, index] = props;
    setDynamicFormData((prevFormData) => {
      if (!Array.isArray(prevFormData?.insuredMemberDetails)) {
        return prevFormData;
      }

      const updatedDetails = [...prevFormData.insuredMemberDetails];
      updatedDetails[index] = {
        ...updatedDetails[index],
        [fieldName]: value,
      };

      return {
        ...prevFormData,
        insuredMemberDetails: updatedDetails,
      };
    });
    setValidationMessages((prevState) => {
      if (!Array.isArray(prevState?.insuredMemberDetails)) {
        return prevState;
      }

      const updatedValidationMessages = [...prevState.insuredMemberDetails];
      updatedValidationMessages[index] = {
        ...updatedValidationMessages[index], // Preserve existing messages
        [fieldName]: false,
      };

      return {
        ...prevState,
        insuredMemberDetails: updatedValidationMessages,
      };
    });
    setTimeout(() => {
      setDynamicFormData((prev) => {
        if (!Array.isArray(prev?.insuredMemberDetails)) return prev;

        const updatedMembers = [...prev.insuredMemberDetails];
        const member = { ...updatedMembers[index] };

        // Only proceed if activePolicyDetails is an array and has at least one item
        if (
          Array.isArray(member.activePolicyDetails) &&
          member.activePolicyDetails.length > 0
        ) {
          const activePolicy = { ...member.activePolicyDetails[0] };

          if (fieldName === "firstName") {
            activePolicy.activePolicyFirstName = value;
          } else if (fieldName === "lastName") {
            activePolicy.activePolicyLastName = value;
          } else if (fieldName === "middleName") {
            activePolicy.activePolicyMiddleName = value;
          }

          member.activePolicyDetails[0] = activePolicy;
          updatedMembers[index] = member;

          return {
            ...prev,
            insuredMemberDetails: updatedMembers,
          };
        }

        return prev;
      });
    }, 0);
  };

  global.checkForSelf = (props) => {
    const fieldName = props[0]?.name;
    if (
      ![
        "activePolicyFirstName",
        "activePolicyLastName",
        "activePolicyMiddleName",
      ].includes(fieldName)
    ) {
      return;
    }

    setDynamicFormData((prev) => {
      if (!Array.isArray(prev?.insuredMemberDetails)) return prev;

      const updatedMembers = [...prev.insuredMemberDetails];

      const selfIndex = updatedMembers.findIndex(
        (member) => member.relation === "Self"
      );

      if (selfIndex === -1) return prev;

      const selfMember = { ...updatedMembers[selfIndex] };

      // Safely get activePolicyDetails[0] or create it
      const activePolicy = {
        ...(selfMember.activePolicyDetails?.[0] || {}),
      };

      // Map dynamicFormData field to activePolicy field
      const formFieldMapping = {
        activePolicyFirstName: prev.firstName,
        activePolicyLastName: prev.lastName,
        activePolicyMiddleName: prev.middleName,
      };

      activePolicy[fieldName] = formFieldMapping[fieldName];

      selfMember.activePolicyDetails = [activePolicy];
      updatedMembers[selfIndex] = selfMember;

      return {
        ...prev,
        insuredMemberDetails: updatedMembers,
      };
    });
  };

  global.setForSelfMember = (props) => {
    const controlName = props[0];
    const eventValue = props[1];

    // *If and else if is for altering values of prefix and gender
    if (controlName === "proposerGender") {
      if (eventValue == "M" || eventValue == "OM") {
        setDynamicFormData((prev) => ({
          ...prev,
          [controlName]: eventValue,
          ["preFix"]: "Mr",
        }));
      } else if (eventValue == "F" || eventValue == "OF") {
        setDynamicFormData((prev) => ({
          ...prev,
          [controlName]: eventValue,
          ["preFix"]: "Mrs",
        }));
      }
    } else if (controlName == "preFix") {
      if (eventValue == "Mr" || eventValue == "Mx") {
        setDynamicFormData((prev) => ({
          ...prev,
          [controlName]: eventValue,
          ["proposerGender"]: "M",
        }));
      } else if (
        eventValue == "Mrs" ||
        eventValue == "Ms" ||
        eventValue === "Miss"
      ) {
        setDynamicFormData((prev) => ({
          ...prev,
          [controlName]: eventValue,
          ["proposerGender"]: "F",
        }));
      }
    } else {
      handleFormDataChangeFunction(controlName, eventValue);
    }

    setTimeout(() => {
      setDynamicFormData((prev) => {
        const insuredMemberDetails = [...prev.insuredMemberDetails];

        const selfIndex = insuredMemberDetails.findIndex((item) => {
          const relation =
            item.relation ||
            (item.relationshipType
              ? JSON.parse(item.relationshipType).value
              : "");
          return relation === "Self";
        });

        if (selfIndex !== -1) {
          const selfMember = insuredMemberDetails[selfIndex];

          if (controlName === "memberDobProposer") {
            insuredMemberDetails[selfIndex] = {
              ...selfMember,
              memberdob: eventValue,
              memberAge: prev.memberAgeProposer,
            };
          } else if (controlName === "proposerPincode") {
            if (eventValue?.length == 6)
              updateZoneAndSumInsured(selfIndex, eventValue);
          } else if (controlName === "proposerGender") {
            insuredMemberDetails[selfIndex] = {
              ...selfMember,
              ["memberGender"]: eventValue,
            };
          } else if (
            insuredMemberDetails[selfIndex]?.hasOwnProperty(controlName)
          ) {
            insuredMemberDetails[selfIndex] = {
              ...selfMember,
              [controlName]: eventValue,
            };
          }
        }

        insuredMemberDetails.forEach((item, index) => {
          const relation =
            item.relation ||
            (item.relationshipType
              ? JSON.parse(item.relationshipType).value
              : "");

          if (relation === "Spouse" && controlName === "proposerGender") {
            insuredMemberDetails[index] = {
              ...item,
              memberGender: prev.proposerGender === "M" ? "F" : "M",
              preFix: prev.proposerGender === "M" ? "Mrs" : "Mr",
            };
          }
        });

        return {
          ...prev,
          insuredMemberDetails,
        };
      });
    }, 0);
  };

  global.questionSummary = (props) => {
    let control = props[0];
    let userQuestion = Object.keys(dynamicFormData)
      .filter((key) => key.startsWith("productQuestions"))
      .map((key) => {
        const item = dynamicFormData[key];
        const members = Object.keys(item).filter(
          (k) => typeof item[k] === "boolean" && item[k]
        );
        // console.log("questionSummary: ", item, members);
        return {
          ...item,
          members: members.length ? members.join(", ") : "None",
        };
      });
    setUserQuestion(userQuestion);
    // console.log("userQuestion: ", userQuestion);
  };

  global.calculateEmployeeDiscount = (controls, item) => {
    global.getPremiumAmount();
    setFormJsonData((prevState) => {
      return {
        ...prevState,
        formSections: prevState?.formSections?.map((section) => {
          return {
            ...section,
            formControls: section?.formControls?.map((control) => {
              if (control.name === controls?.name) {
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
  };

  global.handlePolicyTypeChange = (type) => {
    let value = type[1];
    if (type[1]?.value) {
      // ! changed 0 to 1
      value = type[1].value;
    } else if (type[0]?.value) {
      value = type[0].value;
    } else if (!value) {
      value = type[0];
    }
    handleFormDataChangeFunction("memberPolicyType", value);
    // ! Added below line to avoid member not coming in Global Health Secure for resume journey
    const { productType, productVariant, insuredMembers } =
      dynamicFormData || {};

    const hasAnyInsuredMember =
      !sourcePage?.name === "MyLeads" && !sourcePage?.flag === "Open"
        ? Object.values(insuredMembers || {}).some(Boolean)
        : false;

    const isSpecialProduct =
      productType === "GHS" ||
      productType === "AS" ||
      productVariant === "Preferred 1";

    const shouldProceed =
      (!isSpecialProduct && !hasAnyInsuredMember) ||
      (!["GHS", "AS"].includes(productType) &&
        productVariant !== "Preferred 1");

    if (!shouldProceed) {
      setFormJsonData((prevState) => {
        return {
          ...prevState,
          formSections: prevState?.formSections?.map((section) => {
            if (section.sectionTitle == "Insured Member Details") {
              section.formControls[0].visible = true;
              section.visible = true;
              return {
                ...section,
              };
            }
            return section;
          }),
        };
      });

      return;
    }

    setValidationMessages((prevState) => ({
      ...prevState,
      insuredMemberDetails: [],
    }));

    formJsonData?.formSections?.forEach((section) => {
      const targetControl = section?.formControls?.find(
        (formControl) => formControl.name === "memberPolicyType"
      );

      if (targetControl) {
        resetInsuredMembers(targetControl, value);
        // Call other necessary functions if required
        // getProposerRelationship();
      }
    });

    // Update the form data with the new policy type
  };

  global.resetInsuredMembers = (control, planType) => {
    setSelectedFamilyPair([]);
    setFamilyPair("");
    setKidCount(0);
    if (planType === "Multi Individual") {
      this.changeMainFormDependentControls(control, false);

      setDynamicFormData((prev) => {
        return {
          ...prev,
          insuredMembers: "",
          insuredMemberDetails: [],
          numberOfInsuredMembers: 0,
        };
      });

      setFormJsonData((prevState) => {
        return {
          ...prevState,
          formSections: prevState?.formSections?.map((section) => {
            if (section.sectionTitle == "Insured Member Details") {
              section.formControls[0].visible = true;
              if (section.formControls[1]) {
                section.formControls[1].visible = false;
                while (section.formControls[1].dynamicControls.length > 1) {
                  section.formControls[1].dynamicControls.pop();
                }
              }
              section.visible = false;
              return {
                ...section,
              };
            }
            return section;
          }),
        };
      });
    } else if (planType === "Family Floater") {
      this.changeMainFormDependentControls(control, true);
      setDynamicFormData((prev) => {
        return {
          ...prev,
          insuredMembers: "",
          insuredMemberDetails: [],
          numberOfInsuredMembers: 0,
        };
      });

      setFormJsonData((prevState) => {
        return {
          ...prevState,
          formSections: prevState?.formSections?.map((section) => {
            if (
              section?.sectionTitle === "Insured Member Details" &&
              Array.isArray(section.formControls)
            ) {
              const newFormControls = [...section.formControls];

              if (newFormControls[0]) {
                newFormControls[0] = {
                  ...newFormControls[0],
                  visible:
                    dynamicFormData?.productName === "Activ Fit Preferred"
                      ? true
                      : false,
                  dynamicControls: Array.isArray(
                    newFormControls[0].dynamicControls
                  )
                    ? [newFormControls[0].dynamicControls[0]]
                    : [],
                };
              }

              if (newFormControls[1]) {
                newFormControls[1] = {
                  ...newFormControls[1],
                  visible: true,
                };
              }

              return {
                ...section,
                formControls: newFormControls,
                visible: false,
              };
            }

            return section;
          }),
        };
      });
    } else {
      if (control.dependentControls)
        this.changeMainFormDependentControls(control, false, control.name);

      setFormJsonData((prevState) => {
        return {
          ...prevState,
          formSections: prevState?.formSections?.map((section) => {
            if (
              section.sectionTitle === "Insured Member Details" &&
              Array.isArray(section.formControls)
            ) {
              const newFormControls = [...section.formControls];

              if (newFormControls[0]) {
                newFormControls[0].visible = false;

                if (Array.isArray(newFormControls[0].dynamicControls)) {
                  while (newFormControls[0].dynamicControls.length > 1) {
                    newFormControls[0].dynamicControls.pop();
                  }
                }
              }

              if (newFormControls[1]) {
                newFormControls[1].visible = false;

                if (Array.isArray(newFormControls[1].dynamicControls)) {
                  while (newFormControls[1].dynamicControls.length > 1) {
                    newFormControls[1].dynamicControls.pop();
                  }
                }
              }

              return {
                ...section,
                formControls: newFormControls,
              };
            }

            return section;
          }),
        };
      });
    }
  };

  // useEffect(() => {
  //   if (premiumLoading) {
  //     changeControlDisability("next", true);
  //   } else {
  //     changeControlDisability("next", false);
  //   }
  // }, [premiumLoading]);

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

  global.calculatePremium = () => {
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

    const newErrors = formJsonData?.formSections.reduce((acc, formSection) => {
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
                    console.log("hasChronicDiseases", hasChronicDiseases);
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

    global.getPremiumAmount();
  };

  global.getPremiumAmount = () => {
    setDynamicFormData((prevData) => {
      const updatedData = { ...prevData };

      if (!updatedData.insuredMemberDetails) return updatedData;

      updatedData.insuredMemberDetails = updatedData.insuredMemberDetails.map(
        (member) => {
          const relationKey = member.relation;

          if (covers[relationKey]) {
            return {
              ...member,
              covers: covers[relationKey] || [],
              chronicDiseases:
                updatedData?.hasOwnProperty("isChronicCare") &&
                updatedData?.isChronicCare == "Y" &&
                chronicDiseases[relationKey] != ""
                  ? chronicDiseases[relationKey]
                  : member.chronicDiseases,
              isChronic: chronicDiseases[relationKey] ? "YES" : "NO",
            };
          }

          return member;
        }
      );

      return updatedData;
    });
    const totalPremiumControl = _.cloneDeep(
      formJsonData?.formSections
        ?.flatMap((formSection) =>
          formSection.formControls?.find(
            (control) => control.name === "totalPremium"
          )
        )
        .find(Boolean)
    );

    if (formIndex === 0) {
      setOverlayLoading(true);
    }

    setPremiumLoading(true);
    setTimeout(() => setPremiumAmount([totalPremiumControl]), 1000);
    if (scrollViewRef) {
      scrollViewRef?.current?.scrollTo({ y: 0, animated: true });
    }
    global.changeControlVisibility("next", true);
    global.changeControlVisibility("recalculate", false);

    formJsonData?.formSections?.forEach((section) => {
      if (
        section.sectionTitle == "Super Top Up Plan" &&
        partnerId != "70" &&
        section?.visible !== true
      ) {
        global.changeSectionVisibility(section.sectionTitle, true);
      }
    });
  };

  global.setPremiumAmount = async (props) => {
    const thisCallToken = Symbol("premiumCall");
    latestPremiumCallToken.current = thisCallToken;

    const QuoteNumber = [];
    const tenureAmount = [];
    const discountList = [];
    const taxList = [];
    const basePremiumList = [];
    const discountPercentageList = [];
    const data = await updateQuoteData();
    // console.log(data, covers, "Data before sending to setPremiumAmount");
    // setOverlayLoading(true);
    const bodyData = {
      agentCode: AgentCodeState(),
      productId: productId,
      quoteData: JSON.stringify(data),
    };
    console.log(data, productId, "we are in setPremiumAmount");

    try {
      setPremiumLoading(true);
      // setOverlayLoading(true);
      changeControlDisability("next", true);

      const response = await fetchWithEncryption(
        apisUrls.GET_QUOTE_FOR_SINGLE_PRODUCT,
        {
          method: "POST",
          body: JSON.stringify(bodyData),
        }
      );

      const res = response?.data;
      // console.log(res, "Response from getQuoteForSingleProduct api");

      for (let i = 1; i <= 3; i++) {
        const premiumKey = `tenure${i}Premium`;
        const discountKey = `t${i}DiscountAmount`;
        const Quote = `tenure${i}QuoteNumber`;
        const basePremiumKey = `t${i}BasePremium`;
        const taxKey = `t${i}TaxAmount`;
        const discountPercentageKey = `t${i}DiscountPercentage`;

        QuoteNumber.push(res[Quote]);

        tenureAmount[i - 1] = res[premiumKey]
          ? Math.round(parseFloat(res[premiumKey]))
          : 0;
        discountList[i - 1] = res[discountKey]
          ? parseFloat(res[discountKey])
          : 0;
        taxList[i - 1] = res[taxKey] ? parseFloat(res[taxKey]) : 0;
        basePremiumList[i - 1] = res[basePremiumKey]
          ? parseFloat(res[basePremiumKey])
          : 0;
        discountPercentageList[i - 1] = res[discountPercentageKey]
          ? parseFloat(res[discountPercentageKey])
          : 0;
      }
      if (latestPremiumCallToken.current === thisCallToken) {
        setPremiumLoading(false);
        setOverlayLoading(false);

        setQuoteNumbers(QuoteNumber);
        setTenureAmount(tenureAmount);
        setDiscountList(discountList);
        setTaxList(taxList);
        setBasePremiumList(basePremiumList);
        global.changeControlVisibility("next", true);
        global.changeControlVisibility("recalculate", false);
        global.changeControlDisability("next", false);
      }
    } catch (error) {
      if (latestPremiumCallToken.current === thisCallToken) {
        setPremiumLoading(false);
        // setOverlayLoading(false);
        if (
          dynamicFormData?.productName === "Activ Secure" &&
          formJsonData?.formTitle === "Leads"
        ) {
          global.changeControlDisability("next", false);
        } else {
          global.changeControlDisability("next", true);
        }
        console.log(error, "Error in getQuoteForSingleProduct api!");
      }
    } finally {
      if (latestPremiumCallToken.current === thisCallToken) {
        setPremiumLoading(false);
        setOverlayLoading(false);
        // changeControlDisability("next", false);
      }
    }
    if (latestPremiumCallToken.current === thisCallToken) {
      let formControl = props[0];
      let totalItems = 1;
      if (formControl.name == "totalPremium") {
        if (formControl.radioOptions) {
          setTimeout(() => {
            const updatedRadioOptions = formControl.radioOptions.map(
              (options, index) => {
                if (index === 0) {
                  options.label = `₹ ${tenureAmount[index]}`;
                  options.year = "1 year";
                  options.value = tenureAmount[index] || 0;
                } else if (index === 1) {
                  totalItems = 2;
                  options.label = `₹ ${tenureAmount[index]}`;
                  options.value = tenureAmount[index] || 0;
                  options.year = "2 years";
                  options.discount = `${
                    discountPercentageList[index] || 7.5
                  }% off`;
                } else if (index === 2) {
                  totalItems = 3;
                  options.label = `₹ ${tenureAmount[index]}`;
                  options.value = tenureAmount[index] || 0;
                  options.year = "3 years";
                  options.discount = `${
                    discountPercentageList[index] || 10
                  }% off`;
                }
                return options;
              }
            );

            setFormJsonData((prevState) => {
              return {
                ...prevState,
                formSections: prevState?.formSections?.map((section) => {
                  return {
                    ...section,
                    formControls: section?.formControls?.map((control) => {
                      if (control.name === "totalPremium") {
                        if (dynamicFormData?.tenure?.length == 0) {
                          if (
                            selectedPremiumAmount &&
                            tenureAmount?.includes(selectedPremiumAmount)
                          ) {
                            const index = tenureAmount.indexOf(
                              selectedPremiumAmount
                            );

                            setDynamicFormData((prev) => ({
                              ...prev,
                              tenure: index + 1,
                            }));
                          } else {
                            setDynamicFormData((prev) => ({
                              ...prev,
                              tenure:
                                prev?.tenure?.length > 0
                                  ? prev?.tenure
                                  : totalItems,
                            }));
                          }
                        }
                        return {
                          ...control,
                          value:
                            dynamicFormData?.totalPremium?.length > 0
                              ? dynamicFormData?.totalPremium
                              : selectedPremiumAmount &&
                                tenureAmount?.includes(selectedPremiumAmount)
                              ? selectedPremiumAmount
                              : tenureAmount[tenureAmount?.length - 1],
                          radioOptions: updatedRadioOptions,
                        };
                      }
                      return control;
                    }),
                  };
                }),
              };
            });
          }, 0);
        } else if (
          tenureAmount?.length > 0 &&
          formJsonData?.formTitle === "Leads"
        ) {
          let validPremium = null;
          let tenure = 1;

          // If a valid tenure is already selected, use it to get the corresponding premium
          if (
            dynamicFormData?.tenure &&
            tenureAmount[dynamicFormData.tenure - 1] !== 0
          ) {
            tenure = dynamicFormData.tenure;
            validPremium = tenureAmount[tenure - 1];
            // console.log("tenure alredy exsit", tenure, validPremium);
          } else {
            // Else find the last non-zero premium from the array
            for (let i = tenureAmount.length - 1; i >= 0; i--) {
              if (tenureAmount[i] !== 0) {
                validPremium = tenureAmount[i];
                tenure = i + 1;
                break;
              }
            }
          }

          if (validPremium !== null) {
            setDynamicFormData((prev) => ({
              ...prev,
              totalPremium: validPremium,
              tenure: tenure,
            }));
          } else {
            global.changeControlVisibility("next", false);
            global.changeControlVisibility("recalculate", true);
          }
        }
      }
    }
  };

  // ! NEEDS TO BE COMPLETED FOR FAMILY FLOATER
  // global.setForAllOtherMember = (props) => {
  //   console.log(props, "hey propsssss");
  // };

  global.getSumInsuredListByPincode = async (props) => {
    let key;
    let value;
    let control;
    let topUpFlag;
    let policyType;
    let pinCode;
    if (props?.length >= 6) {
      key = props[0];
      value = props[1];
      control = props[2];
      topUpFlag = props[3];
      policyType = props[4];
      pinCode = props[5];
    }
    handleFormDataChangeFunction(key, value);

    if (!topUpFlag) return;

    let planName = jsonParse(value, "value");
    let topUpProductId;
    if (planName == "Plan A") {
      topUpProductId = "22";
    } else {
      topUpProductId = "23";
    }
    const reqData = {
      pincode: pinCode,
      agentcode: AgentCodeState(),
      productId: topUpProductId,
      partnerId: partnerId,
    };

    setOverlayLoading(true);
    try {
      const res = await getPinCodeByCity(reqData);
      if (res.isSuccess && res.data) {
        if (policyType === "Family Floater") {
          const sumInsuredControl =
            global.findFormControlByName("sumInsuredForPlan");
          if (sumInsuredControl) {
            const sumInsuredList = res.data.sumInsuredList || [];
            console.log(res, "sumInsuredList: ", sumInsuredList);
            handleFormDataChangeFunction(sumInsuredControl?.name, ""); // Reset current value
            formJsonData?.formSections?.forEach((section) => {
              section?.formControls?.forEach((control) => {
                if (control?.name === "sumInsuredForPlan") {
                  let options = sumInsuredList?.map((sumInsured) => ({
                    name: sumInsured?.name,
                    value: sumInsured?.value,
                  }));

                  setOptions(options, "sumInsuredForPlan");
                }
              });
            });
          }
          setOverlayLoading(false);
          return;
        } else {
          const sumInsuredList = res.data.sumInsuredList;
          formJsonData?.formSections?.forEach((section) => {
            section?.formControls?.forEach((formControl) => {
              if (formControl?.dynamicControls) {
                formControl.dynamicControls?.forEach((controlGroup, index) => {
                  controlGroup.forEach((control) => {
                    if (control.name === "sumInsuredForPlan") {
                      let options = sumInsuredList.map((item) => ({
                        name: item.name,
                        value: item.value,
                      }));

                      setOptions(options, "sumInsuredForPlan");
                    }
                  });
                });
              }
            });
          });
          setOverlayLoading(false);
          return;
        }
      }
      setOverlayLoading(false);
    } catch (error) {
      setOverlayLoading(false);
      console.log(error, "Error in getPinCodeByCity api!");
    }
  };

  function buildPAOptions(members) {
    let KEYS = ["occupationRisk", "plan", "addOnSumInsured"];
    let SKIP_NAMES = new Set(["demoType", "doneButton"]);
    let PAoptions = {};

    for (var i = 0; i < members.length; i++) {
      var member = members[i];

      // Skip disallowed member names
      if (!member || SKIP_NAMES.has(member.name)) continue;

      var controls = Array.isArray(member.coreControls)
        ? member.coreControls
        : [];

      // Collect non-empty options for the desired keys
      var map = {};
      for (var k = 0; k < KEYS.length; k++) {
        var key = KEYS[k];
        var ctrl = controls.find(function (c) {
          return c && c.name === key;
        });
        var opts = ctrl && ctrl.options;
        if (Array.isArray(opts) && opts.length > 0) {
          map[key] = opts;
        }
      }

      var keys = Object.keys(map);
      if (keys.length === 0) continue; // skip member entirely if none present

      // Build array of singleton objects in fixed order
      var arr = [];
      for (var j = 0; j < KEYS.length; j++) {
        var kname = KEYS[j];
        if (map[kname] && map[kname].length > 0) {
          var obj = {};
          obj[kname] = map[kname];
          arr.push(obj);
        }
      }

      if (arr.length > 0) {
        PAoptions[member.name] = arr;
      }
    }

    return PAoptions;
  }

  let PAoptions = {};
  global.appendForm = (members) => {
    let tempMemberControl;
    let tempInnerControl;
    let coverNamesForOptionsAppend = [
      "accident",
      "accidentPlus",
      "criticalIllness",
      "cancerSecure",
    ];
    const diseaseMap = {};
    const policyIndex =
      dynamicFormData?.memberPolicyType == "Family Floater" ? 1 : 0; //! For Family Floater, policyIndex is 1, for others it's 0
    dynamicFormData.insuredMemberDetails.forEach((member) => {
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
    setFormJsonData((prevState) => {
      return {
        ...prevState,
        formSections: prevState.formSections.map((section) => {
          return {
            ...section,
            formControls: section.formControls.map((control, idx) => {
              if (
                control?.dynamicControls &&
                members.length > 0 &&
                // control?.dynamicControls?.length == 1 &&
                (idx == policyIndex || formJsonData?.formTitle !== "Leads") //! to append form only to the specific policy type form
              ) {
                let tempControl = control.dynamicControls[0].map((element) => {
                  // console.log("element: ", element);
                  if (
                    ((element?.type === "claimInfo" &&
                      element?.name != "previousPolicyDetails") ||
                      element?.type === "portabilityInfo") &&
                    element?.innerArrayControl &&
                    element?.innerArrayControl?.length == 1
                  ) {
                    let tempInnerArrayControl = element?.innerArrayControl[0];
                    tempInnerArrayControl.forEach((innerElement) => {
                      if (
                        innerElement?.methodName === "setPreviousPolicyYears"
                      ) {
                        innerElement = setPreviousPolicyYears(innerElement, 0);
                      }
                    });
                    element?.innerArrayControl?.push([
                      ...tempInnerArrayControl,
                    ]);
                    return {
                      ...element,
                    };
                  }
                  // else if (
                  //   element?.type === "claimInfo" &&
                  //   element?.name === "previousPolicyDetails" &&
                  //   element?.innerArrayControl &&
                  //   element?.innerArrayControl?.length == 1
                  // ) {
                  //   let tempInnerArrayControl = element?.innerArrayControl[0];
                  //   dynamicFormData?.insuredMemberDetails?.[
                  //     element?.name
                  //   ]?.forEach((policy, index) => {
                  //     element?.innerArrayControl?.push([
                  //       ...tempInnerArrayControl,
                  //     ]);
                  //   });
                  //   return {
                  //     ...element,
                  //   };
                  // }

                  const shouldDisable = [
                    "memberdob",
                    "city",
                    "nationality",
                  ].includes(element.name);

                  return shouldDisable
                    ? { ...element, disabled: true }
                    : { ...element };
                });
                // console.log(
                //   tempControl,
                //   control.dynamicControls,
                //   "tempControl"
                // );
                let hasNewMembers =
                  members?.length > control.dynamicControls?.length - 1;
                if (!hasNewMembers) return control;
                // console.log(hasNewMembers, " new members found");
                let startingOfNewMembersIndex =
                  control.dynamicControls?.length - 1;

                let selfHasChronicDisease = false;
                let selfMember = members.find(
                  (member) => member.relation === "Self"
                );

                if (selfMember && selfMember.chronicDiseases) {
                  if (
                    typeof selfMember.chronicDiseases == "object" &&
                    Object.keys(selfMember.chronicDiseases).length > 0
                  ) {
                    Object.keys(selfMember.chronicDiseases).forEach((key) => {
                      if (selfMember.chronicDiseases[key] == true) {
                        selfHasChronicDisease = true;
                      }
                    });
                  } else if (
                    selfMember.chronicDiseases != "" &&
                    selfMember.chronicDiseases != null &&
                    typeof selfMember.chronicDiseases != "object"
                  ) {
                    selfHasChronicDisease = true;
                  }
                }
                members.map((member, index) => {
                  if (index < startingOfNewMembersIndex) {
                    return;
                  }
                  const relation = member?.relation;
                  const addOnDetails = dynamicFormData?.accident?.addOnDetails;

                  let occupation = null;
                  let natureOfWork = null;

                  if (addOnDetails && addOnDetails.hasOwnProperty(relation)) {
                    const relationData = addOnDetails[relation];

                    let shouldProcess = false;

                    relationData.forEach((item) => {
                      const key = Object.keys(item)[0];
                      const value = item[key];

                      if (key === "memberCheckbox" && value === true) {
                        shouldProcess = true;
                      }

                      if (shouldProcess) {
                        if (
                          value &&
                          key === "occupation" &&
                          typeof value === "string"
                        ) {
                          occupation = JSON.parse(value);
                        } else if (
                          value &&
                          key === "occupationRisk" &&
                          typeof value === "string"
                        ) {
                          natureOfWork = JSON.parse(value);
                        }
                      }
                    });
                    // Inject values into tempControl
                    tempControl = tempControl.map((controlObj) => {
                      // * to Disable these fields for Self
                      const isNameField = [
                        "firstName",
                        "lastName",
                        "middleName",
                        "emailId",
                        "mobileNumber",
                      ].includes(controlObj.name);

                      if (controlObj?.name === "productMemberOccupation") {
                        // *To append the options in Designation for every member.
                        if (
                          designationOptionsByRelation?.[relation]?.length >= 1
                        ) {
                          return {
                            ...controlObj,
                            options: designationOptionsByRelation?.[relation],
                            disabled: occupation ? true : false,
                          };
                        }
                        return {
                          ...controlObj,
                          disabled: occupation ? true : false,
                        };
                      } else if (
                        controlObj?.name === "productMemberNatureWork"
                      ) {
                        return {
                          ...controlObj,
                          disabled: natureOfWork ? true : false,
                        };
                      } else if (
                        dynamicFormData?.productType == "AS" &&
                        (controlObj?.name === "loanAccountNumber" ||
                          controlObj?.name === "loanPrincipalOutstanding")
                      ) {
                        const emiCover = member?.covers?.find(
                          (cover) =>
                            cover?.coverId === "EMIP" ||
                            cover?.coverId === "LOPC"
                        );

                        return {
                          ...controlObj,
                          visible: emiCover ? true : false,
                        };
                      } else if (
                        [
                          "nriHorizontalLine",
                          "validPassport",
                          "passportDocument",
                          "nriProof",
                          "nriProofDocument",
                          "billDocument",
                          "utilityBillDoc",
                          "governmentDoc",
                          "idDocument",
                          "nreDocument",
                          "nreAccountDoc",
                          "gstDocument",
                          "signedGSTFormDoc",
                          "visaDocument",
                          "pioVisaDoc",
                        ].includes(controlObj.name)
                      ) {
                        if (
                          jsonParse(
                            dynamicFormData?.insuredMemberDetails?.[index]
                              ?.nationality,
                            "value"
                          ) == "Non Resident Indian"
                        ) {
                          controlObj.visible = true;
                          return {
                            ...controlObj,
                            visible: true,
                          };
                        } else {
                          return {
                            ...controlObj,
                            visible: false,
                          };
                        }
                      } else if (isNameField) {
                        return {
                          ...controlObj,
                          disabled: member?.relation === "Self",
                        };
                      } else if (controlObj.name === "mobileNumberCheck") {
                        if (
                          member?.relation === "Self" &&
                          member?.emailId &&
                          member?.mobileNumber
                        ) {
                          return {
                            ...controlObj,
                            visible: false,
                          };
                        } else {
                          let fieldControlVisibilty = true;
                          let memberHasChronicDisease = false;
                          if (member?.chronicDiseases) {
                            if (
                              typeof member.chronicDiseases == "object" &&
                              Object.keys(member.chronicDiseases).length > 0
                            ) {
                              Object.keys(member.chronicDiseases).forEach(
                                (Key) => {
                                  if (member.chronicDiseases[Key] == true) {
                                    memberHasChronicDisease = true;
                                  }
                                }
                              );
                            } else if (
                              member?.chronicDiseases &&
                              member?.chronicDiseases != "" &&
                              member?.chronicDiseases != null &&
                              typeof selfMember?.chronicDiseases != "object"
                            ) {
                              memberHasChronicDisease = true;
                            }
                            if (
                              memberHasChronicDisease ||
                              selfHasChronicDisease
                            ) {
                              fieldControlVisibilty = false;
                            }
                          } else fieldControlVisibilty = true;

                          if (
                            member.mobileNumberCheck &&
                            member.mobileNumberCheck == true
                          ) {
                            changeControlDisability("mobileNumber", true);
                          }
                          return {
                            ...controlObj,
                            visible: fieldControlVisibilty,
                          };
                        }
                      }
                      return controlObj;
                    });

                    // console.log(tempControl, "tempControl");

                    if (occupation && natureOfWork) {
                      setDynamicFormData((prevState) => {
                        const updatedMembers =
                          prevState.insuredMemberDetails?.map((member) => {
                            if (member.relation === relation) {
                              const isOccupationSame =
                                JSON.stringify(
                                  member.productMemberOccupation
                                ) === JSON.stringify(occupation);
                              const isNatureWorkSame =
                                JSON.stringify(
                                  member.productMemberNatureWork
                                ) === JSON.stringify(natureOfWork);

                              if (isOccupationSame && isNatureWorkSame) {
                                return member; // No change needed
                              }

                              return {
                                ...member,
                                productMemberOccupation: occupation,
                                productMemberNatureWork: natureOfWork,
                              };
                            }
                            return member;
                          });

                        return {
                          ...prevState,
                          insuredMemberDetails: updatedMembers,
                        };
                      });
                    }
                  }
                  if (dynamicFormData?.productType == "GHS") {
                    let tempControlCopy = _.cloneDeep(tempControl);
                    tempControl = tempControlCopy.map((element) => {
                      if (element.type == "overlayControl") {
                        if (element?.innerSubControls) {
                          demoMember = element?.innerSubControls.findIndex(
                            (control) => control?.name === "demoType"
                          );
                          doneButton = element?.innerSubControls.find(
                            (control) => control?.name === "doneButton"
                          );
                          element.innerSubControls = [
                            ...element?.innerSubControls.slice(
                              demoMember,
                              demoMember + 1
                            ),
                          ];
                          members.map((member) => {
                            tempMemberControl = JSON.parse(
                              JSON.stringify(element.innerSubControls[0])
                            );
                            if (member?.relation != relation) {
                              if (
                                tempMemberControl?.label &&
                                tempMemberControl?.name
                              ) {
                                tempMemberControl.label = member?.relation;
                                tempMemberControl.name = member?.relation;
                              }
                              element?.innerSubControls?.push(
                                tempMemberControl
                              );
                            }
                          });
                          element?.innerSubControls?.push(doneButton);
                          return {
                            ...element,
                          };
                        }
                      }
                      return element;
                    });

                    // control.dynamicControls = [
                    //   ...control.dynamicControls,
                    //   [...tempControl],
                    // ];
                    control.dynamicControls?.push(tempControl);
                  } else if (dynamicFormData?.typeOfBusiness == "Roll Over") {
                    let tempControlCopy = _.cloneDeep(tempControl);
                    tempControlCopy = tempControlCopy.map((element) => {
                      if (
                        element?.type === "claimInfo" &&
                        element?.name === "previousPolicyDetails" &&
                        element?.innerArrayControl &&
                        element?.innerArrayControl?.length == 1
                      ) {
                        let tempInnerArrayControl =
                          element?.innerArrayControl[0];
                        member?.[element?.name]?.forEach((policy, index) => {
                          element?.innerArrayControl?.push([
                            ...tempInnerArrayControl,
                          ]);
                        });
                        return {
                          ...element,
                        };
                      }
                      return element;
                    });
                    control.dynamicControls?.push(tempControlCopy);
                  } else {
                    control.dynamicControls?.push(tempControl);
                  }
                });
                return {
                  ...control,
                };
              } else if (control?.subControls && members.length > 0) {
                if (control?.type == "questionnaire") {
                  demoMember = control?.subControls.findIndex(
                    (control) => control?.name === "demoMember"
                  );
                  demoTypeIndex = control?.subControls.findIndex(
                    (control) => control?.name === "demoType"
                  );
                  doneButton = control?.subControls.find(
                    (control) => control?.name === "doneButton"
                  );
                  control.subControls = [
                    ...control?.subControls.slice(demoMember, demoMember + 1),
                    ...control?.subControls.slice(
                      demoTypeIndex,
                      demoTypeIndex + 1
                    ), // Retain demoType
                  ];
                  members.map((member) => {
                    if (control?.subControls) {
                      tempMemberControl = Object.assign(
                        {},
                        control.subControls[0]
                      );
                      tempInnerControl = Object.assign(
                        {},
                        control.subControls[1]
                      );
                      if (
                        control.label &&
                        control.label.toLowerCase().includes("pregnant")
                      ) {
                        // Check if 'Spouse' is selected in insuredMemberDetails
                        const isSpouseSelected =
                          tempInnerControl.innerArrayControl[0][0].allowedRelations.includes(
                            member?.relation
                          ) && member.memberGender == "F";
                        if (!isSpouseSelected) {
                          tempInnerControl.visible = false;
                          return; // Stop further execution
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
                  return {
                    ...control,
                  };
                } else if (
                  control?.type == "chronicquestionnaire" &&
                  diseaseMap.hasOwnProperty(control?.label)
                ) {
                  control.visible = true;
                  demoMember = control?.subControls.findIndex(
                    (control) => control?.name === "demoMember"
                  );
                  demoTypeIndex = control?.subControls.findIndex(
                    (control) => control?.name === "demoType"
                  );
                  doneButton = control?.subControls.find(
                    (control) => control?.name === "doneButton"
                  );
                  control.subControls = [
                    ...control?.subControls.slice(demoMember, demoMember + 1),
                    ...control?.subControls.slice(
                      demoTypeIndex,
                      demoTypeIndex + 1
                    ), // Retain demoType
                  ];
                  diseaseMap[control?.label].map((member) => {
                    setDynamicFormData((prevState) => {
                      return {
                        ...prevState,
                        [control?.name]: {
                          ...prevState[control?.name],
                          [member.toLowerCase()]: true,
                        },
                      };
                    });
                    if (control?.subControls) {
                      tempMemberControl = Object.assign(
                        {},
                        control.subControls[0]
                      );
                      tempInnerControl = Object.assign(
                        {},
                        control.subControls[1]
                      );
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
                  return {
                    ...control,
                  };
                } else if (control?.type == "combinedCheckbox") {
                  return {
                    ...control,
                    subControls: control?.subControls.map((subControl) => {
                      if (subControl.type == "overlayControl") {
                        if (subControl?.innerSubControls) {
                          let lastOldMembersIndex = 1;
                          demoMember = subControl?.innerSubControls.findIndex(
                            (control) => control?.name === "demoType"
                          );
                          doneButton = subControl?.innerSubControls.find(
                            (control) => control?.name === "doneButton"
                          );
                          if (
                            coverNamesForOptionsAppend.includes(control.name) &&
                            dynamicFormData.productName == "Activ Secure" &&
                            !PAoptions.hasOwnProperty(control.name)
                          ) {
                            PAoptions[control.name] = buildPAOptions(
                              subControl.innerSubControls
                            );
                            // console.log("PA Printedd", PAoptions);
                          }
                          subControl.innerSubControls = [
                            ...subControl?.innerSubControls.slice(
                              demoMember,
                              demoMember + lastOldMembersIndex
                            ),
                          ];
                          members.map((member) => {
                            tempMemberControl = JSON.parse(
                              JSON.stringify(subControl.innerSubControls[0])
                            );
                            if (
                              tempMemberControl?.label &&
                              tempMemberControl?.name &&
                              tempMemberControl?.coreControls
                            ) {
                              tempMemberControl.label = member?.relation;
                              tempMemberControl.name = member?.relation;
                              tempMemberControl.coreControls[0].label =
                                member?.relation;
                            }
                            if (
                              control.name === "hlthMeter" &&
                              member.memberAge >= 18
                            ) {
                              if (
                                !(
                                  (member.relation
                                    .toLowerCase()
                                    .includes("son") ||
                                    member.relation
                                      .toLowerCase()
                                      .includes("daughter")) &&
                                  dynamicFormData.memberPolicyType ===
                                    "Family Floater"
                                )
                              ) {
                                subControl.innerSubControls?.push(
                                  tempMemberControl
                                );
                              }
                            } else if (
                              control?.name == "nriDiscount" &&
                              jsonParse(member?.nationality, "value") ==
                                "Non Resident Indian" &&
                              member?.sumInsured >= 1000000
                            ) {
                              subControl?.innerSubControls?.push(
                                tempMemberControl
                              );
                            } else if (control.name == "unLimitedCare") {
                              if (
                                member?.sumInsured &&
                                parseInt(member?.sumInsured) >= 1000000 &&
                                (productId == 1 || productId == 2)
                              ) {
                                subControl.innerSubControls?.push(
                                  tempMemberControl
                                );
                              } else if (!(productId == 1 || productId == 2)) {
                                subControl.innerSubControls?.push(
                                  tempMemberControl
                                );
                              } else {
                                let addOnId = "HB-7-UNCARE";
                                if (
                                  member.covers &&
                                  Array.isArray(member.covers)
                                ) {
                                  // console.log(
                                  //   "Before Removal Covers: ",
                                  //   member.covers
                                  // );
                                  // member.covers = member.covers.filter(
                                  //   (cover) => cover.coverId !== addOnId
                                  // );
                                }
                              }
                            } else if (
                              coverNamesForOptionsAppend.includes(
                                control.name
                              ) &&
                              dynamicFormData.productName === "Activ Secure" &&
                              Object.keys(PAoptions?.[control.name]).length > 0
                            ) {
                              let coverPAoptions = PAoptions[control.name];
                              if (
                                coverPAoptions.hasOwnProperty(member.relation)
                              ) {
                                let memberOptions =
                                  coverPAoptions[member.relation];
                                if (memberOptions) {
                                  let KEYS = [
                                    "occupationRisk",
                                    "plan",
                                    "addOnSumInsured",
                                  ];
                                  let updatedCoreControls =
                                    tempMemberControl?.coreControls.map(
                                      (coreControl) => {
                                        if (KEYS.includes(coreControl.name)) {
                                          return {
                                            ...coreControl,
                                            options: memberOptions
                                              ? memberOptions.find((option) =>
                                                  option.hasOwnProperty(
                                                    coreControl.name
                                                  )
                                                )?.[coreControl.name] ||
                                                coreControl?.options
                                              : coreControl?.options,
                                          };
                                        }
                                        return coreControl;
                                      }
                                    );
                                  tempMemberControl.coreControls =
                                    updatedCoreControls;
                                  subControl.innerSubControls?.push(
                                    tempMemberControl
                                  );
                                } else {
                                  subControl?.innerSubControls?.push(
                                    tempMemberControl
                                  );
                                }
                              } else {
                                subControl?.innerSubControls?.push(
                                  tempMemberControl
                                );
                              }
                            } else if (
                              control.name != "nriDiscount" &&
                              control.name != "unLimitedCare" &&
                              control.name != "hlthMeter"
                            ) {
                              subControl?.innerSubControls?.push(
                                tempMemberControl
                              );
                            }
                          });
                          subControl?.innerSubControls?.push(doneButton);
                          return {
                            ...subControl,
                          };
                        }
                      }
                      return {
                        ...subControl,
                      };
                    }),
                  };
                }
              }
              return control;
            }),
          };
        }),
      };
    });
  };

  global.pennyDrop = async (props) => {
    let [name, text, control] = props;
    handleFormDataChangeFunction(name, text);

    if (text.length == 11) {
      const payload = { ifscCode: text };
      const bankData = await getBankDetailsViaIfscCode(payload);
      changeMainFormDependentControls(control, true);
      const bankCityPayload = { cityName: "", bankName: bankData?.bankName };
      const bankBranchPayload = {
        bankName: bankData?.bankName,
        cityName: bankData?.bankCity,
      };
      const bankCity = await getBankCity(bankCityPayload);
      setOptions(bankCity, "bankCity");

      let branchDetails = await getBranchDetails(bankBranchPayload);
      branchDetails = branchDetails?.map((item) => {
        if (!item.hasOwnProperty("value")) {
          return { ...item, value: item.name }; // Adding value key with name as value
        }
        return item;
      });
      setOptions(branchDetails, "bankBranch");

      setDynamicFormData((prevState) => {
        const updatedState = { ...prevState };
        Object.keys(bankData).forEach((key) => {
          updatedState[key] = bankData[key];
        });
        return updatedState;
      });
    } else {
      changeMainFormDependentControls(control, false);
    }
  };

  global.onClickPennyBtn = async () => {
    try {
      setOverlayLoading(true);
      let payload = {
        proposalNum: dynamicFormData?.proposalNumber,
        proposerName: dynamicFormData?.accountHolderName,
        bankAccountNumber: dynamicFormData?.accountNumber,
        ifscCode: dynamicFormData?.ifscCode,
      };
      // console.log("onClickPennyBtn payload: ", payload);

      let response = await pennyDropVerification(payload);
      const pennyDropVerficationDetails = response?.data;

      const updateFields = {
        pennyDropVerify: pennyDropVerficationDetails?.pennyDropVerify,
        pennyDropBankAccountNo:
          pennyDropVerficationDetails?.pennyDropBankAccountNo,
        pennyDropIFSCCode: pennyDropVerficationDetails?.pennyDropIFSC,
        pennyDropNameMatch: pennyDropVerficationDetails?.pennyDropNameMatch,
      };
      setDynamicFormData((prevState) => {
        const updatedState = { ...prevState };
        Object.keys(updateFields).forEach((key) => {
          updatedState[key] = updateFields[key];
        });
        return updatedState;
      });

      if (response?.isSuccess && response?.data) {
        setIsNeftSuccessful(true);
        // If Penny Drop is successful, disable the NEFT Statement Upload control and remove its validators
        setFormJsonData((prev) => {
          const updatedForm = _.cloneDeep(prev);
          updatedForm.formSections?.forEach((section) => {
            section.formControls?.forEach((control) => {
              if (control?.name === "neftStatementUpload") {
                console.log("control: ", control);
                // Clear all validators
                // control.disabled = true;
                if (control?.validators) {
                  control.validators = control.validators.filter(
                    (validator) => validator.validatorName !== "required"
                  );
                }
              }
            });
          });
          return updatedForm;
        });
        setOverlayLoading(false);
        Toast.show({
          type: "success",
          position: "bottom",
          text1: response?.message,
          visibilityTime: 3000,
          bottomOffset: 120,
          swipeable: false,
        });
        skipPennyVerification();
      } else {
        setOverlayLoading(false);
        setPennyDropModal(true);
        Toast.show({
          type: "info",
          position: "bottom",
          text1: "Failed transaction",
          visibilityTime: 3000,
          bottomOffset: 120,
          swipeable: false,
        });
      }
    } catch (error) {
      setOverlayLoading(false);
      Toast.show({
        type: "error",
        position: "bottom",
        text1: "Failed transaction",
        visibilityTime: 3000,
        bottomOffset: 120,
        swipeable: false,
      });
    }
  };

  const skipPennyVerification = () => {
    if (pennyUploadModal) {
      // This will only be true when pennyDropVerficationByOCR.response.isSuccess is false
      setFormJsonData((prev) => {
        const updatedForm = _.cloneDeep(prev);
        updatedForm.formSections?.forEach((section) => {
          section.formControls?.forEach((control) => {
            //In web, we are enabling each control under 'Enter Bank Account Details' section and disabling them agian in closePennyDropModal function.
            if (control?.name === "neftStatementUpload") {
              // Clear all validators
              // control.disabled = true;
              if (control?.validators) {
                control.validators = control.validators.filter(
                  (validator) => validator.validatorName !== "required"
                );
              }
            }
          });
        });
        return updatedForm;
      });
      setPennyUploadModal(false);
    } else {
      isNeftSuccessful == false &&
        setFormJsonData((prev) => {
          const updatedForm = _.cloneDeep(prev);
          updatedForm.formSections?.forEach((section) => {
            section.formControls?.forEach((control) => {
              if (
                control?.name === "neftStatementUpload" &&
                !control?.validators
              ) {
                control.validators = [];
                control.validators.unshift({
                  validatorName: "required",
                  required: true,
                  message: `${control.label} are required In case of Penny Failed`,
                });
              }
            });
          });
          return updatedForm;
        });
      changeControlDisability("next", false);
      setPennyDropModal(false);
    }
  };

  const closePennyModal = () => {
    if (pennyUploadModal == true) {
      setPennyUploadModal(false);
    } else {
      setPennyDropModal(false);
    }
  };

  global.onOtpClick = (control) => {
    const sendCisLinkReq = {
      proposal_number: dynamicFormData?.proposalNumber,
    };
    setOverlayLoading(true);
    setLoadingMessage("Sending Otp..");
    sendCisLink(sendCisLinkReq)
      .then((res) => {
        if (res.isSuccess) {
          declarationOTP(control, res?.data?.bitly_URL);
        }
      })
      .catch((err) => {
        console.log(err, "sendCisLink error");
        Toast.show({
          type: "error",
          position: "bottom",
          text1: err.message,
          visibilityTime: 5000,
          bottomOffset: 120,
          swipeable: false,
        });
        setOverlayLoading(false);
        setLoadingMessage("");
      });
  };

  const declarationOTP = (item, bitly_URL) => {
    let sendOTPReqeustBody = {};
    sendOTPReqeustBody.emailId = "";
    sendOTPReqeustBody.mobileNumber = dynamicFormData?.mobileNumber?.toString();
    sendOTPReqeustBody.name = "";
    sendOTPReqeustBody.agentCode = AgentCodeState()?.toString();
    sendOTPReqeustBody.bitly_URL = bitly_URL;
    // console.log("sendOTPReqeustBody: ", sendOTPReqeustBody);
    // setOverlayLoading(true);
    // setLoadingMessage("Sending Otp..");
    sendOTP(sendOTPReqeustBody)
      .then((res) => {
        console.log("success: ", res);
        setOverlayLoading(false);
        setLoadingMessage("");
        setOtpRequestId(res.requestId);
        Toast.show({
          type: "success",
          position: "bottom",
          text1: "Communication has been sent Successfully",
          visibilityTime: 3000,
          bottomOffset: 80,
          swipeable: false,
        });
        formJsonData.formSections.forEach((section) => {
          section.formControls.forEach((control) => {
            if (control?.dependentControls) {
              // global.changeMainFormDependentControls(control, false); // Hide all dependent controls initially
            }
          });
        });

        if (item.dependentControls) {
          formJsonData?.formSections?.forEach((section) => {
            section?.formControls?.forEach((controls) => {
              item?.dependentControls?.forEach((dependentItem) => {
                if (controls.name === dependentItem) {
                  // controls.visible = true;
                  global.changeControlVisibility(controls.name, true);
                  global.changeMainFormDependentControls(item, true);
                  if (controls.type == "timer") {
                    startDeclarationTimer(controls);
                  }
                } else if (item.name == controls.name) {
                  // controls.visible = false;
                  global.changeControlVisibility(controls.name, false);
                  global.changeMainFormDependentControls(item, false);
                } else if (
                  "verifyOTP" == controls.name ||
                  "otpField" == controls.name
                ) {
                  // controls.visible = true;
                  global.changeControlVisibility(controls.name, true);
                }
              });
            });
          });
        }
        // if (item.dependentControls) {
        //   global.changeMainFormDependentControls(item, true); // Show the dependent controls for this button
        // }
      })
      .catch((err) => {
        console.log("sendOTP failed");
        Toast.show({
          type: "error",
          position: "bottom",
          text1: err.message || "Failed to send Otp",
          visibilityTime: 3000,
          bottomOffset: 80,
          swipeable: false,
        });
        setOverlayLoading(false);
        setLoadingMessage("");
      });
  };

  const startDeclarationTimer = (control) => {
    if (control.visible !== true) {
      control.value = 60;

      if (isTimerRunningRef.current) return; // Prevent multiple timers
      isTimerRunningRef.current = true;
      OTPTimerVar(60);

      timerIdRef.current = setInterval(() => {
        control.value--;
        OTPTimerVar(control.value);

        if (control.value === 0 && control.visible !== true) {
          clearInterval(timerIdRef.current);
          if (isOtpVerifiedRef.current) return; // *If OTP is verified, do not reset visibility
          isTimerRunningRef.current = false;

          const updatedForm = _.cloneDeep(formJsonData);

          updatedForm.formSections?.forEach((section) => {
            section.formControls?.forEach((controls) => {
              if (controls.name === control.nameProperty) {
                // controls.visible = true;
                global.changeControlVisibility(controls?.name, true);

                controls.dependentControls?.forEach((cons) => {
                  section.formControls?.forEach((controlss) => {
                    if (cons === controlss.name) {
                      // controlss.visible = false;
                      global.changeControlVisibility(controlss.name, false);
                    } else if (
                      controlss.name === "verifyOTP" ||
                      controlss.name === "otpField"
                    ) {
                      // controlss.visible = false;
                      if (controlss.name === "otpField") {
                        handleFormDataChangeFunction(controlss.name, "");
                      }
                      global.changeControlVisibility(controlss.name, false);
                    }
                  });
                });
              }
            });
          });

          // setFormJsonData(updatedForm);
        }
      }, 1000);
    }
  };

  global.verifyOTP = (item) => {
    if (!otpRequestId) {
      Toast.show({
        type: "error",
        position: "bottom",
        text1: "Please click On Send OTP.",
        visibilityTime: 3000,
        bottomOffset: 80,
        swipeable: false,
      });
    }
    let verifyRequest = {};
    verifyRequest.agentCode = AgentCodeState()?.toString();
    verifyRequest.requestId = otpRequestId?.toString();
    verifyRequest.otpNumber = dynamicFormData?.otpField?.toString();
    verifyRequest.mobileNumber = dynamicFormData?.mobileNumber?.toString();
    verifyRequest.eMailId = dynamicFormData?.emailId?.toString();
    // console.log("verify otp Req payload: ", verifyRequest);

    setOverlayLoading(true);
    setLoadingMessage("Verifying Otp..");
    verifyOTP(verifyRequest)
      .then((res) => {
        console.log("success: ", res);
        // setOtpRequestId("");
        setOverlayLoading(false);
        setLoadingMessage("");
        isOtpVerifiedRef.current = true;
        Toast.show({
          type: "success",
          position: "bottom",
          text1: "SuccessFully Validated",
          visibilityTime: 3000,
          bottomOffset: 80,
          swipeable: false,
        });
        formJsonData.formSections.forEach((section) => {
          section.formControls.forEach((control) => {
            if (control?.dependentControls) {
              control.dependentControls.forEach((item) => {
                const controlToHide = section.formControls.find(
                  (c) => c.name === item
                );
                if (controlToHide) {
                  global.changeControlVisibility(controlToHide.name, false); // Hide all dependent controls initially
                }
              });
              // global.changeMainFormDependentControls(control, false); // Hide all dependent controls initially
            }
          });
        });
        if (item.dependentControls) {
          changeControlDisability("next", false);
          // global.changeMainFormDependentControls(item, true); // Show the dependent controls for this button
        }

        // setTimeout(() => {
        //   saveOrUpdateFormData(true);
        //   console.log(
        //     "hey here you call saveOrUpdateFormData: ",
        //     formJsonData.formSections[3].formControls.find(
        //       (obj) => item?.name === obj?.name
        //     )
        //   );
        // }, 0);

        // console.log(partnerId, productId, dynamicFormData?.leadNumber);
      })
      .catch((err) => {
        console.log("verify otp failed", err);
        Toast.show({
          type: "error",
          position: "bottom",
          text1: err.message || "Failed to verify Otp",
          visibilityTime: 3000,
          bottomOffset: 80,
          swipeable: false,
        });
        setOverlayLoading(false);
        setLoadingMessage("");
      });

    // global.changeMainFormDependentControls(item, true);
  };

  global.onEmailClick = (item) => {
    let requestBody = {};
    requestBody.emailId = dynamicFormData?.emailId?.toString();
    requestBody.mobileNumber = dynamicFormData?.mobileNumber?.toString();
    requestBody.name =
      dynamicFormData?.firstName +
      dynamicFormData?.middleName +
      dynamicFormData?.lastName;
    requestBody.agentCode = AgentCodeState()?.toString();
    requestBody.proposalNumber = dynamicFormData?.proposalNumber?.toString();
    requestBody.premiumAmount = dynamicFormData?.totalPremium?.toString();
    requestBody.productName = dynamicFormData?.productName?.toString();
    // console.log("onEmailClick requestBody: ", requestBody);
    setOverlayLoading(true);
    setLoadingMessage("Sending Link..");
    sendEmailLink(requestBody)
      .then((res) => {
        console.log("success: ", res);
        setOtpRequestId(res.requestId);
        setOverlayLoading(false);
        setLoadingMessage("");
        Toast.show({
          type: "success",
          position: "bottom",
          text1: "Communication send Successfully",
          visibilityTime: 3000,
          bottomOffset: 80,
          swipeable: false,
        });
        // formJsonData.formSections.forEach((section) => {
        //   section.formControls.forEach((control) => {
        //     if (control?.dependentControls) {
        //       global.changeMainFormDependentControls(control, false); // Hide all dependent controls initially
        //     }
        //   });
        // });
        global.changeMainFormDependentControls(item, true); // Show the dependent controls for this button
      })
      .catch((err) => {
        console.log("send link failed");
        Toast.show({
          type: "error",
          position: "bottom",
          text1: "Failed to send link",
          visibilityTime: 3000,
          bottomOffset: 80,
          swipeable: false,
        });
        setOverlayLoading(false);
        setLoadingMessage("");
      });
  };

  global.onVerifyClick = (item) => {
    let requestBody = {};
    requestBody.proposalNumber = dynamicFormData?.proposalNumber?.toString();

    setOverlayLoading(true);
    setLoadingMessage("Verifying..");
    getVerifylink(requestBody)
      .then((res) => {
        console.log("success: ", res);
        if (res?.isConfirm == 1) {
          setOtpRequestId("");
          setOverlayLoading(false);
          setLoadingMessage("");
          Toast.show({
            type: "success",
            position: "bottom",
            text1: "Verification done Successfully",
            visibilityTime: 3000,
            bottomOffset: 80,
            swipeable: false,
          });
          // formJsonData?.formSections?.forEach((section) => {
          //   section?.formControls?.forEach((controls) => {
          //     if (controls.dependentControls) {
          //       controls.dependentControls?.forEach((item) => {
          //         const controlToHide = section.formControls.find((c) => c.name === item);
          //         if (controlToHide) {
          //           // controlToHide.visible = false; // Hide all dependent controls initially
          //           global.changeControlVisibility(controlToHide.name, false);
          //         }
          //       });
          //     }
          //   });
          // });

          formJsonData.formSections.forEach((section) => {
            section.formControls.forEach((control) => {
              if (control?.dependentControls) {
                global.changeMainFormDependentControls(control, false); // Hide all dependent controls initially
              }
            });
          });

          // if (item.dependentControls) {
          //   global.changeMainFormDependentControls(item, true); // Show the dependent controls for this button
          // }

          // setTimeout(() => {
          //   saveOrUpdateFormData(false);
          // }, 0);
        }
      })
      .catch((err) => {
        console.log("verify link failed");
        Toast.show({
          type: "error",
          position: "bottom",
          text1: "Failed to verify",
          visibilityTime: 3000,
          bottomOffset: 80,
          swipeable: false,
        });
        setOverlayLoading(false);
        setLoadingMessage("");
      });

    // global.changeMainFormDependentControls(item, true);
  };

  // !Function needs to be completed for all policy types
  global.setDeductibleAmount = (props) => {
    console.log("Inside setDeductibleAmount", props);
    const key = props[0];
    const value = props[1];
    const index = props[2]; // For MultiIndvidual it will be index
    // For Family Floater it will be the actual control

    if (dynamicFormData?.memberPolicyType === "Family Floater") {
      const sumInsuredForPlan = props[1];

      setDynamicFormData((prev) => {
        let deductibleValue;

        // Find deductibleAmount control from formJsonData (Family Floater level)
        const deductibleControl = formJsonData?.formSections
          ?.flatMap((section) => section?.formControls || [])
          ?.find((control) => control?.name === "deductibleAmount");

        if (dynamicFormData?.productName?.includes("Activ Health Platinum")) {
          const planName = prev?.productVariant;
          deductibleValue =
            planName === "Plan A"
              ? deductibleOptionsA(null, sumInsuredForPlan)
              : deductibleOptionsB(null, sumInsuredForPlan);
        } else {
          deductibleValue =
            deductibleControl?.onChangeMethod === "deductibleOptionsB"
              ? deductibleOptionsB(null, sumInsuredForPlan)
              : deductibleOptionsA(null, sumInsuredForPlan);
        }

        return {
          ...prev,
          [key]: value,
          deductibleAmount: deductibleValue,
          insuredMemberDetails: prev.insuredMemberDetails.map((member) => ({
            ...member,
            deductibleAmount: deductibleValue,
          })),
        };
      });
    } else if (dynamicFormData?.memberPolicyType === "Multi Individual") {
      setDynamicFormData((prev) => {
        const insuredMemberDetails = [...prev.insuredMemberDetails];
        const sumInsured = props[1];

        let deductibleValue;

        // Get deductibleAmount control from formJsonData (from section 'Insured Member Details and PolicyType Multi individual')
        const deductibleControl = formJsonData?.formSections
          ?.find(
            (section) => section?.sectionTitle === "Insured Member Details"
          )
          ?.formControls?.find((control) => control?.visible === true)
          ?.dynamicControls?.[0]?.find((dc) => dc.name === "deductibleAmount");

        if (dynamicFormData?.productName?.includes("Activ Health Platinum")) {
          const planName = prev?.productVariant;
          deductibleValue =
            planName === "Plan A"
              ? deductibleOptionsA(null, sumInsured)
              : deductibleOptionsB(null, sumInsured);
        } else {
          deductibleValue =
            deductibleControl?.onChangeMethod === "deductibleOptionsB"
              ? deductibleOptionsB(null, sumInsured)
              : deductibleOptionsA(null, sumInsured);
        }

        if (insuredMemberDetails[index]) {
          insuredMemberDetails[index] = {
            ...insuredMemberDetails[index],
            deductibleAmount: deductibleValue,
            sumInsured: value,
          };
        }

        return {
          ...prev,
          insuredMemberDetails,
        };
      });
    }
  };

  global.deductibleOptionsA = (controls, sumInsured) => {
    let control = null;
    let parentControl = null;
    if (controls?.length > 1) {
      control = controls[0];
      parentControl = controls[1];
    }
    console.log("deductibleOptionsA called");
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
    dynamicFormData?.insuredMemberDetails?.forEach((member) => {
      if (member.relation == parentControl.name) {
        if (dynamicFormData?.productName?.includes("Activ Health Platinum")) {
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

  global.deductibleOptionsB = (controls, sumInsured) => {
    let control = null;
    let parentControl = null;
    if (controls?.length > 1) {
      control = controls[0];
      parentControl = controls[1];
    }

    console.log("deductibleOptionsB called");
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
    dynamicFormData?.insuredMemberDetails?.forEach((member) => {
      if (member.relation == parentControl.name) {
        if (dynamicFormData?.productName?.includes("Activ Health Platinum")) {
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

  const convertFileToBase64 = async (fileUri) => {
    try {
      // Read the file as a Base64-encoded string using Expo's FileSystem API
      const base64Data = await FileSystem.readAsStringAsync(fileUri, {
        encoding: FileSystem.EncodingType.Base64, // Read file in Base64 encoding
      });

      return base64Data; // Return the Base64 string
    } catch (error) {
      throw new Error("Failed to convert file to Base64: " + error.message);
    }
  };

  const handleFileUpload = async (file, control, memberIndex) => {
    console.log("file");
    const formData = new FormData();
    const fileUri = file?.uri;
    const encodedFileName = modifyFileName(file?.name);
    let uploadStatus = false;

    if (!fileUri) {
      Alert.alert("Error", `Invalid file selected. Please try again.`);
      return;
    }
    console.log("files in yatra-->>", file?.uri);
    const base64File = await convertFileToBase64(fileUri);

    formData.append("Files", {
      uri: fileUri,
      type: file?.mimeType,
      name: encodedFileName, // Use the encoded file name
    });
    formData.append("UniqueNumber", dynamicFormData?.proposalNumber);
    switch (control.name) {
      case "neftStatementUpload":
        console.log("neftStatementUpload");
        setOverlayLoading(true);

        const uploadType = dynamicFormData?.[control.otherControlName];

        // 📂 Payload for uploading the document
        const documentUploadPayload = {
          proposalNum: dynamicFormData?.proposalNumber,
          documentData: { [file?.name]: base64File },
        };

        // console.log("documentUploadPayload: ", documentUploadPayload);

        // 📂 Payload for penny drop verification
        const pennyDropPayload = {
          name: dynamicFormData?.accountHolderName,
          byteArray: base64File,
        };

        // console.log("pennyDropPayload: ", pennyDropPayload);

        try {
          //First API call - insert proposer document
          const documentUploadResponse = await insertProposerDocuments(
            documentUploadPayload
          );

          if (documentUploadResponse?.isSuccess == true) {
            //Proceed only if upload is successful
            uploadStatus = true;
            Toast.show({
              type: "success",
              position: "bottom",
              text1:
                "Document has been uploaded successfully Please update your bank details to proceed",
              visibilityTime: 3000,
              bottomOffset: 120,
              swipeable: false,
            });

            if (uploadType === "Y") {
              const pennyDropResponse = await pennyDropVerificationViaOcr(
                pennyDropPayload
              );

              if (pennyDropResponse?.isSuccess == true) {
                const verifiedBankDetails = {
                  accountHolderName:
                    pennyDropResponse?.data?.bankAccountVerification
                      ?.accountName,
                  accountNumber:
                    pennyDropResponse?.data?.bankAccountVerification
                      ?.accountNumber,
                  confAccountNumber:
                    pennyDropResponse?.data?.bankAccountVerification
                      ?.accountNumber,
                  ifscCode:
                    pennyDropResponse?.data?.bankAccountVerification?.ifsc,
                };

                setDynamicFormData((prevState) => {
                  const updatedState = { ...prevState };
                  Object.keys(verifiedBankDetails).forEach((key) => {
                    updatedState[key] = verifiedBankDetails[key];
                  });
                  return updatedState;
                });

                Toast.show({
                  type: "success",
                  position: "bottom",
                  text1: pennyDropResponse?.message || "Penny drop successful",
                  visibilityTime: 3000,
                  bottomOffset: 120,
                  swipeable: false,
                });
              } else {
                //Second API : isSuccess == false condition
                Toast.show({
                  type: "error",
                  position: "bottom",
                  text1: pennyDropResponse?.message,
                  visibilityTime: 3000,
                  bottomOffset: 120,
                  swipeable: false,
                });
                setPennyUploadModal(true);
              }
            }
          } else {
            //First API : isSuccess == false condition
            Toast.show({
              type: "error",
              position: "bottom",
              text1: documentUploadResponse?.message,
              visibilityTime: 3000,
              bottomOffset: 120,
              swipeable: false,
            });
          }
          setOverlayLoading(false);
        } catch (error) {
          setOverlayLoading(false);
          Toast.show({
            type: "error",
            position: "bottom",
            text1: error.message || "Document upload failed.",
            visibilityTime: 3000,
            bottomOffset: 120,
            swipeable: false,
          });
        }
        break;
      case "documentProofUpload":
        setOverlayLoading(true);
        try {
          let response = await uploadDocument(formData);
          let uploadResponse = response?.data?.uploadResponse[0];
          if (uploadResponse?.status == "SUCCESS") {
            console.log("upload was successful");
            setFullQuoteDocRelated(uploadResponse?.globalId);
            Toast.show({
              type: "success",
              position: "bottom",
              text1: "Inserted documents successfully",
              visibilityTime: 3000,
              bottomOffset: 120,
              swipeable: false,
            });
          }
          setOverlayLoading(false);
          uploadStatus = true;
        } catch (error) {
          Toast.show({
            type: "error",
            position: "bottom",
            text1: "Upload Document failed",
            visibilityTime: 3000,
            bottomOffset: 120,
            swipeable: false,
          });
          setOverlayLoading(false);
        }
        break;
      default:
        setOverlayLoading(true);
        try {
          let obj = {
            proposalNum: dynamicFormData?.proposalNumber,
            documentData: {
              [encodedFileName]: base64File,
            },
          };
          let response = await uploadDocument(formData);
          let uploadResponse = response?.data?.uploadResponse[0];
          if (uploadResponse?.status == "SUCCESS") {
            console.log("upload was successfull");
            // const payload = {
            //   proposalNum: dynamicFormData?.proposalNumber,
            //   documentData: { idProof: uploadResponse?.globalId },
            // };
            // try {
            //   let res = await insertProposerDocumentId(payload);
            //   if (res == 1) {
            Toast.show({
              type: "success",
              position: "bottom",
              text1: "Inserted documents successfully",
              visibilityTime: 3000,
              bottomOffset: 120,
              swipeable: false,
            });
            //   }
            //   setOverlayLoading(false);
            // } catch (error) {
            //   Toast.show({
            //     type: "error",
            //     position: "bottom",
            //     text1: "Upload Document failed",
            //     visibilityTime: 3000,
            //     bottomOffset: 120,
            //     swipeable: false,
            //   });
            //   setOverlayLoading(false);
            // }
          }
          setOverlayLoading(false);
          uploadStatus = true;
        } catch (error) {
          Toast.show({
            type: "error",
            position: "bottom",
            text1: "Upload Document failed",
            visibilityTime: 3000,
            bottomOffset: 120,
            swipeable: false,
          });
          setOverlayLoading(false);
        } finally {
          setOverlayLoading(false);
        }
    }
    if (uploadStatus) {
      if (memberIndex >= 0) {
        setDynamicFormData((prevFormData) => {
          if (!Array.isArray(prevFormData?.insuredMemberDetails)) {
            return prevFormData;
          }

          const updatedDetails = [...prevFormData.insuredMemberDetails];

          {
            updatedDetails[memberIndex] = {
              ...updatedDetails[memberIndex],
              [control?.name]: file?.name,
            };
          }

          return {
            ...prevFormData,
            insuredMemberDetails: updatedDetails,
          };
        });
        setValidationMessages((prevState) => {
          if (!Array.isArray(prevState?.insuredMemberDetails)) {
            return prevState;
          }

          let updatedValidationMessages = [...prevState.insuredMemberDetails];

          {
            updatedValidationMessages[memberIndex] = {
              ...updatedValidationMessages[memberIndex], // Preserve existing messages
              [control?.name]: false,
            };
          }

          return {
            ...prevState,
            insuredMemberDetails: updatedValidationMessages,
          };
        });
      } else {
        handleFormDataChangeFunction(control?.name, file?.name);
        setSelectedFile(file);
      }
    }
  };

  const handleFileDelete = (control, memberIndex) => {
    if (memberIndex >= 0) {
      setDynamicFormData((prevFormData) => {
        if (!Array.isArray(prevFormData?.insuredMemberDetails)) {
          return prevFormData;
        }

        const updatedDetails = [...prevFormData.insuredMemberDetails];

        {
          updatedDetails[memberIndex] = {
            ...updatedDetails[memberIndex],
            [control?.name]: "",
          };
        }

        return {
          ...prevFormData,
          insuredMemberDetails: updatedDetails,
        };
      });
      setValidationMessages((prevState) => {
        if (!Array.isArray(prevState?.insuredMemberDetails)) {
          return prevState;
        }

        let updatedValidationMessages = [...prevState.insuredMemberDetails];

        {
          updatedValidationMessages[memberIndex] = {
            ...updatedValidationMessages[memberIndex], // Preserve existing messages
            [control?.name]: false,
          };
        }

        return {
          ...prevState,
          insuredMemberDetails: updatedValidationMessages,
        };
      });
    } else {
      handleFormDataChangeFunction(control?.name, "");
    }
  };

  global.checkNomineeAge = (props) => {
    // ! We are doing it on bases of indexing (hardcode sort offf), might need to change it in the future.
    let controls = {};
    const age = calculateAge(props[1]) || 0;
    if (props.length >= 3) {
      controls = props[2];
    }

    if (age >= 18) {
      let filteredControls1 = _.cloneDeep(controls);
      let filteredControls2 = _.cloneDeep(controls);

      if (filteredControls2?.dependentControls) {
        changeMainFormDependentControls(filteredControls2, false);
      }

      // !Show age of nominee
      // if (filteredControls1?.dependentControls) {
      //   filteredControls1.dependentControls?.map((key) => {
      //     setDynamicFormData((prev) => ({
      //       ...prev,
      //       [key]: "",
      //     }));
      //   });
      //   filteredControls1.dependentControls = [
      //     filteredControls1.dependentControls[0],
      //   ];
      //   global.changeMainFormDependentControls(filteredControls1, true);
      // }
    } else {
      if (controls && controls?.dependentControls) {
        controls.dependentControls?.map((key) => {
          setDynamicFormData((prev) => ({
            ...prev,
            [key]: "",
          }));
        });
        global.changeMainFormDependentControls(controls, true);
      }
    }

    const key = controls?.dependentControls[0] || "nomineeAge";

    // Detect if age is in "days" format
    const isDaysFormat = typeof age === "string" && age.includes("days");

    setDynamicFormData((prev) => ({
      ...prev,
      [props[0]]: props[1],
      [key]: isDaysFormat ? age : Number(age), // keep string if days
    }));
    setValidationMessages((prev) => ({
      ...prev,
      [props[0]]: false,
      [key]: false,
    }));
  };

  global.changeControlDisability = (controlName, disable) => {
    setFormJsonData((prevState) => {
      return {
        ...prevState,
        formSections: prevState?.formSections?.map((section) => {
          return {
            ...section,
            formControls: section?.formControls?.map((control) => {
              if (control.name === controlName) {
                return {
                  ...control,
                  disabled: disable,
                };
              }
              return control;
            }),
          };
        }),
      };
    });
  };
  global.changeControlVisibility = (controlName, visibility) => {
    setFormJsonData((prevState) => {
      return {
        ...prevState,
        formSections: prevState?.formSections?.map((section) => {
          return {
            ...section,
            formControls: section.formControls.map((control) => {
              if (control.name === controlName) {
                return {
                  ...control,
                  visible: visibility,
                };
              }
              return control;
            }),
          };
        }),
      };
    });
  };

  // useEffect(() => {
  //   console.log(
  //     "dynamicFormData?.typeOfBusiness Data Updated: ",
  //     dynamicFormData?.insuredMemberDetails,
  //     dynamicFormData
  //   );
  // }, [dynamicFormData]);

  // useEffect(() => {
  //   console.log(formJsonData, "formJsonData Updateddddddddddddddd: ");
  // }, [formJsonData]);

  global.setPreviousPolicyYears = (props) => {
    console.log("setPreviousPolicyYears called with props: ", props);
  };

  global.checkForPortability = () => {
    let isPortability = false;
    if (
      dynamicFormData["typeOfBusiness"] == "NB" ||
      dynamicFormData["typeOfBusiness"] == "New Business"
    ) {
      isPortability = false;
    } else {
      isPortability = true;
    }

    // console.log(
    //   "Checking for portability",
    //   dynamicFormData?.typeOfBusiness,
    //   dynamicFormData,
    //   formJsonData,
    //   isPortability
    // );
    setFormJsonData((prevState) => {
      let updatedFormData = {
        ...prevState,
        formSections: prevState?.formSections?.map((section) => {
          if (section.sectionTitle == "Previous Policy Documents") {
            section.visible = isPortability;
          }
          return {
            ...section,
            formControls: section?.formControls?.map((control) => {
              if (control?.dynamicControls) {
                return {
                  ...control,
                  dynamicControls: control?.dynamicControls?.map(
                    (dynamicControl, dIndex) => {
                      const newDynamicControl = _.cloneDeep(dynamicControl).map(
                        (dynamicInnerControl) => {
                          if (
                            dynamicInnerControl?.name ===
                              "previousPolicyDetails" &&
                            Array.isArray(
                              dynamicInnerControl?.innerArrayControl
                            )
                          ) {
                            dynamicInnerControl.visible = isPortability;
                          }

                          return dynamicInnerControl;
                        }
                      );
                      // console.log(
                      //   "newDynamicControl: ",
                      //   dIndex,
                      //   newDynamicControl
                      // );
                      return newDynamicControl;
                      // return _.cloneDeep(dynamicControl);
                    }
                  ),
                };
              }
              return control;
            }),
          };
        }),
      };
      return updatedFormData;
    });
  };

  global.handlePortabilityInfoChange = (
    key,
    value,
    parent,
    portabilityInfoIndex,
    insuredMemberIndex
  ) => {
    // console.log("portabilityInfoIndex: ", portabilityInfoIndex);
    setDynamicFormData((prev) => {
      const updatedFormData = {
        ...prev,
        insuredMemberDetails: prev?.insuredMemberDetails?.map(
          (member, index) => {
            if (index === insuredMemberIndex) {
              const updatedParentArray = [...(member[parent] || [])];
              const updatedPolicyInfo = {
                ...updatedParentArray[portabilityInfoIndex],
                [key]: value,
              };
              updatedParentArray[portabilityInfoIndex] = updatedPolicyInfo;

              return {
                ...member,
                [parent]: updatedParentArray,
              };
            }
            return member;
          }
        ),
      };
      return updatedFormData;
    });
    setValidationMessages((prev) => {
      const updatedErrors = {
        ...prev,
        insuredMemberDetails: prev?.insuredMemberDetails?.map(
          (member, index) => {
            if (index === insuredMemberIndex) {
              const updatedParentArray = [...(member[parent] || [])];
              const updatedPolicyInfo = {
                ...updatedParentArray[portabilityInfoIndex + 1],
                [key]: false,
              };
              updatedParentArray[portabilityInfoIndex + 1] = updatedPolicyInfo;

              return {
                ...member,
                [parent]: updatedParentArray,
              };
            }
            return member;
          }
        ),
      };
      return updatedErrors;
    });
  };

  global.checkPolicyStartDate = (props) => {
    let [key, value, control, insuredMemberIndex, policyIndex] = props;
    let policyInfo =
      dynamicFormData?.["insuredMemberDetails"]?.[insuredMemberIndex]?.[
        "previousPolicyDetails"
      ]?.[policyIndex];
    const selectedYear = policyInfo?.previousSelectYear;
    if (!selectedYear || selectedYear.length === 0) {
      Toast.show({
        type: "error",
        position: "bottom",
        text1: "Please select previous policy year",
        visibilityTime: 3000,
        bottomOffset: 120,
        swipeable: false,
      });
      handlePortabilityInfoChange(
        key,
        "",
        "previousPolicyDetails",
        policyIndex,
        insuredMemberIndex
      );
      return;
    }
    const policyStartDate = value;
    const currentYear = new Date().getFullYear();
    const selectedYearStart = parseInt(selectedYear.split("-")[0]);
    const selectedYearEnd = parseInt(selectedYear.split("-")[1]);

    // Convert policy start date to Date object
    const policyStartDateObj = new Date(policyStartDate);
    const policyStartYear = policyStartDateObj.getFullYear();

    if (policyStartYear.toString().length >= 4) {
      // Check if policy start date is within the selected year range
      if (policyStartYear !== selectedYearStart) {
        Toast.show({
          type: "error",
          position: "bottom",
          text1: "Please enter a valid policy start date.",
          visibilityTime: 3000,
          bottomOffset: 120,
          swipeable: false,
        });
        handlePortabilityInfoChange(
          key,
          "",
          "previousPolicyDetails",
          policyIndex,
          insuredMemberIndex
        );
        return;
      }

      // Check 59 days prior condition
      const today = new Date();
      const fiftyNineDaysPrior = new Date(today);
      fiftyNineDaysPrior.setDate(today.getDate() - 59); // Correctly subtract 59 days

      if (policyStartDateObj > fiftyNineDaysPrior) {
        Toast.show({
          type: "error",
          position: "bottom",
          text1: "Please enter a valid policy start date.",
          visibilityTime: 3000,
          bottomOffset: 120,
          swipeable: false,
        });
        handlePortabilityInfoChange(
          key,
          "",
          "previousPolicyDetails",
          policyIndex,
          insuredMemberIndex
        );
        return;
      }
    }
    // Update the dynamic form data with the new policy start date
    handlePortabilityInfoChange(
      key,
      value,
      "previousPolicyDetails",
      policyIndex,
      insuredMemberIndex
    );
  };

  global.checkPolicyEndDate = (props) => {
    let [key, value, control, insuredMemberIndex, policyIndex] = props;
    let policyInfo =
      dynamicFormData?.["insuredMemberDetails"]?.[insuredMemberIndex]?.[
        "previousPolicyDetails"
      ]?.[policyIndex];
    const selectedYear = policyInfo?.previousSelectYear;
    if (!selectedYear || selectedYear.length === 0) {
      Toast.show({
        type: "error",
        position: "bottom",
        text1: "Please select previous policy year",
        visibilityTime: 3000,
        bottomOffset: 120,
        swipeable: false,
      });
      handlePortabilityInfoChange(
        key,
        "",
        "previousPolicyDetails",
        policyIndex,
        insuredMemberIndex
      );
      return;
    }
    const policyStartDate = policyInfo?.previousPolicyStartDate;
    if (!policyStartDate || policyStartDate.length === 0) {
      Toast.show({
        type: "error",
        position: "bottom",
        text1: "Please enter policy start date",
        visibilityTime: 3000,
        bottomOffset: 120,
        swipeable: false,
      });
      handlePortabilityInfoChange(
        key,
        "",
        "previousPolicyDetails",
        policyIndex,
        insuredMemberIndex
      );
      return;
    }
    const policyEndDate = value;

    const selectedYearStart = parseInt(selectedYear.split("-")[0]);
    const selectedYearEnd = parseInt(selectedYear.split("-")[1]);
    const currentYear = new Date().getFullYear();

    // Convert policy start date and end date to Date object
    const policyStartDateObj = new Date(policyStartDate);
    const policyEndDateObj = new Date(policyEndDate);
    const policyStartYear = policyStartDateObj.getFullYear();
    const policyEndYear = policyEndDateObj.getFullYear();

    if (isNaN(policyEndDateObj.getTime())) {
      Toast.show({
        type: "error",
        position: "bottom",
        text1: "Please enter a valid policy end date.",
        visibilityTime: 3000,
        bottomOffset: 120,
        swipeable: false,
      });
      handlePortabilityInfoChange(
        key,
        "",
        "previousPolicyDetails",
        policyIndex,
        insuredMemberIndex
      );
      return;
    }

    const today = new Date();

    // Calculate the valid end date: one day before one year from the start date
    const oneDayBeforeNextYear = new Date(policyStartDateObj);
    oneDayBeforeNextYear.setFullYear(oneDayBeforeNextYear.getFullYear() + 1);
    oneDayBeforeNextYear.setDate(oneDayBeforeNextYear.getDate() - 1);

    if (policyEndYear.toString().length >= 4) {
      if (selectedYearEnd === currentYear) {
        // For current year, ensure the end date is a future date AND matches the one-day-before-one-year rule
        if (policyEndDateObj <= today) {
          Toast.show({
            type: "error",
            position: "bottom",
            text1: "Policy end date must be a future date.",
            visibilityTime: 3000,
            bottomOffset: 120,
            swipeable: false,
          });
          handlePortabilityInfoChange(
            key,
            "",
            "previousPolicyDetails",
            policyIndex,
            insuredMemberIndex
          );
          return;
        }

        if (policyEndDateObj.getTime() !== oneDayBeforeNextYear.getTime()) {
          Toast.show({
            type: "error",
            position: "bottom",
            text1:
              "Policy end date must be exactly one day less than one year from the start date.",
            visibilityTime: 3000,
            bottomOffset: 120,
            swipeable: false,
          });
          handlePortabilityInfoChange(
            key,
            "",
            "previousPolicyDetails",
            policyIndex,
            insuredMemberIndex
          );
          return;
        }
      } else {
        // For non-current years, only the one-day-before-one-year rule applies
        if (policyEndDateObj.getTime() !== oneDayBeforeNextYear.getTime()) {
          Toast.show({
            type: "error",
            position: "bottom",
            text1:
              "Policy end date must be exactly one day less than one year from the start date.",
            visibilityTime: 3000,
            bottomOffset: 120,
            swipeable: false,
          });
          handlePortabilityInfoChange(
            key,
            "",
            "previousPolicyDetails",
            policyIndex,
            insuredMemberIndex
          );
          return;
        }
      }
    }
    handlePortabilityInfoChange(
      key,
      value,
      "previousPolicyDetails",
      policyIndex,
      insuredMemberIndex
    );
  };

  global.setInsurerName = (props) => {
    let [key, value, insuredMemberIndex, control, policyIndex] = props;
    // console.log(
    //   "setInsurerName called with props: ",
    //   key,
    //   value,
    //   control,
    //   insuredMemberIndex,
    //   policyIndex
    // );
    handlePortabilityInfoChange(
      key,
      value,
      "previousPolicyDetails",
      policyIndex,
      insuredMemberIndex
    );
  };

  global.addMoreDocument = (props) => {
    setFormJsonData((prevState) => {
      const updatedFormJsonData = { ...prevState };

      for (let section of updatedFormJsonData?.formSections) {
        if (section.sectionTitle === "Previous Policy Documents") {
          const visibleDocumentsCount = section.formControls.filter(
            (control) =>
              control.name.startsWith("previousPolicyDocument") &&
              control.visible
          ).length;
          if (visibleDocumentsCount >= 8) {
            Toast.show({
              type: "error",
              position: "bottom",
              text1: "You cannot add more than 8 documents.",
              visibilityTime: 3000,
              bottomOffset: 120,
              swipeable: false,
            });
            break;
          }
          for (let control of section.formControls) {
            if (
              control.name.startsWith("previousPolicyDocument") &&
              !control.visible
            ) {
              control.visible = true;
              break; // stop looping formControls once found and updated
            }
          }
          break; // optional: stop looping formSections if you only need the first match
        }
      }

      return updatedFormJsonData;
    });
  };

  // * To make a section visible or hide
  global.changeSectionVisibility = (sectionName, visibility) => {
    setFormJsonData((prevState) => {
      return {
        ...prevState,
        formSections: prevState?.formSections?.map((section) => {
          if (section.sectionTitle === sectionName) {
            return {
              ...section,
              visible: visibility,
            };
          }
          return section;
        }),
      };
    });
  };

  const onBrowser = async (url) => {
    await WebBrowser.openBrowserAsync(url);
  };

  const openBrowerForHyperlink = async (url) => {
    const redirectUrl = Linking.createURL("/"); // Automatically gets your app's deep link scheme

    const result = await WebBrowser.openAuthSessionAsync(
      "https://payment-gateway.com",
      redirectUrl
    );

    if (result.type === "success") {
      await WebBrowser.dismissBrowser(); // Closes in-app browser
    }
  };

  global.skipOTP = () => {
    changeControlDisability("next", false);
  };

  global.onButtonClick = async (item) => {
    if (item.name === "sendLinkButton") {
      try {
        setOverlayLoading(true);
        let payload = {
          firstName: dynamicFormData?.firstName,
          lastName: dynamicFormData?.lastName,
          agentcode: AgentCodeState(),
          emailId: dynamicFormData?.emailId,
          productName: dynamicFormData?.productName,
          pNumber: dynamicFormData?.proposalNumber,
          businessType: "NB",
          productCode: dynamicFormData?.productId,
          premiumAmount: dynamicFormData?.totalPremium.toString(),
          mobilenumber: dynamicFormData?.mobileNumber,
        };
        let response = await sharePaymentLink(payload);
        // console.log("juspay -_-_-_-_-_ >", response);
        setJuspayUrl(response?.paymentLink);
        if (response?.paymentLink) {
          // changeControlDisability(item.name, true);
          // setSelectedBtn(item.name);
          // global.changeMainFormDependentControls(item, true);
          if (item?.dependentControls) {
            global.changeMainFormDependentControls(item, true);
          }
        }
        setOverlayLoading(false);
        Toast.show({
          type: "success",
          position: "bottom",
          text1: "Link generated successfully",
          visibilityTime: 3000,
          bottomOffset: 120,
          swipeable: false,
        });
      } catch (error) {
        Toast.show({
          type: "error",
          position: "bottom",
          text1: "Share payment link failed: " + error.message,
          visibilityTime: 3000,
          bottomOffset: 120,
          swipeable: false,
        });
        console.log(error.message, " : Error running share juspay link.");
        setOverlayLoading(false);
      }
    } else if (
      !["offline", "loanPayment", "bankFundTransfer", "directdebit"].includes(
        item?.name
      ) &&
      item?.dependentControls
    ) {
      setSelectedBtn(item.name);
      formJsonData?.formSections?.forEach((section) => {
        section?.formControls?.forEach((control) => {
          if (control?.dependentControls) {
            global.changeMainFormDependentControls(control, false); // Hide all dependent controls initially
          }
        });
      });
      global.changeMainFormDependentControls(item, true);
    } else {
      formJsonData?.formSections?.forEach((section) => {
        section?.formControls?.forEach((control) => {
          if (control?.dependentControls) {
            global.changeMainFormDependentControls(control, false); // Hide all dependent controls initially
          }
        });
      });
      global.changeMainFormDependentControls(item, true);
    }
  };

  global.redirectToJustPay = async () => {
    // console.log("redirectToJustPay: ", selectedBtn);
    if (!selectedBtn) {
      Toast.show({
        type: "error",
        position: "bottom",
        text1: "Select a payment option",
        visibilityTime: 3000,
        bottomOffset: 120,
        swipeable: false,
      });
    }
    try {
      setOverlayLoading(true);
      let payload = {
        agentcode: AgentCodeState(),
        proposalNumber: dynamicFormData?.proposalNumber,
        paymentMethod:
          selectedBtn === "enach" ? "emandate_payment" : selectedBtn,
        source: "Retail",
        policyType: "NB",
        policyNumber: "",
        quoteNumber: dynamicFormData?.quoteId,
        productName: dynamicFormData?.productName,
        userType: "Agent",
        isMobile: true,
      };
      // console.log("payload: ", payload);
      let response = await jusPayApi(payload);
      // console.log("response URL::::: ", response);
      setJuspayUrl(response.paymentURL);
      onBrowser(response.paymentURL);
      setOverlayLoading(false);
    } catch (error) {
      setOverlayLoading(false);
      Toast.show({
        type: "error",
        position: "bottom",
        text1: `Error running juspay: ${error.message}`,
        visibilityTime: 3000,
        bottomOffset: 120,
        swipeable: false,
      });
      console.log("Error running juspay: ", error.message);
    }
    // console.log("Redirect to JusPay", response);
  };

  global.shareKycURL = async (item) => {
    setOverlayLoading(true);
    let payload = {
      policyNumber: "",
      proposerNumber: dynamicFormData?.proposalNumber,
      fullName: dynamicFormData?.accountHolderName,
      panNumber: dynamicFormData?.panNo,
      dob: formatDate(dynamicFormData?.memberDobProposer),
      pepCheck: "No",
      businessType: "NB",
      emailId: dynamicFormData?.emailId,
      agentCode: AgentCodeState(),
      MobileNumber: "9642697588",
      ProductName: dynamicFormData?.productName,
      ProductCode: dynamicFormData?.productId,
      IsKycMobile: true,
    };
    try {
      let response = await shareKycLink(payload);
      // console.log("shareKycLink -_-_-_-_-_ >", response);
      setJuspayUrl(response?.kycLink);
      // changeControlDisability(item.name, true);
      global.changeMainFormDependentControls(item, true);
      setOverlayLoading(false);
    } catch (error) {
      setOverlayLoading(false);
      console.error("Failed to run Api:", error);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const day = String(date.getDate()).padStart(2, "0"); // Ensures two digits for the day
    const month = String(date.getMonth() + 1).padStart(2, "0"); // Months are 0-based
    const year = date.getFullYear();
    return `${day}-${month}-${year}`;
  };

  global.skipKycURL = async (item) => {
    const skipKycRequestBody = {
      policyNumber: "",
      proposalNumber: dynamicFormData?.proposalNumber,
      businessType: "NB",
    };
    try {
      let response = await skipKycLinkApi(skipKycRequestBody);
      // console.log("skipKycLinkApi -_-_-_-_-_ >", response);
      Toast.show({
        type: "success",
        position: "bottom",
        text1: "Skip Kyc Success",
        visibilityTime: 3000,
        bottomOffset: 120,
        swipeable: false,
      });
      setVerifyKYCStatus(response?.kycStatus);
      if (response?.kycStatus === true) {
        checkKycDetail([item]);
      }
      // saveOrUpdateFormData(false);
    } catch (error) {
      console.error(error.message || "Error running FORCED KYC UPDATE Api");
    }
  };
  global.initiateKycURL = async (item) => {
    setOverlayLoading(true);
    let payload = {
      policyNumber: "",
      proposerNumber: dynamicFormData?.proposalNumber,
      fullName: dynamicFormData?.accountHolderName,
      panNumber: dynamicFormData?.panNo,
      dob: formatDate(dynamicFormData?.memberDobProposer),
      pepCheck: "No",
      businessType: "NB",
      userType: "Agent",
      IsKycMobile: true,
    };
    try {
      let response = await initiateKycURL(payload);
      if (response?.kycUrl) {
        setOverlayLoading(false);
        await WebBrowser.openBrowserAsync(response?.kycUrl);
        console.log("Navigating to KYCWebView with URL:", response?.kycUrl);
        // navigation.navigate("KYCWebView", { kycUrl: response?.kycUrl });
      }
    } catch (error) {
      setOverlayLoading(false);
      console.error("Failed to run initiateKycURL Api:", error);
    }
  };

  global.checkKycDetail = (item) => {
    console.log("checkKycDetail: ", item);
    const isVisible = !verifyKYCStatus;
    setFormJsonData((prevState) => {
      const updatedFormJsonData = { ...prevState };
      updatedFormJsonData?.formSections?.forEach((section, sectionIndex) => {
        section?.formControls?.forEach((control) => {
          if (control.name === item[0].name) {
            section.visible = isVisible;
          }
        });
        if (sectionIndex == 1) {
          updatedFormJsonData.formSections[1].visible = !isVisible;
        }
      });
      // console.log("updatedFormJsonDataaaaaa ======> : ", updatedFormJsonData);
      return updatedFormJsonData;
    });
  };

  global.redirectToCreateABHAID = () => {
    Linking.openURL(
      "https://mtpre.adityabirlahealth.com/healthinsurance/abha"
    ).catch((err) => console.error("Failed to open link:", err));
  };

  global.getPolicyDetails = async () => {
    const url = apisUrls.GET_CUSTOMER_POLICY_DETAILS_VIA_POLICY_NUM;
    const payload = {
      policyNumber: dynamicFormData?.getPolicyNumber,
    };

    try {
      setOverlayLoading(true);
      const response = await fetchWithEncryption(url, {
        method: "POST",
        body: JSON.stringify(payload),
      });

      const data = response?.data;

      Object.keys(data).forEach((key) => {
        if (key === "memberPolicyType") {
          handlePolicyTypeChange([data["memberPolicyType"]]);
        }
        if (dynamicFormData[key]) {
          setDynamicFormData((prev) => ({
            ...prev,
            [key]: data[key],
          }));
        }
      });

      if (data?.insuredMemberDetails?.length > 0) {
        let insuredMemberControl = {};

        formJsonData?.formSections?.forEach((section) => {
          section?.formControls?.forEach((control) => {
            if (control?.type == "multiSelectCheckbox") {
              insuredMemberControl = control;
            }
          });
        });

        let insuredMembers = {};
        data.insuredMemberDetails.forEach((member, index) => {
          insuredMembers[member.relation] = true;
          // ** Added below section to get upgradable zone and sumInsured
          if (member?.pincode && member?.pincode?.length == 6) {
            updateZoneAndSumInsured(index, member?.pincode);
          }
          const relationshipType =
            insuredMemberControl?.selectCheckboxOptions?.find(
              (obj) => obj?.value === member?.relation
            );

          if (relationshipType) {
            logSelection(
              member?.relation,
              insuredMemberControl,
              true,
              relationshipType
            );
          }
        });

        setDynamicFormData((prev) => ({
          ...prev,
          ...data,
          insuredMemberDetails: data.insuredMemberDetails,
          insuredMembers: {
            ...prev.insuredMembers,
            ...insuredMembers,
          },
        }));
      }

      Toast.show({
        type: "success",
        position: "bottom",
        text1: data?.message,
        visibilityTime: 4000,
        bottomOffset: 100,
        swipeable: false,
      });
    } catch (error) {
      console.log("Error calling getPolicyDetails api ", error?.message);
      Toast.show({
        type: "error",
        position: "bottom",
        text1: error?.message,
        visibilityTime: 4000,
        bottomOffset: 100,
        swipeable: false,
      });
    } finally {
      setOverlayLoading(false);
    }
  };

  global.uploadPolicyDocument = async () => {
    const url = apisUrls.GET_CUSTOMER_POLICY_DETAILS_FROM_POLICY_DOCUMENT;
    const insurerName = dynamicFormData?.getInsurerDetails?.trim();

    if (!selectedFile || !insurerName) {
      Toast.show({
        type: "error",
        position: "bottom",
        text1: "Invalid file selected or insurer not chosen.",
        visibilityTime: 3000,
        bottomOffset: 100,
        swipeable: false,
      });
      return;
    }

    const fileData = new FormData();
    fileData.append("Files", {
      uri: selectedFile.uri,
      // uri: selectedFile.uri.startsWith("file://")
      //   ? selectedFile.uri
      //   : `file://${selectedFile.uri}`,
      type: selectedFile.mimeType || "application/pdf",
      name: selectedFile.name,
    });
    fileData.append("NameOfInsuranceCompany", insurerName);
    fileData.append("AgentCode", AgentCodeState());
    fileData.append("ProductId", productId);

    try {
      setOverlayLoading(true);
      const token = await AsyncStorage.getItem("token");
      const headers = {
        Authorization: token ? `Bearer ${token}` : "",
        "Content-Type": "multipart/form-data",
      };

      const response = await fetchWithEncryption(url, {
        method: "POST",
        headers: headers,
        body: fileData,
      });

      Object.keys(response.data).forEach((key) => {
        if (key === "memberPolicyType") {
          handlePolicyTypeChange([response.data["memberPolicyType"]]);
        }

        setDynamicFormData((prev) => ({
          ...prev,
          [key]: response.data[key],
        }));
      });

      if (response?.data?.insuredMemberDetails?.length > 0) {
        let insuredMemberControl = {};

        formJsonData?.formSections?.forEach((section) => {
          section?.formControls?.forEach((control) => {
            if (control?.type == "multiSelectCheckbox") {
              insuredMemberControl = control;
            }
          });
        });
        let insuredMembers = {};
        response.data.insuredMemberDetails.forEach((member, index) => {
          insuredMembers[member.relation] = true;

          // ** Added below section to get upgradable zone and sumInsured
          if (member?.pincode && member?.pincode?.length == 6) {
            updateZoneAndSumInsured(index, member?.pincode);
          }

          const relationshipType =
            insuredMemberControl?.selectCheckboxOptions?.find(
              (obj) => obj?.value === member?.relation
            );

          if (relationshipType) {
            logSelection(
              member?.relation,
              insuredMemberControl,
              true,
              relationshipType
            );
          }

          // console.log(relationshipType, "relationshipType");
        });

        setDynamicFormData((prev) => ({
          ...prev,
          insuredMemberDetails: response.data.insuredMemberDetails,
          insuredMembers: {
            ...prev.insuredMembers,
            ...insuredMembers,
          },
        }));
        // fileData["insuredMemberDetails"] =
        //   response.data.insuredMemberDetails;
        // const insuredMembers = {};
        // response.data.insuredMemberDetails.forEach((member) => {
        //   insuredMembers[member.relation] = true;
        // });
        // fileData["insuredMembers"] = insuredMembers;
      }
      Toast.show({
        type: "success",
        position: "bottom",
        text1: response?.message,
        visibilityTime: 4000,
        bottomOffset: 100,
        swipeable: false,
      });
    } catch (error) {
      console.error("Error uploading policy document:", error);
      Toast.show({
        type: "error",
        position: "bottom",
        text1: error?.message,
        visibilityTime: 3000,
        bottomOffset: 100,
        swipeable: false,
      });
    } finally {
      setOverlayLoading(false);
    }
  };

  global.getNatureOfWorkByOccupation = async (props) => {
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
        updateAddCovers(
          controlName,
          control?.otherControlName,
          JSON.stringify({ id: "1", value: "ND0410", name: "Retired" }),
          member
        );
        break;

      case "Student":
        updateOptions([{ id: "1", value: "ND0277", name: "STUDENT" }]);
        // updateAddCovers(
        //   controlName,
        //   control?.otherControlName,
        //   JSON.stringify({ id: "1", value: "ND0277", name: "STUDENT" }),
        //   member
        // );
        break;

      case "Not Employed":
        updateOptions([{ id: "1", value: "ND0306", name: "Unemployed" }]);
        // updateAddCovers(
        //   controlName,
        //   control?.otherControlName,
        //  JSON.stringfy({ id: "1", value: "ND0306", name: "Unemployed" }),
        //   member
        // );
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
          setOverlayLoading(true);
          const res = await getNatureOfDuty();

          if (res) {
            const filteredData = res.filter((item) => item.id !== "4");
            updateOptions(filteredData);
            updateAddCovers(
              controlName,
              control?.otherControlName,
              JSON.stringify(filteredData[0]),
              member
            );
          }
          setOverlayLoading(false);
        } catch (error) {
          setOverlayLoading(false);
          console.error("Failed to fetch nature of work options:", error);
        }
        break;

      default:
        console.warn("Unhandled occupation type:", parsedValue);
        break;
    }
  };

  global.updateDesignationBasedOnAnnualincome = async (props) => {
    console.log(props, "hey updateDesignationBasedOnAnnualincome");

    let control = null;
    let parentControl = null;
    let selectedControl = null;
    if (
      props?.length == 1 &&
      formSequence[formIndex]?.formName === "Insurance Details"
    ) {
      control = props[0];
    }

    if (props?.length > 2) {
      selectedControl = props[1];
      parentControl = props[0];
      control = props[2];
    }

    if (!control || !selectedControl) return;

    let selectedRelation = null;

    if (control.name === "productMemberOccupation") {
      selectedRelation =
        parentControl?.dynamicControls?.[selectedControl]?.[1]?.value || "";
    } else {
      selectedRelation = selectedControl.name;
    }

    const updatedMember = dynamicFormData?.insuredMemberDetails?.find(
      (member) => member.relation === selectedRelation
    );

    if (!updatedMember) return;

    let options = [];
    if (
      updatedMember.annualIncome !== "" &&
      Number(updatedMember.annualIncome) >= 8334
    ) {
      options = [
        { id: "1", value: "O464", name: "Retired" },
        { id: "3", value: "O553", name: "Salaried" },
        { id: "6", value: "O556", name: "Self Employed" },
      ];
    } else {
      options = [
        { id: "1", value: "O464", name: "Retired" },
        { id: "2", value: "O490", name: "Student" },
        { id: "6", value: "O554", name: "Not Employed" },
        { id: "3", value: "O555", name: "HouseWife/Husband" },
      ];
    }

    if (options?.length > 0) {
      setTimeout(() => {
        // * Adding it inside setTimeout so that it runs after the form gets updated if there are any postControlCreationMethods being called
        setDesignationOptionsByRelation((prev) => ({
          ...prev,
          [selectedRelation]: options,
        }));
        setOptions(
          options,
          parentControl?.name,
          selectedRelation,
          control?.name
        );
      }, 0);
    }

    let occupationData = null;
    if (updatedMember?.productMemberOccupation) {
      try {
        const parsedOccupation = JSON.parse(
          updatedMember.productMemberOccupation
        );
        occupationData = parsedOccupation?.name || null;
      } catch (err) {
        console.warn(
          "Invalid JSON for occupation:",
          updatedMember.productMemberOccupation
        );
      }
    }

    // global.getNatureOfWorkByOccupation?.(false, occupationData, parentControl);
  };

  global.autoSelectControlValueForAllMembers = (props) => {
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
      setDynamicFormData((prevState) => {
        let updatedFormData = { ...prevState };

        if (
          updatedFormData?.[coverName]?.addOnDetails &&
          typeof updatedFormData[coverName].addOnDetails === "object"
        ) {
          let addOnDetails = { ...updatedFormData[coverName].addOnDetails };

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

          updatedFormData[coverName].addOnDetails = addOnDetails;
        }

        return updatedFormData;
      });
    } else if (coverName === "hospitalCashBenefits") {
      setDynamicFormData((prevState) => {
        let updatedFormData = { ...prevState };

        if (
          updatedFormData?.[coverName]?.addOnDetails &&
          typeof updatedFormData[coverName].addOnDetails === "object"
        ) {
          let addOnDetails = { ...updatedFormData[coverName].addOnDetails };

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

          updatedFormData[coverName].addOnDetails = addOnDetails;
        }

        return updatedFormData;
      });
    }
  };

  global.alterSumInsuredOptions = (props) => {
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

    setFormJsonData((prevFormJson) => {
      const updatedJson = { ...prevFormJson };

      updatedJson?.formSections?.forEach((section) => {
        section?.formControls?.forEach((parentControl) => {
          if (parentControl?.name === controlName) {
            parentControl?.subControls?.forEach((subControl) => {
              subControl?.innerSubControls?.forEach((innerSubControl) => {
                if (innerSubControl?.name === member) {
                  innerSubControl?.coreControls?.forEach((coreControl) => {
                    if (coreControl?.name === control?.name) {
                      let memberOccupation = "";
                      try {
                        memberOccupation =
                          JSON.parse(value)?.name?.toLowerCase();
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
                                  occupationRisk =
                                    JSON.stringify(matchingOption);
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
                              dynamicFormData?.insuredMemberDetails
                            )
                              ? dynamicFormData.insuredMemberDetails.find(
                                  (insured) => insured?.relation === member
                                )
                              : null;

                            const memberAge = parseInt(
                              matchingMember?.memberAge
                            );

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
      });

      return updatedJson;
    });

    setDynamicFormData((prev) => {
      const updated = { ...prev };
      const addOnDetails = updated?.[controlName]?.addOnDetails;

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

  useEffect(() => {
    if (formJsonData.formTitle == prevFormData.formTitle) {
      setInitializeFormFlag(true);
    }
  }, [prevFormData]);

  useEffect(() => {
    if (dynamicFormData?.memberDobProposer) {
      const age = calculateAge(dynamicFormData?.memberDobProposer);
      handleFormDataChangeFunction("memberAgeProposer", age.toString());
    }
  }, [dynamicFormData?.memberDobProposer]);

  useEffect(() => {
    if (
      formJsonData?.formTitle?.toLowerCase() === "confirmation" ||
      callFeedback
    ) {
      // Only set a new timer if one isn't already running
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
      timerRef.current = setTimeout(() => {
        setIsFeedbackModalVisible(true);
      }, 1000);
    } else {
      // Clear the timer when the condition is no longer met
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    }

    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, [formIndex, callFeedback, formJsonData?.formTitle]);

  const getKycStatus = async (payload) => {
    try {
      let response;
      response = await getKycStatusApi(payload);
      console.log("getkycstatuss -_-_-_-_-_ >", response);
      if (response?.kycStatus) {
        setVerifyKYCStatus(response?.kycStatus);
      }
    } catch (error) {
      console.error("Failed to run getKycStatusApi Api:", error);
    }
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
        "customizeSelect",
      ].includes(control.type) &&
      control.methodName
    ) {
      if (control?.type === "boldtext") {
        setTimeout(() => {
          resolveMethod(control.methodName, control);
        }, 0);
      } else resolveMethod(control.methodName, control);
    }

    if (
      control?.label === "Cover" &&
      control?.type === "summary" &&
      dynamicFormData?.memberPolicyType === "Multi Individual"
    ) {
      control.visible = false;
    } else if (
      control?.label === "Cover" &&
      control?.type === "summary" &&
      dynamicFormData?.memberPolicyType === "Family Floater"
    ) {
      control.visible = true;
    }

    if (
      control?.name === "agentId" &&
      AgentPortabilityAndCategoryDetails()?.isSourcingEmployee &&
      Number(partnerId) == 53
    ) {
      control.visible = false;
    }

    if (control?.name == "planName") {
      if (AgentPortabilityAndCategoryDetails()?.channel == "AGENCY") {
        control.options = [
          { id: "1", value: "Plan A", name: "Plan A", selected: true },
          { id: "2", value: "Plan B", name: "Plan B", selected: false },
        ];
      } else {
        control.options = [
          { id: "2", value: "Plan B", name: "Plan B", selected: true },
        ];
      }
    }

    if (
      dynamicFormData?.productName === "Activ Secure" &&
      grandParentControl?.subControls
    ) {
      setTimeout(() => {
        if (
          control?.postControlCreationMethod == "getSumInsured" ||
          control?.postControlCreationMethod == "setSIValues"
        ) {
          // console.log("Activ Secure - setSIValues");
          resolveMethod(
            control.postControlCreationMethod,
            control,
            parentControl,
            grandParentControl
          );
        } else if (control?.name == "memberCheckbox") {
          resolveMethod(
            control.postControlCreationMethod,
            control,
            parentControl,
            grandParentControl
          );
        }
      }, 0);
    } else if (control.postControlCreationMethod) {
      setTimeout(() => {
        resolveMethod(
          control.postControlCreationMethod,
          control,
          parentControl,
          grandParentControl
        );
      }, 0);
    }
    // * Below if block is to hide the accidentPlus cover in active secure if not allowed in api
    if (
      control?.name === "accidentPlus" &&
      !AgentPortabilityAndCategoryDetails()?.isAccidentPlusEnabled
    ) {
      control.visible = false;
    }
    // * Added customizeSelect for FLS login UI.
    if (
      (control.type === "select" || control?.type === "customizeSelect") &&
      control.options
    ) {
      // Call the method to get all options if defined and options array is empty
      if (control.getAllOption && control.options.length === 0) {
        if (parentControl) {
          resolveMethod(control.getAllOption, control, parentControl);
        } else resolveMethod(control.getAllOption, control);
      }
      if (
        control?.name === "memberGender" &&
        !Object.keys(control).includes("visible")
      ) {
        control.visible = true;
      }
      if (
        control?.name === "typeOfBusiness" &&
        AgentPortabilityAndCategoryDetails()?.isPortabilityRestricted
      ) {
        control.disabled = true;
      }
      // If the control's value is empty, set it based on the selected options
      if (control.value === "") {
        // Set control value if any option is selected
        if (control.options.length > 0) {
          const selectedOption = control.options.find(
            (option) => option.selected
          );
          const dynamicValue = dynamicFormData?.[control?.name];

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
            resolveMethod(
              control.methodName,
              control,
              parentControl,
              grandParentControl
            );
          } else {
            if (
              control.methodName === "handlePolicyTypeChange" &&
              sourcePage === "GetQuotes" &&
              parsedQuoteData?.memberPolicyType
            ) {
              // Update the control's value
              control.value = parsedQuoteData.memberPolicyType;

              // Update the options[].selected flags accordingly
              control.options = control.options.map((option) => ({
                ...option,
                selected: option.value === parsedQuoteData.memberPolicyType,
              }));
              resolveMethod(control.methodName, control);
            } else {
              resolveMethod(control.methodName, control);
            }
          }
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

  useEffect(() => {
    if (initializeFormFlag) {
      formJsonData?.formSections?.forEach((section) => {
        // * HIDE the Section if no member has chosen chronic condition
        if (section?.sectionTitle?.includes("Chronic")) {
          const memberChronicCondition =
            dynamicFormData?.insuredMemberDetails?.find(
              (member) =>
                member?.chronicDiseases &&
                Object.entries(member?.chronicDiseases)
                  ?.filter(([key]) => key !== "HighBMI")
                  ?.some(([, value]) => value === true)
            );
          if (
            !memberChronicCondition &&
            dynamicFormData?.memberPolicyType == "Family Floater"
          ) {
            global.changeSectionVisibility(section?.sectionTitle, false);
          } else if (
            !memberChronicCondition &&
            dynamicFormData?.memberPolicyType == "Multi Individual"
          ) {
            // Hide if no one has chronic diseases
            global.changeSectionVisibility(section?.sectionTitle, false);
          }
        }

        if (formJsonData.formTitle == "Payment") {
          if (
            section.sectionTitle == "Share Payment Link" ||
            section.sectionTitle == "Payment Mode"
          ) {
            section.formControls.forEach((control) => {
              if (["online", "offline", "enach"].includes(control.name)) {
                if (
                  partnerId == "18" &&
                  AgentPortabilityAndCategoryDetails()?.isAgencyPartner
                ) {
                  if (dynamicFormData.totalPremium < 10000)
                    control.visible = false;
                  else {
                    control.visible = true;
                  }
                }
              }
              if (
                control.name == "basba" &&
                dynamicFormData.nstpFlagValue == "NSTP" &&
                dynamicFormData?.totalPremium < 200000
              ) {
                control.visible = true;
              } else if (control.name == "basba") {
                control.visible = false;
              }
            });
          }
        }

        section?.formControls?.forEach((control) => {
          initializeForm(control);
          if (control?.dependentControls) {
          }
          if (control?.dynamicControls) {
            control?.dynamicControls[0]?.forEach((control) => {
              initializeForm(control);
            });
            // if (section.sectionTitle === "Leads") members = [];
            if (formJsonData?.formTitle !== "Leads")
              appendForm(dynamicFormData?.insuredMemberDetails);
            setTimeout(() => {
              control?.dynamicControls[0]?.forEach((ctrl) => {
                if (ctrl?.innerArrayControl) {
                  ctrl?.innerArrayControl?.forEach((innerCtrls, idx) => {
                    if (idx > 0) {
                      innerCtrls?.forEach((innerCtrl) => {
                        initializeForm(innerCtrl, ctrl);
                      });
                    }
                  });
                }
              });
            }, 0);
          }
          if (control?.subControls) {
            appendForm(dynamicFormData?.insuredMemberDetails);

            setTimeout(() => {
              control?.subControls?.forEach((sub) => {
                sub?.innerSubControls?.forEach((innerSub) => {
                  innerSub?.coreControls?.forEach((core) => {
                    if (innerSub?.name !== "demoType") {
                      initializeForm(core, innerSub, control);
                    }
                  });
                });
              });
            }, 0);

            if (
              (control?.name == "chronicCare" ||
                control?.name == "chronicManagement") &&
              control?.visible &&
              dynamicFormData["isChronicCare"] !== "Y"
            ) {
              global.changeControlVisibility(control?.name, false);
            }
          }
        });
      });
      if (formJsonData?.formTitle == "Insurance Details") {
        // setHospiCashData({
        //   familyGroup: dynamicFormData?.familyGroup,
        //   selectedFamilyMembers: dynamicFormData?.selectedFamilyMembers,
        //   hospiCashSelected: dynamicFormData?.hospiCashSelected,
        //   hospiCashTab: dynamicFormData?.hospiCashTab,
        // });
      }
      if (formIndex === 8) {
        modifyThankYouJson();
      }
      if (formIndex === 7) {
        let payload = {
          proposalNum: dynamicFormData?.proposalNumber ?? "",
          // proposalNum: "UPP311224132233684",
        };
        getKycStatus(payload);
      }
      setPageLoading(false);
      setInitializeFormFlag(false); // * Added it to solve the issue of total premium loading while coming back to first screen from the second screen
    }
    // if(methodName){
    //   console.log(methodName);
    //   resolveMethod(methodName, item);
    // }
    // if(type == "tabview" && dynamicControls){
    //   extendTabsForm()
    // }
  }, [formIndex, initializeFormFlag, verifyKYCStatus]);

  global.findFormControlByName = (controlName) => {
    if (!formJsonData || !Array.isArray(formJsonData?.formSections)) {
      console.warn("Invalid or missing formJsonData.formSections");
      return null;
    }

    for (const section of formJsonData?.formSections) {
      if (!Array.isArray(section?.formControls)) continue;

      for (const control of section?.formControls) {
        if (control?.name === controlName) {
          return _.cloneDeep(control);
        }
      }
    }

    return null;
  };

  global.getFlsCodeViaAgentCode = async (props) => {
    const control = props[0];
    const flsAgentCode =
      AgentPortabilityAndCategoryDetails()?.isSourcingEmployee;
    if (control.name === "agentId" && flsAgentCode) {
      return;
    }

    const reqData = {
      agentCode: AgentCodeState(),
    };

    try {
      setOverlayLoading(true);
      const res = await fetchWithEncryption(
        apisUrls.GET_PARENTCODE_VIA_AGENTID,
        {
          method: "POST",
          body: JSON.stringify(reqData),
        }
      );

      if (res?.data && Object.keys(res?.data)?.length === 0) {
        setOverlayLoading(false);
        Toast.show({
          type: "error",
          text1: "No agentCode Found",
          visibilityTime: 2000,
          swipeable: false,
          bottomOffset: 100,
          position: "bottom",
        });
        return;
      }

      const options = res.data || [];

      setOptions(options, control?.name);
      setOverlayLoading(false);
    } catch (error) {
      setOverlayLoading(false);
      console.log(error);
    }
  };

  global.disableForAllOtherMembers = (arg) => {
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
      dynamicFormData?.memberPolicyType === "Family Floater"
    ) {
      setDisabledCovers((prev) => {
        if (prev?.includes(coverControl.name)) {
          // console.log("CoverControl already disabled:", coverControl.name);
          return prev;
        }

        // console.log("Adding new disabled cover:", coverControl.name);
        return [...prev, coverControl.name];
      });
    } else if (
      coverControl?.name &&
      dynamicFormData?.productName === "Activ Secure" &&
      dynamicFormData?.memberPolicyType === "Multi Individual"
    ) {
      setDisabledCovers((prev) => {
        if (prev?.includes(coverControl.name) && !addOnControl) {
          console.log("CoverControl already disabled:", coverControl.name);
          return prev;
        }

        console.log("Adding new disabled cover:", coverControl.name);
        if (addOnControl) {
          return [...prev, addOnControl?.name]; // *To disable memberCheckbox for Activ Secure Product
        }
        return [...prev, coverControl.name];
      });
    } else if (
      coverControl?.name &&
      dynamicFormData?.memberPolicyType === "Multi Individual"
    ) {
      setDisabledCovers((prev) => {
        if (!prev?.includes(coverControl.name)) {
          return prev;
        }

        console.log("Removing disabled cover:", coverControl.name);
        return prev.filter((name) => name !== coverControl.name);
      });
    }

    // if (coverControl && dynamicFormData.memberPolicyType == "Family Floater") {
    //   setFormJsonData((prevState) => {
    //     let updatedState = _.cloneDeep(prevState); // Deep clone to avoid mutations

    //     updatedState = {
    //       ...updatedState,
    //       formSections: updatedState.formSections.map((section) => ({
    //         ...section,
    //         formControls: section.formControls.map((control) => {
    //           if (control.name === coverControl?.name && control?.subControls) {
    //             return {
    //               ...control,
    //               subControls: control.subControls.map((subControl) => {
    //                 if (subControl.name === "addOnDetails") {
    //                   return {
    //                     ...subControl,
    //                     innerSubControls: subControl.innerSubControls.map(
    //                       (innerSubControl, idx) => {
    //                         if (idx > 1 && innerSubControl.coreControls) {
    //                           let updatedCoreControls =
    //                             innerSubControl.coreControls.map(
    //                               (coreControl) => {
    //                                 if (
    //                                   [
    //                                     "memberCheckbox",
    //                                     "addOnSumInsured",
    //                                     "roomType",
    //                                   ].includes(coreControl.name)
    //                                 ) {
    //                                   let newCoreControl = {
    //                                     ...coreControl,
    //                                     disabled: true,
    //                                   };
    //                                   console.log(
    //                                     `Updating ${coreControl.name} ${control.name}`,
    //                                     ": \n :",
    //                                     innerSubControl?.name,
    //                                     newCoreControl
    //                                   );
    //                                   return { ...newCoreControl };
    //                                 }
    //                                 return { coreControl };
    //                               }
    //                             );
    //                           console.log(
    //                             "updated core controls: ",
    //                             updatedCoreControls
    //                           );
    //                           return {
    //                             ...innerSubControl,
    //                             coreControls: [...updatedCoreControls],
    //                           };
    //                         }
    //                         return { ...innerSubControl };
    //                       }
    //                     ),
    //                   };
    //                 }
    //                 return { ...subControl };
    //               }),
    //             };
    //           }
    //           return { ...control };
    //         }),
    //       })),
    //     };
    //     console.log("updated State: ", updatedState);
    //     return updatedState;
    //   });
    // }
  };

  global.selectForAllMembers = (arg) => {
    let [value, coreControl, coverName] = arg;
    // console.log("inside selectForAllMembers", value, coreControl, coverName);

    if (coverName && dynamicFormData?.memberPolicyType === "Family Floater") {
      setDynamicFormData((prevState) => {
        let updatedFormData = { ...prevState };

        if (
          updatedFormData?.[coverName]?.addOnDetails &&
          typeof updatedFormData[coverName].addOnDetails === "object"
        ) {
          let addOnDetails = { ...updatedFormData[coverName].addOnDetails };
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
                              if (
                                key === "memberCheckbox" &&
                                referenceMemberData[index][key] == false &&
                                member
                              ) {
                                setErrors((prev) => ({
                                  ...prev,
                                  [member]: {},
                                }));
                              }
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

          updatedFormData[coverName].addOnDetails = addOnDetails;
        }

        return updatedFormData;
      });
    } else if (
      dynamicFormData?.productName === "Activ Secure" &&
      dynamicFormData?.memberPolicyType === "Multi Individual"
    ) {
      setDynamicFormData((prevState) => {
        let updatedFormData = { ...prevState };

        if (
          updatedFormData?.[coverName]?.addOnDetails &&
          typeof updatedFormData[coverName].addOnDetails === "object"
        ) {
          let addOnDetails = { ...updatedFormData[coverName].addOnDetails };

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

          updatedFormData[coverName].addOnDetails = addOnDetails;
        }

        return updatedFormData;
      });
    }
  };

  global.setForAllOtherMember = (arg) => {
    let [value, coreControl, coverName, member] = arg;
    // console.log(
    //   "inside setForAllOtherMember",
    //   value,
    //   coreControl,
    //   coverName,
    //   member
    // );

    if (coverName && dynamicFormData?.memberPolicyType === "Family Floater") {
      setDynamicFormData((prevState) => {
        let updatedFormData = { ...prevState };

        if (
          updatedFormData?.[coverName]?.addOnDetails &&
          typeof updatedFormData[coverName].addOnDetails === "object"
        ) {
          let addOnDetails = { ...updatedFormData[coverName].addOnDetails };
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
                    if (m) {
                      setErrors((prev) => ({
                        ...prev,
                        [m]: {
                          ...prev?.[member],
                          ["addOnSumInsured"]: null,
                        },
                      }));
                    }
                    updatedEntry["addOnSumInsured"] = value;
                  }
                  if (
                    Object.prototype.hasOwnProperty.call(
                      updatedEntry,
                      "roomType"
                    )
                  ) {
                    if (m) {
                      setErrors((prev) => ({
                        ...prev,
                        [m]: {
                          ...prev?.[member],
                          ["roomType"]: null,
                        },
                      }));
                    }
                    updatedEntry["roomType"] = value;
                  }

                  return updatedEntry;
                });
              }
            });
          }

          updatedFormData[coverName].addOnDetails = addOnDetails;
        }

        return updatedFormData;
      });
    }
  };

  // useEffect(() => {
  //   console.log("dynamicFormData: ", dynamicFormData);
  // }, [dynamicFormData]);

  const modifyThankYouJson = async () => {
    // console.log("last page: ", dynamicFormData?.proposalNumber);
    if (
      dynamicFormData?.paymentMode === "offline" ||
      dynamicFormData?.paymentMode === "directdebit"
    ) {
      let status = [];
      let underwriterFields = [
        "quoteValidToDate",
        "quoteValidFromDate",
        "downloadWithParagraph",
      ];
      let isUnderwriter =
        dynamicFormData?.policyStatus === "UW" ||
        dynamicFormData?.policyStatus?.toLowerCase() === "underwriter";

      if (isUnderwriter) {
        status = [true, false, false];
      } else if (
        dynamicFormData?.policyStatus === "IF" ||
        dynamicFormData?.policyStatus?.toLowerCase() === "inforced"
      ) {
        status = [true, false, false];
      } else {
        status = [false, false, true];
      }

      setFormJsonData((prevForm) => {
        prevForm?.formSections?.forEach((formSection, i) => {
          formSection?.formControls?.forEach((formControl) => {
            if (
              formControl.idProperty === true ||
              formControl.idProperty === false
            ) {
              if (formControl.name === "labelA") {
                if (isUnderwriter) {
                  formControl.label =
                    "Congratulations! Proposal Created Successfully";
                }
                formControl.visible = status[0];
              } else if (formControl.name === "labelB") {
                formControl.visible = status[1];
              } else if (formControl.name === "labelC") {
                formControl.visible = status[2];
              }
            } else if (underwriterFields.includes(formControl.name)) {
              formControl.visible = !isUnderwriter;
            }
          });

          if (i > 0) {
            if (formSection.sectionTitle === "Details of Super Top UP Policy") {
              const isActivHealthPlatinum =
                dynamicFormData?.productName?.includes("Activ Health Platinum");
              const isTopUpEnabled = dynamicFormData?.benefitTopUpPlan === true;

              formSection.visible = isActivHealthPlatinum && isTopUpEnabled;
            } else if (formSection?.sectionTitle === "BASBA OTM Details") {
              formSection.visible = false;
            } else {
              formSection.visible = status[0];
            }
          }
        });
        return { ...prevForm };
      });
    } else {
      const reqData = {
        proposalNumber: dynamicFormData?.proposalNumber,
      };
      try {
        const res = await getPaymentDetailsByProposalNo(reqData);
        // console.log("res of getPaymentDetailsByProposalNo: ", res);
        if (
          (res?.data?.paymentStatus === "SUCCESS" ||
            res?.data?.paymentStatus === "INITIATED") &&
          res?.data?.isFullQuoteSuccess
        ) {
          const proposerFullName = dynamicFormData?.middleName?.trim()
            ? `${dynamicFormData?.firstName} ${dynamicFormData?.middleName} ${dynamicFormData?.lastName}`
            : `${dynamicFormData?.firstName} ${dynamicFormData?.lastName}`;
          const policyData = {
            proposerFullName: proposerFullName || null,
            policyNumber: res?.data?.fullQuoteResponse?.policyNumber || null,
            policyStatus: res?.data?.fullQuoteResponse?.policyStatus || null,
            quoteValidFromDate:
              res?.data?.fullQuoteResponse?.policyStartDate || null,
            quoteValidToDate:
              res?.data?.fullQuoteResponse?.policyEndDate || null,
            ReceiptNumber: res?.data?.fullQuoteResponse?.receiptNumber || null,
            issuedCustomerId: res?.data?.fullQuoteResponse?.customerId || null,
            applicationNumber:
              res?.data?.fullQuoteResponse?.applicationNumber || null,
          };
          // setDynamicFormData((prev) => ({
          //   ...prev,
          //   ...policyData,
          // }));
          let basbaDataMap = {};
          if (res?.data?.basbaData) {
            basbaDataMap = {
              otmCustomerConsent:
                res.data.basbaData?.otmCustomerConsent || null,
              otmDebitAmount: res.data.basbaData?.otmDebitAmount || null,
              otmDebitFailureReason:
                res.data.basbaData?.otmDebitFailureReason || null,
              otmDebitStatus: res.data.basbaData?.otmDebitStatus || null,
              otmEndDate: res.data.basbaData?.otmEndDate || null,
              otmMandateID: res.data.basbaData?.otmMandateID || null,
              otmRegisteredAmount:
                res.data.basbaData?.otmRegisteredAmount || null,
              otmRegistrationFailureReason:
                res.data.basbaData?.otmRegistrationFailureReason || null,
              otmRegistrationSource:
                res.data.basbaData?.otmRegistrationSource || null,
              otmRegistrationStatus:
                res.data.basbaData?.otmRegistrationStatus || null,
              otmReleaseFailureReason:
                res.data.basbaData?.otmReleaseFailureReason || null,
              otmReleasedAmount: res.data.basbaData?.otmReleasedAmount || null,
              otmReleasedStatus: res.data.basbaData?.otmReleasedStatus || null,
              otmSetupMode: res.data.basbaData?.otmSetupMode || null,
              otmSetupSource: res.data.basbaData?.otmSetupSource || null,
              otmStartDate: res.data.basbaData?.otmStartDate || null,
              otmupiid: res.data.basbaData?.otmupiid || null,
              otmDebitDate: res.data.basbaData?.otmDebitDate || null,
              otmDebitFailureDate:
                res.data.basbaData?.otmDebitFailureDate || null,
              otmReleasedDate: res.data.basbaData?.otmReleasedDate || null,
              otmCancelledDate: res.data.basbaData?.otmCancelledDate || null,
            };
          }

          setTimeout(() => {
            if (res?.data?.basbaData) {
              setDynamicFormData((prev) => {
                const updatedData = {
                  ...prev,
                  ...policyData,
                  ...basbaDataMap,
                };
                return updatedData;
              });
            } else {
              setDynamicFormData((prev) => {
                const updatedData = {
                  ...prev,
                  ...policyData,
                };
                return updatedData;
              });
            }
          }, 300);
        }
        // console.log("res of getPaymentDetailsByProposalNo: ", res);
        if (res.data.errorMessage) {
          Toast.show({
            type: "error",
            position: "bottom",
            text1: res?.data?.errorMessage,
            visibilityTime: 3000,
            bottomOffset: 120,
            swipeable: false,
          });
        }
        const data = res.data;
        // console.log("data of get payment details: ", data);
        const status =
          (data?.paymentStatus?.toUpperCase() === "SUCCESS" ||
            data?.paymentStatus?.toUpperCase() === "INITIATED") &&
          data?.isFullQuoteSuccess
            ? data.paymentMethod == "basba"
              ? [false, false, false, true]
              : [true, false, false, false]
            : (data?.paymentStatus?.toUpperCase() === "SUCCESS" ||
                data?.paymentStatus?.toUpperCase() === "INITIATED") &&
              !data?.isFullQuoteSuccess
            ? [false, false, true, false]
            : data?.paymentStatus?.toUpperCase() === "PENDING"
            ? [false, true, false, false]
            : [false, false, false, false]; // Default case
        // setFormJsonData((prevForm) => {
        //   prevForm?.formSections?.forEach((formSection, i) => {
        //     formSection?.formControls?.forEach((formControl) => {
        //       if (
        //         formControl.idProperty === true ||
        //         formControl.idProperty === false
        //       ) {
        //         if (formControl.name === "labelA") {
        //           if (
        //             data?.fullQuoteResponse?.policyStatus?.toLowerCase() ===
        //             "underwriter"
        //           ) {
        //             formControl.label =
        //               "Congratulations! Proposal Created Successfully";
        //           }
        //           formControl.visible = status[0];
        //         } else if (formControl.name === "labelB") {
        //           formControl.visible = status[1];
        //         } else if (formControl.name === "labelC") {
        //           formControl.visible = status[2];
        //           if (res.data.errorMessage) {
        //             formControl.label = res.data.errorMessage;
        //           }
        //         }
        //       }
        //     });
        //     console.log(status, "status of thank you");
        //     if (i > 0) {
        //       if (
        //         formSection.sectionTitle === "Details of Super Top UP Policy"
        //       ) {
        //         const isActivHealthPlatinum =
        //           dynamicFormData?.productName?.includes(
        //             "Activ Health Platinum"
        //           );
        //         const isTopUpEnabled =
        //           dynamicFormData?.benefitTopUpPlan === true;

        //         formSection.visible = isActivHealthPlatinum && isTopUpEnabled;
        //       } else if (formSection.sectionTitle == "BASBA OTM Details") {
        //         formSection.visible = status[3];
        //       } else if (
        //         formSection.sectionTitle != "Loading Amount" &&
        //         formSection.sectionTitle != "PPMC Details" &&
        //         formSection.sectionTitle != "Additional Info Details"
        //       ) {
        //         console.log(
        //           formSection.sectionTitle,
        //           "sectionTitle",
        //           status[3],
        //           data.paymentMethod == "basba" ? status[3] : status[0]
        //         );
        //         formSection.visible =
        //           data.paymentMethod == "basba" ? status[3] : status[0];
        //       }
        //     }
        //     console.log(formSection, "formSection");
        //   });
        //   prevForm?.formSections?.forEach((formSection, i) => {
        //     if (
        //       i > 0 &&
        //       prevForm?.formSections?.[i - 1]?.formControls?.some(
        //         (fc) => fc.name === "labelB" || fc.name === "labelC"
        //       )
        //     ) {
        //       formSection.visible = status[0];
        //     }
        //   });
        //   return prevForm;
        // });

        setFormJsonData((prevForm) => {
          if (!prevForm?.formSections) return prevForm; // nothing to do [web:13]

          const updatedFormSections = prevForm.formSections.map(
            (formSection, i) => {
              // 1) Update controls immutably for the first pass
              const updatedControls =
                formSection?.formControls?.map((formControl) => {
                  if (
                    formControl?.idProperty === true ||
                    formControl?.idProperty === false
                  ) {
                    if (formControl?.name === "labelA") {
                      const labelAUpdated = {
                        ...formControl,
                        visible: status[0],
                      };
                      if (
                        data?.fullQuoteResponse?.policyStatus?.toLowerCase() ===
                        "underwriter"
                      ) {
                        labelAUpdated.label =
                          "Congratulations! Proposal Created Successfully";
                      }
                      return labelAUpdated;
                    } else if (formControl?.name === "labelB") {
                      return {
                        ...formControl,
                        visible: status[1],
                      };
                    } else if (formControl?.name === "labelC") {
                      return {
                        ...formControl,
                        visible: status[2],
                        ...(res?.data?.errorMessage
                          ? { label: res.data.errorMessage }
                          : {}),
                      };
                    }
                  }
                  return formControl;
                }) ?? formSection?.formControls;

              // 2) Section-level visibility rules (first pass)
              let sectionVisible = formSection?.visible;
              if (i > 0) {
                if (
                  formSection?.sectionTitle === "Details of Super Top UP Policy"
                ) {
                  const isActivHealthPlatinum =
                    dynamicFormData?.productName?.includes(
                      "Activ Health Platinum"
                    );
                  const isTopUpEnabled =
                    dynamicFormData?.benefitTopUpPlan === true;
                  sectionVisible = Boolean(
                    isActivHealthPlatinum && isTopUpEnabled
                  );
                } else if (formSection?.sectionTitle === "BASBA OTM Details") {
                  sectionVisible = status[3];
                } else if (
                  formSection?.sectionTitle !== "Loading Amount" &&
                  formSection?.sectionTitle !== "PPMC Details" &&
                  formSection?.sectionTitle !== "Additional Info Details"
                ) {
                  sectionVisible =
                    data?.paymentMethod === "basba" ? status[3] : status[0];
                }
              }

              const updatedFormSectionFirstPass = {
                ...formSection,
                formControls: updatedControls,
                visible: sectionVisible,
              };

              return updatedFormSectionFirstPass;
            }
          );

          // 3) Second pass rule: if previous section contains labelB or labelC control, force visible = status[0]
          const finalizedFormSections = updatedFormSections.map(
            (section, i, arr) => {
              const prevHasBorC =
                i > 0 &&
                arr[i - 1]?.formControls?.some(
                  (fc) => fc?.name === "labelB" || fc?.name === "labelC"
                );

              if (prevHasBorC) {
                // Option A: Keep first-pass truthy
                const visible = section.visible || status[0];

                // Option B: Only override when not basba (align with your first-pass rule)
                // const visible = data?.paymentMethod === "basba" ? section.visible : status[0];

                const forced = { ...section, visible };
                // console.log(
                //   forced,
                //   "updatedFormSection (second pass adjusted)"
                // ); // debug
                return forced;
              }
              // console.log(section, "updatedFormSection (second pass no-op)"); // debug
              return section;
            }
          );

          const updatedForm = {
            ...prevForm,
            formSections: finalizedFormSections,
          };

          // console.log(updatedForm, "updatedForm");
          return updatedForm;
        });
      } catch (error) {
        Toast.show({
          type: "error",
          position: "bottom",
          text1: error?.message,
          visibilityTime: 3000,
          bottomOffset: 120,
          swipeable: false,
        });
      }
    }
  };
  useEffect(() => {
    console.log("verifyKYCStatus: ", verifyKYCStatus);
  }, [verifyKYCStatus]);

  // useEffect(() => {
  //   console.log("use effect of policytype");
  //   getProposerRelationship();
  // }, [dynamicFormData?.memberPolicyType]);

  // useEffect(() => {
  //   console.log("use effect of policytype");
  //   getProposerRelationship();
  // }, [formData?.memberPolicyType])

  const setOptions = (options, name, member, coverName) => {
    if (options === undefined || options === null) return;
    // *For Deductible cover
    let deductibleData = null;
    if (dynamicFormData?.deductible) {
      deductibleData = _.cloneDeep(dynamicFormData?.deductible);
    }
    setFormJsonData((prevState) => {
      return {
        ...prevState,
        formSections: prevState?.formSections?.map((section) => {
          return {
            ...section,
            formControls: section?.formControls?.map((control) => {
              if (control?.dynamicControls) {
                return {
                  ...control,
                  dynamicControls: control?.dynamicControls?.map(
                    (dynamicControl) => {
                      dynamicControl = dynamicControl.map((control) => {
                        if (control.name === name) {
                          return {
                            ...control,
                            options: options,
                          };
                        }
                        return control;
                      });
                      return dynamicControl;
                    }
                  ),
                };
              } else if (control?.subControls && control?.name !== coverName) {
                return {
                  ...control,
                  subControls: control?.subControls?.map((subControl) => {
                    // *BELOW IF BLOCK IS WRITTEN TO AUTO SELECT DEDUCTIBLE COVER FOR (STUP) A AND B
                    if (
                      subControl.name == "addOnCover" &&
                      control.name == "deductible"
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
                                  item.addOnSumInsured =
                                    options?.[0]?.value ?? "";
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
                        innerSubControls: subControl?.innerSubControls?.map(
                          (innerSub, idx) => {
                            if (
                              innerSub?.coreControls &&
                              innerSub.name === member
                            ) {
                              return {
                                ...innerSub,
                                coreControls: innerSub?.coreControls?.map(
                                  (core) => {
                                    if (core.name === name) {
                                      // *BELOW IF BLOCK IS WRITTEN TO ADD ONCHANGEMETHOD FOR EVERY MEMBER IF POLICY TYPE IS FAMILY FLOATER
                                      if (
                                        core?.name === "addOnSumInsured" &&
                                        dynamicFormData?.memberPolicyType ===
                                          "Family Floater" &&
                                        formJsonData?.formTitle ===
                                          "Total Premium"
                                      ) {
                                        return {
                                          ...core,
                                          options: options,
                                          onChangeMethod:
                                            "autoSelectControlValueForAllMembers",
                                          disabled: idx > 1 ? true : false,
                                        };
                                      }

                                      // *Remove onChangeMethod only if it's specifically "autoSelectControlValueForAllMembers"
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
                                    // *BELOW IF BLOCK IS WRITTEN TO DISABLE memberCheckbox FOR EVERY MEMBER WHEN THE COVER IS DEDUCTIBLE FOR ( STUP ) A AND B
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
                                  }
                                ),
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
                  subControls: control?.subControls?.map((subControl) => {
                    if (subControl?.innerSubControls) {
                      return {
                        ...subControl,
                        innerSubControls: subControl?.innerSubControls?.map(
                          (innerSub) => {
                            if (
                              innerSub?.coreControls &&
                              innerSub.name === member
                            ) {
                              return {
                                ...innerSub,
                                coreControls: innerSub?.coreControls?.map(
                                  (core) => {
                                    if (core.name === name) {
                                      return {
                                        ...core,
                                        options: options,
                                      };
                                    }
                                    return core;
                                  }
                                ),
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
            }),
          };
        }),
      };
    });

    if (deductibleData) {
      setDynamicFormData((prev) => ({
        ...prev,
        deductible: deductibleData,
      }));
    }
  };

  global.getAllProposerOccupation = async (props) => {
    let control = props[0];
    const payload = { agentCode: AgentCodeState() };
    const url = apisUrls.PROPOSER_OCCUPATION;
    try {
      const response = await fetchWithEncryption(url, {
        method: "POST",
        body: JSON.stringify(payload),
      });
      // setProposerOccupationData(response?.data);
      // console.log(response?.data, control.name);
      setOptions(response?.data, control.name);
    } catch (error) {
      console.error("Error fetching occupation, ", error.message);
    }
  };

  global.getNatureOfDuty = async (props) => {
    let control = props[0];
    const url = apisUrls.GET_NATURE_OF_DUTY;
    try {
      const response = await fetchWithEncryption(url, {
        method: "GET",
      });
      setOptions(response?.data, control.name);
    } catch (error) {
      console.error("Error fetching NatureOfDuty, ", error.message);
    }
  };

  global.getInsuredOccupation = async (props) => {
    let control = props[0];
    const url = apisUrls.GET_OCCUPATION;
    try {
      const response = await fetchWithEncryption(url, {
        method: "GET",
      });
      setOptions(response?.data, control.name);
    } catch (error) {
      console.error("Error fetching InsuredOccupation, ", error.message);
    }
  };

  global.getNomineeRelationShip = async (props) => {
    let control = props[0];
    const url = apisUrls.GET_NOMINEE_RELATIONSHIP;
    try {
      const response = await fetchWithEncryption(url, {
        method: "GET",
      });
      setOptions(response?.data, control.name);
    } catch (error) {
      console.error("Error fetching NomineeRelationship, ", error.message);
    }
  };

  global.checkForAgeValidations = (control) => {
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
    setDynamicFormData((prev) => {
      const updated = _.cloneDeep(prev);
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
      return updated;
    });

    // 2. Update the formJsonData (outside of setDynamicFormData to avoid race conditions)
    setTimeout(() => {
      setFormJsonData((prevState) => {
        const newControl = _.cloneDeep(clonedControl); // clone again just to be extra safe
        const updatedState = {
          ...prevState,
          formSections: prevState?.formSections?.map((section) => {
            return {
              ...section,
              formControls: section.formControls.map((ctrl) => {
                if (ctrl?.name === control?.name) {
                  if (
                    newControl?.name === "chronicManagement" &&
                    dynamicFormData["isChronicCare"] !== "Y"
                  ) {
                    return {
                      ...newControl,
                      visible: false,
                    };
                  }
                  return newControl;
                }
                return ctrl;
              }),
            };
          }),
        };
        return updatedState;
      });
    }, 0);

    // console.log(addOnDataState, "updated state");
    return [addOnDataState];
  };

  const memberSumInsuredValidationMethod = (memberSumInsuredValidationRule) => {
    console.log(
      "memberSumInsuredValidationMethod: ",
      memberSumInsuredValidationRule
    );
    let minValue = null;
    let isSelf = null;
    setTimeout(() => {
      setFormJsonData((prevForm) => {
        const updatedForm = {
          ...prevForm,
          formSections: prevForm.formSections?.map((section) => {
            if (section.sectionTitle !== "Optional Covers") return section;

            return {
              ...section,
              formControls: section?.formControls?.map((control) => {
                if (control.name !== "accident") return control;

                return {
                  ...control,
                  subControls: control?.subControls?.map((subControl) => {
                    if (subControl.name !== "addOnDetails") return subControl;

                    return {
                      ...subControl,
                      innerSubControls: subControl?.innerSubControls?.map(
                        (innerSubControl) => {
                          const isKid =
                            innerSubControl.name?.includes("Son") ||
                            innerSubControl.name?.includes("Daughter");

                          const matchingMember =
                            dynamicFormData?.insuredMemberDetails?.find(
                              (member) =>
                                member?.relation === innerSubControl.name
                            );

                          let minSumInsured, maxSumInsured;

                          if (isKid) {
                            const memberRules =
                              memberSumInsuredValidationRule.kids;
                            ({ maxSumInsured, minSumInsured } = memberRules);

                            if (
                              memberRules.ageBasedRules &&
                              parseInt(matchingMember?.memberAge || "0", 10) <
                                memberRules.ageBasedRules.ageThreshold
                            ) {
                              maxSumInsured =
                                memberRules.ageBasedRules.maxSumInsured;
                              minSumInsured =
                                memberRules.ageBasedRules.minSumInsured;
                            }
                          } else if (
                            innerSubControl.name !== "demoType" &&
                            innerSubControl.name !== "doneButton"
                          ) {
                            const memberRules =
                              memberSumInsuredValidationRule.adults;
                            ({ maxSumInsured, minSumInsured } = memberRules);

                            if (
                              memberRules.proposerSIRule &&
                              matchingMember?.relation === "Self" &&
                              matchingMember?.relation ===
                                memberRules.proposerSIRule.memberName &&
                              (!memberRules?.proposerSIRule?.applicableState || // if not present → auto pass
                                memberRules?.proposerSIRule?.applicableState ===
                                  matchingMember?.state) // if present → must match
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
                              maxSumInsured =
                                memberRules.ageBasedRules.maxSumInsured;
                              minSumInsured =
                                memberRules.ageBasedRules.minSumInsured;
                            }
                          } else {
                            return innerSubControl;
                          }

                          return {
                            ...innerSubControl,
                            coreControls: innerSubControl?.coreControls?.map(
                              (coreControl) => {
                                if (coreControl.name !== "addOnSumInsured")
                                  return coreControl;

                                return {
                                  ...coreControl,
                                  options: coreControl?.options?.filter(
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
              }),
            };
          }),
        };

        return updatedForm;
      });

      if (isSelf && minValue) {
        setDynamicFormData((prevData) => {
          const updatedSelfArray =
            prevData?.accident?.addOnDetails?.Self?.map((item) => {
              if (item?.addOnSumInsured !== undefined) {
                return {
                  ...item,
                  addOnSumInsured: minValue,
                };
              }
              return item;
            }) || [];

          const updatedInsuredMembers =
            prevData.insuredMemberDetails?.map((member) => {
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
            accident: {
              ...prevData.accident,
              addOnDetails: {
                ...prevData.accident?.addOnDetails,
                Self: updatedSelfArray,
              },
            },
            insuredMemberDetails: updatedInsuredMembers,
          };
        });
      }
    }, 100);
  };

  global.zoneWiseHideOptionsValidation = (optionsRule, control) => {
    if (!control?.name || !optionsRule?.zones) return;

    const clonedControl = _.cloneDeep(control);

    setDynamicFormData((prev) => {
      const updated = _.cloneDeep(prev);
      const coverName = clonedControl.name;
      const addOnDetails = updated[coverName]?.addOnDetails || {};
      const insuredMembers = updated.insuredMemberDetails || [];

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

      updated[coverName].addOnDetails = addOnDetails;
      return updated;
    });

    // Update formJsonData after dynamicFormData
    setTimeout(() => {
      setFormJsonData((prevState) => {
        const updatedState = {
          ...prevState,
          formSections: prevState?.formSections?.map((section) => ({
            ...section,
            formControls: section?.formControls?.map((ctrl) =>
              ctrl?.name === control?.name ? clonedControl : ctrl
            ),
          })),
        };
        return updatedState;
      });
    }, 0);

    // Optional: Disable for all other members if needed
    if (global.disableForAllOtherMembers) {
      global.disableForAllOtherMembers(control);
    }
  };

  global.zoneWiseOptionRuleValidation = (optionsRule, control) => {
    if (!control?.name || !optionsRule?.zones) return;

    const clonedControl = _.cloneDeep(control);

    setDynamicFormData((prev) => {
      const updated = _.cloneDeep(prev);
      const coverName = clonedControl.name;
      const addOnDetails = updated[coverName]?.addOnDetails || {};
      const insuredMembers = updated.insuredMemberDetails || [];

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

            // Update the formJsonData options for tooltips and value setting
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

      updated[coverName].addOnDetails = addOnDetails;
      return updated;
    });

    // Update formJsonData after dynamicFormData
    setTimeout(() => {
      setFormJsonData((prevState) => {
        const updatedState = {
          ...prevState,
          formSections: prevState?.formSections?.map((section) => {
            return {
              ...section,
              formControls: section?.formControls?.map((ctrl) => {
                if (ctrl?.name === control?.name) {
                  return clonedControl;
                }
                return ctrl;
              }),
            };
          }),
        };
        return updatedState;
      });
    }, 0);

    // Optional: Disable for all other members if needed (stub)
    if (global.disableForAllOtherMembers) {
      global.disableForAllOtherMembers(control);
    }
  };

  global.disableControlForAllOtherMembers = (control) => {
    let addOnControl = _.cloneDeep(control[0]);
    let addOnDetailsControl = null;

    addOnControl?.subControls?.forEach((control) => {
      if (control?.name === "addOnDetails") {
        addOnDetailsControl = control;
      }
    });

    if (addOnControl.name == "deductible") {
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
      setFormJsonData((prevState) => {
        const updatedState = {
          ...prevState,
          formSections: prevState?.formSections?.map((section) => {
            return {
              ...section,
              formControls: section?.formControls?.map((ctrl) => {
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
              }),
            };
          }),
        };
        return updatedState;
      });
    }, 0);
  };

  global.disableMemberCheckBoxUnderAge = (control) => {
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

        const newMember = dynamicFormData?.insuredMemberDetails?.find(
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
      setFormJsonData((prevState) => {
        const updatedState = {
          ...prevState,
          formSections: prevState?.formSections?.map((section) => {
            return {
              ...section,
              formControls: section?.formControls?.map((ctrl) => {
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
              }),
            };
          }),
        };
        return updatedState;
      });
    }, 0);
  };

  // global.disableMemberCheckboxForNonPASelection = (control) => {
  //   let addOnControl = _.cloneDeep(control[0]);
  //   let addOnDetailsControl = null;

  //   addOnControl?.subControls?.forEach((control) => {
  //     if (control?.name === "addOnDetails") {
  //       addOnDetailsControl = control;
  //     }
  //   });

  //   if (addOnDetailsControl) {
  //     let paMembers = Object.entries(covers)
  //       .filter(
  //         ([memberName, cvrs]) =>
  //           Array.isArray(cvrs) &&
  //           cvrs.some((cover) => cover.coverId === "ACCD")
  //       )
  //       .map(([memberName]) => memberName);

  //     addOnDetailsControl?.innerSubControls?.map((member, index, arr) => {
  //       if (member.name === "demoType" || member.name === "doneButton") {
  //         return member;
  //       }

  //       // Clone coreControls first
  //       let updatedCoreControls = [...member.coreControls];

  //       const memberControlCheckboxIndex = updatedCoreControls.findIndex(
  //         (control) => control.name === "memberCheckbox"
  //       );

  //       const memberControlCheckbox =
  //         updatedCoreControls[memberControlCheckboxIndex];

  //       const hasPACover = paMembers?.includes(member?.name);
  //       if (!hasPACover) {
  //         memberControlCheckbox.disabled = true;
  //       }

  //       updatedCoreControls[memberControlCheckboxIndex] = {
  //         ...memberControlCheckbox,
  //       };

  //       return {
  //         ...member,
  //         coreControls: updatedCoreControls,
  //       };
  //     });
  //   }

  //   setTimeout(() => {
  //     setFormJsonData((prevState) => {
  //       const updatedState = {
  //         ...prevState,
  //         formSections: prevState?.formSections?.map((section) => {
  //           return {
  //             ...section,
  //             formControls: section?.formControls?.map((ctrl) => {
  //               if (ctrl?.name === addOnControl?.name) {
  //                 return {
  //                   ...ctrl,
  //                   subControls: ctrl?.subControls?.map((subCtrl) => {
  //                     if (subCtrl?.name === "addOnDetails") {
  //                       return { ...addOnDetailsControl };
  //                     }
  //                     return subCtrl;
  //                   }),
  //                 };
  //               }
  //               return ctrl;
  //             }),
  //           };
  //         }),
  //       };
  //       return updatedState;
  //     });
  //   }, 0);
  // };

  global.disableMemberCheckboxForNoIncomeAndNonPASelection = (control) => {
    const addOnControl = _.cloneDeep(control[0]);
    const coverName = control[1];

    let addOnDetailsControl = addOnControl?.subControls?.find(
      (ctrl) => ctrl.name === "addOnDetails"
    );

    if (!addOnDetailsControl) return;

    const paMembers = Object.entries(covers)
      .filter(
        ([_, cvrs]) =>
          Array.isArray(cvrs) && cvrs.some((cover) => cover.coverId === "ACCD")
      )
      .map(([memberName]) => memberName);

    addOnDetailsControl?.innerSubControls?.map((member, index, arr) => {
      if (member.name === "demoType" || member.name === "doneButton") {
        return member;
      }

      // Clone coreControls first
      let updatedCoreControls = [...member.coreControls];
      const annualIncome = dynamicFormData?.insuredMemberDetails?.find(
        (mem) => mem?.relation === member?.name
      )?.annualIncome;

      const memberControlCheckboxIndex = updatedCoreControls.findIndex(
        (control) => control.name === "memberCheckbox"
      );

      const memberControlCheckbox =
        updatedCoreControls[memberControlCheckboxIndex];
      if (addOnControl?.name == "temporaryTotalDisablementBenefit") {
        const occupation = dynamicFormData?.[coverName]?.addOnDetails?.[
          member?.name
        ]?.find((m) => m?.occupation)?.occupation;
        const occupationRisk = dynamicFormData?.[coverName]?.addOnDetails?.[
          member?.name
        ]?.find((m) => m?.occupationRisk)?.occupationRisk;
        const occupationValue = occupation
          ? jsonParse(occupation, "value")
          : "";
        const occupationRiskValue = occupationRisk
          ? jsonParse(occupationRisk, "id")
          : "";

        const isEligible =
          occupationRiskValue != "3" &&
          annualIncome != "" &&
          occupationValue != "O464" &&
          occupationRiskValue != "" &&
          occupationValue != "";
        const hasPACover = paMembers?.includes(member?.name);
        if (!isEligible || !hasPACover) {
          if (memberControlCheckbox) {
            memberControlCheckbox.disabled = true;
          }
        }
      } else if (
        addOnControl?.name == "loanProtect" ||
        addOnControl?.name == "emiProtect"
      ) {
        const isEligible = annualIncome !== "";
        const hasPACover = paMembers?.includes(member?.name);
        if (!isEligible || !hasPACover) {
          if (memberControlCheckbox) {
            memberControlCheckbox.disabled = true;
          }
        }
      }
      updatedCoreControls[memberControlCheckboxIndex] = {
        ...memberControlCheckbox,
      };

      return {
        ...member,
        coreControls: updatedCoreControls,
      };
    });

    // Update the form JSON
    setTimeout(() => {
      setFormJsonData((prevState) => {
        return {
          ...prevState,
          formSections: prevState?.formSections?.map((section) => {
            return {
              ...section,
              formControls: section.formControls.map((ctrl) => {
                if (ctrl?.name === addOnControl?.name) {
                  return {
                    ...ctrl,
                    subControls: ctrl.subControls.map((subCtrl) => {
                      if (subCtrl.name === "addOnDetails") {
                        return { ...addOnDetailsControl };
                      }
                      return subCtrl;
                    }),
                  };
                }
                return ctrl;
              }),
            };
          }),
        };
      });
    }, 0);
  };

  // *To merge covers of batchUpdate from global state to the insuredMembers in dynamicFormData
  const mergeCoversIntoDynamicForm = () => {
    const globalCoversByRelation = modifiedInsuredMembersVar();

    if (
      !dynamicFormData?.insuredMemberDetails ||
      !Array.isArray(dynamicFormData.insuredMemberDetails)
    ) {
      console.warn("Invalid or missing insuredMemberDetails.");
      return;
    }

    const updatedData = _.cloneDeep(dynamicFormData);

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

          if (
            incomingCover?.coverId === "PA" ||
            incomingCover?.coverId === "ADPTD"
          ) {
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

    setDynamicFormData((prev) => ({
      ...prev,
      ...updatedData,
    }));
  };

  useEffect(() => {
    mergeCoversIntoDynamicForm();

    // ! Below code is written to call setPremiumAmount function explicityly to get the premium with the updated covers uncomment if needed
    // setTimeout(() => {
    //   if (Platform.OS === "android") {
    //     const totalPremiumControl = _.cloneDeep(
    //       formJsonData?.formSections
    //         ?.flatMap((formSection) =>
    //           formSection.formControls?.find(
    //             (control) => control.name === "totalPremium"
    //           )
    //         )
    //         .find(Boolean)
    //     );
    //     global.setPremiumAmount([totalPremiumControl]);
    //   }
    // }, 0);
  }, [modifiedInsuredMembers]);

  useEffect(() => {
    currentCoversOptions = coversOptionsVar();
    if (currentCoversOptions) {
      Object.entries(currentCoversOptions).forEach(([coverName, value]) => {
        setFormJsonData((prevState) => {
          return {
            ...prevState,
            formSections: prevState?.formSections?.map((section) => {
              return {
                ...section,
                formControls: section?.formControls?.map((control) => {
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
                  }
                  return control;
                }),
              };
            }),
          };
        });
      });
    }
  }, [coversOptions]);

  // *HIDE THE ADD ONS THAT NEEDS TO BE HIDDEN BASED ON sumInsured-level defaultAddon
  useEffect(() => {
    if (hiddenAddOns?.length) {
      setTimeout(() => {
        setFormJsonData((prevState) => {
          const updatedState = {
            ...prevState,
            formSections: prevState?.formSections?.map((section) => {
              return {
                ...section,
                formControls: section.formControls.map((ctrl) => {
                  if (hiddenAddOns.includes(ctrl?.name)) {
                    return {
                      ...ctrl,
                      visible: false,
                    };
                  }
                  return ctrl;
                }),
              };
            }),
          };
          return updatedState;
        });

        setHiddenAddOns([]);
      }, 0);
    }
  }, [hiddenAddOns]);

  // *SHOW THE ADD ONS THAT NEEDS TO BE SHOWN BASED ON sumInsured-level defaultAddon
  useEffect(() => {
    if (visibleAddOns?.length) {
      setTimeout(() => {
        setFormJsonData((prevState) => {
          const updatedState = {
            ...prevState,
            formSections: prevState?.formSections?.map((section) => {
              return {
                ...section,
                formControls: section.formControls.map((ctrl) => {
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
                }),
              };
            }),
          };
          return updatedState;
        });

        setVisibleAddOns([]);
      }, 0);
    }
  }, [visibleAddOns]);

  global.onCheckStatusBtnClick = async (control) => {
    let checkStatusReq = {
      proposalNumber: dynamicFormData?.proposalNumber,
      businessType: "NB",
    };

    try {
      const res = await fetchWithEncryption(apisUrls.CHECK_PAYMENT_STATUS, {
        method: "POST",
        body: JSON.stringify(checkStatusReq),
      });

      const response = res?.data;
      if (res?.isSuccess) {
        if (
          response?.paymentStatus !== null &&
          response?.paymentStatus !== undefined
        ) {
          if (response?.paymentStatus?.toUpperCase() === "SUCCESS") {
            if (
              response?.fullQuoteResponse !== null &&
              response?.fullQuoteResponse !== undefined
            ) {
              if (response?.fullQuoteResponse?.isFullQuoteSuccess) {
                const fullQuoteResponse = response.fullQuoteResponse;

                // update form data
                const updatedFormData = {
                  ...dynamicFormData,
                  policyNumber: fullQuoteResponse.policyNumber,
                  applicationNumber: fullQuoteResponse.applicationNumber,
                  policyStatus: fullQuoteResponse.policyStatus,
                  quoteValidFromDate: fullQuoteResponse.policyStartDate,
                  quoteValidToDate: fullQuoteResponse.policyEndDate,
                  ReceiptNumber: fullQuoteResponse.receiptNumber,
                  issuedCustomerId: fullQuoteResponse.customerId || null,
                };

                setDynamicFormData(updatedFormData);
                // setFormIndex((prev) => prev + 1);
                await saveOrUpdateFormData();
                setCallFeedback(true);
              }
            } else {
              Toast.show({
                type: "error",
                text1: response?.errorMessage || "Full Quote failed",
                visibilityTime: 2000,
                swipeable: false,
                position: "bottom",
                bottomOffset: 100,
              });
            }
          } else {
            Toast.show({
              type: "error",
              text1: `PAYMENT ${response?.paymentStatus}` || "Payment failed",
              visibilityTime: 2000,
              swipeable: false,
              position: "bottom",
              bottomOffset: 100,
            });
          }
        } else {
          Toast.show({
            type: "error",
            text1: response?.errorMessage || "Failed to get payment details",
            visibilityTime: 2000,
            swipeable: false,
            position: "bottom",
            bottomOffset: 100,
          });
        }
      } else {
        Toast.show({
          type: "error",
          text1:
            res?.message ||
            "No Payment Details Found (or) Failed to get payment details",
          visibilityTime: 2000,
          swipeable: false,
          position: "bottom",
          bottomOffset: 100,
        });
      }
    } catch (error) {
      console.log(
        error,
        "No Payment Details Found (or) Failed to get payment details"
      );

      Toast.show({
        type: "error",
        text1: error.message || "Something went wrong!",
        visibilityTime: 2000,
        swipeable: false,
        position: "bottom",
        bottomOffset: 100,
      });
    }
  };

  global.defaultAddOn = (control) => {
    if (defaultAddOnLocation === "backward") return; // *Stop if user is going back or resuming from same screen to prevent resetting covers/addOns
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
    let addOnData = dynamicFormData?.[addOnControl?.name];
    let modifiedInsuredMemberDetails = _.cloneDeep(
      dynamicFormData?.insuredMemberDetails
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
      // console.log("till here");
      let shouldEnableAddOnCover = false;
      let isSelfPresent = false;
      let cityLevelDisabled = false;
      let isCityValidationApplicable = false;

      const ageValidationRule = addOnControl.validationRules?.find(
        (rule) => rule.type === "ageValidation"
      );
      if (ageValidationRule) {
        const data = checkForAgeValidations(addOnControl);
        addOnData = data[0];
      }
      const memberSumInsuredValidationRule = addOnControl.validationRules?.find(
        (rule) => rule.type === "memberLevelSumInsured"
      );
      if (memberSumInsuredValidationRule) {
        memberSumInsuredValidationMethod(memberSumInsuredValidationRule);
      }
      // console.log("addOnData after: ", addOnControl);
      const zoneValidationRule = addOnControl.validationRules?.find(
        (rule) => rule.type === "zoneWiseValidation"
      );
      const portabilityValidationRule = addOnControl.validationRules?.find(
        (rule) => rule.type === "portability"
      );

      const isPortabilityRuleAvailable =
        portabilityValidationRule &&
        dynamicFormData["typeOfBusiness"] === "Roll Over";

      // * Wrote the logic below
      // if (isPortabilityRuleAvailable) {
      //   setPortabilityValidationRule(portabilityValidationRule, addOnControl);
      // }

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
            dynamicFormData?.insuredMemberDetails?.find(
              (insuredMember) => member?.name === insuredMember.relation
            )
          );

          // * Wrote setPortabilityValidationRule function logic in below if block
          // if (isPortabilityRuleAvailable) {
          //   let minSumInsured = portabilityValidationRule?.minSumInsured;
          //   let maxSumInsured = portabilityValidationRule?.maxSumInsured;

          //   const policyRule = portabilityValidationRule?.policyRules?.find(
          //     (rule) => rule?.policyType === dynamicFormData?.memberPolicyType
          //   );

          //   if (policyRule?.ageBasedRules && matchingMember) {
          //     const {
          //       minAgeThreshold,
          //       maxAgeThreshold,
          //       belowMinThreshold,
          //       aboveMaxThreshold,
          //     } = policyRule.ageBasedRules;

          //     const memberAge = parseInt(matchingMember?.memberAge);

          //     if (memberAge < minAgeThreshold && belowMinThreshold) {
          //       minSumInsured =
          //         belowMinThreshold?.minSumInsured || minSumInsured;
          //       maxSumInsured =
          //         belowMinThreshold?.maxSumInsured || maxSumInsured;

          //       if (member?.name === matchingMember?.relation) {
          //         let memberControlCheckbox = member?.coreControls?.find(
          //           (control) => control.name === "memberCheckbox"
          //         );
          //         let occupationControl = member?.coreControls?.find(
          //           (control) => control.name === "occupation"
          //         );
          //         let occupationRiskControl = member?.coreControls?.find(
          //           (control) => control.name === "occupationRisk"
          //         );
          //         const addOnSumInsuredControl = member?.coreControls?.find(
          //           (control) => control.name === "addOnSumInsured"
          //         );
          //         if (memberControlCheckbox) {
          //           memberControlCheckbox.disabled =
          //             belowMinThreshold?.disabled;
          //         }
          //         if (occupationControl) {
          //           occupationControl.disabled = belowMinThreshold?.disabled;
          //         }
          //         if (occupationRiskControl) {
          //           occupationRiskControl.disabled =
          //             belowMinThreshold?.disabled;
          //         }
          //         if (addOnSumInsuredControl) {
          //           addOnSumInsuredControl.disabled =
          //             belowMinThreshold?.disabled;
          //         }
          //       }
          //     } else if (memberAge > maxAgeThreshold && aboveMaxThreshold) {
          //       minSumInsured =
          //         aboveMaxThreshold?.minSumInsured || minSumInsured;
          //       maxSumInsured =
          //         aboveMaxThreshold?.maxSumInsured || maxSumInsured;

          //       if (member?.name === matchingMember?.relation) {
          //         let memberControlCheckbox = member?.coreControls?.find(
          //           (control) => control.name === "memberCheckbox"
          //         );
          //         let occupationControl = member?.coreControls?.find(
          //           (control) => control.name === "occupation"
          //         );
          //         let occupationRiskControl = member?.coreControls?.find(
          //           (control) => control.name === "occupationRisk"
          //         );
          //         const addOnSumInsuredControl = member?.coreControls?.find(
          //           (control) => control.name === "addOnSumInsured"
          //         );
          //         if (memberControlCheckbox) {
          //           memberControlCheckbox.disabled =
          //             aboveMaxThreshold?.disabled;
          //         }
          //         if (occupationControl) {
          //           occupationControl.disabled = aboveMaxThreshold?.disabled;
          //         }
          //         if (occupationRiskControl) {
          //           occupationRiskControl.disabled =
          //             aboveMaxThreshold?.disabled;
          //         }
          //         if (addOnSumInsuredControl) {
          //           addOnSumInsuredControl.disabled =
          //             aboveMaxThreshold?.disabled;
          //         }
          //       }
          //     }
          //   }

          //   member.coreControls = member.coreControls.map((coreControl) => {
          //     if (coreControl?.name === "addOnSumInsured") {
          //       const filteredOptions = coreControl?.options?.filter(
          //         (option) =>
          //           parseInt(option?.value) >= minSumInsured &&
          //           parseInt(option?.value) <= maxSumInsured
          //       );
          //       return {
          //         ...coreControl,
          //         options: filteredOptions,
          //       };
          //     }
          //     return coreControl;
          //   });
          // }

          // const cityValidationRule = addOnControl?.validationRules?.find(
          //   (rule) => rule.type === "cityWiseValidation"
          // );

          // if (isPortabilityRuleAvailable) {
          //   let isCityValidationApplicable = false;

          //   if (cityValidationRule) {
          //     isCityValidationApplicable = cityValidationRule.cityList.some(
          //       (city) => city === matchingMember?.city
          //     );
          //     if (isCityValidationApplicable) {
          //       cityLevelDisabled = true;
          //     }
          //   }

          //   if (
          //     isPortabilityRuleAvailable &&
          //     portabilityValidationRule?.policyRules
          //   ) {
          //     const policyRule = portabilityValidationRule.policyRules.find(
          //       (rule) => rule?.policyType === dynamicFormData?.memberPolicyType
          //     );

          //     if (policyRule?.ageBasedRules) {
          //       const minAgeThreshold =
          //         policyRule.ageBasedRules?.minAgeThreshold;
          //       const maxAgeThreshold =
          //         policyRule.ageBasedRules?.maxAgeThreshold;

          //       if (parseInt(matchingMember?.memberAge) < minAgeThreshold) {
          //         const belowMinThresholdRules =
          //           policyRule.ageBasedRules?.belowMinThreshold;
          //         if (belowMinThresholdRules && memberControlCheckbox) {
          //           updateAddOnData(
          //             memberControlCheckbox?.name,
          //             belowMinThresholdRules.selected,
          //             memberControlCheckbox?.label
          //           );
          //           if (belowMinThresholdRules.disabled) {
          //             memberControlCheckbox.disabled = true;
          //           }
          //         }
          //       } else if (
          //         parseInt(matchingMember?.memberAge) > maxAgeThreshold
          //       ) {
          //         const aboveMaxThresholdRules =
          //           policyRule.ageBasedRules.aboveMaxThreshold;
          //         if (aboveMaxThresholdRules && memberControlCheckbox) {
          //           updateAddOnData(
          //             memberControlCheckbox?.name,
          //             aboveMaxThresholdRules.selected,
          //             memberControlCheckbox?.label
          //           );
          //           if (aboveMaxThresholdRules.disabled) {
          //             memberControlCheckbox.disabled = true;
          //           }
          //         }
          //       } else {
          //         const withinThresholdRules =
          //           policyRule.ageBasedRules.withinThreshold;
          //         if (withinThresholdRules && memberControlCheckbox) {
          //           if (
          //             dynamicFormData.hasOwnProperty(addOnControl.name) &&
          //             dynamicFormData[addOnControl.name].addOnCover == true
          //           ) {
          //             let existingValue =
          //               dynamicFormData[addOnControl.name].addOnDetails;

          //             Object.keys(existingValue).forEach((memberKey) => {
          //               if (memberKey == member?.name) {
          //                 // if (existingValue[memberKey]['memberCheckbox'] == true) {
          //                 //   memberControlCheckbox.setValue(withinThresholdRules.selected);
          //                 // }

          //                 existingValue[memberKey].forEach((item) => {
          //                   console.log(item);

          //                   if (
          //                     item.hasOwnProperty("memberCheckbox") &&
          //                     item.memberCheckbox == true
          //                   ) {
          //                     updateAddOnData(
          //                       memberControlCheckbox?.name,
          //                       withinThresholdRules.selected,
          //                       memberControlCheckbox?.label
          //                     );
          //                   }
          //                 });
          //               }
          //             });

          //             if (!existingValue.hasOwnProperty(key)) {
          //               updateAddOnData(
          //                 memberControlCheckbox?.name,
          //                 withinThresholdRules.selected,
          //                 memberControlCheckbox?.label
          //               );
          //             }
          //           } else if (
          //             !dynamicFormData.hasOwnProperty(addOnControl.name)
          //           ) {
          //             updateAddOnData(
          //               memberControlCheckbox?.name,
          //               withinThresholdRules.selected,
          //               memberControlCheckbox?.label
          //             );
          //           } else if (
          //             dynamicFormData.hasOwnProperty(addOnControl.name) &&
          //             dynamicFormData[addOnControl.name].addOnCover == false
          //           ) {
          //             updateAddOnData(
          //               memberControlCheckbox?.name,
          //               withinThresholdRules.selected,
          //               memberControlCheckbox?.label
          //             );
          //             // dynamicFormData[addOnControl.name].addOnCover = true;
          //             // let existingValue = dynamicFormData[addOnControl.name].addOnDetails;
          //             // console.log(existingValue);

          //             // Object.keys(existingValue).forEach((memberKey) => {
          //             //   console.log(memberKey);

          //             //   if (memberKey == key) {
          //             //       // memberKey['memberCheckbox'] = withinThresholdRules.selected;
          //             //       existingValue[memberKey].forEach((item) => {
          //             //         console.log(item);

          //             //         if(item.hasOwnProperty('memberCheckbox')) {
          //             //           item.memberCheckbox = withinThresholdRules.selected;
          //             //         }
          //             //       });
          //             //   }
          //             // });

          //             // delete dynamicFormData[addOnControl.name];
          //           }

          //           // No disable logic for withinThreshold, keeping it enabled
          //           if (
          //             withinThresholdRules.disabled &&
          //             (dynamicFormData.memberPolicyType ===
          //               "Multi Individual" ||
          //               (dynamicFormData.memberPolicyType ===
          //                 "Family Floater" &&
          //                 !(
          //                   matchingMember.relation.includes("Son") ||
          //                   matchingMember.relation.includes("Daughter")
          //                 )))
          //           ) {
          //             memberControlCheckbox.disabled = true;
          //           }
          //         }
          //       }
          //     }
          //   }
          // }

          // Merged Portability Validation Logic

          if (isPortabilityRuleAvailable) {
            let minSumInsured = portabilityValidationRule?.minSumInsured;
            let maxSumInsured = portabilityValidationRule?.maxSumInsured;

            const policyRule = portabilityValidationRule?.policyRules?.find(
              (rule) => rule?.policyType === dynamicFormData?.memberPolicyType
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

          const cityValidationRule = addOnControl?.validationRules?.find(
            (rule) => rule.type === "cityWiseValidation"
          );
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
                (rule) => rule?.policyType === dynamicFormData?.memberPolicyType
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
                      dynamicFormData.hasOwnProperty(addOnControl.name) &&
                      dynamicFormData[addOnControl.name].addOnCover == true
                    ) {
                      let existingValue =
                        dynamicFormData[addOnControl.name].addOnDetails;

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
                      !dynamicFormData.hasOwnProperty(addOnControl.name)
                    ) {
                      updateAddOnData(
                        memberControlCheckbox?.name,
                        withinThresholdRules.selected,
                        memberControlCheckbox?.label
                      );
                    } else if (
                      dynamicFormData.hasOwnProperty(addOnControl.name) &&
                      dynamicFormData[addOnControl.name].addOnCover == false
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
                      (dynamicFormData.memberPolicyType ===
                        "Multi Individual" ||
                        (dynamicFormData.memberPolicyType ===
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
              AgentPortabilityAndCategoryDetails()?.channel?.trim() === "AGENCY"
            ) {
              updateAddOnData(
                memberControlCheckbox?.name,
                true,
                memberControlCheckbox?.label
              );
              if (partnerId == 18 && member?.name === "Self") {
                updateAddOnData(
                  memberControlCheckbox?.name,
                  true,
                  memberControlCheckbox?.label
                );
              } else if (
                partnerId != 18 &&
                productId == 1 &&
                Number(matchingMember.sumInsured) < 1000000
              ) {
                updateAddOnData(
                  memberControlCheckbox?.name,
                  true,
                  memberControlCheckbox?.label
                );
              }
            } else if (
              AgentPortabilityAndCategoryDetails()?.channel?.trim() !==
                "AGENCY" ||
              isCityValidationApplicable
            ) {
              if (
                (partnerId == 18 || partnerId == 70 || partnerId == 1) &&
                productId == 1
              ) {
                updateAddOnData(
                  memberControlCheckbox?.name,
                  false,
                  memberControlCheckbox?.label
                );
              } else if (Number(matchingMember.sumInsured) < 1000000) {
                updateAddOnData(
                  memberControlCheckbox?.name,
                  true,
                  memberControlCheckbox?.label
                );
              }
            }
            if (matchingMember?.relation === "Self") {
              isSelfPresent = true;
              // let zoneValidationRuleApplicable = false;
              // if (zoneValidationRule) {
              //   zoneValidationRuleApplicable =
              //     dynamicFormData?.insuredMemberDetails.some(
              //       (insuredMember) => insuredMember.zone === "Zone I"
              //     );
              // }
              // Disable the checkbox for 'Self'
              if (
                ((isSelfPresent && !isPortabilityRuleAvailable) ||
                  isPortabilityRuleAvailable) &&
                partnerId == "18"
              ) {
                if (
                  AgentPortabilityAndCategoryDetails()?.channel?.trim() !=
                    "AGENCY" ||
                  (AgentPortabilityAndCategoryDetails()?.channel?.trim() ==
                    "AGENCY" &&
                    ((dynamicFormData?.productName &&
                      dynamicFormData?.productName.includes(
                        "Activ Health Plus"
                      )) ||
                      isCityValidationApplicable))
                ) {
                  memberControlCheckbox.disabled = true;
                }
              } else if (
                partnerId != 18 &&
                partnerId != 70 &&
                partnerId != 1 &&
                productId == 1 &&
                Number(matchingMember.sumInsured) < 1000000
              ) {
                memberControlCheckbox.disabled = true;
              }
            } else if (
              partnerId != 18 &&
              partnerId != 70 &&
              partnerId != 1 &&
              productId == 1 &&
              Number(matchingMember.sumInsured) < 1000000
            ) {
              memberControlCheckbox.disabled = true;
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
                    dynamicFormData.hasOwnProperty(addOnControl?.name) &&
                    dynamicFormData[addOnControl?.name]?.addOnCover === true
                  ) {
                    let existingValues =
                      dynamicFormData?.[addOnControl?.name]?.addOnDetails;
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
                    dynamicFormData.hasOwnProperty(addOnControl?.name) &&
                    dynamicFormData[addOnControl?.name]?.addOnCover === true
                  ) {
                    let existingValues =
                      dynamicFormData?.[addOnControl?.name]?.addOnDetails;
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
                    dynamicFormData.hasOwnProperty(addOnControl?.name) &&
                    dynamicFormData[addOnControl?.name]?.addOnCover === true
                  ) {
                    let existingValues =
                      dynamicFormData?.[addOnControl?.name]?.addOnDetails;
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
            dynamicFormData?.insuredMemberDetails.some(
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
            dynamicFormData?.productName.includes("Activ Health Plus") ||
            cityValidationRule
          ) {
            addOnCoverControl.disabled = true;
          }
        } else if (
          (partnerId == "16" &&
            productId == "14" &&
            isSelfPresent &&
            zoneValidationRuleApplicable) ||
          isPortabilityRuleAvailable
        ) {
          addOnCoverControl.disabled = true;
        }
      } else {
        addOnData[addOnCoverControl?.name] = false;
      }
      setTimeout(() => {
        setFormJsonData((prevState) => {
          const updatedState = {
            ...prevState,
            formSections: prevState?.formSections?.map((section) => {
              return {
                ...section,
                formControls: section.formControls.map((ctrl) => {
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
                }),
              };
            }),
          };
          return updatedState;
        });
        // setDynamicFormData((prev) => {
        //   const updated = _.cloneDeep(prev);
        //   updated[addOnControl?.name] = {
        //     ...addOnData,
        //   };
        //   updated.insuredMemberDetails = modifiedInsuredMemberDetails;
        //   return updated;
        // });

        setDynamicFormData((prev) => {
          const updated = _.cloneDeep(prev);
          updated[addOnControl?.name] = {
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
    } else {
      const validationRules = addOnControl?.validationRules || [];

      const ageValidationRule = addOnControl?.validationRules?.find(
        (rule) => rule.type === "ageValidation"
      );

      if (ageValidationRule) {
        checkForAgeValidations(addOnControl);
      }

      const optionsRule = addOnControl?.validationRules?.find(
        (rule) => rule.type === "zone-level-optionchanges"
      );

      if (optionsRule) {
        zoneWiseOptionRuleValidation(optionsRule, addOnControl);
      }

      const zoneWiseHideOptionsRule = addOnControl?.validationRules?.find(
        (rule) => rule.type === "zone-level-hide-options"
      );
      if (zoneWiseHideOptionsRule) {
        zoneWiseHideOptionsValidation(zoneWiseHideOptionsRule, addOnControl);
      }

      validationRules?.forEach((rule) => {
        const matchingRule =
          rule.policyType === dynamicFormData["memberPolicyType"] ? rule : null;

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
                  global.changeMainFormDependentControls(
                    addOnControl,
                    requiredVisibility
                  );
                }
              );
            }

            setTimeout(() => {
              setFormJsonData((prevState) => {
                const updatedState = {
                  ...prevState,
                  formSections: prevState?.formSections?.map((section) => {
                    return {
                      ...section,
                      formControls: section.formControls.map((ctrl) => {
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
                      }),
                    };
                  }),
                };
                return updatedState;
              });

              setDynamicFormData((prev) => {
                const updated = _.cloneDeep(prev);
                updated[addOnControl?.name] = {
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
                dynamicFormData?.insuredMemberDetails?.find(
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
                  setFormJsonData((prevState) => {
                    const updatedState = {
                      ...prevState,
                      formSections: prevState?.formSections?.map((section) => {
                        return {
                          ...section,
                          formControls: section.formControls.map((ctrl) => {
                            if (ctrl?.name === addOnControl?.name) {
                              return {
                                ...ctrl,
                                subControls: ctrl?.subControls?.map(
                                  (subCtrl) => {
                                    if (subCtrl?.name === "addOnCover") {
                                      return { ...addOnCoverControl };
                                    }
                                    if (subCtrl?.name === "addOnDetails") {
                                      return { ...addOnDetailsControl };
                                    }
                                    return subCtrl;
                                  }
                                ),
                              };
                            }
                            return ctrl;
                          }),
                        };
                      }),
                    };
                    return updatedState;
                  });

                  setDynamicFormData((prev) => {
                    const updated = _.cloneDeep(prev);
                    updated[addOnControl?.name] = {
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
                parseInt(dynamicFormData["sumInsured"]) >=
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
                    dynamicFormData?.insuredMemberDetails?.find(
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
                    setFormJsonData((prevState) => {
                      const updatedState = {
                        ...prevState,
                        formSections: prevState?.formSections?.map(
                          (section) => {
                            return {
                              ...section,
                              formControls: section.formControls.map((ctrl) => {
                                if (ctrl?.name === addOnControl?.name) {
                                  return {
                                    ...ctrl,
                                    subControls: ctrl?.subControls?.map(
                                      (subCtrl) => {
                                        if (subCtrl?.name === "addOnCover") {
                                          return { ...addOnCoverControl };
                                        }
                                        if (subCtrl?.name === "addOnDetails") {
                                          return { ...addOnDetailsControl };
                                        }
                                        return subCtrl;
                                      }
                                    ),
                                  };
                                }
                                return ctrl;
                              }),
                            };
                          }
                        ),
                      };
                      return updatedState;
                    });

                    setDynamicFormData((prev) => {
                      const updated = _.cloneDeep(prev);
                      updated[addOnControl?.name] = {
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
                  global.changeMainFormDependentControls(
                    addOnControl,
                    requiredVisibility
                  );
                }
              );
            }

            setTimeout(() => {
              setFormJsonData((prevState) => {
                const updatedState = {
                  ...prevState,
                  formSections: prevState?.formSections?.map((section) => {
                    return {
                      ...section,
                      formControls: section.formControls.map((ctrl) => {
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
                      }),
                    };
                  }),
                };
                return updatedState;
              });

              setDynamicFormData((prev) => {
                const updated = _.cloneDeep(prev);
                updated[addOnControl?.name] = {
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
                dynamicFormData?.insuredMemberDetails?.find(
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
                  setFormJsonData((prevState) => {
                    const updatedState = {
                      ...prevState,
                      formSections: prevState?.formSections?.map((section) => {
                        return {
                          ...section,
                          formControls: section.formControls.map((ctrl) => {
                            if (ctrl?.name === addOnControl?.name) {
                              return {
                                ...ctrl,
                                subControls: ctrl?.subControls?.map(
                                  (subCtrl) => {
                                    if (subCtrl?.name === "addOnCover") {
                                      return { ...addOnCoverControl };
                                    }
                                    if (subCtrl?.name === "addOnDetails") {
                                      return { ...addOnDetailsControl };
                                    }
                                    return subCtrl;
                                  }
                                ),
                              };
                            }
                            return ctrl;
                          }),
                        };
                      }),
                    };
                    return updatedState;
                  });

                  setDynamicFormData((prev) => {
                    const updated = _.cloneDeep(prev);
                    updated[addOnControl?.name] = {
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
            dynamicFormData?.insuredMemberDetails?.find(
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
          setFormJsonData((prevState) => {
            const updatedState = {
              ...prevState,
              formSections: prevState?.formSections?.map((section) => ({
                ...section,
                formControls: section.formControls.map((ctrl) => {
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
                }),
              })),
            };
            return updatedState;
          });

          setDynamicFormData((prev) => {
            const updated = _.cloneDeep(prev);
            updated[addOnControl?.name] = {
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
        const isSelfPresent = dynamicFormData?.insuredMemberDetails?.some(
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
            dynamicFormData?.insuredMemberDetails?.find(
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
            setFormJsonData((prevState) => {
              const updatedState = {
                ...prevState,
                formSections: prevState?.formSections?.map((section) => ({
                  ...section,
                  formControls: section.formControls.map((ctrl) => {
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
                  }),
                })),
              };
              return updatedState;
            });

            setDynamicFormData((prev) => {
              const updated = _.cloneDeep(prev);
              updated[addOnControl?.name] = {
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
    // const totalPremiumControl = _.cloneDeep(
    //   formJsonData?.formSections
    //     ?.flatMap((formSection) =>
    //       formSection.formControls?.find(
    //         (control) => control.name === "totalPremium"
    //       )
    //     )
    //     .find(Boolean)
    // );
    // setTimeout(() => {
    //   setPremiumAmount([totalPremiumControl]);
    // }, 100);
  };

  // ! Remove before production if not used
  // const setPortabilityValidationRule = (portabilityValidationRule, control) => {
  //   const addOnControl = formJsonData?.formSections
  //     ?.flatMap((section) => section.formControls)
  //     ?.find((ctrl) => ctrl?.name === control?.name);

  //   const addOnDetailsControl = addOnControl?.subControls?.find(
  //     (ctrl) => ctrl?.name === "addOnDetails"
  //   );

  //   console.log(portabilityValidationRule, "po");

  //   const memberPolicyType = dynamicFormData?.memberPolicyType;

  //   let updatedFormSections = _.cloneDeep(formJsonData.formSections);

  //   updatedFormSections = updatedFormSections.map((section) => {
  //     if (section?.sectionTitle === "Optional Covers") {
  //       section.formControls = section.formControls.map((control) => {
  //         if (control?.name === "accident") {
  //           control.subControls = control.subControls.map((subControl) => {
  //             if (subControl?.name === "addOnDetails") {
  //               subControl.innerSubControls = subControl.innerSubControls.map(
  //                 (innerSubControl) => {
  //                   if (
  //                     innerSubControl?.name !== "demoType" &&
  //                     innerSubControl?.name !== "doneButton"
  //                   ) {
  //                     const matchingMember =
  //                       dynamicFormData?.insuredMemberDetails?.find(
  //                         (insuredMember) =>
  //                           innerSubControl?.name === insuredMember?.relation
  //                       );

  //                     let minSumInsured =
  //                       portabilityValidationRule?.minSumInsured;
  //                     let maxSumInsured =
  //                       portabilityValidationRule?.maxSumInsured;

  //                     const policyRule =
  //                       portabilityValidationRule?.policyRules?.find(
  //                         (rule) => rule?.policyType === memberPolicyType
  //                       );

  //                     if (policyRule?.ageBasedRules && matchingMember) {
  //                       const {
  //                         minAgeThreshold,
  //                         maxAgeThreshold,
  //                         belowMinThreshold,
  //                         aboveMaxThreshold,
  //                       } = policyRule.ageBasedRules;

  //                       const memberAge = parseInt(matchingMember?.memberAge);

  //                       if (memberAge < minAgeThreshold && belowMinThreshold) {
  //                         minSumInsured =
  //                           belowMinThreshold?.minSumInsured || minSumInsured;
  //                         maxSumInsured =
  //                           belowMinThreshold?.maxSumInsured || maxSumInsured;

  //                         console.log(
  //                           addOnDetailsControl,
  //                           " - - ",
  //                           matchingMember,
  //                           " - - ",
  //                           belowMinThreshold?.disabled
  //                         );
  //                         // Disable toggle control

  //                         if (
  //                           innerSubControl?.name === matchingMember?.relation
  //                         ) {
  //                           let memberControlCheckbox =
  //                             innerSubControl?.coreControls?.find(
  //                               (control) => control.name === "memberCheckbox"
  //                             );
  //                           let occupationControl =
  //                             innerSubControl?.coreControls?.find(
  //                               (control) => control.name === "occupation"
  //                             );
  //                           let occupationRiskControl =
  //                             innerSubControl?.coreControls?.find(
  //                               (control) => control.name === "occupationRisk"
  //                             );
  //                           const addOnSumInsuredControl =
  //                             innerSubControl?.coreControls?.find(
  //                               (control) => control.name === "addOnSumInsured"
  //                             );
  //                           if (memberControlCheckbox) {
  //                             memberControlCheckbox.disabled =
  //                               belowMinThreshold?.disabled;
  //                           }
  //                           if (occupationControl) {
  //                             occupationControl.disabled =
  //                               belowMinThreshold?.disabled;
  //                           }
  //                           if (occupationRiskControl) {
  //                             occupationRiskControl.disabled =
  //                               belowMinThreshold?.disabled;
  //                           }
  //                           if (addOnSumInsuredControl) {
  //                             addOnSumInsuredControl.disabled =
  //                               belowMinThreshold?.disabled;
  //                           }
  //                         }
  //                       } else if (
  //                         memberAge > maxAgeThreshold &&
  //                         aboveMaxThreshold
  //                       ) {
  //                         console.log(
  //                           addOnDetailsControl,
  //                           " = = = = ",
  //                           matchingMember,
  //                           "  = = = = = ",
  //                           aboveMaxThreshold?.disabled
  //                         );

  //                         if (
  //                           innerSubControl?.name === matchingMember?.relation
  //                         ) {
  //                           let memberControlCheckbox =
  //                             innerSubControl?.coreControls?.find(
  //                               (control) => control.name === "memberCheckbox"
  //                             );
  //                           let occupationControl =
  //                             innerSubControl?.coreControls?.find(
  //                               (control) => control.name === "occupation"
  //                             );
  //                           let occupationRiskControl =
  //                             innerSubControl?.coreControls?.find(
  //                               (control) => control.name === "occupationRisk"
  //                             );
  //                           const addOnSumInsuredControl =
  //                             innerSubControl?.coreControls?.find(
  //                               (control) => control.name === "addOnSumInsured"
  //                             );
  //                           if (memberControlCheckbox) {
  //                             memberControlCheckbox.disabled =
  //                               aboveMaxThreshold?.disabled;
  //                           }
  //                           if (occupationControl) {
  //                             occupationControl.disabled =
  //                               aboveMaxThreshold?.disabled;
  //                           }
  //                           if (occupationRiskControl) {
  //                             occupationRiskControl.disabled =
  //                               aboveMaxThreshold?.disabled;
  //                           }
  //                           if (addOnSumInsuredControl) {
  //                             addOnSumInsuredControl.disabled =
  //                               aboveMaxThreshold?.disabled;
  //                           }
  //                         }
  //                         // toggleControlState(
  //                         //   addOnDetailsControl,
  //                         //   matchingMember,
  //                         //   aboveMaxThreshold?.disabled
  //                         // );
  //                       }
  //                     }

  //                     // Filter addOnSumInsured options
  //                     innerSubControl.coreControls =
  //                       innerSubControl.coreControls.map((coreControl) => {
  //                         if (coreControl?.name === "addOnSumInsured") {
  //                           const filteredOptions =
  //                             coreControl?.options?.filter(
  //                               (option) =>
  //                                 parseInt(option?.value) >= minSumInsured &&
  //                                 parseInt(option?.value) <= maxSumInsured
  //                             );
  //                           return {
  //                             ...coreControl,
  //                             options: filteredOptions,
  //                           };
  //                         }
  //                         return coreControl;
  //                       });
  //                   }
  //                   return innerSubControl;
  //                 }
  //               );
  //             }
  //             return subControl;
  //           });
  //         }
  //         return control;
  //       });
  //     }
  //     return section;
  //   });

  //   setTimeout(() => {
  //     setFormJsonData((prev) => ({
  //       ...prev,
  //       formSections: updatedFormSections,
  //     }));
  //   }, 0);
  //   // Update formJsonData state
  // };

  const genderRuleValidation = (genderRule, control) => {
    const minAge = genderRule?.minAgeThreshold;
    const addOnControl = _.cloneDeep(control?.[0] ?? {});
    const addOnCoverControl =
      addOnControl?.subControls?.find((sc) => sc?.name === "addOnCover") ||
      null;
    const addOnDetailsControl =
      addOnControl?.subControls?.find((sc) => sc?.name === "addOnDetails") ||
      null;
    const addOnIdControl =
      addOnControl?.subControls?.find((sc) => sc?.name === "addOnId") || null;
    const addOnCoverNameControl =
      addOnControl?.subControls?.find(
        (sc) => sc?.name === "optionalCoverName"
      ) || null;

    let addOnCoverSelected = false;
    let addOnCoverDisabled = false;

    const coverKey = addOnControl?.name; // e.g., "superNCB"

    // local accumulators to write into dynamicFormData
    const updatedAddOnDetails = {}; // per member: [{memberCheckbox: bool},{addOnSumInsured|roomType: value}]
    const updatedCoversByRelation = {}; // relation -> { coverId, value, coverName }

    if (
      addOnDetailsControl &&
      Array.isArray(addOnDetailsControl.innerSubControls)
    ) {
      const updatedMembers = addOnDetailsControl.innerSubControls.map(
        (member) => {
          if (member?.name === "demoType" || member?.name === "doneButton")
            return member;

          const key = member?.name; // relation like "Self"
          const matchingMember = dynamicFormData?.insuredMemberDetails?.find(
            (im) => key === im?.relation
          );
          const isInApplicableMembers = Array.isArray(
            genderRule?.applicableMembers
          )
            ? genderRule.applicableMembers.includes(key)
            : true;

          const coreControls = Array.isArray(member?.coreControls)
            ? _.cloneDeep(member.coreControls)
            : [];

          const memberCheckboxIdx = coreControls.findIndex(
            (c) => c?.name === "memberCheckbox"
          );
          const memberCheckbox =
            memberCheckboxIdx >= 0 ? coreControls[memberCheckboxIdx] : null;

          const addOnSumInsuredIdx = coreControls.findIndex(
            (c) => c?.name === "addOnSumInsured"
          );
          const addOnSumInsuredControl =
            addOnSumInsuredIdx >= 0 ? coreControls[addOnSumInsuredIdx] : null;

          const roomTypeIdx = coreControls.findIndex(
            (c) => c?.name === "roomType"
          );
          const roomTypeControl =
            roomTypeIdx >= 0 ? coreControls[roomTypeIdx] : null;

          const failsGenderOrAge =
            matchingMember &&
            (matchingMember?.memberGender !== genderRule?.applicableGender ||
              (minAge && parseInt(matchingMember?.memberAge, 10) < minAge));

          // Build member’s data entry with existing data fallback
          const existingMemberArray =
            dynamicFormData?.[coverKey]?.addOnDetails?.[key] || [];
          const existingCheckboxObj = existingMemberArray.find((o) =>
            Object.prototype.hasOwnProperty.call(o, "memberCheckbox")
          );
          const existingValueObj = existingMemberArray.find(
            (o) =>
              Object.prototype.hasOwnProperty.call(o, "addOnSumInsured") ||
              Object.prototype.hasOwnProperty.call(o, "roomType")
          );

          let nextMemberCheckbox = existingCheckboxObj?.memberCheckbox ?? false;
          let nextValue =
            existingValueObj?.addOnSumInsured ??
            existingValueObj?.roomType ??
            "";

          if (failsGenderOrAge) {
            if (memberCheckbox) memberCheckbox.disabled = true;
            if (addOnSumInsuredControl) addOnSumInsuredControl.disabled = true;
            if (roomTypeControl) roomTypeControl.disabled = true;

            // Persist that checkbox cannot be selected; keep existing value/checkbox in data
            updatedAddOnDetails[key] = [
              { memberCheckbox: nextMemberCheckbox && false }, // ensure false if disabled is intended
              addOnSumInsuredControl
                ? { addOnSumInsured: nextValue ?? "" }
                : roomTypeControl
                ? { roomType: nextValue ?? "" }
                : {},
            ];

            return { ...member, coreControls };
          }

          // Applicable branch
          if (
            genderRule?.applicableMemberSelected &&
            (genderRule?.applicableMembers ? isInApplicableMembers : true)
          ) {
            if (memberCheckbox) {
              memberCheckbox.value = true;
              nextMemberCheckbox = true;
              addOnCoverSelected = true;
              if (genderRule?.applicableMemberDisabled) {
                memberCheckbox.disabled = true;
                addOnCoverDisabled = true;
              }
            }

            // Compute option value (sumInsured or roomType)
            const computeValue = (ctrl) => {
              if (!ctrl) return null;
              if (
                ctrl.value !== undefined &&
                ctrl.value !== null &&
                ctrl.value !== ""
              )
                return ctrl.value;

              const existingCoverNode = dynamicFormData?.[coverKey];
              const isExistingCoverTrue = !!existingCoverNode?.addOnCover;
              const existingDetails = existingCoverNode?.addOnDetails;

              if (
                isExistingCoverTrue &&
                existingDetails &&
                existingDetails[key]
              ) {
                const arrForMember = existingDetails[key];
                const valueObj = arrForMember.find(
                  (it) => it?.roomType || it?.addOnSumInsured
                );
                const candidate =
                  valueObj?.roomType ?? valueObj?.addOnSumInsured;
                if (
                  candidate !== undefined &&
                  candidate !== null &&
                  candidate !== ""
                )
                  return candidate;
              }

              if (Array.isArray(ctrl?.options) && ctrl.options.length > 0) {
                const first = ctrl.options[0]?.value;
                if (first !== undefined && first !== null && first !== "")
                  return first;
              }

              if (matchingMember?.sumInsured) return matchingMember.sumInsured;
              return null;
            };

            const chosenRoomType = computeValue(roomTypeControl);
            const chosenSumInsured = computeValue(addOnSumInsuredControl);

            if (roomTypeControl && chosenRoomType != null)
              roomTypeControl.value = chosenRoomType;
            if (addOnSumInsuredControl && chosenSumInsured != null)
              addOnSumInsuredControl.value = chosenSumInsured;

            // Persist member’s data entry
            const storedValue =
              roomTypeControl && chosenRoomType != null
                ? { roomType: chosenRoomType }
                : { addOnSumInsured: chosenSumInsured ?? "" };

            updatedAddOnDetails[key] = [
              { memberCheckbox: nextMemberCheckbox },
              storedValue,
            ];

            // Prepare covers update for this relation
            const coverId = addOnIdControl?.value;
            const coverName = addOnCoverNameControl?.value || "";
            const chosenValue = chosenRoomType ?? chosenSumInsured ?? "";
            updatedCoversByRelation[key] = {
              coverId,
              value: chosenValue,
              coverName,
            };
          } else {
            // Not auto-selected: keep existing data; ensure shape is present
            updatedAddOnDetails[key] = [
              { memberCheckbox: nextMemberCheckbox },
              addOnSumInsuredControl
                ? { addOnSumInsured: nextValue ?? "" }
                : roomTypeControl
                ? { roomType: nextValue ?? "" }
                : {},
            ];
          }

          return { ...member, coreControls };
        }
      );

      addOnDetailsControl.innerSubControls = updatedMembers;
    }

    if (addOnCoverControl) {
      addOnCoverControl.value = !!addOnCoverSelected;
      addOnCoverControl.disabled = !!addOnCoverDisabled;
    }

    // 1) Update UI tree
    setFormJsonData((prev) => ({
      ...prev,
      formSections: prev?.formSections?.map((section) => ({
        ...section,
        formControls: section?.formControls?.map((ctrl) => {
          if (ctrl?.name !== addOnControl?.name) return ctrl;
          return {
            ...ctrl,
            subControls: ctrl?.subControls?.map((sc) => {
              if (sc?.name === "addOnCover" && addOnCoverControl)
                return { ...addOnCoverControl };
              if (sc?.name === "addOnDetails" && addOnDetailsControl)
                return { ...addOnDetailsControl };
              if (sc?.name === "addOnId" && addOnIdControl)
                return { ...addOnIdControl };
              if (sc?.name === "optionalCoverName" && addOnCoverNameControl)
                return { ...addOnCoverNameControl };
              return sc;
            }),
          };
        }),
      })),
    }));

    // 2) Update data tree
    setDynamicFormData((prev) => {
      // update addOnCover and addOnDetails for the coverKey
      const nextData = _.cloneDeep(prev);

      // ensure cover node
      if (!nextData[coverKey]) nextData[coverKey] = {};
      // set addOnCover
      if ("addOnCover" in (nextData[coverKey] || {})) {
        nextData[coverKey].addOnCover = !!addOnCoverSelected;
      } else {
        // Some covers store flag as <coverName>Cover (e.g., emiProtectionCover). If so, keep existing,
        // but we still store addOnCover for parity if present in sample covers.
        nextData[coverKey].addOnCover = !!addOnCoverSelected;
      }

      // write addOnDetails by preserving non-member keys like doneButton
      const existingDetails = nextData[coverKey].addOnDetails || {};
      const newDetails = { ...existingDetails, ...updatedAddOnDetails };
      nextData[coverKey].addOnDetails = newDetails;

      // update insuredMemberDetails[].covers
      if (Array.isArray(nextData.insuredMemberDetails)) {
        nextData.insuredMemberDetails = nextData.insuredMemberDetails.map(
          (member) => {
            const rel = member?.relation;
            if (!rel) return member;

            const upd = updatedCoversByRelation[rel];
            if (!upd || !upd.coverId) return member;

            const coversArr = Array.isArray(member.covers)
              ? [...member.covers]
              : [];
            const idx = coversArr.findIndex((c) => c?.coverId === upd.coverId);
            if (idx >= 0) {
              coversArr[idx] = {
                ...coversArr[idx],
                value: upd.value,
                coverName: upd.coverName || coversArr[idx]?.coverName || "",
              };
            } else {
              coversArr.push({
                coverId: upd.coverId,
                value: upd.value,
                coverName: upd.coverName,
              });
            }
            return { ...member, covers: coversArr };
          }
        );
      }

      return nextData;
    });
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
        dynamicFormData?.insuredMemberDetails?.find(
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

      if (dynamicFormData?.tenure && isAnyMemberEligible) {
        addOnControl.visible = dynamicFormData?.tenure == 1 ? false : true;
      } else {
        addOnControl.visible = isAnyMemberEligible;
      }

      disableForAllOtherMembers(control);

      setTimeout(() => {
        setFormJsonData((prevState) => {
          const updatedState = {
            ...prevState,
            formSections: prevState?.formSections?.map((section) => {
              return {
                ...section,
                formControls: section.formControls.map((ctrl) => {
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
                }),
              };
            }),
          };
          return updatedState;
        });
      }, 0);
    });
  };

  // * Implemented proposerCheckValidation directly in the selfCheckRule validation in defaultAddOn function
  // const proposerCheckValidation = (validationRule, control) => {
  //   let addOnControl = _.cloneDeep(control[0]);
  //   let addOnCoverControl = null;
  //   let addOnDetailsControl = null;
  //   addOnControl?.subControls?.forEach((control) => {
  //     if (control?.name === "addOnCover") {
  //       addOnCoverControl = control;
  //     }
  //     if (control?.name === "addOnDetails") {
  //       addOnDetailsControl = control;
  //     }
  //   });

  //   const isSelfPresent = dynamicFormData?.insuredMemberDetails?.some(
  //     (member) => member?.relation === "Self"
  //   );

  //   const applicableRule =
  //     isSelfPresent == true
  //       ? validationRule?.rules?.ifSelfPresent
  //       : validationRule?.rules?.ifSelfNotPresent;

  //   if (!addOnDetailsControl) return;

  //   addOnDetailsControl?.innerSubControls?.map((member, index, arr) => {
  //     if (member.name === "demoType" || member.name === "doneButton") {
  //       return member;
  //     }

  //     const matchingMember = _.cloneDeep(
  //       dynamicFormData?.insuredMemberDetails?.find(
  //         (insuredMember) => member?.name === insuredMember.relation
  //       )
  //     );

  //     // Clone coreControls first
  //     let updatedCoreControls = [...member.coreControls];

  //     const memberControlCheckboxIndex = updatedCoreControls.findIndex(
  //       (control) => control.name === "memberCheckbox"
  //     );

  //     const addOnSumInsuredControlIndex = updatedCoreControls.findIndex(
  //       (control) =>
  //         control.name === "addOnSumInsured" || control.name === "roomType"
  //     );

  //     const memberControlCheckbox =
  //       updatedCoreControls[memberControlCheckboxIndex];
  //     const addOnSumInsuredControl =
  //       updatedCoreControls[addOnSumInsuredControlIndex];
  //     const addOnIdControl = addOnControl?.subControls?.find(
  //       (ctrl) => ctrl?.name === "addOnId"
  //     );
  //     const addOnCoverNameControl = addOnControl?.subControls?.find(
  //       (ctrl) => ctrl?.name === "optionalCoverName"
  //     );

  //     if (memberControlCheckbox) {
  //       if (member?.name == "Self") {
  //         if (applicableRule?.selfDisabled)
  //           memberControlCheckbox.disabled = true;
  //         else memberControlCheckbox.disabled = false;
  //       } else {
  //         if (applicableRule?.otherDisabled)
  //           memberControlCheckbox.disabled = true;
  //         else memberControlCheckbox.disabled = false;
  //       }
  //     }

  //     if (addOnSumInsuredControl && applicableRule.allMembersSelected) {
  //     }

  //     setTimeout(() => {
  //       setFormJsonData((prevState) => {
  //         const updatedState = {
  //           ...prevState,
  //           formSections: prevState?.formSections.map((section) => {
  //             return {
  //               ...section,
  //               formControls: section.formControls.map((ctrl) => {
  //                 if (ctrl?.name === addOnControl?.name) {
  //                   return {
  //                     ...addOnControl, // *Changed ctrl to addOnControl to save the updated control
  //                     subControls: ctrl?.subControls?.map((subCtrl) => {
  //                       if (subCtrl?.name === "addOnCover") {
  //                         return { ...addOnCoverControl };
  //                       }
  //                       if (subCtrl?.name === "addOnDetails") {
  //                         return { ...addOnDetailsControl };
  //                       }
  //                       return subCtrl;
  //                     }),
  //                   };
  //                 }
  //                 return ctrl;
  //               }),
  //             };
  //           }),
  //         };
  //         return updatedState;
  //       });
  //     }, 0);
  //   });
  // };

  global.halfQuotation = async () => {
    console.log("Inside the halfQuotation");
    setOverlayLoading(true);
    const payload = {
      proposalNum: dynamicFormData?.proposalNumber ?? "",
      agentCode: AgentCodeState(),
    };
    console.log("payload", payload);
    try {
      const response = await getHalfQuote(payload);
      if (response) {
        console.log(response, " half quote Response");
        await handleSubmit();
        setOverlayLoading(false);
        Toast.show({
          type: "success",
          text1: `Half Quote generated successfully with application number ${response?.applicationNumber}`,
          swipeable: false,
          visibilityTime: 3000,
          bottomOffset: 100,
          position: "bottom",
        });
      }
    } catch (error) {
      setOverlayLoading(false);
      console.error("Error Calling getHalfQuote Api: ", error.message);
      Toast.show({
        type: "error",
        text1: error?.message || "Error Calling Half Quote Api",
        swipeable: false,
        visibilityTime: 3000,
        bottomOffset: 100,
        position: "bottom",
      });
    }
  };

  global.getFullQuoteViaOfflinePayment = async () => {
    setOverlayLoading(true);
    try {
      let paymentOption = dynamicFormData?.paymentOption;

      try {
        if (
          typeof paymentOption === "string" &&
          paymentOption.trim().startsWith('"') &&
          paymentOption.trim().endsWith('"')
        ) {
          paymentOption = JSON.parse(paymentOption);
        }
      } catch (e) {
        console.warn("Invalid JSON in paymentOption", paymentOption);
      }

      const formData = {
        policyType: "New Business",
        paymentMethod: "offline",
        premiumAmount: (dynamicFormData?.totalPremium || "").toString(),
        instrumentNo: (selectedBtn === "loanPayment"
          ? dynamicFormData?.loanAccountNumber
          : selectedBtn === "bankFundTransfer"
          ? dynamicFormData?.transactionReferanceId
          : dynamicFormData?.chequeNumber || ""
        ).toString(),
        instrumentDate: (
          dynamicFormData?.chequeDate ||
          dynamicFormData?.transactionDate ||
          ""
        ).toString(),
        policyNumber: "".toString(),
        agentCode: AgentCodeState().toString() || "",
        bankName: (dynamicFormData?.bankName || "").toString(),
        bankAccountNumber: (dynamicFormData?.accountNumber || "").toString(),
        IFSC: (dynamicFormData?.ifscCode || "").toString(),
        micrNo: (dynamicFormData?.micrCode || "").toString(),
        instrumentType: (paymentOption || "").toString(),
        source: "Retail".toString(),
        documentId: (fullQuoteDocRelated || "").toString(),
        proposalNum: (dynamicFormData?.proposalNumber || "").toString(),
        productName: dynamicFormData?.productName || "",
      };
      // console.log("formData in getFullQuoteViaOfflinePayment: ", formData);
      let res = await getFullQuoteViaOfflinePayment(formData);
      console.log("getFullQuoteViaOfflinePayment res: ", res);
      if (
        res?.isSuccess === true &&
        res?.data &&
        // (res?.data).length > 0 &&
        Object.keys(res?.data).length > 0
      ) {
        let data = res?.data;
        const proposerFullName = dynamicFormData?.middleName?.trim()
          ? `${dynamicFormData?.firstName} ${dynamicFormData?.middleName} ${dynamicFormData?.lastName}`
          : `${dynamicFormData?.firstName} ${dynamicFormData?.lastName}`;
        const policyData = {
          proposerFullName: proposerFullName || null,
          policyNumber: data?.policyNumber || null,
          policyStatus: data?.policyStatus || null,
          quoteValidFromDate: data?.policyStartDate || null,
          quoteValidToDate: data?.policyEndDate || null,
          ReceiptNumber: data?.receiptNumber || null,
          issuedCustomerId: data?.customerId || null,
          applicationNumber: data?.applicationNumber || null,
        };
        setDynamicFormData((prev) => ({
          ...prev,
          ...policyData,
        }));
      } else {
        // console.log("inside else");
        throw new Error("No Payment Details Found.");
      }
      setOverlayLoading(false);
    } catch (error) {
      setOverlayLoading(false);
      throw new Error(`Error Calling Api: ${error.message}`);
    }
  };

  // global.uploadSelectedDocument = async () => {
  //   const formData = new FormData();
  //   formData.append("Files", selectedFile);
  //   // formData.append("UniqueNumber", "UPP111224233112696");
  //   formData.append("UniqueNumber", "UPP131224060071496");
  //   let response = await uploadDocument(formData);
  //   console.log("response of upload doc ", response);

  //   if (response?.isSuccess) {
  //     console.log("inside getFullQuoteViaOfflinePayment ");
  //     try {
  //       const payload = {
  //         policyType: "New Business",
  //         paymentMethod: "offline",
  //         premiumAmount: "45818",
  //         instrumentNo: "879657",
  //         instrumentDate: "2024-12-10",
  //         policyNumber: "",
  //         agentCode: AgentCodeState(),
  //         bankName: "BHARAT COOPERATIVE BANK MUMBAI LIMITED",
  //         IFSC: "BCBM0000089",
  //         micrNo: "400112063",
  //         instrumentType: "Cheque",
  //         source: "Retail",
  //         documentId: "08E5DF2F5DAB4EC5B57B1A55",
  //         proposalNum: "UPP101224022588227",
  //       };
  //       let res = await getFullQuoteViaOfflinePayment(payload);
  //       // console.log(res);
  //     } catch (error) {
  //       console.error(
  //         "Error Calling getFullQuoteViaOfflinePayment Api: ",
  //         error.message
  //       );
  //     }
  //   }
  // };

  const mappedFormDataFullQuote = (formData) => {
    try {
      let pedWaitingPeriod;
      let hospiCashCoverDetails = [];
      const nomineeAge = calculateAge(formData?.nomineeDob);
      const idNo =
        formData?.aadharIdNo ||
        formData?.passportIdNo ||
        formData?.licenseIdNo ||
        formData?.voterIdNo ||
        formData?.marksheetIdNo ||
        "";
      const mappedData = {
        agentCode: AgentCodeState() || "",
        productName: formData?.productName || "",
        productCode: formData?.productId || "",
        planCode: formData?.planCode || "",
        planName: formData?.productVariant || "",
        proposalNum: formData?.proposalNumber || "",
        policyType: formData?.memberPolicyType || "",
        businessType: formData?.typeOfBusiness || "",
        insuredMemberDetails:
          formData?.insuredMemberDetails?.map((member, index) => {
            const rrtoCover = Array.isArray(member?.covers)
              ? member.covers.find((cover) => cover?.coverId === "RRTO")
              : undefined;

            const chrhSptCover = Array.isArray(member?.covers)
              ? member.covers.find((cover) => cover.coverId === "CHRHSPT")
              : undefined;
            console.log("Chronic cover: ", chrhSptCover);
            let chronicDiseases = "";
            if (chrhSptCover) {
              console.log(
                "productQuestionnaire: ",
                member?.productQuestionnaire
              );
              const productQuestionnaire = [];
              // const productQuestionnaire = JSON.parse(
              //   member?.productQuestionnaire
              // );
              const chronicCare = formData?.chronicCare;
              if (chronicCare && chronicCare?.addOnDetails) {
                const addOnMemberDetails =
                  chronicCare?.addOnDetails?.[member?.relation];
                if (Array.isArray(addOnMemberDetails)) {
                  // Loop through addOnMemberDetails
                  addOnMemberDetails.forEach((detail) => {
                    // Check if the key includes "question" and the object is not empty
                    Object.keys(detail).forEach((key) => {
                      if (
                        key.includes("Question") &&
                        detail[key] &&
                        typeof detail[key] === "object" &&
                        Object.keys(detail[key]).length > 0
                      ) {
                        // Push the valid question object into productQuestionnaire
                        productQuestionnaire.push(detail[key]);
                        Object.keys(detail[key]).forEach((key2) => {
                          if (key2 == "diseaseCode") {
                            chronicDiseases +=
                              chronicDiseases == ""
                                ? `${detail[key][key2]}`
                                : `,${detail[key][key2]}`;
                          }
                        });
                      }
                      if (key.includes("obesityValue")) {
                        Object.keys(detail[key]).forEach((key2) => {
                          if (key2 == "diseaseCode") {
                            chronicDiseases +=
                              chronicDiseases == ""
                                ? `${detail[key][key2]}`
                                : `,${detail[key][key2]}`;
                          }
                        });
                      }
                    });
                  });
                }
              }
              member.productQuestionnaire =
                JSON.stringify(productQuestionnaire);
            } else if (member["chronicDiseases"]) {
              chronicDiseases = member["chronicDiseases"] = Object.keys(
                member.chronicDiseases
              )
                .filter((disease) => member.chronicDiseases[disease]) // Filter diseases with a value of true
                .map(
                  (disease) =>
                    disease.charAt(0).toUpperCase() + disease.slice(1)
                ) // Capitalize the first letter
                .join(",");
            }

            if (
              member?.hospiCashCoverDetails &&
              Array.isArray(member.hospiCashCoverDetails)
            ) {
              hospiCashCoverDetails = member.hospiCashCoverDetails.filter(
                (detail) =>
                  detail.memberCover !== "" && detail.memberCover !== false
              );
            }
            const filteredPolicyDetails =
              member.hasOwnProperty("previousCurrentPolicyDetails") &&
              Array.isArray(member.previousCurrentPolicyDetails) &&
              member?.previousCurrentPolicyDetails
                ?.filter((policy) =>
                  Object.entries(policy).some(
                    ([key, value]) =>
                      key !== "parentQuestionCode" &&
                      value !== "N" &&
                      value !== "" &&
                      value !== undefined
                  )
                )
                ?.map((policy) => {
                  const cleanedPolicy = { ...policy };
                  for (const key in cleanedPolicy) {
                    if (
                      key !== "parentQuestionCode" &&
                      (cleanedPolicy[key] === "" ||
                        cleanedPolicy[key] === undefined)
                    ) {
                      cleanedPolicy[key] = null;
                    }
                  }
                  return cleanedPolicy;
                });

            return {
              relation: member?.relation || "",
              memberRelationCode:
                jsonParse(member.relationshipType, "id") || "",
              memberSalutation: member?.preFix || "",
              firstName: member?.firstName || "",
              middleName: member?.middleName || "",
              lastName: member?.lastName || "",
              height: member?.height || "",
              heightInInches: member?.heightInches || "",
              weight: member?.weight || "",
              memberdob: member?.memberdob || "",
              emailId: member?.emailId || "",
              mobileNumber: member?.mobileNumber || "",
              memberNationality: jsonParse(formData.nationality, "name") || "",
              relationshipType: member.relation || "",
              memberAge: member?.memberAge || "",
              memberGender: member?.memberGender || "",
              memberPincode: member?.pincode || "",
              preExistingDisease: member?.preExistingDisease || "",
              memberIndex: member?.memberIndex ?? "",
              zone: member?.zone || "",
              zoneValue: member?.zoneValue || "",
              state: member?.state || "",
              city: member?.city || "",
              memberType: member?.memberType || "",
              memberSumInsured: member?.sumInsured || "",
              membersumInsuredForPlan: member?.sumInsuredForPlan || "",
              memberannualIncomeForPlan: member?.annualIncomeForPlan || "",
              memberNatureOfDuty:
                jsonParse(member?.productMemberNatureWork, "name") || "",
              // memberOccupation: JSON.parse(member?.productMemberOccupation).value || '',
              // memberOccupation:
              //   member?.productMemberDesignation != ""
              //     ? jsonParse(member?.productMemberDesignation, "value") || ""
              //     : "",
              memberOccupation:
                dynamicFormData?.productName == "Activ Secure"
                  ? member?.productMemberOccupation != ""
                    ? jsonParse(member?.productMemberOccupation, "value") || ""
                    : ""
                  : member?.productMemberDesignation != ""
                  ? jsonParse(member?.productMemberDesignation, "value") || ""
                  : "",
              //memberDesignation: JSON.parse(member?.productMemberDesignation).name || '',
              memberDesignation:
                member?.productMemberOccupation != ""
                  ? jsonParse(member?.productMemberOccupation, "name") || ""
                  : "",
              covers:
                dynamicFormData?.productName === "Activ Secure" &&
                Array.isArray(member?.covers)
                  ? member.covers.map((cover) => {
                      if (
                        cover?.coverId === "ACCD" &&
                        typeof cover?.plan === "string"
                      ) {
                        try {
                          const parsedPlan = JSON.parse(cover.plan);
                          if (parsedPlan?.name === "PA Premier") {
                            return {
                              ...cover,
                              plan: JSON.stringify({
                                ...parsedPlan,
                                value: "4111000005",
                              }),
                            };
                          }
                        } catch {}
                      }
                      return cover;
                    })
                  : Array.isArray(member?.covers)
                  ? member.covers
                  : [],
              productQuestionnaire: member?.productQuestionnaire || "[]",
              memberRoomCategory: rrtoCover
                ? rrtoCover.value
                : member?.memberRoomCategory || "",
              pedWaitingPeriod: member?.pedWaitingPeriod || "", // !Might need changes.
              chronicDisease: chronicDiseases || "",
              deductibleAmount: member?.deductibleAmount || "",
              previousPolicyDetails: member?.previousPolicyDetails || [],
              hospiCashCoverDetails: hospiCashCoverDetails || [],
              activePolicyDetails: member?.activePolicyDetails || [],
              personalHabitDetail: member?.personalHabitDetail || "",
              isSmoking: member.isSmoking || "",
              isTobacco: member.isTobacco || "",
              alcohol: member.alcohol || "",
              previousCurrentPolicyDetails:
                filteredPolicyDetails?.length > 0 ? filteredPolicyDetails : "",
              loanAccountNumber: member?.loanAccountNumber || "",
              loanPrincipalOutstanding: member?.loanPrincipalOutstanding || "",
            };
          }) || [],
        CKYCNo: formData?.ckycNo || "",
        pennyDropVerify: formData?.pennyDropVerify || "",
        pennyDropBankAccountNo: formData?.pennyDropBankAccountNo,
        pennyDropIFSCCode: formData?.pennyDropIFSCCode,
        pennyDropNameMatch: formData?.pennyDropNameMatch,
        QuoteId: formData?.quoteId || "QE0041569122412",
        LeadId: formData?.leadNumber || "",
        proposerSalutation: formData?.preFix || "",
        proposerFirstName: formData?.firstName || "",
        proposerMiddleName: formData?.middleName || "",
        proposerLastName: formData?.lastName || "",
        proposerDob: formData?.memberDobProposer || "",
        proposerAge: formData?.memberAgeProposer || "",
        proposerGender: formData?.proposerGender || "",
        proposerMobileNumber: formData?.mobileNumber || "",
        proposerWhatsAppNo: formData?.whatsappNo || formData?.mobileNumber,
        proposerAddress1: formData?.permanentAddress1 || "",
        proposerAddress2: formData?.permanentAddress2 || "",
        proposerAddress3: formData?.permanentAddress3 || "",
        correspondingAddress1: formData?.proposerAddress1 || "",
        correspondingAddress2: formData?.proposerAddress2 || "",
        correspondingAddress3: formData?.proposerAddress3 || "",
        isCorrespondingAddressSameAsProposerAddress:
          formData?.addressTitle1 || false,
        proposerBenefitTopUpPlanFlag: formData?.benefitTopUpPlan || "",
        proposerBenefitTopUpSelectedPlan: formData?.planName
          ? jsonParse(formData?.planName, "value") || ""
          : "",
        proposerCity: formData?.city || "",
        proposerState: formData?.state || "",
        proposerEmailId: formData?.emailId || "",
        proposerPincode: formData?.proposerPincode || "",
        correspondingPincode: formData?.correspondentPincode || "",
        idProof: jsonParse(formData?.idProof, "value") || "",
        idNo: idNo || "",
        proposerAnnualIncome: formData?.annualIncome || "",
        // proposerOccupation: this.jsonParse(formData?.occupation, 'value') || '',
        proposerOccupation: formData?.occupation
          ? jsonParse(formData?.occupation, "value") || ""
          : "",
        proposerEducation: jsonParse(formData?.educationDetails, "id") || "",
        proposerPANNo: formData?.panNo || "",
        gstDetails: jsonParse(formData?.gstDetails, "value") || "",
        gstIn: formData?.gstIn || "",
        proposerMaritalStatus:
          jsonParse(formData?.maritalStatus, "value") || "",
        ifPEP: formData?.isPep || "",
        proposerNationality: jsonParse(formData.nationality, "name") || "",
        nomineeFirstName: formData?.nomineeFirstName || "",
        nomineeMidleName: formData?.nomineeMiddleName || "",
        nomineeLastName: formData?.nomineeLastName || "",
        nomineeRelation:
          jsonParse(formData?.nomineeRelationWithProposer, "name") || "",
        nomineeRelationCode:
          jsonParse(formData?.nomineeRelationWithProposer, "value") || "",
        nomineeContactNumber: formData?.nomineeContactNo || "",
        nomineeAddress: formData?.nomineeAddress || "",
        nomineeDob: formData?.nomineeDob || "",
        nomineeAge: nomineeAge.toString() || "",
        NameofAccountHolder: formData?.firstName || "",
        accountNumber: formData?.accountNumber || "",
        // accountType: jsonParse(formData?.accountType, "value") || "",
        accountType:
          partnerId == "45"
            ? jsonParse(formData?.accountCategory, "value") || ""
            : jsonParse(formData?.accountType, "value") || "",
        bankAccountType: jsonParse(formData?.accountType, "name") || "",
        bankCity: jsonParse(formData?.bankCity, "name") || "",
        bankBranch: jsonParse(formData?.bankBranch, "name") || "",
        paymentMode: selectedBtn || "",
        chequeNumber: formData?.chequeNumber || "",
        chequeDate: formData?.chequeDate || "",
        bankName: formData?.bankName
          ? jsonParse(formData?.bankName, "name") || ""
          : "",
        ifscCode: formData?.ifscCode || "",
        micrNo: formData?.micrCode || "",
        premiumAmount: formData?.totalPremium || "",
        selectedTenure: parseInt(formData?.tenure).toString() || "",
        paymentDate: new Date().toISOString().split("T")[0] || "",
        paymentCollectionMode: formData.paymentOption || "",
        paymentByRelationship: "Self",
        payerName: formData?.accountHolderName || "",
        paymentBy: "customer",
        PaymentGatewayName: formData?.PaymentGatewayName || "",
        familySize: formData?.familySize || "1A",
        appointeeName: formData?.appointeeName || "",
        appointeeMobileNumber: formData?.appointeeContactNo || "",
        appointeeRelationCode: formData?.appointeeRelationWithNominee
          ? jsonParse(formData.appointeeRelationWithNominee, "value")
          : "",
        lrFlag: formData?.lrFlag || "",
        affiliateEmployeeId: formData?.affiliateEmployeeId || "",
        isAffiliateEmployee: formData?.isAffiliateEmployee || "",
        nameOfTheAffiliate: formData?.nameOfTheAffiliate
          ? jsonParse(formData?.nameOfTheAffiliate, "name")
          : "",
        employeeId: formData?.employeeId || "",
        refCode1: formData?.refCode1 || formData?.lgCode || "",
        refCode2:
          formData?.refCode2 || formData?.crmCode || formData.cifCode || "",
        refCode3:
          formData?.refCode3 ||
          formData?.dcbLeadId ||
          formData?.newGenApplication ||
          "",
        refCode6: formData?.refCode6 || "",
        SPID: formData?.spCode || "",
        isFlsAgent: formData?.isFlsLogin || false,
        flsAgentCode: formData?.agentId || "",
        ReferenceLeadId: formData?.leadId || "",
        Tokenized_Customer_Id: formData?.tokenized_Customer_Id || "",
        bankAgentCode: AgentCodeState() || "",
        nomineeAccountHolderName: formData?.nomineeAccountHolderName || "",
        nomineeAccountNumber: formData?.nomineeAccountNumber || "",
        nomineeBankName: formData?.nomineeBankName
          ? jsonParse(formData?.nomineeBankName, "name")
          : "",
        nomineeIfscCode: formData?.nomineeIfscCode || "",
        nomineeMicrCode: formData?.nomineeMicrCode || "",
        nomineeAccountType: formData?.nomineeAccountType
          ? jsonParse(formData?.nomineeAccountType, "value")
          : "",
        nomineeBankAccountType: formData?.nomineeAccountType
          ? jsonParse(formData?.nomineeAccountType, "name")
          : "",
        nomineeBankCity: formData?.nomineeBankCity
          ? jsonParse(formData?.nomineeBankCity, "name")
          : "",
        nomineeBankBranch: formData?.nomineeBankBranch
          ? jsonParse(formData?.nomineeBankBranch, "name")
          : "",
        gstExemptionFlag: formData?.gstExemptionFlag || false,
        internationalContactNumber: formData?.internationalContactNumber || "",
        internationalAddress: formData?.internationalAddress || "",
        isBanca: "",
        status: formData?.status || "",
        isEiaAvailable: formData?.EIAaccount || "",
        applyEiaWith: formData?.EIARepository || "",
        eiaNumber: formData?.EIANumber || "",
        applyEia: formData?.EIAaccount == "N" ? "Y" : "N",
      };
      // console.log("mappedData HEY", mappedData);
      return JSON.stringify(mappedData);
    } catch (error) {
      console.error("Error in mappedFormDataFullQuote: ", error);
      return null;
    }
  };

  global.changeChronicCondition = (props) => {
    const key = props[0];
    const value = props[1];
    handleFormDataChangeFunction(key, value);

    let control = null;
    if (props?.length > 2) {
      control = props[2];
    }

    // eventValue = this.dynamicFormGroup.get('typeOfBusiness')?.value || control.value; // !Needs to be confirmed

    if (
      value &&
      AgentPortabilityAndCategoryDetails()?.isMaxPlusPortEnabled &&
      value == "Roll Over"
    ) {
      setIsPortAndChronicValueChanged(true);
    }

    let otherControlName = control?.otherControlName;

    if (
      value == "Roll Over" &&
      !AgentPortabilityAndCategoryDetails()?.isMaxPlusPortEnabled
    ) {
      if (otherControlName) {
        setTimeout(() => {
          setDynamicFormData((prev) => ({
            ...prev,
            [otherControlName]: "N",
          }));
          setFormJsonData((prevState) => {
            const updatedState = {
              ...prevState,
              formSections: prevState?.formSections?.map((section) => {
                return {
                  ...section,
                  formControls: section.formControls.map((formControl) => {
                    if (formControl.name === otherControlName) {
                      return {
                        ...formControl,
                        visible: false,
                      };
                    }
                    return formControl;
                  }),
                };
              }),
            };
            return updatedState;
          });
        }, 0);
      }
    } else {
      setTimeout(() => {
        setFormJsonData((prevState) => {
          const updatedState = {
            ...prevState,
            formSections: prevState?.formSections?.map((section) => {
              return {
                ...section,
                formControls: section.formControls.map((formControl) => {
                  if (formControl.name === otherControlName) {
                    return {
                      ...formControl,
                      visible: true,
                    };
                  }
                  return formControl;
                }),
              };
            }),
          };
          return updatedState;
        });
      }, 0);
    }
  };

  global.insertFullQuoteJson = async () => {
    // console.log("in the insertFullQuoteJson", dynamicFormData?.proposalNumber);
    try {
      console.log("insertFullQuoteJson 18147");
      let payload = {
        proposalNum: dynamicFormData?.proposalNumber,
        fullQuoteJson: mappedFormDataFullQuote(dynamicFormData),
      };
      // console.log("payload in insert full quote", payload);
      let res = await insertFullQuoteJsonApi(payload);
      console.log("insertFullQuoteJson res ", res);
    } catch (error) {
      console.error("Error Calling insertFullQuoteJson Api: ", error.message);
      throw new Error(error.message);
    }
  };

  // const [bankNames, setBankNames] = useState([]);
  // const [bankCity, setBankCity] = useState([]);
  // const [bankBranch, setBankBranch] = useState([]);

  // useEffect(() => {
  //   console.log("bankNames.......\n", bankNames);
  // }, [bankNames]);

  global.getAllBankDetails = async (props) => {
    let control = props[0];

    const url = apisUrls.GET_BANK_NAMES;
    //Demo: Selected Axis
    try {
      const response = await fetchWithEncryption(url, {
        method: "GET",
      });
      // setBankNames(response?.data);
      setOptions(response?.data, control.name);
    } catch (error) {
      console.error("Error fetching Bank Names, ", error.message);
    }
  };

  global.getBankCity = async (type) => {
    try {
      let obj = type[1]; // ! changed 0 to 1
      const key = type[0]; // ! changed 1 to 0
      obj = JSON.parse(obj);

      handleFormDataChangeFunction(key, obj.value);

      const payload = { cityName: "", bankName: obj.id };
      setOverlayLoading(true);

      const bankCity = await getBankCity(payload);

      // Removing empty objects from the data.
      const filteredBankCity = bankCity?.filter(
        (item) => Object.keys(item).length > 0
      );

      setOptions(filteredBankCity, "bankCity");
    } catch (error) {
      console.error("Error in getBankCity:", error);
    } finally {
      setOverlayLoading(false);
    }
  };

  global.getBranchDetails = async (type) => {
    try {
      let obj = type[1]; // ! changed 0 to 1
      const key = type[0]; // ! changed 1 to 0
      obj = JSON.parse(obj);

      handleFormDataChangeFunction(key, JSON.stringify(obj));

      const payload = { bankName: dynamicFormData?.bankName, cityName: obj.id };

      setOverlayLoading(true);

      let branchDetails = await getBranchDetails(payload);
      branchDetails = branchDetails?.map((item) => {
        if (!item.hasOwnProperty("value")) {
          return { ...item, value: item.name }; // Adding value key with name as value
        }
        return item;
      });

      setOptions(branchDetails, "bankBranch");
    } catch (error) {
      console.error("Error in getBranchDetails:", error);
    } finally {
      setOverlayLoading(false);
    }
  };

  global.setIfscCode = async (type) => {
    let obj = type[1]; // ! changed 0 to 1
    const key = type[0]; // ! changed 1 to 0
    const parentControl = type[2];
    obj = JSON.parse(obj);
    const ifscCode = obj?.id;

    const updates = {
      [key]: JSON.stringify(obj),
      micrCode: /^\d+$/.test(obj?.value) ? obj.value : "", // Ensure micrCode is numeric, getting value as "NUM" in uat & "BANK_NAME" in prod
      ifscCode: ifscCode,
    };

    const control = findFormControlByName(
      parentControl?.otherControlName ?? "ifscCode"
    );

    if (control) {
      changeMainFormDependentControls(control, true);
    }

    setDynamicFormData((prevState) => {
      const updatedState = { ...prevState };
      Object.keys(updates).forEach((key) => {
        updatedState[key] = updates[key];
      });
      return updatedState;
    });
  };

  global.getProposerRelationship = async () => {
    const url = apisUrls.GET_PROPOSER_RELATIONSHIPS;
    const payload = {
      productId: productId.toString(),
      policyType:
        dynamicFormData?.memberPolicyType != ""
          ? dynamicFormData?.memberPolicyType
          : "Multi Individual",
    };
    try {
      const response = await fetchWithEncryption(url, {
        method: "POST",
        body: JSON.stringify(payload),
      });
      setFormJsonData((prevState) => {
        return {
          ...prevState,
          formSections: prevState?.formSections?.map((section) => {
            return {
              ...section,
              formControls: section?.formControls?.map((control) => {
                if (control.name === "insuredMembers") {
                  // console.log(
                  //   "Select Checkbox Options",
                  //   isResumeJourney,
                  //   isResumeJourney
                  //     ? control?.selectCheckboxOptions
                  //     : response.data.relationShip
                  // );
                  return {
                    ...control,
                    selectCheckboxOptions: isResumeJourney
                      ? control?.selectCheckboxOptions?.length > 0
                        ? control?.selectCheckboxOptions
                        : response.data.relationShip
                      : response.data.relationShip,
                  };
                }
                return control;
              }),
            };
          }),
        };
      });
    } catch (error) {
      console.error("\nError calling getproposerrelationships api ");
    }
  };

  useEffect(() => {
    function applyDisabledMembersToFormJSON(formJSON, coverSelections) {
      if (!formJSON?.formSections?.length) return formJSON;

      // Step 1: Flatten all covers into a name → reference map
      const coverMap = {};

      formJSON.formSections.forEach((section) => {
        section.formControls.forEach((cover) => {
          coverMap[cover.name] = cover;
        });
      });

      // Step 2: Iterate through all covers and apply disabling to dependents
      Object.entries(coverMap).forEach(([sourceCoverName, sourceCover]) => {
        const selectedMembers = coverSelections[sourceCoverName];
        if (!Array.isArray(selectedMembers) || selectedMembers.length === 0)
          return;

        const dependents = sourceCover?.dependentAddOnControls || [];
        dependents.forEach((dependent) => {
          const dependentName = dependent?.dependentAddOnName;
          const dependentCover = coverMap[dependentName];
          if (!dependentCover) return;

          const addOnDetailsControl = dependentCover?.subControls?.find(
            (ctrl) => ctrl.name === "addOnDetails"
          );
          if (!addOnDetailsControl?.innerSubControls) return;

          addOnDetailsControl?.innerSubControls?.forEach((memberControl) => {
            if (selectedMembers?.includes(memberControl?.name)) {
              memberControl.coreControls = memberControl?.coreControls?.map(
                (coreControl) => {
                  if (
                    coreControl?.name === "memberCheckbox" ||
                    coreControl?.name === "addOnSumInsured"
                  ) {
                    return {
                      ...coreControl,
                      disabled: true,
                    };
                  }
                  return coreControl;
                }
              );
              // console.log(
              //   "Disabling member control:",
              //   memberControl.name,
              //   memberControl,
              //   "for cover:",
              //   sourceCoverName,
              //   selectedMembers
              // );
            }
          });
        });
      });

      return formJSON;
    }

    if (
      formJsonData?.formTitle === "Total Premium" &&
      sourcePage === "GetQuotes"
    ) {
      const coverSelections = {};

      for (const [key, value] of Object.entries(dynamicFormData)) {
        // Check if it's a cover

        if (
          typeof value === "object" &&
          value?.addOnCover === true &&
          value?.addOnDetails
        ) {
          const selectedMembers = [];

          for (const [member, memberDetails] of Object.entries(
            value.addOnDetails
          )) {
            if (
              Array.isArray(memberDetails) &&
              memberDetails.some((entry) => entry.memberCheckbox === true)
            ) {
              selectedMembers.push(member);
            }
          }

          // Only add if there are selected members
          if (selectedMembers.length > 0) {
            coverSelections[key] = selectedMembers;
          }
        }
      }

      // console.log("Cover Selections:", coverSelections);

      setTimeout(() => {
        const updatedFormJSON = applyDisabledMembersToFormJSON(
          formJsonData,
          coverSelections
        );
        // console.log("Updated Form JSON:", updatedFormJSON);
        setFormJsonData(updatedFormJSON);
      }, 100);
    }
  }, [formJsonData?.formTitle]);

  global.disableSelectedMembersInDependent = (
    dependentAddOnControls,
    selectedMember,
    checkboxSelect,
    coverName = null
  ) => {
    if (!dependentAddOnControls || !selectedMember) return;

    if (coverName && coverName == "accident") {
      setDynamicFormData((prevData) => {
        const updatedData = _.cloneDeep(prevData);
        const occupation = updatedData?.["accident"]?.addOnDetails?.[
          selectedMember
        ]?.find((m) => m?.occupation)?.occupation;
        const occupationRisk = updatedData?.["accident"]?.addOnDetails?.[
          selectedMember
        ]?.find((m) => m?.occupationRisk)?.occupationRisk;
        const occupationValue = occupation
          ? jsonParse(occupation, "value")
          : "";
        const occupationRiskValue = occupationRisk
          ? jsonParse(occupationRisk, "id")
          : "";
        const annualIncome =
          updatedData?.insuredMemberDetails?.find(
            (member) => member?.relation == selectedMember
          )?.annualIncome || "";

        const isEligible =
          occupationRiskValue != "3" &&
          annualIncome != "" &&
          occupationValue != "O464" &&
          occupationRiskValue != "" &&
          occupationValue != "";

        let shouldEnableAddOnCover = false;

        dependentAddOnControls?.forEach((addon) => {
          const depCoverName = addon?.dependentAddOnName;
          const addOnDetails =
            updatedData?.[depCoverName]?.["addOnDetails"]?.[selectedMember];

          if (checkboxSelect && Array.isArray(addOnDetails)) {
            shouldEnableAddOnCover = true;

            // Update selectedMember's checkbox and sum insured
            addOnDetails.forEach((field) => {
              if (
                "memberCheckbox" in field &&
                depCoverName !== "temporaryTotalDisablementBenefit"
              ) {
                field.memberCheckbox = true;
              } else if (
                "memberCheckbox" in field &&
                depCoverName === "temporaryTotalDisablementBenefit"
              ) {
                field.memberCheckbox = isEligible;
              }
              if ("addOnSumInsured" in field) {
                const coverControl = formJsonData?.formSections
                  ?.flatMap((section) => section.formControls || [])
                  ?.find((control) => control?.name === depCoverName);

                const options = coverControl?.subControls
                  ?.find((sub) => sub?.name === "addOnDetails")
                  ?.innerSubControls?.find(
                    (inner) => inner?.name === selectedMember
                  )
                  ?.coreControls?.find(
                    (core) => core?.name === "addOnSumInsured"
                  )?.options;

                if (Array.isArray(options) && options.length) {
                  const maxOption = options.reduce((prev, curr) =>
                    curr?.value > prev?.value ? curr : prev
                  );
                  field.addOnSumInsured = maxOption?.value ?? "";
                }
              }

              if ("weeklyCashLimit" in field) {
                const coverControl = formJsonData?.formSections
                  ?.flatMap((section) => section?.formControls || [])
                  ?.find((control) => control?.name === depCoverName);

                const options = coverControl?.subControls
                  ?.find((sub) => sub?.name === "addOnDetails")
                  ?.innerSubControls?.find(
                    (inner) => inner?.name === selectedMember
                  )
                  ?.coreControls?.find(
                    (core) => core?.name === "weeklyCashLimit"
                  )?.options;

                if (Array.isArray(options) && options.length) {
                  const maxOption = options.reduce((prev, curr) =>
                    curr?.value > prev?.value ? curr : prev
                  );
                  field.weeklyCashLimit = maxOption?.value ?? "";
                }
              }
            });

            // Also set outer addOnCover = true
            const outerFields = updatedData?.[depCoverName];
            if (outerFields && outerFields?.hasOwnProperty("addOnCover")) {
              outerFields.addOnCover = true;
            }
          }

          const form = _.cloneDeep(formJsonData);
          setTimeout(() => {
            form?.formSections?.forEach((section) => {
              section?.formControls?.forEach((controls) => {
                if (controls?.name === depCoverName && checkboxSelect) {
                  global.updateCoversWithSubControl(
                    controls?.subControls,
                    updatedData[depCoverName]?.["addOnDetails"],
                    controls?.name
                  );
                }
              });
            });
          }, 0);
        });

        return updatedData;
      });
    }

    // formJsonData?.formSections.forEach((section) => {
    //   section.formControls.forEach((controls) => {
    //     if (
    //       dependentAddOnControls?.some(
    //         (item) => item.dependentAddOnName === controls?.name
    //       )
    //     ) {
    //       controls?.subControls?.forEach((subControl) => {
    //         subControl?.innerSubControls?.forEach((innerSubControl) => {
    //           if (innerSubControl?.name === selectedMember) {
    //             innerSubControl?.coreControls?.forEach((coreControl) => {
    //               if (coreControl?.name === "memberCheckbox") {
    //                 if (checkboxSelect) {
    //                   coreControl.disabled = true;
    //                 } else {
    //                   coreControl.disabled = false;
    //                 }
    //               } else if (coreControl?.name === "addOnSumInsured") {
    //                 if (checkboxSelect) {
    //                   coreControl.disabled = true;
    //                 } else {
    //                   coreControl.disabled = false;
    //                 }
    //               }
    //             });
    //           }
    //         });
    //       });
    //     }
    //   });
    // });
    setFormJsonData((prevFormJsonData) => {
      const updatedSections = prevFormJsonData?.formSections?.map((section) => {
        const updatedFormControls = section.formControls?.map((controls) => {
          const isDependent = dependentAddOnControls?.some(
            (item) => item.dependentAddOnName === controls?.name
          );

          if (!isDependent) return controls;

          const updatedSubControls = controls?.subControls?.map(
            (subControl) => {
              const updatedInnerSubControls = subControl?.innerSubControls?.map(
                (innerSubControl) => {
                  if (innerSubControl?.name !== selectedMember)
                    return innerSubControl;

                  const updatedCoreControls =
                    innerSubControl?.coreControls?.map((coreControl) => {
                      if (
                        coreControl?.name === "memberCheckbox" ||
                        coreControl?.name === "addOnSumInsured"
                      ) {
                        return {
                          ...coreControl,
                          disabled: !!checkboxSelect, // force boolean
                        };
                      }
                      return coreControl;
                    });

                  return {
                    ...innerSubControl,
                    coreControls: updatedCoreControls,
                  };
                }
              );

              return {
                ...subControl,
                innerSubControls: updatedInnerSubControls,
                disabled:
                  subControl?.disabled ||
                  (selectedMember && checkboxSelect && coverName == "accident"),
              };
            }
          );

          return {
            ...controls,
            subControls: updatedSubControls,
          };
        });

        return {
          ...section,
          formControls: updatedFormControls,
        };
      });

      return {
        ...prevFormJsonData,
        formSections: updatedSections,
      };
    });
  };

  const handleScroll = (event) => {
    const offset = event.nativeEvent.contentOffset.y;
    setScrollOffset(offset);
  };

  const handleFormDataChange = (key, value) => {
    setDynamicFormData((prevData) => ({
      ...prevData,
      [key]: value,
    }));

    if (errors[key]) {
      setErrors((prevErrors) => ({ ...prevErrors, [key]: false }));
    }
  };

  const handleCheckBoxChange = (checkboxObject) => {
    setCheckedStates((prevCheckedStates) => {
      const key = formJsonData?.formSections?.[formIndex]?.sectionTitle;
      const currentValues = prevCheckedStates[key] || [];

      // This is a check to know if the object already exists in the array
      const existingIndex = currentValues.findIndex(
        (item) => item.name === checkboxObject.name
      );

      let updatedCheckedStates;

      if (existingIndex > -1) {
        // If it exists, remove it (toggle off)
        updatedCheckedStates = {
          ...prevCheckedStates,
          [key]: currentValues.filter((_, index) => index !== existingIndex),
        };
      } else {
        // If it doesn't exist, add it to the array
        updatedCheckedStates = {
          ...prevCheckedStates,
          [key]: [...currentValues, checkboxObject],
        };
      }

      // this call is to update the form data
      handleFormDataChangeFunction(key, updatedCheckedStates[key]);

      return updatedCheckedStates;
    });
  };

  const handleAddMore = () => {
    // if (formMemberData && formMemberData.length > 0) {
    //   setCheckedStates(new Array(formMemberData.length).fill(false));
    // }
  };

  const renderMemberDetailsItem = ({ item, index }) => (
    <View key={item.id} style={{ marginVertical: 8 }}>
      <CheckBoxInput
        checked={checkedStates[index]}
        setChecked={handleCheckBoxChange}
        item={item}
      />
    </View>
  );

  const feedbackSubmit = async (selectedStars, selectedItem, feedback) => {
    try {
      let payload = {
        agentCode: AgentCodeState(),
        rating: selectedStars,
        remarks: feedback != "" ? `${selectedItem}:${feedback}` : selectedItem,
        customerId: "",
      };
      console.log("Payload in feedback :::: ", payload);
      const res = await feedbackApi(payload);
    } catch (error) {
      console.error("Error submiting feedback, ", error.message);
    }
  };

  //REVIEW : It works, but might be wrong
  // useEffect(() => {
  //   const fetchMemberDetailsData = async () => {
  //     const url = "https://usp.monocept.ai/yatra/api/getproposerrelationships";
  //     const bodyData = {
  //       policyType: policyType,
  //     };

  //     try {
  //       const response = await fetch(url, {
  //         method: "POST",
  //         headers: {
  //           "Content-Type": "application/json",
  //         },
  //         body: JSON.stringify(bodyData),
  //       });

  //       if (!response.ok) {
  //         throw new Error("Network response was not ok");
  //       }

  //       const jsonResponse = await response.json();

  //       if (jsonResponse.success) {
  //         setFormMemberData(jsonResponse.data.relationShip);
  //       } else {
  //         throw new Error("API call failed, no valid data received");
  //       }
  //     } catch (err) {
  //       setFormMemberData(null);
  //     }
  //   };

  //   // fetchMemberDetailsData();
  // }, [policyType]);

  // useEffect(() => {
  //   if (dynamicFormData?.memberPolicyType) {
  //     const policyTypeArray = Array.isArray(dynamicFormData.memberPolicyType)
  //       ? dynamicFormData.memberPolicyType
  //       : [dynamicFormData.memberPolicyType];

  //     handlePolicyTypeChange(policyTypeArray);
  //   }
  // }, []);

  useEffect(() => {
    const { productType, productVariant, insuredMembers } =
      dynamicFormData || {};

    const hasAnyInsuredMember =
      sourcePage?.name !== "MyLeads" && sourcePage?.flag !== "Open"
        ? Object.values(insuredMembers || {}).some(Boolean)
        : false;

    const isSpecialProduct =
      productType === "GHS" ||
      productType === "AS" ||
      productVariant === "Preferred 1";

    const shouldProceed =
      (isSpecialProduct && !hasAnyInsuredMember) ||
      (!["GHS", "AS"].includes(productType) &&
        productVariant !== "Preferred 1");

    if (dynamicFormData?.memberPolicyType && shouldProceed) {
      setIsResumeJourney(false);
      getProposerRelationship();
    }
  }, [dynamicFormData?.memberPolicyType]);

  global.changePreviousCurrentPolicyDetails = async (
    selectedDependentControl,
    insuredMemberIndex
  ) => {
    // console.log("here hey", selectedDependentControl, insuredMemberIndex);
    if (selectedDependentControl?.value === "N") {
      setDynamicFormData((prev) => {
        const updatedFormData = {
          ...prev,
          insuredMemberDetails: prev?.insuredMemberDetails?.map(
            (member, index) => {
              if (index === insuredMemberIndex) {
                const updatedParentArray = [
                  ...(member["previousCurrentPolicyDetails"] || []),
                ];

                updatedParentArray.splice(1);
                const newDemoClaim = Object.fromEntries(
                  Object.entries(updatedParentArray[0] || {}).map(
                    ([key, value]) => {
                      if (key == "parentQuestionCode" || value == "N") {
                        return [key, value];
                      } else if (value == "Y") {
                        return [key, "N"];
                      } else {
                        return [key, ""];
                      }
                    }
                  )
                );
                updatedParentArray[0] = newDemoClaim;

                return {
                  ...member,
                  previousCurrentPolicyDetails: updatedParentArray,
                };
              }
              return member;
            }
          ),
        };
        return updatedFormData;
      });
    }
    changeMainFormDependentControls(
      selectedDependentControl,
      null,
      null,
      null,
      selectedTab + 1
    );
  };

  global.alterOccupationAndNatureOfDuty = async (props) => {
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
      formJsonData?.formSections?.forEach((section) => {
        section?.formControls?.forEach((control) => {
          if (control?.name === coverName) {
            control?.subControls?.forEach((subControl) => {
              if (subControl?.name === "addOnDetails") {
                subControl?.innerSubControls?.forEach((innerArray) => {
                  if (innerArray?.name === member) {
                    innerArray?.coreControls?.forEach((coreControlItem) => {
                      if (coreControlItem?.name === "occupationRisk") {
                        const coreControlItemCopy =
                          _.cloneDeep(coreControlItem);
                        coreControl = coreControlItemCopy;
                      }
                    });
                  }
                });
              }
            });
          }
        });
      });

      const matchingOption = coreControl.options.find((option) =>
        memberOccupation.toLowerCase() === "house wife/husband"
          ? option.name.toLowerCase() === "housewife"
          : option.name.toLowerCase() === memberOccupation.toLowerCase()
      );

      if (matchingOption) {
        const riskValue = JSON.stringify(matchingOption);
        // console.log(riskValue, "riskvalue");
        setDynamicFormData((prev) => {
          const currentMemberData =
            prev[coverName]?.addOnDetails?.[member] || [];

          const updatedMemberData = currentMemberData.map((item) => {
            if (item.hasOwnProperty("occupationRisk")) {
              return { ...item, occupationRisk: riskValue };
            }
            return item;
          });

          return {
            ...prev,
            [coverName]: {
              ...prev[coverName],
              addOnDetails: {
                ...prev[coverName]?.addOnDetails,
                [member]: updatedMemberData,
              },
            },
          };
        });
      }
    } else {
      setDynamicFormData((prev) => {
        const currentMemberData = prev[coverName]?.addOnDetails?.[member] || [];

        const updatedMemberData = currentMemberData.map((item) => {
          if (item.hasOwnProperty("occupationRisk")) {
            return { ...item, occupationRisk: "" };
          }
          return item;
        });

        return {
          ...prev,
          [coverName]: {
            ...prev[coverName],
            addOnDetails: {
              ...prev[coverName]?.addOnDetails,
              [member]: updatedMemberData,
            },
          },
        };
      });
    }
  };

  global.getSumInsured = async (props) => {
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
    const memberWithIncome = dynamicFormData?.insuredMemberDetails?.find(
      (m) => m?.annualIncome !== ""
    );

    if (memberWithIncome) {
      proposer = memberWithIncome?.relation;
    }

    if (isPostControlMethod === false) {
      if (member === proposer) {
        let updatedCover = _.cloneDeep(dynamicFormData?.[coverName]);

        const updatedAddOnDetails = Object.fromEntries(
          Object.entries(updatedCover?.addOnDetails)?.map(
            ([memberKey, memberValue]) => {
              if (memberKey !== proposer) {
                return [
                  memberKey,
                  memberValue?.map((ctrl) => {
                    if (ctrl.hasOwnProperty("plan")) {
                      return {
                        ...ctrl,
                        plan: "",
                      };
                    }
                    return ctrl;
                  }),
                ];
              }
              return [memberKey, memberValue];
            }
          )
        );

        updatedCover.addOnDetails = updatedAddOnDetails;

        setDynamicFormData((prev) => ({
          ...prev,
          [coverName]: updatedCover,
        }));
      } else {
        let coverData = _.cloneDeep(dynamicFormData?.[coverName]);
        let proposerPlan = coverData.addOnDetails?.[proposer]?.find(
          (item) => item?.plan
        )?.plan;
        if (isJsonObject(proposerPlan)) {
          proposerPlan = jsonParse(proposerPlan, "name");
        }
        if (proposerPlan && proposerPlan !== value) {
          Toast.show({
            type: "error",
            position: "bottom",
            text1: "Please select the same plan as chosen by the Proposer.",
            visibilityTime: 3000,
            bottomOffset: 100,
            swipeable: false,
          });
          setTimeout(() => {
            updateAddCovers(coverName, "plan", "", member);
          }, 0);
          return;
        }
      }
    }
    let annualIncome = null;
    let isEarning = 0;
    let memberAge = 0;
    let selfAnnualIncome = null;

    if (member !== "Self") {
      dynamicFormData?.insuredMemberDetails.forEach((member) => {
        if (member?.relation === "Self") {
          selfAnnualIncome = Number(member?.annualIncome);
        }
      });
    }
    dynamicFormData?.insuredMemberDetails.forEach((m) => {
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

    let occupationObj = dynamicFormData?.[coverName]?.addOnDetails?.[
      member
    ]?.find((item) => item?.occupation);
    let selectedOccupationRiskObj = dynamicFormData?.[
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
      planType: value === "PA Premier" ? "P5" : value || "",
      productId: productId?.toString() || "",
      agentCode: AgentCodeState(),
      annualIncome: annualIncome || null,
      occupation: occupation || null,
      relation: member,
      riskClass: occupationRiskId || null,
      IsEarning: isEarning || 0,
      memberAge: memberAge || 0,
      partnerId: partnerId?.toString(),
    };

    try {
      setOverlayLoading(true);
      const response = await getSumInsuredList(requestBody);

      if (response?.isSuccess && Array.isArray(response.data?.siList)) {
        let defaultValue = null;
        defaultValue =
          value === "PA Premier"
            ? response?.data.siList[response?.data.siList.length - 1].value
            : response?.data.siList[0].value;

        const updatedFormJsonData = _.cloneDeep(formJsonData);
        const updatedDynamicFormData = _.cloneDeep(dynamicFormData);

        // Update `sumInsuredOptions` in formJsonData
        const formSections = updatedFormJsonData?.formSections || [];
        for (const section of formSections) {
          const controls = section?.formControls || [];
          // console.log(controls, "controls");
          for (const ctrl of controls) {
            if (ctrl.name === coverName) {
              const subControl = ctrl?.subControls || [];
              for (const subCtrl of subControl) {
                let innerSubControl = subCtrl?.innerSubControls || [];
                for (const innerCtrl of innerSubControl) {
                  const addOnSumInsuredCtrl =
                    innerCtrl?.name === member &&
                    innerCtrl?.coreControls?.find(
                      (sc) => sc.name === "addOnSumInsured"
                    );

                  const selfAddOnSumInsured = dynamicFormData?.[
                    coverName
                  ]?.addOnDetails?.["Self"]?.find(
                    (item) => item?.addOnSumInsured
                  )?.addOnSumInsured;

                  if (
                    member !== "Self" &&
                    selfAddOnSumInsured &&
                    addOnSumInsuredCtrl
                  ) {
                    addOnSumInsuredCtrl.options = response.data.siList
                      ?.filter((item) => item?.value <= selfAddOnSumInsured)
                      ?.map((item) => ({
                        name: item?.name,
                        label: item?.label,
                        value: item?.value,
                      }));
                    defaultValue =
                      addOnSumInsuredCtrl?.options[0]?.value ??
                      Number(selfAddOnSumInsured);
                  } else if (addOnSumInsuredCtrl) {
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

        updateAddCovers(coverName, "addOnSumInsured", defaultValue, member);

        // Set updated formJsonData
        setFormJsonData(updatedFormJsonData);

        // *Optionally reset the current value in dynamicFormData if needed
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
        //   setDynamicFormData(updatedDynamicFormData);
        // }
      }
      setOverlayLoading(false);
    } catch (error) {
      setOverlayLoading(false);
      console.error("Error fetching sum insured list:", error);
      Toast.show({
        type: "error",
        position: "bottom",
        text1: `Error fetching sum insured list: ${error.message}`,
        visibilityTime: 3000,
        bottomOffset: 100,
        swipeable: false,
      });
    }
  };

  global.jsonParseSummary = (control) => {
    if (Array.isArray(control)) {
      control = control[0];
    }

    setFormJsonData((prev) => {
      const updatedSections = prev?.formSections?.map((section) => {
        const updatedControls = section?.formControls?.map((control) => {
          if (control?.dependentControls?.length) {
            const updatedValue = control?.dependentControls?.map((depName) => {
              // Find the matching value in dynamicFormData
              return jsonParse(dynamicFormData?.[depName], "name");
            });

            return {
              ...control,
              value:
                updatedValue?.length === 1 ? updatedValue[0] : updatedValue,
            };
          }
          return control;
        });

        return {
          ...section,
          formControls: updatedControls,
        };
      });

      return {
        ...prev,
        formSections: updatedSections,
      };
    });
  };

  const validateHealthAndLifestyleFormData = (dynamicFormData, subControls) => {
    let errorMessages = {};

    const validateField = (field, value, section, index) => {
      if (!field.validators) return;

      for (const validator of field.validators) {
        if (
          validator.validatorName === "required" &&
          (!value || value.toString().trim() === "")
        ) {
          if (!errorMessages[section]) errorMessages[section] = [];
          if (!errorMessages[section][index])
            errorMessages[section][index] = {};
          errorMessages[section][index][field.name] = {
            message: validator.message,
          };
          break;
        }

        if (
          validator.validatorName === "maxlength" &&
          value &&
          value.length > validator.maxLength
        ) {
          if (!errorMessages[section]) errorMessages[section] = [];
          if (!errorMessages[section][index])
            errorMessages[section][index] = {};
          errorMessages[section][index][field.name] = {
            message: validator.message,
          };
          break;
        }

        if (validator.validatorName === "pattern" && value) {
          const regex = new RegExp(validator.pattern);
          if (!regex.test(value)) {
            if (!errorMessages[section]) errorMessages[section] = [];
            if (!errorMessages[section][index])
              errorMessages[section][index] = {};
            errorMessages[section][index][field.name] = {
              message: validator.message,
            };
            break;
          }
        }
      }
    };
    if (
      dynamicFormData?.label ===
      "Have your Parents, brothers or sisters (below 60 years) had Heart disease/ Stroke/ Cancer/ Diabetes/ Hypertension?"
    ) {
      subControls.forEach((control) => {
        if (Array.isArray(control.innerArrayControl)) {
          if (!dynamicFormData?.[control.name]) return;
          control.innerArrayControl.forEach((subArray, index) => {
            if (index > 0) {
              const section = control.name;
              const value = dynamicFormData?.[section]?.[index - 1];
              const isValid = Object.values(value).some((val) => val === true);
              if (!isValid) {
                subArray.forEach((field) => {
                  const value =
                    dynamicFormData?.[section]?.[index - 1]?.[field.name];
                  if (value !== true) {
                    if (!errorMessages[section]) errorMessages[section] = [];
                    if (!errorMessages[section][index - 1])
                      errorMessages[section][index - 1] = {};
                    errorMessages[section][index - 1][field.name] = {
                      message: "Please check atleast one disease",
                    };
                  }
                });
              }
            }
          });
        }
      });
    } else {
      subControls.forEach((control) => {
        if (Array.isArray(control.innerArrayControl)) {
          control.innerArrayControl.forEach((subArray, index) => {
            if (index > 0) {
              subArray.forEach((field) => {
                const section = control.name; // Example: "Self"
                const value =
                  dynamicFormData?.[section]?.[index - 1]?.[field.name];

                validateField(field, value, section, index - 1);
              });
            }
          });
        }
      });
    }

    return errorMessages;
  };

  const validateNonQuestionnaireFormData = (
    dynamicFormData,
    formControls,
    subControl = null
  ) => {
    const errors = {};
    let addOnDetailsData = dynamicFormData?.addOnDetails || {};
    const addOnDetailsControl =
      subControl === null
        ? formControls.find((control) => control.name === "addOnDetails")
        : subControl;

    if (
      !addOnDetailsControl ||
      !Array.isArray(addOnDetailsControl.innerSubControls)
    ) {
      return errors;
    }

    addOnDetailsControl.innerSubControls.forEach((memberControl) => {
      const memberName = memberControl.name;
      const memberData = addOnDetailsData?.[memberName];

      // Skip if not an array or if no coreControls (likely button like "doneButton")
      if (
        !Array.isArray(memberData) ||
        !Array.isArray(memberControl.coreControls)
      )
        return;

      // Find memberCheckbox value from data
      const checkboxObj = memberData.find((obj) =>
        obj.hasOwnProperty("memberCheckbox")
      );
      const isChecked = checkboxObj?.memberCheckbox === true;

      if (!isChecked) return;

      memberControl.coreControls.forEach((control, index) => {
        const controlName = control.name;
        const controlVisible =
          control.visibleLabel || control.type === "select"; // * had to write control.type as visibleLabel is false or not available in some cases of health boosters
        const valueObj = memberData[index] || {};
        const value = valueObj[controlName];

        if (
          controlVisible &&
          controlName !== "memberCheckbox" &&
          (value === "" || value === null || value === undefined) &&
          control?.type == "select"
        ) {
          if (!errors[memberName]) errors[memberName] = {};
          errors[memberName][controlName] = "This field is a required field.";
        }
      });
    });

    setErrors(errors);
    return errors;
  };

  global.autoPopulateOccupationFields = async (props) => {
    const memberIndex = props[2];
    const selectedOption =
      typeof props[1] === "string" ? JSON?.parse(props[1]) : props[1];
    const allowedValues = ["housewife", "retired", "student"];

    const insuredMemberDetails =
      dynamicFormData?.insuredMemberDetails[memberIndex];
    const relation = insuredMemberDetails?.relation;
    const memberCheckbox =
      dynamicFormData?.accident?.addOnDetails?.[relation]?.[0]?.memberCheckbox;
    const hasAddOnDetails =
      dynamicFormData?.accident?.addOnDetails &&
      Object.keys(dynamicFormData?.accident?.addOnDetails)?.length > 0;
    const hasAddOnCover = dynamicFormData?.accident?.addOnCover;

    if (hasAddOnDetails && memberCheckbox) {
      //PA selected for that memeber
      setDynamicFormData((prev) => ({
        ...prev,
        insuredMemberDetails: hasAddOnCover
          ? prev?.insuredMemberDetails?.map((member, index) =>
              index === memberIndex
                ? { ...member, [props[0]]: selectedOption }
                : member
            )
          : prev.insuredMemberDetails,
      }));
    } else {
      const getMatchedOption = (fieldName) => {
        const options = formJsonData?.formSections?.flatMap((section) =>
          section?.formControls?.flatMap((control) =>
            control?.dynamicControls?.[memberIndex + 1]?.flatMap((subControl) =>
              subControl?.name === fieldName ? subControl?.options : []
            )
          )
        );

        return options?.find(
          (opt) =>
            opt?.name?.toLowerCase() === selectedOption?.name?.toLowerCase()
        );
      };

      const matchedNatureWorkOption = getMatchedOption(
        "productMemberNatureWork"
      );
      const matchedMemberOccupationOption = getMatchedOption(
        "productMemberOccupation"
      );

      setDynamicFormData((prev) => ({
        ...prev,
        insuredMemberDetails: prev?.insuredMemberDetails?.map(
          (member, index) => {
            if (index !== memberIndex) return member;

            const updatedMember = {
              ...member,
              [props[0]]: selectedOption,
            };

            if (allowedValues.includes(selectedOption?.name?.toLowerCase())) {
              if (matchedNatureWorkOption) {
                updatedMember.productMemberNatureWork = JSON.stringify(
                  matchedNatureWorkOption
                );
              }
              if (matchedMemberOccupationOption) {
                updatedMember.productMemberOccupation = JSON.stringify(
                  matchedMemberOccupationOption
                );
              }
            } else {
              updatedMember.productMemberNatureWork = "";
              updatedMember.productMemberOccupation = "";
            }

            return updatedMember;
          }
        ),
      }));
      setValidationMessages((prevState) => {
        if (!Array.isArray(prevState?.insuredMemberDetails)) {
          return prevState;
        }

        let updatedValidationMessages = [...prevState.insuredMemberDetails];

        if (
          props[0] === "chronicDiseases" &&
          formData?.hasOwnProperty("productName") &&
          formData?.productName?.includes("VYTL")
        ) {
          const updatedValidationMessages = Array.isArray(
            prevState?.insuredMemberDetails
          )
            ? prevState.insuredMemberDetails.map((obj) => {
                if (typeof obj !== "object" || obj === null) return obj;

                return {
                  ...obj,
                  chronicDiseases: Object.prototype.hasOwnProperty.call(
                    obj,
                    "chronicDiseases"
                  )
                    ? obj.chronicDiseases
                    : false,
                };
              })
            : [];
        } else if (props[0] === "memberdob") {
          // Added bcoz error mssg in memberAge is not getting updated
          updatedValidationMessages[memberIndex] = {
            ...updatedValidationMessages[memberIndex], // Preserve existing messages
            [props[0]]: false,
            memberAge: false,
          };
        } else {
          updatedValidationMessages[memberIndex] = {
            ...updatedValidationMessages[memberIndex], // Preserve existing messages
            [props[0]]: false,
          };
        }

        return {
          ...prevState,
          insuredMemberDetails: updatedValidationMessages,
        };
      });
    }
  };

  // useEffect(() => {
  //   console.log("==== Premium Calculation Debug ====");
  //   console.log("dynamicFormData.totalPremium:", dynamicFormData?.totalPremium);
  //   console.log("tenureAmount:", tenureAmount);
  //   console.log("dynamicFormData.tenure:", dynamicFormData?.tenure);
  //   console.log(
  //     "Selected Index for tenureAmount:",
  //     dynamicFormData?.tenure
  //       ? dynamicFormData.tenure - 1
  //       : tenureAmount?.length - 1
  //   );
  //   console.log(
  //     "tenureAmount Value at Index:",
  //     tenureAmount[
  //       dynamicFormData?.tenure
  //         ? dynamicFormData.tenure - 1
  //         : tenureAmount?.length - 1
  //     ]
  //   );
  //   console.log("selectedPremiumAmount:", selectedPremiumAmount);

  //   const totalPremium = dynamicFormData?.totalPremium
  //     ? dynamicFormData.totalPremium
  //     : tenureAmount?.length > 0
  //     ? tenureAmount[
  //         dynamicFormData?.tenure
  //           ? dynamicFormData.tenure - 1
  //           : tenureAmount.length - 1
  //       ]
  //     : selectedPremiumAmount;

  //   console.log("🧮 Final Total Premium:", totalPremium);
  //   console.log("===================================987654");
  // }, [dynamicFormData]);

  const ignoreConfirmationSection = [
    "App Advertisement",
    "Setup Auto-debit Mandate",
    "abhaID",
  ];

  return (
    <>
      <FormProgressHeader
        currentBar={formIndex}
        totalBars={formSequence?.length}
        currentBarHeader={formSequence[formIndex]?.formName}
      />
      {formIndex <= 7 && (
        <PremiumDetailComponent
          proposalNum={dynamicFormData?.proposalNumber}
          // productName={dynamicFormData?.productName}
          // selectedPremium={dynamicFormData?.totalPremium || 0}
          selectedPremium={
            dynamicFormData?.totalPremium > 3
              ? dynamicFormData?.totalPremium
              : tenureAmount?.length > 0
              ? tenureAmount[
                  dynamicFormData?.tenure
                    ? dynamicFormData?.tenure - 1
                    : tenureAmount?.length - 1
                ]
              : selectedPremiumAmount
          }
        />
      )}

      {pageLoading ? (
        <Loader loading={pageLoading} text={`Loading...`} />
      ) : (
        <>
          {formJsonData?.formSections?.[formIndex]?.sectionTitle ===
            "Insured Member Details" && (
            <>
              <FlatList
                data={formMemberData}
                keyExtractor={(item) => item.id}
                renderItem={renderMemberDetailsItem}
                showsVerticalScrollIndicator={false}
                removeClippedSubviews={false}
              />
            </>
          )}
          <ScrollView
            showsVerticalScrollIndicator={false}
            onScroll={handleScroll}
            scrollEventThrottle={16}
            keyboardDismissMode="on-drag"
            ref={scrollViewRef}
          >
            <View
              style={{
                gap: 16,
                marginBottom: 36,
              }}
            >
              {formJsonData.formSections.map((item, index) => {
                let sectionStyle = [
                  {
                    gap: 16,
                  },
                ];
                if (
                  (item.sectionTitle == "Policy Summary" ||
                    item.sectionTitle == "Details of Your Proposal" ||
                    item.sectionTitle == "Nominee Details" ||
                    item.sectionTitle == "Bank Details") &&
                  formJsonData.formTitle == "Policy Summary"
                ) {
                  sectionStyle = styles.policySummaryContainer;
                }
                if (item.sectionTitle == "Vernacular Declaration") {
                  sectionStyle = {
                    gap: 16,
                    flex: 1,
                    flexDirection: "row",
                    flexWrap: "wrap",
                  };
                }
                if (item.sectionTitle == "abhaID") {
                  sectionStyle = styles.abhaID;
                }
                let lastFormSectionIndex =
                  formJsonData.formTitle === "Confirmation"
                    ? formJsonData?.formSections?.length
                    : formJsonData?.formSections?.length - 1;
                return (
                  item?.visible &&
                  index != lastFormSectionIndex && (
                    <View style={{ gap: 16 }}>
                      {item?.sectionTitle != "" &&
                        formJsonData.formTitle != "Confirmation" && (
                          <Text style={styles.title}>{item?.sectionTitle}</Text>
                        )}
                      {item?.sectionTitle != "" &&
                        formJsonData.formTitle === "Confirmation" &&
                        !ignoreConfirmationSection.includes(
                          item?.sectionTitle
                        ) && (
                          <View>
                            <Text style={styles.confirmationTitle}>
                              {item?.sectionTitle}
                            </Text>
                            <Divider style={styles.divider} />
                          </View>
                        )}
                      {item.sectionTitle == "abhaID" ? (
                        <LinearGradient
                          colors={[
                            "rgba(250, 250, 250, 1)",
                            "rgba(255, 245, 250, 0.93)",
                          ]}
                          start={{ x: 0, y: 1 }}
                          end={{ x: 1, y: 0 }}
                          style={styles.gradientContainer}
                        >
                          <View style={sectionStyle}>
                            {item.formControls.map((item, index) => {
                              const isVisible =
                                item?.type === "image"
                                  ? item?.visible ?? true
                                  : item?.type === "custom-radio"
                                  ? true
                                  : item?.visible;
                              const value = dynamicFormData[item.name];
                              const isRequired = item.validators?.some(
                                (validator) => {
                                  // console.log("validator", validator);
                                  return validator.validatorName == "required";
                                }
                              );
                              const errorMessage =
                                validationMessages[item?.name]?.message ||
                                item?.validators?.find((v) => v?.required)
                                  ?.message;
                              const hasError = validationMessages[item?.name];
                              const shakeAnim = hasError
                                ? shakeAnimation
                                : new Animated.Value(0);

                              return (
                                isVisible && (
                                  <RenderInput
                                    key={index}
                                    item={{
                                      ...item,
                                      value,
                                      required: isRequired,
                                      message: errorMessage,
                                    }}
                                    onChange={handleFormDataChangeFunction}
                                    shakeAnimation={shakeAnim}
                                    hasError={hasError}
                                    scrollOffset={scrollOffset}
                                    setFormData={setDynamicFormData}
                                    formData={dynamicFormData}
                                    proposerOccupationData={
                                      proposerOccupationData
                                    }
                                    images={images}

                                    // bankNames={bankNames}
                                    // bankCity={bankCity}
                                    // bankBranch={bankBranch}
                                  />
                                )
                              );
                            })}
                          </View>
                        </LinearGradient>
                      ) : (
                        <View style={sectionStyle}>
                          {item.formControls.map((item, index) => {
                            const isVisible =
                              item?.type === "image" ||
                              item?.type === "combinedCheckbox"
                                ? item?.visible ?? true
                                : item?.type === "custom-radio"
                                ? true
                                : item?.visible;
                            const value = dynamicFormData[item.name];
                            const isRequired = item.validators?.some(
                              (validator) => {
                                return validator.validatorName == "required";
                              }
                            );
                            const errorMessage =
                              validationMessages[item.name]?.message ||
                              item.validators?.find((v) => v.required)?.message;
                            const hasError = validationMessages[item.name];
                            const shakeAnim = hasError
                              ? shakeAnimation
                              : new Animated.Value(0);

                            return (
                              isVisible && (
                                <RenderInput
                                  ref={(el) =>
                                    (inputRefs.current[item?.name] = el)
                                  }
                                  key={index}
                                  item={{
                                    ...item,
                                    value: dynamicFormData[item.name],
                                    required: isRequired,
                                    message: errorMessage,
                                  }}
                                  onChange={handleFormDataChangeFunction}
                                  shakeAnimation={shakeAnim}
                                  hasError={hasError}
                                  scrollOffset={scrollOffset}
                                  setFormData={setDynamicFormData}
                                  formData={dynamicFormData}
                                  proposerOccupationData={
                                    proposerOccupationData
                                  }
                                  images={images}
                                  // bankNames={bankNames}
                                  // bankCity={bankCity}
                                  // bankBranch={bankBranch}
                                  juspayUrl={juspayUrl}
                                  handleFileUpload={handleFileUpload}
                                  handleFileDelete={handleFileDelete}
                                  selectedBtn={selectedBtn}
                                  setSelectedBtn={setSelectedBtn}
                                  setOpenBottomSheet={setOpenBottomSheet}
                                  showOverlay={showOverlay}
                                  allErrors={validationMessages}
                                  setValidationMessages={setValidationMessages}
                                  setOverlayLoading={setOverlayLoading}
                                  selectedFile={selectedFile}
                                  updateAddCovers={updateAddCovers}
                                  premiumLoading={premiumLoading}
                                  selectedTab={selectedTab}
                                  setSelectedTab={setSelectedTab}
                                  formIndex={formIndex}
                                  covers={covers}
                                  selectedPremiumAmount={selectedPremiumAmount}
                                  hospiCashData={hospiCashData}
                                  setHospiCashData={setHospiCashData}
                                  setFormJsonData={setFormJsonData}
                                  updateChronicQuestions={
                                    updateChronicQuestions
                                  }
                                  userQuestion={userQuestion}
                                  formJsonData={formJsonData}
                                  familyPair={familyPair}
                                  setFamilyPair={setFamilyPair}
                                  selectedFamilyPair={selectedFamilyPair}
                                  setSelectedFamilyPair={setSelectedFamilyPair}
                                  kidCount={kidCount}
                                  partnerId={partnerId}
                                  productId={productId}
                                  showOverlayLoadingInTimeout={
                                    showOverlayLoadingInTimeout
                                  }
                                />
                              )
                            );
                          })}
                        </View>
                      )}
                    </View>
                  )
                );
              })}
            </View>
          </ScrollView>
          {formJsonData?.formTitle !== "Confirmation" &&
            formJsonData?.formSections?.[
              formJsonData?.formSections?.length - 1
            ]?.formControls.map((control) => {
              if (control?.visible == true) {
                if (control?.type == "button" && control?.name != "back") {
                  return (
                    <View
                      style={{ marginBottom: spacingVerticalScale.space_10 }}
                    >
                      <GenericButton
                        title={control?.label}
                        onPress={() => {
                          if (
                            control?.methodName &&
                            global[control?.methodName]
                          ) {
                            console.log(
                              "method name:::: ",
                              control?.methodName
                            );
                            global[control?.methodName]?.(control);
                          } else {
                            console.log(
                              "Method not found, performing fallback",
                              control?.methodName
                            );
                            handleSubmit();
                          }
                        }}
                        disabled={control?.disabled}
                        disabledBackgroundColor="#767D93"
                      />
                    </View>
                  );
                }
              }
              return null;
            })}

          {/* {formSequence.length - 1 !== formIndex && !pageLoading && (
            <View style={{ marginBottom: spacingVerticalScale.space_10 }}>
              <GenericButton
                title={"Continue"}
                onPress={handleSubmit}
                disabled={nextBtn?.disabled === true}
                disabledBackgroundColor="#767D93"
              />
            </View>
          )} */}
        </>
      )}
      <CommonBottomSheet
        props={{
          openModal: openBottomSheet,
          setOpenModal: setOpenBottomSheet,
          disableBackgroundClose: true,
          isGoBackButton: true,
          crossButtonFunction: () => {
            formJsonData.formSections.map((section) => {
              section.formControls.map((control) => {
                if (control.name == selectedControlName) {
                  if (control.type == "questionnaire") {
                    let errors = validateHealthAndLifestyleFormData(
                      dynamicFormData[control?.name],
                      control?.subControls
                    );
                    if (Object.keys(errors).length !== 0) {
                      setErrors(errors);
                      return;
                    } else {
                      setErrors({});
                    }
                    setOpenBottomSheet(false);
                    return;
                  } else {
                    let errors = validateNonQuestionnaireFormData(
                      dynamicFormData[control?.name],
                      control?.subControls || []
                    );
                    if (Object.keys(errors).length !== 0) {
                      setErrors(errors);
                      return;
                    } else {
                      setErrors({});
                    }

                    // Step 1: Save addOnId
                    const addOnId = dynamicFormData[control?.name]?.addOnId;

                    // Step 2: Get selected members
                    const membersArray = Object.entries(
                      dynamicFormData[control?.name]?.addOnDetails || {}
                    )
                      .filter(
                        ([key, value]) =>
                          Array.isArray(value) &&
                          value[0]?.memberCheckbox === true
                      )
                      .map(([key]) => key);

                    // Step 3: Get Matching members
                    const matchingMembers = membersArray.filter((member) =>
                      (covers?.[member] || []).some(
                        (cover) => cover?.coverId === addOnId
                      )
                    );

                    // Step 4: Find unmatched member in dynamicFormData
                    const unmatchedMembers = membersArray?.filter(
                      (member) =>
                        !(covers?.[member] || []).some(
                          (cover) => cover?.coverId === addOnId
                        )
                    );

                    const unselectedMembers = Object.keys(covers || {}).filter(
                      (member) => {
                        return (covers?.[member] || []).some(
                          (cover) =>
                            cover?.coverId === addOnId &&
                            !membersArray.includes(member)
                        );
                      }
                    );
                    if (unmatchedMembers?.length > 0) {
                      let formattedMembers = "";
                      if (unmatchedMembers.length === 1) {
                        formattedMembers = unmatchedMembers[0];
                      } else if (unmatchedMembers.length === 2) {
                        formattedMembers = `${unmatchedMembers[0]} and ${unmatchedMembers[1]}`;
                      } else if (unmatchedMembers.length > 2) {
                        formattedMembers = `${unmatchedMembers
                          .slice(0, -1)
                          .join(", ")} and ${unmatchedMembers.slice(-1)}`;
                      }

                      const text1 = `Please click Done Button or deselect ${formattedMembers}.`;
                      Toast.show({
                        type: "error",
                        position: "bottom",
                        text1: text1,
                        visibilityTime: 3000,
                        bottomOffset: 100,
                        swipeable: false,
                      });
                      return;
                    }
                    if (unselectedMembers?.length > 0) {
                      let formattedMembers = "";
                      if (unselectedMembers.length === 1) {
                        formattedMembers = unselectedMembers[0];
                      } else if (unselectedMembers.length === 2) {
                        formattedMembers = `${unselectedMembers[0]} and ${unselectedMembers[1]}`;
                      } else if (unselectedMembers.length > 2) {
                        formattedMembers = `${unselectedMembers
                          .slice(0, -1)
                          .join(", ")} and ${unselectedMembers.slice(-1)}`;
                      }

                      const text1 = `Please click Done Button or select the ${
                        unselectedMembers.length > 1 ? "members" : "member"
                      } ${formattedMembers} again.`;
                      Toast.show({
                        type: "error",
                        position: "bottom",
                        text1: text1,
                        visibilityTime: 3000,
                        bottomOffset: 100,
                        swipeable: false,
                      });
                      return;
                    }

                    let selectedMembers = Object.values(
                      dynamicFormData[control?.name]?.["addOnDetails"] ?? {}
                    )
                      ?.map((member) => member[0]?.["memberCheckbox"])
                      .filter((val) => val === true).length;
                    if (!selectedMembers) {
                      updateAddCovers(control?.name, "addOnCover", false);
                      if (control?.dependentAddOnControls)
                        // changeAddOnDependentControl(control, false); //! add this line to reset dependent addoncontrols
                        global.modifyCoversOfAS(control?.name, false);
                    }

                    // updateAddCovers(selectedControlName, "addOnCover", false);
                    setOpenBottomSheet(false);
                  }
                } else if (control?.dynamicControls) {
                  control?.dynamicControls?.map((dynamicControl) => {
                    dynamicControl?.map((control) => {
                      if (control.name === selectedControlName) {
                        setOpenBottomSheet(false);
                        return;
                      }
                      return null;
                    });
                    return null;
                  });
                }
              });
            });
          },
        }}
      >
        {formJsonData?.formSections?.map((section) => {
          return section?.formControls?.map((control) => {
            if (control.name == selectedControlName) {
              if (control.type == "questionnaire") {
                return (
                  <HealthAndLifestyleContent
                    name={control?.name}
                    subControls={control?.subControls}
                    setFormData={setDynamicFormData}
                    formData={dynamicFormData}
                    errors={errors}
                    setErrors={setErrors}
                    setFormJsonData={setFormJsonData}
                    setOpenBottomSheet={setOpenBottomSheet}
                    updateProductQuestions={updateProductQuestions}
                    shakeAnimation={shakeAnimation}
                    validateHealthAndLifestyleFormData={
                      validateHealthAndLifestyleFormData
                    }
                  />
                );
              } else if (control.type == "combinedCheckbox") {
                // console.log(control.name, " ==---==--=--\n\n");
                return (
                  <AddCovers
                    name={control?.name}
                    subControls={control?.subControls}
                    setFormData={setDynamicFormData}
                    formData={dynamicFormData}
                    errors={errors}
                    coversValidations={coversValidations}
                    setCoversValidations={setCoversValidations}
                    setFormJsonData={setFormJsonData}
                    setOpenBottomSheet={setOpenBottomSheet}
                    handleFormDataChangeFunction={handleFormDataChangeFunction}
                    updateAddCovers={updateAddCovers}
                    covers={covers}
                    setCovers={setCovers}
                    setChronicDiseases={setChronicDiseases}
                    disabledCovers={disabledCovers}
                    validationRules={control?.validationRules}
                    formJsonData={formJsonData}
                    validateNonQuestionnaireFormData={
                      validateNonQuestionnaireFormData
                    }
                    coverControl={control}
                  />
                );
              }
            } else if (control?.dynamicControls) {
              return control?.dynamicControls.map((dynamicControl, index) => {
                if (index === selectedTab + 1) {
                  return dynamicControl?.map((control) => {
                    if (control.name === selectedControlName) {
                      if (control.type === "overlayControl") {
                        return (
                          <RenderMemberCopyControls
                            name={control.name}
                            control={control}
                            formData={dynamicFormData}
                            setFormData={setDynamicFormData}
                            memberIndex={selectedTab}
                            setOpenBottomSheet={setOpenBottomSheet}
                          />
                        );
                      }
                    }
                    return null;
                  });
                }
                return null;
              });
            }
            return null;
          });
        })}
      </CommonBottomSheet>
      <CommonBottomSheet
        props={{
          openModal: pennyDropModal,
          setOpenModal: setPennyDropModal,
          disableBackgroundClose: true,
        }}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>
              Dear customer, based on the provided details, ABHI was unable to
              verify your bank account information. Please update your details
              or select 'SKIP' to proceed.
            </Text>
            <View style={styles.buttonContainer}>
              {/* <TouchableOpacity style={styles.yesButton} onPress={() => {}}>
                <Text style={styles.buttonText}>Yes</Text>
              </TouchableOpacity> */}
              <GenericButton
                title={"Yes"}
                onPress={closePennyModal}
                mainContainerStyle={[
                  styles.btnContainer,
                  { width: scale(140) },
                ]}
                textStyles={styles.btnText}
              />
              <GenericButton
                title={"Skip"}
                onPress={skipPennyVerification}
                backgroundColor={"#F5F5F5"}
                textColor={"#C7222A"}
                mainContainerStyle={[
                  styles.btnContainer,
                  styles.skipButton,
                  { width: scale(140) },
                ]}
                textStyles={styles.skipButtonText}
              />
              {/* <TouchableOpacity style={styles.skipButton} onPress={() => {}}>
                <Text style={styles.skipButtonText}>Skip</Text>
              </TouchableOpacity> */}
            </View>
          </View>
        </View>
      </CommonBottomSheet>
      <CommonBottomSheet
        props={{
          openModal: pennyUploadModal,
          setOpenModal: setPennyUploadModal,
          disableBackgroundClose: true,
        }}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>
              Dear customer, on basis of your upload file ABHI was not able to
              verify your bank account information, we request you to provide
              correct document for ABHI to take the proposal forward or share
              payer bank account details below.
            </Text>
            <View style={styles.buttonContainer}>
              {/* <TouchableOpacity style={styles.yesButton} onPress={() => {}}>
                <Text style={styles.buttonText}>Yes</Text>
              </TouchableOpacity> */}
              <GenericButton
                title={"Yes"}
                onPress={closePennyModal}
                mainContainerStyle={[
                  styles.btnContainer,
                  { width: scale(140) },
                ]}
                textStyles={styles.btnText}
              />
              <GenericButton
                title={"Skip"}
                onPress={skipPennyVerification}
                backgroundColor={"#F5F5F5"}
                textColor={"#C7222A"}
                mainContainerStyle={[
                  styles.btnContainer,
                  styles.skipButton,
                  { width: scale(140) },
                ]}
                textStyles={styles.skipButtonText}
              />
              {/* <TouchableOpacity style={styles.skipButton} onPress={() => {}}>
                <Text style={styles.skipButtonText}>Skip</Text>
              </TouchableOpacity> */}
            </View>
          </View>
        </View>
      </CommonBottomSheet>
      <CommonBottomSheet
        props={{
          openModal: openReplicateAgentDetails,
          setOpenModal: setOpenReplicateAgentDetails,
          disableBackgroundClose: true,
        }}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>
              This phone number/email address/both belong to {AgentCodeState()}.
              Would they like to buy a policy for themselves?
            </Text>
            <View style={styles.buttonContainer}>
              {/* <TouchableOpacity style={styles.yesButton} onPress={() => {}}>
                <Text style={styles.buttonText}>Yes</Text>
              </TouchableOpacity> */}
              <GenericButton
                title={"Yes"}
                onPress={fetchAgentDetails}
                mainContainerStyle={[
                  styles.btnContainer,
                  { width: scale(140) },
                ]}
                textStyles={styles.btnText}
              />
              <GenericButton
                title={"No"}
                onPress={closeAgentViewPopUp}
                backgroundColor={"#F5F5F5"}
                textColor={"#C7222A"}
                mainContainerStyle={[
                  styles.btnContainer,
                  styles.skipButton,
                  { width: scale(140) },
                ]}
                textStyles={styles.skipButtonText}
              />
              {/* <TouchableOpacity style={styles.skipButton} onPress={() => {}}>
                <Text style={styles.skipButtonText}>Skip</Text>
              </TouchableOpacity> */}
            </View>
          </View>
        </View>
      </CommonBottomSheet>
      <CommonBottomSheet
        props={{
          openModal: replicateMobileNumberPopUp,
          setOpenModal: setReplicateMobileNumberPopUp,
          disableBackgroundClose: true,
        }}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>
              You may miss out an exclusive health benefits if mobile number is
              same as proposer
            </Text>
            <View style={styles.buttonContainer}>
              {/* <TouchableOpacity style={styles.yesButton} onPress={() => {}}>
                <Text style={styles.buttonText}>Yes</Text>
              </TouchableOpacity> */}
              <GenericButton
                title={"Yes"}
                onPress={mobileReplicateForAllMembers}
                mainContainerStyle={[
                  styles.btnContainer,
                  { width: scale(140) },
                ]}
                textStyles={styles.btnText}
              />
              <GenericButton
                title={"No"}
                onPress={closeMobileViewPopUp}
                backgroundColor={"#F5F5F5"}
                textColor={"#C7222A"}
                mainContainerStyle={[
                  styles.btnContainer,
                  styles.skipButton,
                  { width: scale(140) },
                ]}
                textStyles={styles.skipButtonText}
              />
              {/* <TouchableOpacity style={styles.skipButton} onPress={() => {}}>
                <Text style={styles.skipButtonText}>Skip</Text>
              </TouchableOpacity> */}
            </View>
          </View>
        </View>
      </CommonBottomSheet>
      <PdfModal showPdf={showDeclPdf} setShowPdf={showDeclPdfVar} />
      <OverlayLoadingComponent
        isVisible={overlayLoading}
        errorMessage={loadingMessage}
      />
      {formSequence?.length - 1 === formIndex && (
        <FeedbackModalView
          openModal={isFeedbackModalVisible}
          setOpenModal={setIsFeedbackModalVisible}
          isGoBackButton={false}
          applyCustomStyling={true}
          onSubmit={feedbackSubmit}
          onSkip={() => saveOrUpdateFormData(false)}
          disableBackgroundClose={true}
        />
      )}
    </>
  );
}
