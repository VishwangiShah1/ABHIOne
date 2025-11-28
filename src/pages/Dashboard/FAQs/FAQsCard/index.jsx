import { View, Text } from "react-native";
import React from "react";
import { styles } from "./style";
import DROPDOWN_ICON from "../../../../assets/LeadsCreation/dropdownBlack_icon.svg";
import UPWORD_ICON from "../../../../assets/LeadsCreation/upword_icon.svg";
import { TouchableOpacity } from "react-native";

export default function FAQsCard({ item, onToggle, isExpanded }) {
  const { id, question, answer } = item;

  return (
    <TouchableOpacity
      style={styles.outerCardContainer}
      onPress={onToggle}
      activeOpacity={1}
    >
      <View style={styles.questionsContainer}>
        <Text style={styles.questionText}>{question}</Text>
        <View style={styles.iconContainer}>
          {isExpanded ? (
            <UPWORD_ICON height={12} width={12} color="#000" />
          ) : (
            <DROPDOWN_ICON height={12} width={12} color="#000" />
          )}
        </View>
      </View>
      {isExpanded && (
        <View>
          <Text style={styles.answerText}>{answer}</Text>
        </View>
      )}
    </TouchableOpacity>
  );
}
