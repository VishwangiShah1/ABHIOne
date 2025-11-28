import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Alert,
  Platform,
} from "react-native";
import React, { useEffect, useState } from "react";
import { styles } from "./style";
import DROPDOWN_ICON from "../../../assets/PlanDetail/RedDropDown_Icon.svg";
import TRIPLE_DOT_ICON from "../../../assets/MyLeads/triple_icon.svg";
import { maskEmail, maskPhoneNumber } from "../../CommonJS/commonJS";
import {
  moderateScale,
  scale,
  verticalScale,
} from "../../../res/scaling-utils";
import MaterialIcons from "react-native-vector-icons/MaterialIcons";
import { useNavigation } from "@react-navigation/native";
import ShareAndDownloadBottomsheet from "../ShareAndDownloadBottomSheet";
import {
  getSearchDocument,
  getSharePolicyKit,
} from "../../../pages/Customers/CustomersAPI";
import { AgentCodeState } from "../../../../apollo/GlobalState";
import Toast from "react-native-toast-message";

import DownloadPolicyBottomsheet from "../DownloadPolicyBottomsheet";
import { gaEventClickName, gaEventName } from "../../../utils/stringConstants";
import { gaCustomEvent } from "../../../utils/commonFunctions";

export default function CustomersCard({ customer }) {
  const {
    customerID,
    firstName,
    lastName,
    mobileNumber,
    emailID,
    noOfPolicy,
    policyDetails,
  } = customer;

  const [selectedPolicyIndex, setSelectedPolicyIndex] = useState(0);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const selectedPolicy = policyDetails?.[selectedPolicyIndex];
  const [openShareAndDownloadModal, setOpenShareAndDownloadModal] =
    useState(false);
  const [documents, setDocuments] = useState([]);
  const [policyKitModal, setPolicyKitModal] = useState(false);

  const navigation = useNavigation();

  const handleNavigation = () => {
    gaCustomEvent(gaEventName.CustomerPolicyViewDetailsClick, {
      button_type: gaEventClickName.Button,
      policy_number: selectedPolicy?.policyNumber || "-",
      customer_id: customerID || "-",
    });
    navigation.navigate("CustomerPolicyDetail", {
      policy: selectedPolicy,
      customerID: customerID,
    });
  };
  const handleShareAndDownload = () => {
    setOpenShareAndDownloadModal(true);
  };

  const fetchSearchDocument = async () => {
    const payload = {
      referenceId: AgentCodeState(),
      searchRequest: [
        {
          categoryID: "",
          description: "",
          dataClassParam: [
            { docSearchParamId: "2", value: selectedPolicy?.policyNumber },
            { docSearchParamId: "15", value: "RN_Notice" },
          ],
        },
      ],
      agentCode: AgentCodeState(),
      eventName: "Search policy kit request from customers",
      sourceSystemName: "",
      searchOperator: "AND",
    };

    try {
      const response = await getSearchDocument(payload);
      if (response) {
        const searchResponse = response.data?.searchResponse;

        if (
          searchResponse &&
          searchResponse[0]?.error?.some((err) => err.description !== "SUCCESS")
        ) {
          Toast.show({
            position: "bottom",
            type: "error",
            text1: "No documents are available to download.",
            visibilityTime: 3000,
            bottomOffset: 120,
            swipeable: false,
          });

          setDocuments([]);
          return [];
        }

        setDocuments(searchResponse);
        return searchResponse;
      }
    } catch (error) {
      console.error("Error fetching SearchDocument", error);

      Toast.show({
        position: "bottom",
        type: "error",
        text1: "Error while searching the document.",
        visibilityTime: 3000,
        bottomOffset: 120,
        swipeable: false,
      });

      return [];
    }
  };

  const handleDownloadPolicyKit = async () => {
    gaCustomEvent(gaEventName.CustomerPolicyDownloadPolicyKitClick, {
      button_type: gaEventClickName.Button,
      policy_number: selectedPolicy?.policyNumber || "-",
      customer_id: customerID || "-",
    });
    const fetchedDocuments = await fetchSearchDocument();

    if (fetchedDocuments && fetchedDocuments.length > 0) {
      setDocuments(fetchedDocuments);
      setPolicyKitModal(true);
    } else {
      Toast.show({
        position: "bottom",
        type: "error",
        text1: "No documents available here to download.",
        visibilityTime: 3000,
        bottomOffset: 120,
        swipeable: false,
      });
    }
  };

  const shareViaEmail = async () => {
    gaCustomEvent(gaEventName.CustomerPolicyShareViaEmailClick, {
      button_type: gaEventClickName.Button,
      policy_number: selectedPolicy?.policyNumber || "-",
      customer_id: customerID || "-",
    });
    const payload = {
      agentcode: AgentCodeState(),
      requestType: 1,
      policyNumber: selectedPolicy?.policyNumber,
      proposalNumber: selectedPolicy?.proposalNumber,
      memberId: customerID,
      mobileNo: mobileNumber,
      emailId: emailID,
    };
    try {
      const response = await getSharePolicyKit(payload);
      if (response) {
        Toast.show({
          position: "bottom",
          type: "error",
          text1: "Success",
          visibilityTime: 3000,
          bottomOffset: 120,
          swipeable: false,
        });
      }
    } catch (error) {
      console.log("error fetching the Share Policy Kit", error.message);
    }
  };

  return (
    <View style={styles.cardContainer}>
      {/* Customer Info */}
      <View style={styles.headingContainer}>
        <View style={{ width: "57%" }}>
          <Text style={styles.heading}>
            {firstName} {lastName}
          </Text>
        </View>
      </View>

      <View style={styles.detailContainer}>
        <View style={styles.childContainer}>
          <View style={styles.child1}>
            <View style={styles.descContainer}>
              <Text style={styles.titleTexts}>Customer ID</Text>
              <Text style={styles.subtitleTexts}>{customerID || "-"}</Text>
            </View>
            <View style={styles.descContainer}>
              <Text style={styles.titleTexts}>No. of Policies</Text>
              <Text style={styles.subtitleTexts}>{noOfPolicy || "-"}</Text>
            </View>
          </View>
          <View style={styles.child1}>
            <View style={styles.descContainer}>
              <Text style={styles.titleTexts}>Email ID</Text>
              <Text style={styles.subtitleTexts}>
                {maskEmail(emailID) || "-"}
              </Text>
            </View>
            <View style={styles.descContainer}>
              <Text style={styles.titleTexts}>Mobile Number</Text>
              <Text style={styles.subtitleTexts}>
                {maskPhoneNumber(mobileNumber) || "-"}
              </Text>
            </View>
          </View>
        </View>

        {/* Policy Selection */}
        <View style={{ gap: 16 }}>
          <View style={styles.mainPolicyContainer}>
            <TouchableOpacity
              style={styles.dropdownContainer}
              onPress={() => setIsDropdownOpen(!isDropdownOpen)}
            >
              <Text style={styles.policyInfo}>POLICY INFO</Text>
              <TouchableOpacity
                style={{ padding: moderateScale(4) }}
                onPress={() => setIsDropdownOpen(!isDropdownOpen)}
              >
                <DROPDOWN_ICON
                  style={{
                    transform: [{ rotate: isDropdownOpen ? "180deg" : "0deg" }],
                  }}
                />
              </TouchableOpacity>
            </TouchableOpacity>

            {isDropdownOpen && (
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                style={{
                  paddingVertical: verticalScale(4),
                  marginLeft: scale(-6),
                }}
              >
                {policyDetails?.map((policy, index) => {
                  const isSelected = selectedPolicyIndex === index;
                  return (
                    <TouchableOpacity
                      key={index}
                      style={[
                        styles.policyButton,
                        isSelected && {
                          backgroundColor: "#FFE7E5",
                          borderColor: "#c7222a",
                          borderWidth: 1,
                        },
                      ]}
                      onPress={() => setSelectedPolicyIndex(index)}
                    >
                      <Text
                        style={[
                          styles.policyButtonText,
                          isSelected && { color: "#9b4c44" },
                        ]}
                      >
                        Policy {index + 1}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </ScrollView>
            )}
          </View>

          {isDropdownOpen && selectedPolicy && (
            <View style={styles.policyDetailsContainer}>
              <View style={styles.childContainer}>
                <View style={styles.child1}>
                  <View style={styles.descContainer}>
                    <Text style={styles.titleText}>Policy Number</Text>
                    <Text style={styles.subtitleText}>
                      {selectedPolicy.policyNumber || "-"}
                    </Text>
                  </View>
                  <View style={styles.descContainer}>
                    <View style={styles.moreIconContainer}>
                      <Text style={styles.titleText}>Product Name</Text>
                      <View style={styles.iconWrapper}>
                        <TouchableOpacity
                          style={styles.tripleDotIcon}
                          onPress={handleNavigation}
                        >
                          <MaterialIcons
                            name="visibility"
                            size={13}
                            color={"#767D93"}
                          />
                        </TouchableOpacity>
                        <TouchableOpacity
                          style={styles.tripleDotIcon}
                          onPress={handleShareAndDownload}
                        >
                          <TRIPLE_DOT_ICON />
                        </TouchableOpacity>
                      </View>
                    </View>

                    <Text style={styles.subtitleText}>
                      {selectedPolicy.productVariantName || "-"}
                    </Text>
                  </View>
                </View>

                <View style={styles.child1}>
                  <View style={styles.descContainer}>
                    <Text style={styles.titleText}>Policy Type</Text>
                    <Text style={styles.subtitleText}>
                      {selectedPolicy.policyType || "-"}
                    </Text>
                  </View>
                  <View style={styles.descContainer}>
                    <Text style={styles.titleText}>No. of Members</Text>
                    <Text style={styles.subtitleText}>
                      {selectedPolicy.noOfInsured || "-"}
                    </Text>
                  </View>
                </View>

                <View style={styles.child1}>
                  <View style={styles.descContainer}>
                    <Text style={styles.titleText}>Start Date</Text>
                    <Text style={styles.subtitleText}>
                      {selectedPolicy.policyStartDate.split("T")[0] || "-"}
                    </Text>
                  </View>
                  <View style={styles.descContainer}>
                    <Text style={styles.titleText}>End Date</Text>
                    <Text style={styles.subtitleText}>
                      {selectedPolicy.policyEndDate.split("T")[0] || "-"}
                    </Text>
                  </View>
                </View>

                <View style={styles.child1}>
                  <View style={styles.descContainer}>
                    <Text style={styles.titleText}>Sum Insured</Text>
                    <Text style={styles.subtitleText}>
                      {selectedPolicy.sumInsured || "-"}
                    </Text>
                  </View>
                  <View style={styles.descContainer}>
                    <Text style={styles.titleText}>Total Premium</Text>
                    <Text style={styles.subtitleText}>
                      {selectedPolicy.totalPremium || "-"}
                    </Text>
                  </View>
                </View>

                <View style={styles.child1}>
                  <View style={styles.descContainer}>
                    <Text style={styles.titleText}>Status</Text>
                    <View
                      style={{
                        backgroundColor:
                          selectedPolicy.policyStatus === "IF" ||
                          selectedPolicy.policyStatus === "Inforced"
                            ? "green"
                            : selectedPolicy.policyStatus ===
                                "Pre-Issuance Hold" ||
                              selectedPolicy.policyStatus === "Pending KYC"
                            ? "#c7222a"
                            : "#c7222a",
                        paddingHorizontal: 8,
                        paddingVertical: 4,
                        borderRadius: 16,
                        alignSelf: "flex-start",
                      }}
                    >
                      <Text style={[styles.subtitleText, { color: "#fff" }]}>
                        {selectedPolicy.policyStatus || "-"}
                      </Text>
                    </View>
                  </View>
                </View>
              </View>
            </View>
          )}
        </View>
      </View>
      <ShareAndDownloadBottomsheet
        openModal={openShareAndDownloadModal}
        setOpenModal={setOpenShareAndDownloadModal}
        downloadPolicyKit={handleDownloadPolicyKit}
        shareViaEmail={shareViaEmail}
        isGoBackButton={true}
      />
      <DownloadPolicyBottomsheet
        openModal={policyKitModal}
        setOpenModal={setPolicyKitModal}
        data={documents}
      />
    </View>
  );
}
