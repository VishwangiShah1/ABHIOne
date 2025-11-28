import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import KeyFeatures from "../../../../components/Products/KeyFeatures";
import FORWARD_ICON from "../../../../assets/Dashboard/forwardRedIcon.svg";
import DOWNWARD_ICON from "../../../../assets/PlanDetail/RedDropDown_Icon.svg";
import { styles } from "./style";

export default function ExpandableContainer({
  title,
  expandedIndex,
  onToggleExpand,
  data,
  section,
}) {
  const isExpanded = expandedIndex === section;
  return (
    <View style={styles.outerMostContainer}>
      {/* Header Touchable for Expand/Collapse */}
      <TouchableOpacity
        style={[
          styles.outerContainer,
          expandedIndex === section ? styles.expandedView : null,
        ]}
        onPress={() => onToggleExpand(section)}
      >
        <View style={styles.innerContainer}>
          <Text style={styles.title}>{title}</Text>
        </View>
        <View style={styles.upDownIcon}>
          {isExpanded ? (
            <DOWNWARD_ICON />
          ) : (
            <FORWARD_ICON width={12} height={12} />
          )}
        </View>
      </TouchableOpacity>

      {/* Expandable Content */}
      {expandedIndex === section && (
        <View style={styles.contentContainer}>
          {data.some(
            (item) => Array.isArray(item[section]) && item[section].length > 0
          ) ? (
            data.map((item, index) => (
              <View key={index} style={{ width: "49%" }}>
                {Array.isArray(item[section]) && item[section].length > 0
                  ? item[section].map((feature, idx) => (
                      <View key={idx} style={styles.keyFeaturesView}>
                        <View style={styles.iconContainer}>
                          <KeyFeatures iconType={"goldenTick"} />
                        </View>
                        <Text style={styles.keyFeatureText}>{feature}</Text>
                      </View>
                    ))
                  : null}
              </View>
            ))
          ) : (
            <Text style={styles.noDataText}>No data found</Text>
          )}
        </View>
      )}
    </View>
  );
}

////
{
  /* Expandable Content */
}
{
  /* {isExpanded && (
        <View style={styles.outerExpandableContainer}>
          {data.map((item, index) => (
            <View key={index} style={{ gap: 8 }}>
              <View style={styles.expandableBox}>
                <Text style={styles.expandableText}>{item.description}</Text>
                <TouchableOpacity onPress={() => toggleReadMore(index)}>
                  <Text style={styles.readMore}>
                    {expandedIndexes[index] ? "Show Less" : "Read More"}
                  </Text>
                </TouchableOpacity>
              </View>
              {expandedIndexes[index] && (
                <Text style={styles.expandableText2}>
                  {item.fullDescription}
                </Text>
              )}
              <View style={styles.outerComparableContainer}>
                {item.compareValues.map((value, idx) => (
                  <View key={idx} style={styles.comparebleBox}>
                    <Text style={styles.compareText}>{value}</Text>
                  </View>
                ))}
              </View>
            </View>
          ))}
        </View>
      )} */
}
