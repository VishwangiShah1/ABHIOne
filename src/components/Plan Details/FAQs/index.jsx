import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity } from "react-native";
import { styles } from "./style";
import SEARCH_ICON from "../../../assets/PlanDetail/Search_Icon.svg";
import RIGHT_ARROW_ICON from "../../../assets/PlanDetail/RightBlackArrow_icon.svg";
import BLACK_DROPDOWN_ICON from "../../../assets/PlanDetail/blackDropdown_icon.svg";
import START_ICON from "../../../assets/PlanDetail/star_Icon.svg";

const FAQs = () => {
  const [expandedIndex, setExpandedIndex] = useState(null);

  const faqData = [
    {
      id: 1,
      question: "FAQ1",
      answer: "50% of SI per annum, Max up to 100% for every claim-free year.",
    },
    {
      id: 2,
      question: "FAQ2",
      answer:
        "Renew your policy online in minutes through the customer portal.",
    },
    {
      id: 3,
      question: "FAQ3",
      answer:
        "Family members can be added during renewal or through endorsement.",
    },
  ];

  const handleToggle = (id) => {
    setExpandedIndex(expandedIndex === id ? null : id);
  };

  return (
    <View style={{ gap: 20 }}>
      <View style={styles.searchContainer}>
        <SEARCH_ICON style={styles.searchIcon} />
        <TextInput
          placeholder="What can we help you with?"
          placeholderTextColor="#888"
          style={styles.searchInput}
        />
      </View>

      {faqData.map((item) => (
        <View key={item.id} style={styles.container}>
          <View style={styles.faqWrapper}>
            <TouchableOpacity
              style={styles.faqContainer}
              onPress={() => handleToggle(item.id)}
            >
              <Text style={styles.faqText}>{item.question}</Text>
              {expandedIndex === item.id ? (
                <BLACK_DROPDOWN_ICON />
              ) : (
                <RIGHT_ARROW_ICON />
              )}
            </TouchableOpacity>
            {expandedIndex === item.id && (
              <View style={styles.expandedContainer}>
                <START_ICON />
                <Text style={styles.faqDetailText}>{item.answer}</Text>
              </View>
            )}
          </View>
        </View>
      ))}
    </View>
  );
};

export default FAQs;
