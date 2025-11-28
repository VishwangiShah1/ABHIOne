import { View, Text } from "react-native";
import React from "react";
import { styles } from "./styles";
import { TouchableOpacity } from "react-native";

export default function SearchedCard({ item, handleNavigation }) {
  const { name, createdDate, searchValue, status } = item;

  const formatDate = (dateString) => {
    if (!dateString) return "";
    const date = new Date(dateString);
    return new Intl.DateTimeFormat("en-GB").format(date);
  };
  return (
    <TouchableOpacity
      onPress={() => handleNavigation(item)}
      style={styles.detailContainer}
    >
      <View style={styles.childContainer}>
        <View style={styles.child1}>
          <View style={styles.descContainer}>
            <Text style={styles.titleText}>Name</Text>
            <Text style={styles.subtitleText}>{name || "-"}</Text>
          </View>
          <View style={styles.descContainer}>
            <Text style={styles.titleText}>Status</Text>
            <Text style={styles.subtitleText}>{status || "-"}</Text>
          </View>
        </View>
        <View style={styles.child1}>
          <View style={styles.descContainer}>
            <Text style={styles.titleText}>Searched Value</Text>
            <Text style={styles.subtitleText}>{searchValue || "-"}</Text>
          </View>
          <View style={styles.descContainer}>
            <Text style={styles.titleText}>Date of Renewal</Text>
            <Text style={styles.subtitleText}>
              {createdDate ? formatDate(createdDate) : "-"}
            </Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
}
