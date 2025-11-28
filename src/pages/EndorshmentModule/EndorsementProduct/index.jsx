import React, { useEffect, useState } from "react";
import { View, Text, Alert, ScrollView, Platform } from "react-native";
import { useNavigation, useRoute } from "@react-navigation/native";
import { SafeAreaView } from "react-native-safe-area-context";
import { KeyboardAvoidingView } from "react-native";
import Header from "../../../components/Header/Header";
import Loader from "../../../components/Loader";
import fetchWithEncryption from "../../../services/fetchWithEncryption";
import styles from "./style";
import { apisUrls, method } from "../../../utils/constants";
import { useReactiveVar } from "@apollo/client";

const EndorsementProduct = () => {
  const [endorsementProduct, setEndorsementProduct] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [loadMssg, setLoadMssg] = useState("Loading...");
  const navigation = useNavigation();
  const route = useRoute();

  useEffect(() => {
    const fetchProductList = async () => {
      try {
        setIsLoading(true);
        setLoadMssg("Loading Endorsement Details...");
        const response = await fetchWithEncryption(
          apisUrls.ENDORSEMENT_PRODUCT,
          {
            method: method.POST,
            body: JSON.stringify({ caseId: route.params?.caseId }),
          }
        );

        const data =
          typeof response === "string" ? JSON.parse(response) : response;

        if (data?.data) {
          setEndorsementProduct(data.data);
        } else {
          throw new Error(
            data?.message || "Failed to fetch endorsement details."
          );
        }
      } catch (error) {
        setLoadMssg(error.message || "Something went wrong. Please try again.");
        setTimeout(() => Alert.alert("Error", error.message), 1000); // Alert with error message
      } finally {
        setIsLoading(false);
      }
    };

    fetchProductList();
  }, [route.params?.caseId]);

  const renderField = (
    label1,
    value1,
    label2 = null,
    value2 = null,
    isActive1 = false,
    isActive2 = false
  ) => {
    if (value1 === "Unknown" || value1 === null || value1 === undefined) {
      value1 = null;
    }

    if (value2 === "Unknown" || value2 === null || value2 === undefined) {
      value2 = null;
    }
    if (!value1 && !value2) return null;
    return (
      <View style={styles.row}>
        {value1 && (
          <View style={styles.column}>
            <Text style={styles.label}>{label1}</Text>
            <Text style={[styles.value, isActive1 && styles.active]}>
              {value1}
            </Text>
          </View>
        )}
        {value2 && (
          <View style={styles.column}>
            <Text style={styles.label}>{label2}</Text>
            <Text style={[styles.value, isActive2 && styles.active]}>
              {value2}
            </Text>
          </View>
        )}
      </View>
    );
  };

  if (!endorsementProduct && isLoading) {
    return <Loader loading={true} text={loadMssg} />;
  }

  const {
    caseId,
    memberName,
    memberRelation,
    mobileNumber,
    caseSubSubType,
    customer,
    category,
    status,
    nomineeName,
    nomineeRelationship,
    nomineeContact,
    alternateContactNumber,
    primaryContactNumber,
    panCardNo,
    aadharCardNo,
    email,
    alternateEmail,
    notesDescription,
  } = endorsementProduct;

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <View style={{ flex: 1, backgroundColor: "#F5F6FA" }}>
        <SafeAreaView style={styles.safeAreaView}>
          <Header title="My Endorsement" onPress={() => navigation.goBack()} />
          {isLoading ? (
            <Loader loading={true} text={loadMssg} />
          ) : (
            <>
              <ScrollView contentContainerStyle={{ padding: 0 }}>
                <View style={styles.card}>
                  <Text style={styles.cardTitle}>Endorsement Details</Text>
                  <View style={styles.divider} />

                  {renderField(
                    "Endorsement ID",
                    caseId,
                    "Member Name",
                    memberName
                  )}
                  {renderField(
                    "Member Relation",
                    memberRelation,
                    "Mobile Number",
                    mobileNumber
                  )}
                  {renderField(
                    "Endorsement Type",
                    caseSubSubType,
                    "Member ID",
                    customer
                  )}
                  {renderField(
                    "Category",
                    category,
                    "Status",
                    status,
                    false,
                    true
                  )}
                  {renderField(
                    "Nominee Name",
                    nomineeName,
                    "Nominee Relationship",
                    nomineeRelationship
                  )}
                  {renderField(
                    "Nominee Contact",
                    nomineeContact,
                    "Alternate Contact Number",
                    alternateContactNumber
                  )}
                  {renderField(
                    "Primary Contact Number",
                    primaryContactNumber,
                    "PAN No",
                    panCardNo
                  )}
                  {renderField("Aadhar No", aadharCardNo, "Email", email)}
                  {renderField(
                    "Alternate Email",
                    alternateEmail,
                    "Notes",
                    notesDescription
                  )}
                </View>
              </ScrollView>
            </>
          )}
        </SafeAreaView>
      </View>
    </KeyboardAvoidingView>
  );
};

export default EndorsementProduct;
