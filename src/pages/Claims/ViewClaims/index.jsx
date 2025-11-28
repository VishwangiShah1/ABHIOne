import { View, Text, ScrollView } from "react-native";
import React, { useEffect, useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { styles } from "./style";
import Header from "../../../components/Header/Header";
import { useNavigation, useRoute } from "@react-navigation/native";
import ViewClaimsDetails from "./ViewClaimsDetails";
import ClaimsToggle from "./ClaimsToggle";
import Loader from "../../../components/Loader";
import {
  getClaimDetails,
  getClaimDocument,
  getClaimHistory,
  getClaimStatus,
  getClaimTracker,
} from "../apis";

export default function ViewClaims() {
  const [loadingCount, setLoadingCount] = useState(0);
  const [claimDetailData, setClaimDetailData] = useState([]);
  const [trackerData, setClaimTracker] = useState([]);
  const [claimHistoryData, setClaimHistory] = useState([]);
  const [claimDocumentData, setClaimDocument] = useState([]);
  const [claimStatus, setClaimStatus] = useState([]);
  const navigation = useNavigation();
  const route = useRoute();

  const { policyNumber, claimNumber, id } = route.params || {};

  const startLoading = () => setLoadingCount((prev) => prev + 1);
  const stopLoading = () => setLoadingCount((prev) => Math.max(prev - 1, 0));

  const fetchClaimDetail = async () => {
    const claimPayload = { id, claimNumber, policyNumber };
    startLoading();
    try {
      const data = await getClaimDetails(claimPayload);
      setClaimDetailData(data || []);
    } catch (error) {
      console.error("Error fetching claim details:", error.message);
    } finally {
      stopLoading();
    }
  };

  const fetchClaimDocument = async () => {
    const claimPayload = {
      documentId: "",
      claimNumber: claimNumber,
      policyNumber: policyNumber,
    };
    startLoading();
    try {
      const data = await getClaimDocument(claimPayload);
      setClaimDocument(data || []);
    } catch (error) {
      console.error("Error fetching claim documents:", error.message);
    } finally {
      stopLoading();
    }
  };

  const fetchClaimTracker = async () => {
    const payload = { claimNumber };
    startLoading();
    try {
      const response = await getClaimTracker(payload);
      setClaimTracker(response || []);
    } catch (error) {
      console.error("Error fetching claim tracker data:", error.message);
    } finally {
      stopLoading();
    }
  };

  // getClaimStatus

  const fetchClaimStatus = async () => {
    const payload = { claimNumber };
    startLoading();
    try {
      const response = await getClaimStatus(payload);
      setClaimStatus(response || []);
    } catch (error) {
      console.error("Error fetching claim tracker data:", error.message);
    } finally {
      stopLoading();
    }
  };

  const fetchClaimHistory = async () => {
    const claimPayload = { policyNumber };
    startLoading();
    try {
      const data = await getClaimHistory(claimPayload);
      setClaimHistory(data || []);
    } catch (error) {
      console.error("Error fetching claim history:", error.message);
    } finally {
      stopLoading();
    }
  };

  useEffect(() => {
    fetchClaimDetail();
    fetchClaimDocument();
    fetchClaimTracker();
    fetchClaimHistory();
    fetchClaimStatus();
  }, []);

  const isLoading = loadingCount > 0;

  return (
    <SafeAreaView style={styles.safeAreaView}>
      <View style={styles.headerWrapper}>
        <Header
          title={"Claims"}
          onPress={() => {
            navigation.goBack();
          }}
        />
      </View>
      {isLoading ? (
        <Loader loading={isLoading} text={"Loading claim details..."} />
      ) : (
        <ScrollView showsVerticalScrollIndicator={false}>
          <View style={styles.mainContainer}>
            <ViewClaimsDetails claimDetailData={claimDetailData} />
            <ClaimsToggle
              claimDetailData={claimDetailData}
              claimHistoryData={claimHistoryData}
              claimDocumentData={claimDocumentData}
              claimNumber={claimNumber}
              policyNumber={policyNumber}
              setClaimDocument={setClaimDocument}
              trackerData={trackerData}
              claimStatus={claimStatus}
            />
          </View>
        </ScrollView>
      )}
    </SafeAreaView>
  );
}
