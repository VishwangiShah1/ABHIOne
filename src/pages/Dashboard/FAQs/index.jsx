import React, { useState, useEffect } from "react";
import { View, Text, TextInput, FlatList, Platform } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { styles } from "./style";
import Header from "../../../components/Header/Header";
import { useNavigation } from "@react-navigation/native";
import MAGNIFY_ICON from "../../../assets/Search/magnify_icon.svg";
import FAQsCard from "./FAQsCard";
import NoDataFoundPage from "../../../components/noDataFound/NoDataFoundPage";

const FAQsData = [
  {
    id: 1,
    question: "What is the purpose of the app?",
    answer:
      "The app is designed to help insurance distributors manage leads, generate proposals, track policy statuses, and access sales tools and incentives — all in one place.",
  },
  {
    id: 2,
    question: "How do I register on the app?",
    answer:
      "Download the app, select 'Register', enter your distributor/agent code, mobile number, and complete OTP verification.",
  },
  {
    id: 3,
    question: "What services are available on the app?",
    answer:
      "You can manage leads, generate quotes, issue policies, track claims, view incentive reports, access product brochures, and get real-time updates on sales campaigns.",
  },
  {
    id: 4,
    question: "Can I track my earnings and incentives?",
    answer:
      "Yes, the app provides a personalized dashboard where you can view your commissions, incentives, and performance reports.",
  },
  {
    id: 5,
    question: "How do I raise a claim on behalf of a customer?",
    answer:
      "Go to the 'Claims' section, enter the policy details, upload necessary documents, and submit the claim digitally.",
  },
  {
    id: 6,
    question: "Who do I contact for app support?",
    answer:
      "Use the in-app 'Help & Support' option or reach out to your branch operations manager for assistance.",
  },
];

export default function FaqPage() {
  const navigation = useNavigation();
  const [searchText, setSearchText] = useState("");
  const [debouncedText, setDebouncedText] = useState("");
  const [expandedIds, setExpandedIds] = useState([]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedText(searchText);
    }, 500);

    return () => clearTimeout(timer);
  }, [searchText]);

  // Expand matching items when search text updates
  useEffect(() => {
    if (debouncedText.trim() === "") {
      setExpandedIds([]);
    } else {
      const matchedIds = FAQsData.filter(
        ({ question, answer }) =>
          question.toLowerCase().includes(debouncedText.toLowerCase()) ||
          answer.toLowerCase().includes(debouncedText.toLowerCase())
      ).map((item) => item.id);

      setExpandedIds(matchedIds);
    }
  }, [debouncedText]);

  const toggleExpand = (id) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const filteredFAQs =
    debouncedText.trim() === ""
      ? FAQsData
      : FAQsData.filter(
          ({ question, answer }) =>
            question.toLowerCase().includes(debouncedText.toLowerCase()) ||
            answer.toLowerCase().includes(debouncedText.toLowerCase())
        );

  const renderItem = ({ item }) => (
    <FAQsCard
      item={item}
      isExpanded={expandedIds.includes(item.id)}
      onToggle={() => toggleExpand(item.id)}
    />
  );

  return (
    <SafeAreaView style={styles.safeAreaView}>
      <Header title="FAQs" onPress={() => navigation.goBack()} />
      <View style={{ gap: 20, flex: 1 }}>
        <View style={styles.searchContainer}>
          <MAGNIFY_ICON />
          <TextInput
            placeholder="What can we help you with?"
            placeholderTextColor="#979cae"
            style={styles.placeholderStyle}
            value={searchText}
            onChangeText={setSearchText}
          />
        </View>
        {filteredFAQs.length === 0 ? (
          <View style={{ marginBottom: 20, flex: 1 }}>
            <NoDataFoundPage />
          </View>
        ) : (
          <FlatList
            data={filteredFAQs}
            renderItem={renderItem}
            keyExtractor={(item) => item.id.toString()}
            contentContainerStyle={{ gap: 16 }}
            showsVerticalScrollIndicator={false}
          />
        )}
      </View>
    </SafeAreaView>
  );
}
