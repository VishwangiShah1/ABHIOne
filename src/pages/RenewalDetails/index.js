import { AntDesign } from "@expo/vector-icons";
import { useNavigation, useRoute } from "@react-navigation/native";
import { format, isValid, parse } from "date-fns";
import * as WebBrowser from "expo-web-browser";
import { isArray, set } from "lodash";
import React, { useEffect, useRef, useState } from "react";
import {
  Alert,
  Animated,
  Easing,
  FlatList,
  Image,
  ScrollView,
  Text,
  TouchableOpacity,
  Vibration,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Toast from "react-native-toast-message";
import { AgentCodeState } from "../../../apollo/GlobalState";
import DropdownComponent from "../../../src/components/TextInputUIs/Dropdown";
import Info_Icon_black from "../../assets/MyLeads/icon_black_info.svg";
import {
  calculateAge,
  jsonParse,
  modifyFileName,
} from "../../components/CommonJS/commonJS";
import Header from "../../components/Header/Header";
import FormProgressHeader from "../../components/LeadsForm/FormProgressHeader";
import OverlayLoadingComponent from "../../components/OverlayLoadingComponent";
import {
  getAllBankDetails,
  getBankBranchDetails,
  getBankCityDetails,
  getHalfQuoteApi,
  getUpdateghdDetails,
  getshareKycApi,
  offlinePaymentApi,
  sharePaymentLink,
  skipKycLinkApi,
  updatePEPApi,
} from "../../components/Renewal/apis";
import DateInput from "../../components/TextInputUIs/DateInput";
import GenericCheckBox from "../../components/TextInputUIs/GenericCheckBox";
import GenericInput from "../../components/TextInputUIs/GenericInput";
import {
  initiateKycURL,
  jusPayApi,
  uploadDocument,
} from "../../pages/Form/api";
import { moderateScale, scale, verticalScale } from "../../res/scaling-utils";
import fetchWithEncryption from "../../services/fetchWithEncryption";
import { apisUrls } from "../../utils/constants";
import EditableInfo from "../Form/YatraComponents/EditableInfo";
import GHDModal from "../Renewal/GHDModal";
import KYCConfirmationModal from "../Renewal/KycConfirmationPopup";
import SharePaymentLink from "../Renewal/SharePaymentLinkComponent";
import { styles } from "../RenewalDetails/styles";
import formData from "../RenewalPolicyConfirmationFlow/formData.json";
import { vi } from "date-fns/locale";

const NomineeDetails = ({
  policyDetailsRenewal,
  formDataInput,
  setFormData,
  nomineeRelations,
  relationship,
  setRelationship,
  isNomineeMajor,
  setIsNomineeMajor,
  appointeeRelations,
  appointeeRelation,
  setAppointeeRelationship,
  errorMessages,
  setErrorMessages,
  setModifiedField,
}) => {
  const selectedRelationshipCode = nomineeRelations?.find(
    (item) => item?.name === relationship?.name
  )?.value;

  const selectedAppointeeRelationshipCode = appointeeRelations?.find(
    (item) => item?.name === appointeeRelation?.name
  )?.value;

  const selectedNomineeGender = appointeeRelations?.find(
    (item) => item?.gender === appointeeRelation?.gender
  )?.value;

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setModifiedField((prev) => ({ ...prev, [field]: value }));
  };

  const checkNomineeDob = (date) => {
    const age = calculateAge(date);
    if (age >= 18) {
      setIsNomineeMajor(true);
    } else if (age < 18) {
      setIsNomineeMajor(false);
    }
  };

  function parseNomineeDOB(inputDate) {
    if (!inputDate) return "";

    const dateFormats = ["dd/MM/yyyy", "yyyy-MM-dd"];
    let parsedDate = null;

    for (let fmt of dateFormats) {
      const tempDate = parse(inputDate, fmt, new Date());
      if (isValid(tempDate)) {
        parsedDate = tempDate;
        break;
      }
    }

    return parsedDate ? format(parsedDate, "yyyy-MM-dd") : "";
  }

  return (
    <View style={styles.cardContainerNominee}>
      <View style={styles.cardContainerNomineeChild}>
        <GenericInput
          placeholder={"First Name"}
          value={formDataInput.nominee_first_name}
          onChangeText={(text) => {
            handleInputChange("nominee_first_name", text);
            handleInputChange("nominee_Name", text);
            setErrorMessages((prev) => ({ ...prev, nominee_first_name: null }));
          }}
          isEditable={true}
          required="true"
        />
        {errorMessages.nominee_first_name && (
          <Text style={styles.panErrorText}>
            {errorMessages.nominee_first_name}
          </Text>
        )}
      </View>
      <View style={styles.cardContainerNomineeChild}>
        <GenericInput
          placeholder={"Middle Name"}
          value={formDataInput.middleName}
          onChangeText={(text) => handleInputChange("middleName", text)}
          isEditable={true}
        />
      </View>
      <View style={styles.cardContainerNomineeChild}>
        <GenericInput
          placeholder={"Last Name"}
          value={formDataInput.nominee_last_name}
          onChangeText={(text) => {
            handleInputChange("nominee_last_name", text);
            setErrorMessages((prev) => ({ ...prev, nominee_last_name: null }));
          }}
          isEditable={true}
          required="true"
        />
        {errorMessages.nominee_last_name && (
          <Text style={styles.panErrorText}>
            {errorMessages.nominee_last_name}
          </Text>
        )}
      </View>
      <View style={styles.cardContainerNomineeChild}>
        <DateInput
          placeholder="Date of Birth"
          value={
            formDataInput.nominee_dob
              ? parseNomineeDOB(formDataInput.nominee_dob)
              : ""
          }
          onChangeText={(date) => {
            checkNomineeDob(date);
            handleInputChange("nominee_dob", date);
            setErrorMessages((prev) => ({ ...prev, nominee_dob: null }));
          }}
          selectedDate={
            formDataInput.nominee_dob
              ? parseNomineeDOB(formDataInput.nominee_dob)
              : ""
          }
          required="true"
          isYatra={true}
        />
        {errorMessages.nominee_dob && (
          <Text style={styles.panErrorText}>{errorMessages.nominee_dob}</Text>
        )}
      </View>

      <View style={styles.cardContainerNomineeChild}>
        <DropdownComponent
          label={"Relation with Proposer"}
          options={nomineeRelations}
          selectedValue={selectedRelationshipCode}
          onValueChange={(item) => {
            const parsedItem = JSON.parse(item, "name");
            console.log("161", parsedItem);
            handleInputChange("relationship", parsedItem.name);
            setRelationship(parsedItem);
            handleInputChange("nominee_relationship_code", parsedItem.name);
            handleInputChange("Nominee_Gender", parsedItem.gender);
            setErrorMessages((prev) => ({ ...prev, relationship: null }));
          }}
          required
        />
        {errorMessages.relationship && (
          <Text style={styles.panErrorText}>{errorMessages.relationship}</Text>
        )}
      </View>

      <View style={styles.cardContainerNomineeChild}>
        <GenericInput
          placeholder={"Nominee Address"}
          value={formDataInput.nominee_Address}
          onChangeText={(text) => {
            handleInputChange("nominee_Address", text);
            setErrorMessages((prev) => ({ ...prev, nominee_Address: null }));
          }}
          isEditable={true}
          required="true"
        />
        {errorMessages.nominee_Address && (
          <Text style={styles.panErrorText}>
            {errorMessages.nominee_Address}
          </Text>
        )}
      </View>
      <View style={styles.cardContainerNomineeChild}>
        <GenericInput
          placeholder={"Nominee Contact Details"}
          value={formDataInput.nominee_Contact_No}
          onChangeText={(text) => {
            handleInputChange("nominee_Contact_No", text);
            setErrorMessages((prev) => ({ ...prev, nominee_Contact_No: null }));
          }}
          isEditable={true}
          required="true"
          maxLength={10}
          type={"number"}
        />
        {errorMessages.nominee_Contact_No && (
          <Text style={styles.panErrorText}>
            {errorMessages.nominee_Contact_No}
          </Text>
        )}
      </View>
      {!isNomineeMajor && (
        <View>
          <View style={styles.cardContainerNomineeChild}>
            <GenericInput
              placeholder={"Appointee Name *"}
              value={formDataInput.appointee_Name}
              onChangeText={(text) => {
                handleInputChange("appointee_Name", text);
                setErrorMessages((prev) => ({ ...prev, appointee_Name: null }));
              }}
              isEditable={true}
            />
            {errorMessages.appointee_Name && (
              <Text style={styles.panErrorText}>
                {errorMessages.appointee_Name}
              </Text>
            )}
          </View>
          <View style={styles.cardContainerNomineeChild}>
            <GenericInput
              placeholder={"Appointee Contact Number"}
              value={formDataInput.appointee_Mobile_Np}
              onChangeText={(text) => {
                handleInputChange("appointee_Mobile_Np", text);
                setErrorMessages((prev) => ({
                  ...prev,
                  appointee_Mobile_Np: null,
                }));
              }}
              isEditable={true}
              required="true"
              maxLength={10}
              type={"number"}
            />
            {errorMessages.appointee_Mobile_Np && (
              <Text style={styles.panErrorText}>
                {errorMessages.appointee_Mobile_Np}
              </Text>
            )}
          </View>
          <View style={styles.cardContainerNomineeChild}>
            <DropdownComponent
              label={"Relation with Proposer"}
              options={nomineeRelations}
              selectedValue={selectedAppointeeRelationshipCode}
              onValueChange={(item) => {
                const parsedItem = JSON.parse(item, "name");
                console.log("161", parsedItem);
                handleInputChange("appointee_Relation", parsedItem.name);
                setAppointeeRelationship(parsedItem);
                setErrorMessages((prev) => ({
                  ...prev,
                  appointee_Relation: null,
                }));
              }}
              required
            />
            {errorMessages.appointee_Relation && (
              <Text style={styles.panErrorText}>
                {errorMessages.appointee_Relation}
              </Text>
            )}
          </View>
        </View>
      )}
    </View>
  );
};

