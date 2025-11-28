import React, { useRef, useEffect } from "react";
import { View, Text, TouchableOpacity, FlatList } from "react-native";
import { styles } from "./style";
import { scale } from "../../../res/scaling-utils";

const QuickFilter = ({ selectedFilter, onFilterChange, filters }) => {
  const flatListRef = useRef(null);

  // Auto-scroll to the selected filter
  useEffect(() => {
    const selectedIndex = filters.findIndex(
      (filter) => filter.value === selectedFilter
    );
    if (flatListRef.current && selectedIndex > 0) {
      flatListRef.current.scrollToIndex({
        index: selectedIndex,
        animated: true,
        viewPosition: 0.5,
      });
    }
  }, [selectedFilter]);

  const renderFilter = ({ item }) => {
    // const isSelected = selectedFilter === item.value;
    const isSelected = selectedFilter?.split(",")?.includes(item?.value);

    return (
      <TouchableOpacity
        style={[styles.filterButton, isSelected && styles.selectedFilterButton]}
        onPress={() => onFilterChange(item.value, item.count)}
      >
        <Text
          style={[styles.filterText, isSelected && styles.selectedFilterText]}
        >
          {`${item.label} (${item.count})`}
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <FlatList
        ref={flatListRef}
        data={filters}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.value}
        renderItem={renderFilter}
        contentContainerStyle={styles.filterList}
        getItemLayout={(data, index) => ({
          length: scale(100),
          offset: scale(100) * index,
          index,
        })}
      />
    </View>
  );
};

export default QuickFilter;
