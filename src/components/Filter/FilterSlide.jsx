import { FlatList, Text, TouchableOpacity } from "react-native";
import React, { useEffect, useState } from "react";
import { styles } from "./filterSlider.style";

export const RenderItem = ({ item, selected, setSelected, onFilterChange }) => {
  const handlePress = () => {
    setSelected(item?.index);
    if (onFilterChange) {
      onFilterChange(item?.originalItem); // Pass the original item for backend logic
      // console.log("original item for backend logic -> ", item);
    }
  };

  return (
    <TouchableOpacity
      key={item.index}
      style={{
        ...styles.mainContainer,
        backgroundColor: selected === item?.index ? "#FFE7E5" : "#E6E6E6",
        borderColor: selected === item?.index ? "#C7222A" : null,
        borderWidth: selected === item?.index ? 1 : null,
      }}
      onPress={handlePress}
    >
      <Text
        style={{
          ...styles.titleText,
          color: selected === item?.index ? "#9B4C44" : null,
        }}
      >
        {item.displayLabelWithCount}{" "}
      </Text>
    </TouchableOpacity>
  );
};

const FilterSlide = ({ data, onFilterChange, uiStatus }) => {
  const [selected, setSelected] = useState(0);

  const processedData = data.map((item, index) => {
    const originalItem = item;

    // Extract label and count
    const [labelPart, countPart] = item.split(" (");
    const count = countPart ? countPart.replace(")", "") : ""; // Extract number

    // Transform label to user-friendly format
    let displayLabel = labelPart;
    if (labelPart === "all") displayLabel = "All";
    else if (labelPart === "<30DaysCreated") displayLabel = "< 30 Days";
    else if (labelPart === "30-60DaysCreated") displayLabel = "30-60 Days";
    else if (labelPart === "60-90DaysCreated") displayLabel = "60-90 Days";

    // Combine user-friendly label with count
    const displayLabelWithCount = count
      ? `${displayLabel} (${count})`
      : displayLabel;

    return { originalItem, displayLabel, displayLabelWithCount, index };
  });

  useEffect(() => {
    const index = processedData.findIndex(
      (item) => item.displayLabel === uiStatus
    );

    if (index !== -1) {
      setSelected(index);
    }
  }, [uiStatus, processedData]);

  return (
    <FlatList
      data={processedData}
      renderItem={({ item }) => (
        <RenderItem
          item={item}
          selected={selected}
          setSelected={setSelected}
          onFilterChange={onFilterChange}
        />
      )}
      horizontal
      showsHorizontalScrollIndicator={false}
    />
  );
};

export default FilterSlide;