function parseNomineeDOB(inputDate) {
  if (!inputDate) return "";

  const dateFormats = ["dd/MM/yyyy", "yyyy-MM-dd"];
  let parsedDate = null;

  for (let fmt of dateFormats) {
    const tempDate = parse(inputDate, fmt, new Date());
    if (isValid(tempDate)) {
      parsedDate = tempDate;
      break;
    }
  }

  return parsedDate ? format(parsedDate, "yyyy-MM-dd") : "";
}

const BankDetails = ({
  policyDetailsRenewal,
  formDataInputBank,
  setFormDataBank,
  bankNamesdata,
  bankName,
  setBankName,
  bankIfscCode,
  setBankIfscCode,
  proposerNameInput,
  setproposerName,
  bankBranchName,
  setBankBranchName,
  setbankCityData,
  bankCitydata,
  selectedAcountType,
  setSelectedAcountType,
  bankCityName,
  setBankCityName,
  errorMessages,
  setErrorMessages,
  setModifiedField,
}) => {
  const [isLoading, setLoading] = useState(false);
  const [bankBranchdata, setbankBranchData] = useState([]);

  const accountTypeData = [
    { name: "Savings", value: "Savings" },
    { name: "Current", value: "Current" },
  ];

  const handleInputChange = (field, value) => {
    setFormDataBank({ ...formDataInputBank, [field]: value });
    setModifiedField((prev) => ({ ...prev, [field]: value }));
  };
  const handleProposerName = (field, value) => {
    setproposerName({ ...proposerNameInput, [field]: value });
    setModifiedField((prev) => ({ ...prev, [field]: value }));
  };

  const getBankcityDetails = async (text) => {
    try {
      let value = jsonParse(text, "name");
      setBankName(value);
      const payload = {
        cityName: "",
        bankName: value,
      };
      setLoading(true);
      const data = await getBankCityDetails(payload);
      setLoading(false);
      if (data?.data.length) {
        setbankCityData(data?.data);
      }
    } catch (error) {
      setLoading(false);
    } finally {
      setLoading(false);
    }
  };

  const getBankBranchdetails = async (text) => {
    try {
      let value = jsonParse(text, "name");
      setBankCityName(value);
      const payload = {
        cityName: value,
        bankName: bankName,
      };
      setLoading(true);
      const data = await getBankBranchDetails(payload);
      setLoading(false);
      if (data?.data) {
        let branchData = setbankBranchData(data?.data);
      }
    } catch (error) {
      setLoading(false);
    } finally {
      setLoading(false);
      //console.log(renewalInfoData.);
    }
  };

  const setBankBranchdetails = async (text) => {
    try {
      let value = jsonParse(text, "name");

      setBankBranchName(text);

      if (bankBranchdata.length > 0) {
        for (let i = 0; i < bankBranchdata.length; i++) {
          if (bankBranchdata[i].name === value) {
            setBankIfscCode(bankBranchdata[i].id);
            break;
          }
        }
      }
    } catch (error) {
      console.error("Error fetching bank details:", error);
    }
  };

  return (
    <View style={styles.cardContainerNominee}>
      <View style={styles.cardContainerNomineeChild}>
        <GenericInput
          placeholder={"Account Holder Name *"}
          value={proposerNameInput.proposerName}
          onChangeText={(text) => {
            handleProposerName("proposerName", text);
            setErrorMessages((prev) => ({ ...prev, proposerName: null }));
          }}
          isEditable={true}
        />
        {errorMessages.proposerName && (
          <Text style={styles.panErrorText}>{errorMessages.proposerName}</Text>
        )}
      </View>
      <View style={styles.cardContainerNomineeChild}>
        <GenericInput
          placeholder={"Account No"}
          value={formDataInputBank.bank_acc_no}
          onChangeText={(text) => {
            handleInputChange("bank_acc_no", text);
            setErrorMessages((prev) => ({ ...prev, bank_acc_no: null }));
          }}
          isEditable={true}
          required="true"
        />
        {errorMessages.bank_acc_no && (
          <Text style={styles.panErrorText}>{errorMessages.bank_acc_no}</Text>
        )}
      </View>
      <View style={styles.cardContainerNomineeChild}>
        <View>
          <DropdownComponent
            label={"Account Type"}
            options={accountTypeData}
            selectedValue={selectedAcountType}
            onValueChange={(selected) => {
              setSelectedAcountType(selected);
              setErrorMessages((prev) => ({
                ...prev,
                bank_account_type: null,
              }));
            }}
            required
          />
          {errorMessages.bank_account_type && (
            <Text style={styles.panErrorText}>
              {errorMessages.bank_account_type}
            </Text>
          )}
        </View>

        <View>
          <DropdownComponent
            label={"Bank Name"}
            options={isArray(bankNamesdata) ? bankNamesdata : []}
            selectedValue={bankName}
            onValueChange={(selected) => {
              const parsedItem = JSON.parse(selected, "name");
              setBankName(selected);
              getBankcityDetails(selected);
              setErrorMessages((prev) => ({ ...prev, bankName: null }));
              setModifiedField((prev) => ({
                ...prev,
                bank_name: parsedItem?.name,
              }));
            }}
            // required
          />
          {errorMessages.bankName && (
            <Text style={styles.panErrorText}>{errorMessages.bankName}</Text>
          )}
        </View>

        <DropdownComponent
          label={"Bank City"}
          options={bankCitydata}
          selectedValue={bankCityName}
          onValueChange={getBankBranchdetails}
          // required
        />
        <DropdownComponent
          label={"Bank Branch"}
          options={bankBranchdata}
          selectedValue={bankBranchName}
          onValueChange={setBankBranchdetails}
          // required
        />
      </View>

      <View style={styles.cardContainerNomineeChild}>
        <GenericInput
          placeholder={"IFSC Code *"}
          selectedValue={bankName}
          value={bankIfscCode}
          onChangeText={() => {}}
          isEditable={false}
        />
      </View>
    </View>
  );
};

const PANDetailsView = ({
  panDataInput,
  setPanData,
  panError,
  setPanError,
}) => {
  const handlePanNumber = (field, value) => {
    setPanData({ ...panDataInput, [field]: value });
    setPanError("");
  };

  return (
    <View style={styles.cardContainer}>
      <Text style={styles.boxSubHeading}>Update PAN Card Number</Text>

      <View style={styles.cardContainerNomineeChild}>
        <GenericInput
          placeholder="PAN Card Number *"
          value={panDataInput?.panNo}
          onChangeText={(text) => handlePanNumber("panNo", text)}
          isEditable={true}
          maxLength={10}
          keyboardType="default"
        />

        {panError !== "" && <Text style={styles.panErrorText}>{panError}</Text>}
      </View>
    </View>
  );
};

