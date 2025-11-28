import React, { useEffect, useRef, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  ScrollView,
  PanResponder,
  Animated,
  Dimensions,
} from "react-native";
import { styles } from "./style";
import { useNavigation } from "@react-navigation/native";
import {
  gaEventClickName,
  gaEventName,
} from "../../../../utils/stringConstants";
import { gaCustomEvent } from "../../../../utils/commonFunctions";

const categories = [
  { id: "Lead", title: "Leads", screen: "MyLead" },
  { id: "Proposal", title: "Proposals", screen: "Proposals" },
  { id: "Claims", title: "Claims", screen: "Claim" },
  { id: "Customers", title: "Customers", screen: "Customer" },
];

export default function BusinessOverviewCard({
  businessSummaryData,
  businessSummaryClaimData,
  businessSymmaryCustomer,
  filteredTimeFrame,
}) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const navigation = useNavigation();

  const selectedCategory = categories[selectedIndex].id;

  const screenWidth = Dimensions.get("window").width;
  const translateX = useRef(new Animated.Value(0)).current;

  const selectedIndexRef = useRef(selectedIndex);
  const tabListRef = useRef(null);

  useEffect(() => {
    selectedIndexRef.current = selectedIndex;

    Animated.spring(translateX, {
      toValue: -selectedIndex * screenWidth,
      useNativeDriver: true,
    }).start();

    if (tabListRef.current) {
      tabListRef.current.scrollToIndex({
        index: selectedIndex,
        animated: true,
        viewPosition: 0.5,
      });
    }
  }, [selectedIndex]);

  const formattedData = Array.isArray(businessSummaryData)
    ? businessSummaryData.reduce((acc, item) => {
        const dataType = item?.dataType;
        if (!dataType) return acc;

        if (!acc[dataType]) {
          acc[dataType] = [];
        }

        const rawStatus =
          typeof item?.status === "string" ? item.status.trim() : "";
        const status = rawStatus === "" ? "Anonymous" : rawStatus;

        acc[dataType].push({
          status,
          count: typeof item?.count === "number" ? item.count : 0,
        });

        return acc;
      }, {})
    : {};

  // Claims
  if (
    businessSummaryClaimData &&
    typeof businessSummaryClaimData === "object" &&
    !Array.isArray(businessSummaryClaimData)
  ) {
    formattedData["Claims"] = Object.entries(businessSummaryClaimData)
      .filter(([, value]) => typeof value === "number") // Exclude boolean and non-numeric values
      .map(([key, count]) => ({
        status: key
          .replace(/([A-Z])/g, " $1")
          .replace(/^./, (str) => str.toUpperCase())
          .trim()
          .replace(" Count", ""),
        count,
      }));
  }

  // Customers
  if (
    businessSymmaryCustomer &&
    typeof businessSymmaryCustomer === "object" &&
    !Array.isArray(businessSymmaryCustomer)
  ) {
    formattedData["Customers"] = Object.entries(businessSymmaryCustomer)
      .filter(([, value]) => typeof value === "number")
      .map(([key, count]) => ({
        status: key
          .replace(/([A-Z])/g, " $1")
          .replace(/^./, (str) => str.toUpperCase())
          .trim()
          .replace(" Count", ""),
        count: typeof count === "number" ? count : 0,
      }));
  }

  const panResponder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, gestureState) => {
        return (
          Math.abs(gestureState.dx) > Math.abs(gestureState.dy) &&
          Math.abs(gestureState.dx) > 10
        );
      },
      onPanResponderGrant: () => {},
      onPanResponderRelease: (_, gestureState) => {
        const swipeThreshold = 50;
        const isSwipeRight = gestureState.dx > swipeThreshold;
        const isSwipeLeft = gestureState.dx < -swipeThreshold;

        const currentIndex = selectedIndexRef.current;

        if (isSwipeRight && currentIndex > 0) {
          setSelectedIndex(currentIndex - 1);
        } else if (isSwipeLeft && currentIndex < categories.length - 1) {
          setSelectedIndex(currentIndex + 1);
        }
      },
    })
  ).current;

  const handleContentPress = (status) => {
    navigation.navigate(categories[selectedIndex].screen, {
      status: status,
      filteredTimeFrame: filteredTimeFrame,
    });
  };

  return (
    <View style={styles.container}>
      <FlatList
        ref={tabListRef}
        data={categories}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.tabContainer}
        renderItem={({ item, index }) => (
          <TouchableOpacity
            style={[styles.tab, selectedIndex === index && styles.activeTab]}
            onPress={() => {
              gaCustomEvent(gaEventName.DashboardBusinessOverview, {
                button_type: gaEventClickName.TabSelect,
                selected_tab: item.title,
              });
              setSelectedIndex(index);
            }}
          >
            <Text
              style={[
                styles.tabText,
                selectedIndex === index && styles.activeTabText,
              ]}
            >
              {item.title}
            </Text>
          </TouchableOpacity>
        )}
      />

      {/* Animated swipeable content */}
      <View
        {...panResponder.panHandlers}
        style={{ height: 260, overflow: "hidden" }}
      >
        <Animated.View
          style={{
            flexDirection: "row",
            width: screenWidth * categories.length,
            transform: [{ translateX }],
          }}
        >
          {categories.map((cat, index) => {
            const data = formattedData[cat.id] || [];
            return (
              <ScrollView
                key={index}
                style={{ width: screenWidth }}
                contentContainerStyle={styles.contentContainer}
                showsVerticalScrollIndicator={true}
                nestedScrollEnabled={true}
              >
                {data.length > 0 ? (
                  data.map((item, idx) => (
                    <TouchableOpacity
                      activeOpacity={1}
                      onPress={() => handleContentPress(item?.status)}
                      key={idx}
                      style={styles.card}
                    >
                      <Text style={styles.cardText}>{item.status}</Text>
                      <Text style={styles.countsText}>{item.count}</Text>
                    </TouchableOpacity>
                  ))
                ) : (
                  <Text style={styles.noDataText}>No Data Available</Text>
                )}
              </ScrollView>
            );
          })}
        </Animated.View>
      </View>
    </View>
  );
}
