import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Platform,
} from "react-native";
import React, { useEffect, useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { styles } from "./style";
import Header from "../../../components/Header/Header";
import { useNavigation } from "@react-navigation/native";
import PolicyDetailToggle from "./PolicyDetailToggle";
import DOWNLOAD_ICON from "../../..//assets/BottomTab/icon_download_red.svg";
import {
  getClaimDetails,
  getCustomerMember,
  getCustomerService,
  getPolicyBasicDetails,
  getSearchDocument,
} from "../CustomersAPI";
import { AgentCodeState } from "../../../../apollo/GlobalState";
import { use } from "react";
import { verticalScale } from "../../../res/scaling-utils";
import Toast from "react-native-toast-message";

import DownloadPolicyBottomsheet from "../../../components/Customers/DownloadPolicyBottomsheet";

export default function CustomerPolicyDetail({ route }) {
  const [basicDetails, setBasicDetails] = useState([]);
  const [insuredDetails, setInsuredDetails] = useState([]);
  const [claimDetails, setCliamDetails] = useState([]);
  const [serviceRequests, setServiceRequests] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [documents, setDocuments] = useState([]);
  const [policyKitModal, setPolicyKitModal] = useState(false);

  const { policy, customerID } = route.params;

  const navigation = useNavigation();

  const handleNavigation = () => {
    navigation.goBack();
  };

  const fetchSearchDocument = async () => {
    const payload = {
      referenceId: AgentCodeState(),
      searchRequest: [
        {
          categoryID: "",
          description: "",
          dataClassParam: [
            { docSearchParamId: "2", value: policy?.policyNumber },
            { docSearchParamId: "15", value: "PS_04" },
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
    const fetchedDocuments = await fetchSearchDocument();

    if (fetchedDocuments && fetchedDocuments.length > 0) {
      setDocuments(fetchedDocuments); // Update state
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

  const fetchPolicyBasicDetails = async () => {
    const payload = {
      customerID: customerID,
      policyNumber: policy?.policyNumber,
      agentCode: AgentCodeState(),
    };

    try {
      setIsLoading(true);
      const response = await getPolicyBasicDetails(payload);
      setBasicDetails(response || []);
    } catch (error) {
      console.log("Error fetching policy basic details", error.message);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchCustomerMember = async () => {
    const payload = {
      policyNumber: policy?.policyNumber,
    };
    try {
      const response = await getCustomerMember(payload);
      setInsuredDetails(response || []);
    } catch (error) {
      console.log("Error getting Customer Member ", error.message);
    }
  };

  const fetchClaimDetails = async () => {
    const payload = {
      policyNumber: policy?.policyNumber,
      agentCode: AgentCodeState(),
    };
    try {
      const response = await getClaimDetails(payload);
      setCliamDetails(response || []);
    } catch (error) {
      console.log("Error getting Claim Details ", error.message);
    }
  };

  const fetchCustomerService = async () => {
    const payload = {
      policyNumber: policy?.policyNumber,
    };
    try {
      const response = await getCustomerService(payload);
      setServiceRequests(response || []);
    } catch (error) {
      console.log("Error getting CustomerService ", error.message);
    }
  };

  useEffect(() => {
    fetchPolicyBasicDetails();
    fetchCustomerMember();
    fetchClaimDetails();
    fetchCustomerService();
  }, []);

  return (
    <SafeAreaView style={styles.safeAreaView}>
      <Header title={"Customer Policy Details"} onPress={handleNavigation} />
      <ScrollView showsVerticalScrollIndicator={false}>
        <View
          style={{ gap: verticalScale(16), paddingBottom: verticalScale(40) }}
        >
          <View style={styles.policyDetailsContainer}>
            <View style={styles.childContainer}>
              <View style={styles.child1}>
                <View style={styles.descContainer}>
                  <Text style={styles.titleText}>Policy Number</Text>
                  <Text style={styles.subtitleText}>
                    {policy?.policyNumber || "-"}
                  </Text>
                </View>
                <View style={styles.descContainer}>
                  <View style={styles.moreIconContainer}>
                    <Text style={styles.titleText}>Product Name</Text>
                    <View style={styles.iconWrapper}>
                      <TouchableOpacity
                        style={styles.tripleDotIcon}
                        onPress={() => handleDownloadPolicyKit()}
                      >
                        <DOWNLOAD_ICON />
                      </TouchableOpacity>
                    </View>
                  </View>

                  <Text style={styles.subtitleText}>
                    {policy?.productVariantName || "-"}
                  </Text>
                </View>
              </View>

              <View style={styles.child1}>
                <View style={styles.descContainer}>
                  <Text style={styles.titleText}>Policy Type</Text>
                  <Text style={styles.subtitleText}>
                    {policy?.policyType || "-"}
                  </Text>
                </View>
                <View style={styles.descContainer}>
                  <Text style={styles.titleText}>No. of Members</Text>
                  <Text style={styles.subtitleText}>
                    {policy?.noOfInsured || "-"}
                  </Text>
                </View>
              </View>

              <View style={styles.child1}>
                <View style={styles.descContainer}>
                  <Text style={styles.titleText}>Start Date</Text>
                  <Text style={styles.subtitleText}>
                    {policy?.policyStartDate.split("T")[0] || "-"}
                  </Text>
                </View>
                <View style={styles.descContainer}>
                  <Text style={styles.titleText}>End Date</Text>
                  <Text style={styles.subtitleText}>
                    {policy?.policyEndDate.split("T")[0] || "-"}
                  </Text>
                </View>
              </View>

              <View style={styles.child1}>
                <View style={styles.descContainer}>
                  <Text style={styles.titleText}>Sum Insured</Text>
                  <Text style={styles.subtitleText}>
                    {policy?.sumInsured || "-"}
                  </Text>
                </View>
                <View style={styles.descContainer}>
                  <Text style={styles.titleText}>Total Premium</Text>
                  <Text style={styles.subtitleText}>
                    {policy?.totalPremium || "-"}
                  </Text>
                </View>
              </View>

              <View style={styles.child1}>
                <View style={styles.descContainer}>
                  <Text style={styles.titleText}>Status</Text>
                  <View
                    style={{
                      backgroundColor:
                        policy.policyStatus === "IF" ||
                        policy.policyStatus === "Inforced"
                          ? "green"
                          : policy.policyStatus === "Pre-Issuance Hold" ||
                            policy.policyStatus === "Pending KYC"
                          ? "#c7222a"
                          : "#c7222a",
                      paddingHorizontal: 8,
                      paddingVertical: 4,
                      borderRadius: 16,
                      alignSelf: "flex-start",
                    }}
                  >
                    <Text style={[styles.subtitleText, { color: "#fff" }]}>
                      {policy?.policyStatus}
                    </Text>
                  </View>
                </View>
              </View>
            </View>
          </View>

          <PolicyDetailToggle
            basicDetails={basicDetails}
            insuredDetails={insuredDetails}
            claimDetails={claimDetails}
            serviceRequests={serviceRequests}
            isLoading={isLoading}
          />
        </View>
      </ScrollView>
      <DownloadPolicyBottomsheet
        openModal={policyKitModal}
        setOpenModal={setPolicyKitModal}
        data={documents}
      />
    </SafeAreaView>
  );
}