const RenewalDetails = () => {
  const navigation = useNavigation();
  const Tabs = ["Primary", "Additional", "Payment"];
  const route = useRoute();
  const policyDetailsRenewal = route.params;
  const [activeTab, setActiveTab] = useState(
    policyDetailsRenewal?.data?.currentJourney
  );

  const [selectedId, setSelectedId] = useState(null);
  const imageMapping = {
    "assets/Self.png": require("../../assets/Self.png"),
    "assets/Spouse.png": require("../../assets/Spouse.png"),
    "assets/Son.png": require("../../assets/Son.png"),
    "assets/Daughter.png": require("../../assets/Daughter.png"),
    "assets/Father.png": require("../../assets/Father.png"),
    "assets/Mother.png": require("../../assets/Mother.png"),
  };

  const [formDataInput, setFormData] = useState({
    nominee_first_name: "",
    middleName: "",
    nominee_last_name: "",
    nominee_dob: "",
    nominee_relationship_code: "",
    nominee_Address: "",
    Nominee_Gender: "",
    nominee_Contact_No: "",
    relationship: "",
    appointee_Name: "",
    appointee_Mobile_Np: "",
    appointee_Relation: "",
    appointee_Age: "",
  });

  const [formDataInputBank, setFormDataBank] = useState({
    bank_acc_no: "",
    bank_account_type: "",
    bank_branch_name: "",
    bank_name: "",
    cr_gl_code: "",
    dr_gl_code: "",
    ifsc_code: "",
    micr_code: "",
    proposerName: "",
  });

  const [panDataInput, setPanData] = useState({
    panNo: "",
  });

  const [proposerNameInput, setproposerName] = useState({
    proposerName: "",
  });

  const [itemData, setSelectedItemData] = useState(null);
  const [isDeclration, setProductPorting] = useState(false);
  const [paymentOptionId, setSelectedpaymentId] = useState("");
  const [selectedOption, setSelectedOption] = useState("No");
  const [emandateCheckSeleted, setEmandateCheckSelected] = useState(false);
  const [emandateCheck2Seleted, setEmandateCheck2Selected] = useState(false);
  const [autodebitCheckSeleted, setAutodebitCheckSelected] = useState(false);
  const [autodebitCheck2Seleted, setAutodebitCheck2Selected] = useState(false);
  const [offlineIfscCode, setOfflineIfscCode] = useState("");
  const [offlinePaymentType, setOfflinePaymentType] = useState("");
  const [isLoading, setLoading] = useState(false);
  const [isGHDdeclared, setGHDdeclared] = useState(false);
  const [isKycCompleted, setKycCompleted] = useState(false);
  const [isShowKycmodel, setShowKycModel] = useState(false);
  const [bankNamesdata, setBanksData] = useState([]);
  const [bankName, setBankName] = useState("");
  const [bankCityName, setBankCityName] = useState("");
  const [bankBranchName, setBankBranchName] = useState("");
  const [bankIfscCode, setBankIfscCode] = useState("");
  const [nomineeRelations, setNomineeRelations] = useState([]);
  const [appointeeRelations, setAppointeeRelations] = useState([]);
  const [relationship, setRelationship] = useState("");
  const [nomineeGender, setNomineeGender] = useState("");
  const [appointeeRelation, setAppointeeRelationship] = useState("");
  const [juspayUrl, setJuspayUrl] = useState("");
  const [sendPaymenLink, setSendLink] = useState("");
  const [isNomineeMajor, setIsNomineeMajor] = useState(true);
  const [fullQuoteDocRelated, setFullQuoteDocRelated] = useState("");
  const [bankCitydata, setbankCityData] = useState([]);
  const [selectedAcountType, setSelectedAcountType] = useState("");
  const [chequeNumber, setChequeNumber] = useState("");
  const [chequeDate, setChequeDate] = useState("");
  const [isDocUploaded, setIsDocUploaded] = useState(false);

  const [modalVisible, setModalVisible] = useState(false);

  const openModal = () => setModalVisible(true);
  const closeModal = () => setModalVisible(false);

  const [modalGhdVisible, setModalGhdVisible] = useState(false);

  const openGhdModal = () => setModalGhdVisible(true);
  const closeGhdModal = () => setModalGhdVisible(false);

  const [errorMessages, setErrorMessages] = useState({});

  const [currentNomineeValue, setCurrentNomineeValue] = useState(
    policyDetailsRenewal?.data?.nomineeDetails
  );
  const [currentBankDetail, setCurrentBankDetail] = useState(
    policyDetailsRenewal?.data?.bankDetails
  );

  const [checkNxtBtnClicked, setNxtBtnClicked] = useState(false);

  useEffect(() => {
    setCurrentNomineeValue(formDataInput);
    setCurrentBankDetail(formDataInputBank);
  }, [checkNxtBtnClicked]);

  const InsuredMembersList = policyDetailsRenewal?.data?.insuredMemberDetails;

  const [isSkipKYC, setisSkipKYC] = useState(
    !!policyDetailsRenewal?.data?.isKycCompleted
  );

  const [expanded, setExpanded] = useState(true);
  const [panError, setPanError] = useState("");

  // --------------------modification------------------

  const [modifiedField, setModifiedField] = useState({
    nominee_first_name: false,
    nominee_last_name: false,
    nominee_dob: false,
    nominee_relationship_code: false,
    nominee_Name: false,
    nominee_Address: false,
    Nominee_Gender: false,
    nominee_Contact_No: false,
    relationship: false,
    appointee_Name: false,
    appointee_Relation: false,
    appointee_Mobile_Np: false,
    bank_acc_no: false,
    ifscCode: false,
    micrCode: false,
    bank_name: false,
    proposerName: false,
  });

  const handleNextTab = async () => {
    if (activeTab === 1 && isDeclration) {
      setNxtBtnClicked(true);
      // let phoneValidation = validateIndianPhoneNumber();
      // let AppointeePhoneValidation = validateAppointeePhoneNumber();
      let inputValidation = validateForm();
      if (inputValidation) {
        let resultHalfquote = await getHalfQuote();
        if (resultHalfquote?.data?.isSuccess) {
          Toast.show({
            type: "success",
            position: "bottom",
            text1: resultHalfquote?.data?.message,
            visibilityTime: 3000,
            bottomOffset: 120,
            swipeable: false,
          });
          setActiveTab(activeTab + 1);
        } else {
          Toast.show({
            type: "error",
            position: "bottom",
            text1: resultHalfquote?.data?.message,
            visibilityTime: 3000,
            bottomOffset: 120,
            swipeable: false,
          });
          return;
        }
        // if (isKycCompleted) {
        //   setModalVisible(true);
        // }
      } else {
        return;
      }
    }
    if (activeTab === 1 && !isDeclration) {
      let phoneValidation = validateIndianPhoneNumber();
      let inputValidation = validateForm();
      if (inputValidation && phoneValidation) {
        Alert.alert("Validation Error", "Please select Declaration");
        return;
        // if (isKycCompleted) {
        //   setModalVisible(true);
        // }
      } else {
        return;
      }
    } else if (activeTab === 2 && isSkipKYC) {
      // console.log(
      //   "645sdf",
      //   paymentOptionId,
      //   autodebitCheckSeleted,
      //   autodebitCheck2Seleted
      // );
      if (paymentOptionId == "offline") {
        if (!isGHDdeclared) {
          let inputValidation = validateOfflineFields();
          if (inputValidation) {
            offlinePayment();
          }
        } else {
          setModalGhdVisible(true);
        }
      } else if (paymentOptionId == "online") {
        if (!isGHDdeclared) {
          let resultJusrPayOrder = await JuspayOrder();
        } else {
          setModalGhdVisible(true);
        }
      } else if (paymentOptionId == "autoDebit") {
        if (autodebitCheckSeleted && autodebitCheck2Seleted) {
          if (!isGHDdeclared) {
            let resultJusrPayOrder = await JuspayOrder();
          } else {
            setModalGhdVisible(true);
          }
        } else {
          Toast.show({
            type: "error",
            position: "bottom",
            text1: "Please select Declaration",
            visibilityTime: 3000,
            bottomOffset: 120,
            swipeable: false,
          });
          return;
        }
      } else if (paymentOptionId == "eMandate") {
        if (emandateCheckSeleted && emandateCheck2Seleted) {
          if (!isGHDdeclared) {
            let resultJusrPayOrder = await JuspayOrder();
          } else {
            setModalGhdVisible(true);
          }
        } else {
          Toast.show({
            type: "error",
            position: "bottom",
            text1: "Please select Declaration",
            visibilityTime: 3000,
            bottomOffset: 120,
            swipeable: false,
          });
          return;
        }
      }
    } else if (activeTab === 2) {
      // console.log("667", paymentOptionId, isGHDdeclared);
      if (paymentOptionId == "offline") {
        if (!isGHDdeclared) {
          let inputValidation = validateOfflineFields();
          if (inputValidation) {
            offlinePayment();
          }
        } else {
          setModalGhdVisible(true);
        }
      } else if (paymentOptionId == "online") {
        if (!isGHDdeclared) {
          let resultJusrPayOrder = await JuspayOrder();
        } else {
          setModalGhdVisible(true);
        }
      } else if (paymentOptionId == "autoDebit") {
        if (autodebitCheckSeleted && autodebitCheck2Seleted) {
          if (!isGHDdeclared) {
            let resultJusrPayOrder = await JuspayOrder();
          } else {
            setModalGhdVisible(true);
          }
        } else {
          Toast.show({
            type: "error",
            position: "bottom",
            text1: "Please select Declaration",
            visibilityTime: 3000,
            bottomOffset: 120,
            swipeable: false,
          });
          return;
        }
      } else if (paymentOptionId == "eMandate") {
        if (emandateCheckSeleted && emandateCheck2Seleted) {
          if (!isGHDdeclared) {
            let resultJusrPayOrder = await JuspayOrder();
          } else {
            setModalGhdVisible(true);
          }
        }
      } else {
        Toast.show({
          type: "error",
          position: "bottom",
          text1: "Please select Declaration",
          visibilityTime: 3000,
          bottomOffset: 120,
          swipeable: false,
        });
        return;
      }
    } else if (activeTab === 0) {
      let inputValidation = validatePan();
      if (inputValidation) {
        setActiveTab(activeTab + 1);
      }
    } else if (activeTab < Tabs.length - 1) {
      setActiveTab(activeTab + 1);
    }
  };

  // ------------------------->>>>>
  const validateForm = () => {
    const errors = {};
    // First Name
    if (!formDataInput.nominee_first_name) {
      errors.nominee_first_name = "First Name is required field";
    } else if (!/^[a-zA-Z ]{1,35}$/.test(formDataInput.nominee_first_name)) {
      errors.nominee_first_name = "Maximum Length for First Name is 25";
    }

    // Last Name
    if (!formDataInput.nominee_last_name) {
      errors.nominee_last_name = "Last Name is required field";
    } else if (!/^[a-zA-Z ]{1,35}$/.test(formDataInput.nominee_last_name)) {
      errors.nominee_last_name = "Maximum Length for Last Name is 25";
    }

    // DOB
    if (!formDataInput.nominee_dob) {
      errors.nominee_dob = "DOB is required field";
    }

    // Relationship
    if (!formDataInput.nominee_relationship_code) {
      errors.nominee_relationship_code =
        "Nominee Relationship is required field";
    }

    // Address
    if (!formDataInput.nominee_Address) {
      errors.nominee_Address = "Nominee Address is a required field";
    } else if (!/^[a-zA-Z0-9/, ]{1,50}$/.test(formDataInput.nominee_Address)) {
      errors.nominee_Address =
        "Address only contains alphabets, digits, (/), (,) and up to 50 characters";
    }

    // Contact No
    if (!formDataInput.nominee_Contact_No) {
      errors.nominee_Contact_No = "Nominee Contact No is required field";
    } else if (!/^[6-9]\d{9}$/.test(formDataInput.nominee_Contact_No)) {
      errors.nominee_Contact_No = "Nominee Contact No is not valid";
    }

    // Bank and Proposer Details
    if (!bankName) errors.bankName = "Bank name is required field";
    if (!proposerNameInput.proposerName)
      errors.proposerName = "Proposer name is required";
    if (!formDataInputBank.bank_acc_no)
      errors.bank_acc_no = "Bank account number is required field";
    else if (!/^[0-9]{9,18}$/.test(formDataInputBank.bank_acc_no)) {
      errors.bank_acc_no = "Account Number should be between 9 to 18 digits";
    }
    if (!selectedAcountType)
      errors.accountType = "Account Type is required field";
    // if (!bankCityName) errors.bankCityName = "Bank City is required field";
    // if (!bankIfscCode)
    //   errors.bankIfscCode = "IFSC code is required is required field";
    // if (!bankBranchName)
    //   errors.bankBranchName = "Bank branch name is required field";

    // Appointee (if nominee is minor)
    const age = calculateAge(parseNomineeDOB(formDataInput.nominee_dob));
    if (age < 18) {
      if (!formDataInput.appointee_Name) {
        errors.appointee_Name = "Appointee Name is required field";
      } else if (!/^[a-zA-Z ]{1,35}$/.test(formDataInput.appointee_Name)) {
        errors.appointee_Name = "Maximum Length for Appointee Name is 25";
      }

      if (!formDataInput.appointee_Mobile_Np) {
        errors.appointee_Mobile_Np = "Appointee Contact No is required field";
      } else if (!/^[6-9]\d{9}$/.test(formDataInput.appointee_Mobile_Np)) {
        errors.appointee_Mobile_Np = "Appointee Contact No is not valid";
      }

      if (!formDataInput.appointee_Relation) {
        errors.appointee_Relation = "Appointee Relationship is required field";
      }
    }

    // Final
    setErrorMessages(errors);

    if (Object.keys(errors).length > 0) {
      console.log("907", Object.keys(errors));
      // Alert.alert("Validation Error", "Please correct the highlighted fields.");
      Vibration.vibrate(200);

      return false;
    }

    return true;
  };

  const validateOfflineFields = () => {
    if (!chequeNumber || !chequeDate || !setIsDocUploaded) {
      Alert.alert("Validation Error", "Please fill the mandatory fields");
      return false;
    }
    return true;
  };

  const validateIndianPhoneNumber = () => {
    const phonePattern = /^[6789]\d{2}[-\s]?\d{3}[-\s]?\d{4}$/;
    return phonePattern.test(formDataInput.nominee_Contact_No);
  };

  const validatePan = () => {
    const pan = panDataInput.panNo?.toUpperCase();

    const panRegex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;

    if (!pan) {
      setPanError("PAN No is required field");
      Vibration.vibrate(200);
      return false;
    }

    if (!panRegex.test(pan)) {
      setPanError("PAN No is not valid");
      Vibration.vibrate(200);
      return false;
    }
    return true;
  };

  const handleBackTab = () => {
    setNxtBtnClicked(false);
    if (activeTab < Tabs.length) {
      setActiveTab(activeTab - 1);
    }
  };

  const BankNames = async () => {
    // console.log("getBanknameApi called......");
    try {
      const allBanksResponse = await getAllBankDetails();

      if (
        Array.isArray(allBanksResponse?.data) &&
        allBanksResponse.data.length > 0
      ) {
        setBanksData(allBanksResponse.data); // update state with fetched banks

        const matchedBank = allBanksResponse.data.find(
          (item) =>
            item.value === policyDetailsRenewal?.data?.bankDetails?.bank_name
        );

        if (matchedBank) {
          setBankName(matchedBank.value); // set matched bank name
        }
      }
    } catch (error) {
      console.error("Error fetching bank details:", error);
    }
  };

  const getNomineeRelationShip = async () => {
    const url = apisUrls.GET_NOMINEE_RELATIONSHIP;
    try {
      const response = await fetchWithEncryption(url, {
        method: "GET",
      });
      // console.log("1103", response?.data);
      setNomineeRelations(response?.data);
      setAppointeeRelations(response?.data);
    } catch (error) {
      console.error("Error fetching NomineeRelationship, ", error.message);
    }
  };

  // console.log(
  //   "policyDetailsRenewal?.data?.isKycCompleted----->>",
  //   policyDetailsRenewal?.data?.isKycCompleted
  // );
  useEffect(() => {
    setGHDdeclared(policyDetailsRenewal?.data?.isGHDApplicable);
    setShowKycModel(policyDetailsRenewal?.data?.isKycCompleted);
    setModalVisible(policyDetailsRenewal?.data?.isRedoKYC);
    if (policyDetailsRenewal?.data?.bankDetails?.bank_name) {
      getBankcityDetails(policyDetailsRenewal?.data?.bankDetails?.bank_name);
    }
  }, [activeTab]);

  useEffect(() => {
    setKycCompleted(policyDetailsRenewal?.data?.isKycCompleted);
  }, []);

  useEffect(() => {
    setBankName(policyDetailsRenewal?.data?.bankDetails?.bank_name);
    setBankBranchName(
      policyDetailsRenewal?.data?.bankDetails?.bank_branch_name
    );
    setBankIfscCode(policyDetailsRenewal?.data?.bankDetails?.ifsc_code);
    setOfflineIfscCode(policyDetailsRenewal?.data?.bankDetails?.ifsc_code);
    setSelectedAcountType(
      formatPlanType(policyDetailsRenewal?.data?.bankDetails?.bank_account_type)
    );
  }, [policyDetailsRenewal?.data?.bankDetails]);

  const formatPlanType = (type) => {
    if (type === "SAVINGS") {
      return "Savings";
    } else if (type === "CURRENT") {
      return "Current";
    }
    return type;
  };

  useEffect(() => {
    if (policyDetailsRenewal?.data?.insuredMemberDetails.length > 0) {
      setSelectedId(
        policyDetailsRenewal?.data?.insuredMemberDetails[0]?.relationshipType
          ?.id
      );
      setSelectedItemData(policyDetailsRenewal?.data?.insuredMemberDetails[0]);
    }
  }, [policyDetailsRenewal?.data?.insuredMemberDetails]);

  useEffect(() => {
    const age = calculateAge(
      parseNomineeDOB(policyDetailsRenewal?.data?.nomineeDetails?.nominee_dob)
      //policyDetailsRenewal?.data?.nomineeDetails?.nominee_dob
    );
    if (age >= 18) {
      setIsNomineeMajor(true);
    } else if (age < 18) {
      setIsNomineeMajor(false);
    }
  }, []);

  useEffect(() => {
    setFormData({
      ...formDataInput,
      ...policyDetailsRenewal?.data?.nomineeDetails,
    });
    setRelationship(
      policyDetailsRenewal?.data?.nomineeDetails?.nominee_relationship_code
    );
    setNomineeGender(
      policyDetailsRenewal?.data?.nomineeDetails?.nominee_Gender
    );

    setFormDataBank({
      ...formDataInputBank,
      ...policyDetailsRenewal?.data?.bankDetails,
    });

    setPanData((prev) => ({
      ...prev,
      panNo: policyDetailsRenewal?.data?.panNo || "",
    }));

    setproposerName((prev) => ({
      ...prev,
      proposerName: policyDetailsRenewal?.data?.proposerName || "",
    }));

    BankNames();
    getNomineeRelationShip();
  }, [policyDetailsRenewal]);

  useEffect(() => {
    if (formDataInput?.relationship) {
      const matchedRelation = nomineeRelations?.find(
        (item) => item?.name === formDataInput.relationship
      );

      if (matchedRelation) {
        setRelationship(matchedRelation);
      }
    }
  }, [formDataInput, nomineeRelations]);

  useEffect(() => {
    if (formDataInput?.appointee_Relation) {
      const matchedRelation = appointeeRelations?.find(
        (item) => item?.name === formDataInput.appointee_Relation
      );

      if (matchedRelation) {
        setAppointeeRelationship(matchedRelation);
      }
    }
  }, [formDataInput, appointeeRelations]);

  const getBankcityDetails = async (text) => {
    try {
      const payload = {
        cityName: "",
        bankName: text,
      };
      const data = await getBankCityDetails(payload);
      if (data?.data.length) {
        setbankCityData(data?.data);
      }
    } catch (error) {
    } finally {
      //setLoading(false);
      //console.log(renewalInfoData.);
    }
  };
  // const getHalfQuote = async () => {
  //   const autoDebit = "";

  //   if (policyDetailsRenewal?.data?.isAutoDebit) {
  //     //autoDebit = "YES";
  //   }
  //   const nomineeObject = {
  //     nominee_first_name: formDataInput.nominee_first_name,
  //     nominee_last_name: formDataInput.nominee_last_name,
  //     nominee_dob: formDataInput.nominee_dob,
  //     nominee_relationship_code: formDataInput.nominee_relationship_code,
  //     Nominee_Name: formDataInput.nominee_first_name,
  //     Nominee_Address: formDataInput.nominee_Address,
  //     Nominee_Gender: formDataInput.Nominee_Gender,
  //     Nominee_Contact_No: formDataInput.nominee_Contact_No,
  //     Relationship: formDataInput.nominee_relationship_code,
  //     appointee_Name: formDataInput.appointee_Name,
  //     appointee_Relation: formDataInput.appointee_Relation,
  //     appointee_Age: policyDetailsRenewal?.nomineeDetails?.appointee_Age,
  //     appointee_Mobile_Np: formDataInput?.appointee_Mobile_Np,
  //   };

  //   const bankDetailsPayload = {
  //     Bank_acc_no: formDataInputBank.bank_acc_no,
  //     Confirm_Bank_acc_no: formDataInputBank.bank_acc_no,
  //     Ifsc_code: bankIfscCode,
  //     Micr_code: policyDetailsRenewal?.data?.bankDetails?.micr_code,
  //     Bank_name: bankName,
  //     Bank_branch_name:
  //       policyDetailsRenewal?.data?.bankDetails?.bank_branch_name,
  //     Bank_account_type:
  //       policyDetailsRenewal?.data?.bankDetails?.bank_account_type,
  //     Dr_gl_code: policyDetailsRenewal?.data?.bankDetails?.dr_gl_code,
  //     Cr_gl_code: policyDetailsRenewal?.data?.bankDetails?.cr_gl_code,
  //     Primary_secondary:
  //       policyDetailsRenewal?.data?.bankDetails?.primary_secondary,
  //     paymentBankName: policyDetailsRenewal?.data?.bankDetails?.bank_name,
  //   };
  //   const payload = {
  //     policy_Number: policyDetailsRenewal?.data?.policyNumber,
  //     overWriteAutoDebit: autoDebit,
  //     panCardNo: policyDetailsRenewal?.data?.panNo,
  //     nomineeDetails: JSON.stringify(nomineeObject),
  //     bankDetails: JSON.stringify(bankDetailsPayload),
  //   };
  //   let data;
  //   try {
  //     setLoading(true);
  //     data = await getHalfQuoteApi(payload);
  //     // console.log("750", data);
  //     setLoading(false);
  //     if (!data?.isSuccess) {
  //       Toast.show({
  //         type: "error",
  //         position: "bottom",
  //         text1: data?.message,
  //         visibilityTime: 3000,
  //         bottomOffset: 120,
  //         swipeable: false,
  //       });
  //       return false;
  //     }
  //   } catch (error) {
  //     setLoading(false);
  //   } finally {
  //     setLoading(false);
  //     return data;
  //   }
  // };
  // const existingValue = policyDetailsRenewal?.data?.nomineeDetails;

  // console.log(
  //   "kjuygbjmnhuhn---------------",
  //   existingValue,
  //   "kjuygbjmnhuhn---------------"
  // );

  const getHalfQuote = async () => {
    let autoDebit = "";

    if (policyDetailsRenewal?.data?.isAutoDebit) {
      autoDebit = "YES";
    }

    const nomineeFields = [
      "nominee_first_name",
      "nominee_last_name",
      "nominee_dob",
      "nominee_relationship_code",
      "nominee_Name",
      "nominee_Address",
      "Nominee_Gender",
      "nominee_Contact_No",
      "relationship",
      "appointee_Name",
      "appointee_Relation",
      "appointee_Mobile_Np",
    ];

    // const nomineeChanged = nomineeFields.some(
    //   (key) => modifiedField[key] !== false
    // );

    const nomineeChanged = nomineeFields.some((key) => {
      const modifiedValue = modifiedField[key];
      const existingValue = currentNomineeValue?.[key] || "";

      return modifiedValue !== false && modifiedValue !== existingValue;
    });

    const nomineeObject = nomineeChanged
      ? {
          nominee_first_name:
            modifiedField.nominee_first_name ||
            formDataInput.nominee_first_name ||
            "",
          nominee_last_name:
            modifiedField.nominee_last_name ||
            formDataInput.nominee_last_name ||
            "",
          nominee_dob:
            parseNomineeDOB(modifiedField.nominee_dob) ||
            parseNomineeDOB(formDataInput.nominee_dob) ||
            "",
          nominee_relationship_code:
            modifiedField.nominee_relationship_code ||
            formDataInput.nominee_relationship_code ||
            "",
          Nominee_Name:
            modifiedField.nominee_first_name ||
            formDataInput.nominee_first_name ||
            "",
          Nominee_Address:
            modifiedField.nominee_Address ||
            formDataInput.nominee_Address ||
            "",
          Nominee_Gender:
            modifiedField.Nominee_Gender || formDataInput.Nominee_Gender || "",
          Nominee_Contact_No:
            modifiedField.nominee_Contact_No ||
            formDataInput.nominee_Contact_No ||
            "",
          Relationship:
            modifiedField.relationship ||
            formDataInput.nominee_relationship_code ||
            "",
          Appointee_Name:
            modifiedField.appointee_Name || formDataInput.appointee_Name || "",
          Appointee_Relation:
            modifiedField.appointee_Relation ||
            formDataInput.appointee_Relation ||
            "",
          Appointee_Age:
            policyDetailsRenewal?.nomineeDetails?.appointee_Age || "",
          Appointee_Mobile_Np:
            modifiedField.appointee_Mobile_Np ||
            formDataInput.appointee_Mobile_Np ||
            "",
        }
      : "";

    // Check if bank details are modified
    // const bankChanged =
    //   modifiedField.bank_acc_no !== false ||
    //   modifiedField.bank_name !== false ||
    //   modifiedField.proposerName !== false;

    const bankFields = ["bank_acc_no", "bank_name", "proposerName"];

    const bankChanged = bankFields.some((key) => {
      const modifiedValue = modifiedField[key];
      const existingValue = currentBankDetail?.[key] || "";
      // console.log("modified value------>", modifiedValue);
      // console.log("existing value------->", existingValue);
      return modifiedValue !== false && modifiedValue !== existingValue;
    });

    const bankDetailsPayload = bankChanged
      ? {
          Bank_acc_no:
            modifiedField.bank_acc_no || formDataInputBank.bank_acc_no || "",
          Confirm_Bank_acc_no:
            modifiedField.bank_acc_no || formDataInputBank.bank_acc_no || "",
          Ifsc_code: bankIfscCode || formDataInputBank.ifsc_code || "",
          Micr_code:
            formDataInputBank.micr_code ||
            policyDetailsRenewal?.data?.bankDetails?.micr_code ||
            "",
          Bank_name:
            modifiedField.bank_name ||
            bankName ||
            formDataInputBank.bank_name ||
            "",
          Bank_branch_name:
            policyDetailsRenewal?.data?.bankDetails?.bank_branch_name || "",
          Bank_account_type:
            policyDetailsRenewal?.data?.bankDetails?.bank_account_type ||
            "SAVINGS",
          Dr_gl_code: policyDetailsRenewal?.data?.bankDetails?.dr_gl_code || "",
          Cr_gl_code: policyDetailsRenewal?.data?.bankDetails?.cr_gl_code || "",
          Primary_secondary:
            policyDetailsRenewal?.data?.bankDetails?.primary_secondary || "",
          paymentBankName:
            modifiedField.bank_name ||
            bankName ||
            formDataInputBank.bank_name ||
            "",
        }
      : "";

    const payload = {
      policy_Number: policyDetailsRenewal?.data?.policyNumber,
      overWriteAutoDebit: autoDebit,
      panCardNo: policyDetailsRenewal?.data?.panNo,
      nomineeDetails: nomineeChanged ? JSON.stringify(nomineeObject) : "",
      bankDetails: bankChanged ? JSON.stringify(bankDetailsPayload) : "",
    };

    let data;
    console.log("1324", payload);
    try {
      setLoading(true);
      data = await getHalfQuoteApi(payload);
      setLoading(false);

      if (!data?.isSuccess) {
        Toast.show({
          type: "error",
          position: "bottom",
          text1: `${data?.message || "Error hitting Half qoute"}`,
          visibilityTime: 3000,
          bottomOffset: 120,
          swipeable: false,
        });
        return false;
      }
    } catch (error) {
      setLoading(false);
    } finally {
      setLoading(false);
      return data;
    }
  };

  const updateGhdDetails = async () => {
    const payload = {
      policyNumber: policyDetailsRenewal?.data?.policyNumber,
      GHDdetails: [],
      panCardNo: policyDetailsRenewal?.data?.panNo,
      HrAmount: "",
    };

    let response;
    try {
      setLoading(true);
      response = await getUpdateghdDetails(payload);
      setLoading(false);
    } catch (error) {
      setLoading(false);
    } finally {
      //console.log(renewalInfoData.);
      return response;
    }
  };

  const PolicyDetailsView = () => (
    <>
      <Text style={styles.boxSubHeading}>Policy Details</Text>
      <View style={styles.cardContainer}>
        <View style={styles.proposalMainView}>
          <View style={styles.child1}>
            <View style={styles.descContainer}>
              <Text style={styles.titleText}>Cover Type</Text>
              <Text style={styles.subtitleText}>
                {policyDetailsRenewal.data?.memberPolicyType || "N/A"}
              </Text>
            </View>
            <View style={styles.descContainer}>
              <Text style={styles.titleText}>Policy NO</Text>
              <Text style={styles.subtitleText}>
                {policyDetailsRenewal.data?.policyNumber || "N/A"}
              </Text>
            </View>
          </View>

          <View style={styles.child1}>
            <View style={styles.descContainer}>
              <Text style={styles.titleText}>Product</Text>
              <Text style={styles.subtitleText}>
                {policyDetailsRenewal.data?.productName || "N/A"}
              </Text>
            </View>
            <View style={styles.descContainer}>
              <Text style={styles.titleText}>Sum Insured</Text>
              <Text style={styles.subtitleText}>
                {policyDetailsRenewal.data?.sumInsured || "N/A"}
              </Text>
            </View>
          </View>

          <View style={styles.child1}>
            <View style={styles.descContainer}>
              <Text style={styles.titleText}>Correspondence Address 1</Text>
              <Text style={styles.subtitleText}>
                {policyDetailsRenewal.data?.proposerAddress1 || "N/A"}
              </Text>
            </View>
            <View style={styles.descContainer}>
              <Text style={styles.titleText}>Correspondence Address 2</Text>
              <Text style={styles.subtitleText}>
                {policyDetailsRenewal.data?.proposerAddress2 || "N/A"}
              </Text>
            </View>
          </View>

          <View style={styles.child1}>
            <View style={styles.descContainer}>
              <Text style={styles.titleText}>Pincode</Text>
              <Text style={styles.subtitleText}>
                {policyDetailsRenewal.data?.proposerPincode || "N/A"}
              </Text>
            </View>
            <View style={styles.descContainer}>
              <Text style={styles.titleText}>City</Text>
              <Text style={styles.subtitleText}>
                {policyDetailsRenewal.data?.city || "N/A"}
              </Text>
            </View>
          </View>

          <View style={styles.child1}>
            <View style={styles.descContainer}>
              <Text style={styles.titleText}>State</Text>
              <Text style={styles.subtitleText}>
                {policyDetailsRenewal.data?.state || "N/A"}
              </Text>
            </View>
          </View>
        </View>
      </View>
    </>
  );

  const handleSelect = (id, selectedData) => {
    setSelectedId(id); // Only one selection at a time
    // console.log("selected144   ", selectedData.memberId);
    setSelectedItemData(selectedData);

    return (
      <View style={styles.proposalMainView}>
        <View style={styles.box}>
          <Text style={styles.boxHeading} numberOfLines={2}>
            Sum Insured
          </Text>
          <Text style={styles.boxSubHeading} numberOfLines={2}>
            {/* {itemData?.sumInsured} */}
          </Text>
        </View>
      </View>
    );
  };

  const SetMemberData = () => {
    return (
      <View style={styles.memberDetailsCard}>
        <View style={styles.SumInsuredContainer}>
          <Text style={styles.sumInsuredText}>Sum Insured</Text>
          <Text style={styles.boxSubHeading}>
            {itemData?.sumInsured || "N/A"}
          </Text>
        </View>

        <View style={styles.box}>
          <Text style={styles.boxSubHeading} numberOfLines={2}>
            Member Details
          </Text>
        </View>

        <View style={{ gap: 10 }}>
          <View style={styles.child1}>
            <View style={styles.descContainer}>
              <Text style={styles.titleText}>Salutation</Text>
              <Text style={styles.subtitleText}>
                {itemData?.preFix || "N/A"}
              </Text>
            </View>
            <View style={styles.descContainer}>
              <Text style={styles.titleText}>First Name</Text>
              <Text style={styles.subtitleText}>
                {itemData?.firstName || "N/A"}
              </Text>
            </View>
          </View>

          <View style={styles.child1}>
            <View style={styles.descContainer}>
              <Text style={styles.titleText}>Middle Name</Text>
              <Text style={styles.subtitleText}>
                {itemData?.middleName || "N/A"}
              </Text>
            </View>
            <View style={styles.descContainer}>
              <Text style={styles.titleText}>Last Name</Text>
              <Text style={styles.subtitleText}>
                {itemData?.lastName || "N/A"}
              </Text>
            </View>
          </View>

          <View style={styles.child1}>
            <View style={styles.descContainer}>
              <Text style={styles.titleText}>Height(cm)</Text>
              <Text style={styles.subtitleText}>
                {itemData?.height || "N/A"}
              </Text>
            </View>
            <View style={styles.descContainer}>
              <Text style={styles.titleText}>Weight(In Kgs)</Text>
              <Text style={styles.subtitleText}>
                {itemData?.weight || "N/A"}
              </Text>
            </View>
          </View>

          <View style={styles.child1}>
            <View style={styles.descContainer}>
              <Text style={styles.titleText}>Gender</Text>
              <Text style={styles.subtitleText}>
                {itemData?.memberGender || "N/A"}
              </Text>
            </View>
            <View style={styles.descContainer}>
              <Text style={styles.titleText}>Date of Birth</Text>
              <Text style={styles.subtitleText}>
                {itemData?.memberDob || "N/A"}
              </Text>
            </View>
          </View>

          <View style={styles.child1}>
            <View style={styles.descContainer}>
              <Text style={styles.titleText}>Mobile Number</Text>
              <Text style={styles.subtitleText}>
                {itemData?.mobileNumber || "N/A"}
              </Text>
            </View>
            <View style={styles.descContainer}>
              <Text style={styles.titleText}>Designation</Text>
              <Text style={styles.subtitleText}>
                {itemData?.designation || "N/A"}
              </Text>
            </View>
          </View>

          <View style={styles.child1}>
            <View style={styles.descContainer}>
              <Text style={styles.titleText}>Email Address</Text>
              <Text style={styles.subtitleText}>
                {itemData?.emailId || "N/A"}
              </Text>
            </View>
          </View>
        </View>
      </View>
    );
  };

  const NextButton = () => {
    // console.log("302    ", activeTab, isDeclration);
    return (
      <View>
        {activeTab == 0 && (
          <View style={styles.row}>
            <View style={styles.box}>
              <TouchableOpacity
                style={styles.abhaBtnContainer}
                onPress={handleNextTab}
              >
                <Text style={styles.abhaIdButtonTxt}>Next</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
        {activeTab == 1 && !isDeclration && (
          <View style={styles.row}>
            <View style={styles.box}>
              <TouchableOpacity
                style={styles.btnBackLightredContainer}
                onPress={handleBackTab}
              >
                <Text style={styles.txtRedBack}>Back</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.box}>
              <TouchableOpacity
                style={styles.btnNextGrayContainer}
                //onPress={() => {}}
                disabled={true}
              >
                <Text style={styles.abhaIdButtonTxt}>Next</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
        {activeTab == 1 && isDeclration && (
          <View style={styles.row}>
            <View style={styles.box}>
              <TouchableOpacity
                style={styles.btnBackLightredContainer}
                onPress={handleBackTab}
              >
                <Text style={styles.txtRedBack}>Back</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.box}>
              <TouchableOpacity
                style={styles.abhaBtnContainer}
                onPress={handleNextTab}
              >
                <Text style={styles.abhaIdButtonTxt}>Next</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

        {activeTab == 2 && (
          <View style={styles.row}>
            <View style={styles.box}>
              <TouchableOpacity
                style={styles.btnBackLightredContainer}
                onPress={handleBackTab}
              >
                <Text style={styles.txtRedBack}>Back</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.box}>
              <TouchableOpacity
                style={styles.abhaBtnContainer}
                onPress={handleNextTab}
              >
                <Text style={styles.abhaIdButtonTxt}>Next</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      </View>
    );
  };

  const PlanDetails = () => {
    return (
      <>
        <View style={styles.buttonWrapper}>
          <NextButton />
        </View>
      </>
    );
  };

  const PlanDescription = () => {
    return (
      <>
        <View style={styles.planDescContainer}>
          <View style={styles.planDescColumn}>
            <Text style={styles.productNameText}>
              {policyDetailsRenewal?.data?.productName}
            </Text>
            <Text style={styles.policyNumText}>
              {policyDetailsRenewal?.data?.policyNumber}
            </Text>
          </View>
          <View style={styles.planDescColumnRight}>
            <Text style={styles.totalPremiumText}>
              ₹ {policyDetailsRenewal?.data?.totalPremium}{" "}
              <Text style={styles.textForOneYear}>/for 1 year</Text>
            </Text>
            <Text style={styles.gstText}>
              Your Premium{" "}
              <Text style={{ fontWeight: "800", color: "#000" }}>incl GST</Text>
            </Text>
          </View>
        </View>
      </>
    );
  };

  const apiShareKYC = async () => {
    const payload = {
      policyNumber: policyDetailsRenewal?.data?.policyNumber,
      proposerNumber: "",
      fullName:
        policyDetailsRenewal?.data?.firstName +
        " " +
        policyDetailsRenewal?.data?.lastName,
      panNumber: policyDetailsRenewal?.data?.panNo,
      dob: policyDetailsRenewal?.data?.memberDobProposer,
      pepCheck: "No",
      businessType: "REN",
      emailId: policyDetailsRenewal?.data?.emailId,
      agentCode: AgentCodeState(),
      MobileNumber: policyDetailsRenewal?.data?.mobileNumber,
      ProductName: policyDetailsRenewal?.data?.productName,
      ProductCode: policyDetailsRenewal?.data?.productCode,
    };

    try {
      setLoading(true);
      let response = await getshareKycApi(payload);

      setLoading(false);
      setJuspayUrl(response?.data?.kycLink);
    } catch (error) {
      setLoading(false);
    } finally {
      //console.log(renewalInfoData.);
    }
  };

  const apiInitiateKYC = async () => {
    const payload = {
      policyNumber: policyDetailsRenewal?.data?.policyNumber,
      fullName:
        policyDetailsRenewal?.data?.firstName +
        " " +
        policyDetailsRenewal?.data?.lastName,
      panNumber: policyDetailsRenewal?.data?.panNo,
      dob: policyDetailsRenewal?.data?.memberDobProposer,
      pepCheck: "No",
      businessType: "REN",
      userType: "Agent",
      IsKycMobile: true,
    };

    try {
      setLoading(true);
      const data = await initiateKycURL(payload);
      //const data = "await getshareKycApi(payload)";
      setLoading(false);
      if (data) {
        await WebBrowser.openBrowserAsync(data?.kycUrl);
        //navigation.navigate("ModifyWebviewModel", data?.kycUrl);
      }
    } catch (error) {
      //setLoading(false);
    } finally {
      //console.log(renewalInfoData.);
    }
  };

  const forcedKycUpdate = async () => {
    const payload = {
      policyNumber: "",
      proposalNumber: policyDetailsRenewal?.data?.policyNumber,
      businessType: "NB",
    };

    let data;

    try {
      setLoading(true);
      data = await skipKycLinkApi(payload);
      setLoading(false);
      if (data?.isSuccess) {
        setShowKycModel(true);
        setisSkipKYC(data?.isSuccess);
        //handleNextTab();
      }
    } catch (error) {
      setLoading(false);
    } finally {
      //console.log(renewalInfoData.);
      return data;
    }
  };

  const JuspayOrder = async () => {
    // console.log("921", paymentOptionId);
    let paymentmethod = "";
    if (paymentOptionId == "eMandate") {
      paymentmethod = "emandate_payment";
    } else if (paymentOptionId == "autoDebit") {
      paymentmethod = "autoDebit";
    } else if (paymentOptionId == "online") {
      paymentmethod = "online";
    } else if (paymentOptionId == "offline") {
      paymentmethod = "offline";
    }
    const payload = {
      agentcode: AgentCodeState(),
      proposalNumber: "",
      paymentMethod: paymentmethod,
      source: "Retail",
      policyType: "Renewal",
      policyNumber: policyDetailsRenewal?.data?.policyNumber,
      quoteNumber: "",
      ProductName: policyDetailsRenewal?.data?.productName,
      userType: "Agent",
      isMobile: true,
    };
    let data;

    try {
      setLoading(true);
      data = await jusPayApi(payload);
      //const data = "await getshareKycApi(payload)";
      setLoading(false);
      if (data.isSuccess) {
        await WebBrowser.openBrowserAsync(data.paymentURL);
      } else setLoading(false);
    } catch (error) {
      setLoading(false);
      //setLoading(false);
    } finally {
      setLoading(false);
      //console.log(renewalInfoData.);
      return data;
    }
  };

  const offlinePayment = async () => {
    // console.log("1079", paymentOptionId);
    let paymentmethod = "";
    if (paymentOptionId == "eMandate") {
      paymentmethod = "emandate_payment";
    } else if (paymentOptionId == "autoDebit") {
      paymentmethod = "autoDebit";
    } else if (paymentOptionId == "online") {
      paymentmethod = "online";
    } else if (paymentOptionId == "online") {
      paymentmethod = "online";
    }
    const payload = {
      ////
      policyType: "Renewal",
      paymentMethod: "Offline",
      source: "Retail",
      instrumentType: offlinePaymentType,
      premiumAmount: policyDetailsRenewal?.data?.totalPremium,
      instrumentNo: chequeNumber,
      instrumentDate: chequeDate,
      //instrumentNo: "123456",
      //instrumentDate: "2025-04-15",
      policyNumber: policyDetailsRenewal?.data?.policyNumber,
      proposalNum: "",
      agentCode: AgentCodeState(),
      bankName: bankName,
      ifsc: policyDetailsRenewal?.data?.bankDetails?.ifsc_code,
      micrNo: policyDetailsRenewal?.data?.bankDetails?.micr_code,
      bankAccountNumber: policyDetailsRenewal?.data?.bankDetails?.bank_acc_no,
      documentId: fullQuoteDocRelated,
      productName: policyDetailsRenewal?.data?.productName,
    };
    let data;

    try {
      setLoading(true);
      console.log("1895", payload);
      data = await offlinePaymentApi(payload);
      //const data = "await getshareKycApi(payload)";
      setLoading(false);
      if (data.isFullQuoteSuccess) {
        navigation.navigate("RenewalPolicySummaryPage", {
          policyDetailsRenewal: data?.data,
          policyNumber: data?.data?.policyNumber,
        });
      } else {
        navigation.navigate("RenewalPaymentCompleted", {
          policyDetailsRenewal: data?.data,
          policyNumber: data?.data?.policyNumber,
        });
      }
    } catch (error) {
      setLoading(false);
    } finally {
      //console.log(renewalInfoData.);
      setLoading(false);
      return data;
    }
  };

  const updatePEPStatus = async (prop) => {
    let status = "";
    if (prop === "Yes") {
      setSelectedOption("Yes");
      status = "Y";
    } else if (prop === "No") {
      setSelectedOption("No");
      status = "N";
    }
    const payload = {
      policyNumber: policyDetailsRenewal?.data?.policyNumber,
      PEPStatus: status,
    };

    try {
      setLoading(true);
      let response = await updatePEPApi(payload);

      setLoading(false);
    } catch (error) {
      setLoading(false);
    } finally {
      //console.log(renewalInfoData.);
    }
  };

  const ShareKycView = () => {
    // console.log("1439", isShowKycmodel);
    return (
      <View style={styles.cardContainerInsuredMember}>
        <Text style={styles.boxSubHeading}>Share KYC Link</Text>
        <Text style={styles.boxSubTitle}>
          Are you a (Politically Exposed Person) or Relative of PEP?{" "}
          <Info_Icon_black width={10} height={10} />
        </Text>

        <View style={styles.radioButtonsContainer}>
          {/* Yes Button */}
          <TouchableOpacity
            style={styles.radioButton}
            onPress={() => updatePEPStatus("Yes")}
          >
            <View
              style={[
                styles.outerCircle,
                selectedOption === "Yes" && styles.selectedOuterCircle,
              ]}
            >
              {selectedOption === "Yes" && <View style={styles.innerCircle} />}
            </View>
            <Text style={styles.radioText}>Yes</Text>
          </TouchableOpacity>

          {/* No Button */}
          <TouchableOpacity
            style={styles.radioButton}
            onPress={() => updatePEPStatus("No")}
          >
            <View
              style={[
                styles.outerCircle,
                selectedOption === "No" && styles.selectedOuterCircle,
              ]}
            >
              {selectedOption === "No" && <View style={styles.innerCircle} />}
            </View>
            <Text style={styles.radioText}>No</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={styles.shareBtnContainer}
          onPress={apiShareKYC}
        >
          <Text style={styles.abhaIdButtonTxt}>Share KYC</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.shareBtnContainer}
          onPress={apiInitiateKYC}
        >
          <Text style={styles.abhaIdButtonTxt}>Initiate KYC</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.shareBtnContainer}
          onPress={forcedKycUpdate}
        >
          <Text style={styles.abhaIdButtonTxt}>Skip KYC</Text>
        </TouchableOpacity>
        {juspayUrl && (
          <View key={juspayUrl}>
            <EditableInfo label={"Link"} value={juspayUrl} />
          </View>
        )}
      </View>
    );
  };

  const getRelationshipImage = (item) => {
    const imagePath = item?.relationshipType?.imagePath;

    if (imagePath && imageMapping[imagePath]) {
      return imageMapping[imagePath];
    }

    const relation = item?.relation?.toLowerCase() || "";

    if (relation.includes("son")) {
      return imageMapping["assets/Son.png"];
    } else if (relation.includes("daughter")) {
      return imageMapping["assets/Daughter.png"];
    } else if (relation.includes("father")) {
      return imageMapping["assets/Father.png"];
    } else if (relation.includes("mother")) {
      return imageMapping["assets/Mother.png"];
    } else if (relation.includes("spouse")) {
      return imageMapping["assets/Spouse.png"];
    }
  };

  const renderItem = ({ item }) => {
    const isSelected = item?.relationshipType?.id === selectedId;
    return (
      <TouchableOpacity
        style={[styles.item, isSelected && styles.selectedItem]}
        onPress={() => handleSelect(item?.relationshipType?.id, item)}
      >
        <View style={styles.profileImage}>
          <Image
            style={{
              width: scale(24),
              height: verticalScale(24),
            }}
            source={getRelationshipImage(item)}
          />
        </View>

        <Text style={styles.filterText}>{item.relation}</Text>
      </TouchableOpacity>
    );
  };

  const CheckBoxAddtinal = () => {
    const checkBoxContentStyles = {
      color: "#2E2E2E",
      fontWeight: "600",
      marginRight: 30,
      fontSize: moderateScale(13),
      lineHeight: verticalScale(16.8),
    };
    return (
      <Text style={checkBoxContentStyles}>
        {formData.additionalDeclaration}
      </Text>
    );
  };

  return (
    <>
      <OverlayLoadingComponent isVisible={isLoading} />
      <SafeAreaView style={styles.safeAreaView}>
        <View style={styles.headerWrapper}>
          <Header
            title={"Renewal Info"}
            onPress={() => {
              navigation.goBack();
            }}
          />
        </View>
        <View style={styles.formProgressContainer}>
          <FormProgressHeader
            currentBar={activeTab}
            totalBars={Tabs.length}
            currentBarHeader={Tabs[activeTab]}
          />
        </View>
        <ScrollView
          style={styles.safeScrollAreaView}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingVertical: verticalScale(20) }}
        >
          <PlanDescription />
          {activeTab == 0 && (
            <View style={styles.outerWrapper}>
              <PolicyDetailsView />
              <Text style={styles.boxSubHeading}>Insured Member</Text>
              <View style={styles.cardContainer}>
                <View>
                  <FlatList
                    data={policyDetailsRenewal?.data.insuredMemberDetails}
                    keyExtractor={(item) => item.id}
                    renderItem={renderItem}
                    extraData={selectedId}
                    horizontal={true}
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={{ gap: 10 }}
                    scrollEnabled={
                      policyDetailsRenewal?.data.insuredMemberDetails.length >=
                      2
                    }
                  />
                </View>

                <SetMemberData itemData />
              </View>
              <PANDetailsView
                policyDetailsRenewal={policyDetailsRenewal}
                panDataInput={panDataInput}
                setPanData={setPanData}
                panError={panError}
                setPanError={setPanError}
              />
            </View>
          )}
          {activeTab == 1 && (
            <View style={styles.outerWrapper}>
              <Text style={styles.boxSubHeading}>Nominee Details</Text>
              <View style={styles.cardContainerInsuredMember}>
                <NomineeDetails
                  policyDetailsRenewal={policyDetailsRenewal}
                  formDataInput={formDataInput}
                  setFormData={setFormData}
                  nomineeRelations={nomineeRelations}
                  relationship={relationship}
                  nomineeGender={nomineeGender}
                  setRelationship={setRelationship}
                  setNomineeGender={setNomineeGender}
                  isNomineeMajor={isNomineeMajor}
                  setIsNomineeMajor={setIsNomineeMajor}
                  appointeeRelations={appointeeRelations}
                  appointeeRelation={appointeeRelation}
                  setAppointeeRelationship={setAppointeeRelationship}
                  errorMessages={errorMessages}
                  setErrorMessages={setErrorMessages}
                  setModifiedField={setModifiedField}
                />
              </View>
              <Text style={styles.boxSubHeading}>Bank Account Details</Text>
              <View style={styles.cardContainerInsuredMember}>
                <BankDetails
                  policyDetailsRenewal={policyDetailsRenewal}
                  bankNamesdata={bankNamesdata}
                  bankName={bankName}
                  setBankName={setBankName}
                  bankIfscCode={bankIfscCode}
                  setBankIfscCode={setBankIfscCode}
                  formDataInputBank={formDataInputBank}
                  setFormDataBank={setFormDataBank}
                  proposerNameInput={proposerNameInput}
                  setproposerName={setproposerName}
                  bankBranchName={bankBranchName}
                  setBankBranchName={setBankBranchName}
                  setbankCityData={setbankCityData}
                  bankCitydata={bankCitydata}
                  selectedAcountType={selectedAcountType}
                  setSelectedAcountType={setSelectedAcountType}
                  bankCityName={bankCityName}
                  setBankCityName={setBankCityName}
                  errorMessages={errorMessages}
                  setErrorMessages={setErrorMessages}
                  setModifiedField={setModifiedField}
                />
              </View>
              <Text style={styles.boxSubHeading}>Declaration</Text>
              <View style={styles.cardContainerInsuredMember}>
                <GenericCheckBox
                  checked={isDeclration}
                  setChecked={setProductPorting}
                  RenderInsideComponent={CheckBoxAddtinal}
                  item={"Please tick this condition to proceed"}
                  borderColor={"#2E2E2E"}
                />
              </View>
            </View>
          )}
          {activeTab == 2 && (
            <View style={styles.outerWrapper}>
              {isSkipKYC && (
                <SharePaymentLink
                  chequeNumber={chequeNumber}
                  setChequeNumber={setChequeNumber}
                  chequeDate={chequeDate}
                  setChequeDate={setChequeDate}
                  policyDetailsRenewal={policyDetailsRenewal}
                  paymentOptionId={paymentOptionId}
                  setSelectedpaymentId={setSelectedpaymentId}
                  isDocUploaded={isDocUploaded}
                  setIsDocUploaded={setIsDocUploaded}
                  emandateCheckSeleted={emandateCheckSeleted}
                  setEmandateCheckSelected={setEmandateCheckSelected}
                  emandateCheck2Seleted={emandateCheck2Seleted}
                  setEmandateCheck2Selected={setEmandateCheck2Selected}
                  autodebitCheckSeleted={autodebitCheckSeleted}
                  setAutodebitCheckSelected={setAutodebitCheckSelected}
                  autodebitCheck2Seleted={autodebitCheck2Seleted}
                  setAutodebitCheck2Selected={setAutodebitCheck2Selected}
                  offlineIfscCode={offlineIfscCode}
                  setOfflineIfscCode={setOfflineIfscCode}
                  offlinePaymentType={offlinePaymentType}
                  setOfflinePaymentType={setOfflinePaymentType}
                />
              )}
              {!isShowKycmodel && <ShareKycView />}
            </View>
          )}
        </ScrollView>

        <PlanDetails />
        {activeTab === 2 && modalVisible && (
          <KYCConfirmationModal
            openModal={modalVisible}
            setOpenModal={closeModal}
            renewalInfoData={policyDetailsRenewal}
            setShowKycModel={setShowKycModel}
          />
        )}

        <GHDModal
          openModal={modalGhdVisible}
          setOpenModal={closeGhdModal}
          renewalInfoData={policyDetailsRenewal}
          members={InsuredMembersList}
          setLoading={setLoading}
          setGHDdeclared={setGHDdeclared}
        />
      </SafeAreaView>
    </>
  );
};

export default RenewalDetails;
