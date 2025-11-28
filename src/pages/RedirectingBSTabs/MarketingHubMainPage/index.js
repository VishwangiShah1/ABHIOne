import { useFocusEffect, useNavigation } from "@react-navigation/native";
import React, { useCallback } from "react";
import { FlatList, Text, TouchableOpacity, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withTiming,
} from "react-native-reanimated";
import { SafeAreaView } from "react-native-safe-area-context";
import HeaderWithouIcon from "../../../components/Header/HeaderWithouIcon.jsx";
import { styles } from "./style.js";
import { gaCustomEvent } from "../../../utils/commonFunctions.js";
import {
  gaEventClickName,
  gaEventName,
} from "../../../utils/stringConstants.js";

const data = [
  { id: "1", title: "Content Hub Portal", screen: "ContentHubPortalWVS" },
  { id: "2", title: "Learning App", screen: "LearningAppWVS" },
  { id: "3", title: "ABC Learning", screen: "ABCLearningWVS" },
  { id: "4", title: "ABHI Deep", screen: "ABHIDeepWVS" },
  {
    id: "5",
    title: "Customer Testimonials",
    screen: "CustomerTestimonialsWVS",
  },
  { id: "6", title: "Application Tracker", screen: "ApplicationTrackerWVS" },
  { id: "7", title: "KMS", screen: "KMSWVS" },
];

export default function MarketingHubMainPage() {
  const navigation = useNavigation();
  const GAEvents = [
    "ContentHubPortalClick",
    "learningAppClick",
    "ABCLearningClick",
    "ABHIDeepClick",
    "CustomerTestimonials",
    "AplicationTrackerClick",
    "KMSClick",
  ];
  const handleOptionPress = (item, navigation, index) => {
    gaCustomEvent(gaEventName?.[GAEvents[index]], {
      button_type: gaEventClickName.Button,
    });
    navigation.navigate(item.screen);
  };

  return (
    <SafeAreaView style={styles.safeAreaView}>
      <View style={styles.headerWrapper}>
        <HeaderWithouIcon title={"Marketing Hub"} />
      </View>
      <FlatList
        data={data}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
        renderItem={({ item, index }) => (
          <AnimatedListItem
            item={item}
            index={index}
            navigation={navigation}
            handleOptionPress={handleOptionPress}
          />
        )}
      />
    </SafeAreaView>
  );
}

// animated list item
const AnimatedListItem = ({ item, index, navigation, handleOptionPress }) => {
  const opacity = useSharedValue(0);
  const translateY = useSharedValue(30);

  useFocusEffect(
    useCallback(() => {
      opacity.value = 0;
      translateY.value = 30;

      opacity.value = withDelay(index * 100, withTiming(1, { duration: 400 }));
      translateY.value = withDelay(
        index * 100,
        withTiming(0, { duration: 400 })
      );
    }, [])
  );

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ translateY: translateY.value }],
  }));

  return (
    <Animated.View style={[styles.listItem, animatedStyle]}>
      <TouchableOpacity
        onPress={() => handleOptionPress(item, navigation, index)}
      >
        <Text style={styles.listItemText}>{item.title}</Text>
      </TouchableOpacity>
    </Animated.View>
  );
};
