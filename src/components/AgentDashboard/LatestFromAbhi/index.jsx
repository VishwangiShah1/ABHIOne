import React from "react";
import { View, Text, Image, ScrollView, StyleSheet } from "react-native";
import noise from "../../../assets/Dashboard/noiseIcon.png";
import notes from "../../../assets/Dashboard/notesIcon.png";
import pharmacy from "../../../assets/Dashboard/pharmacy.png";
import { MaterialIcons } from "@expo/vector-icons";
import { styles } from "./style";

export default function LatestFromAbhi() {
  const latestFromAbhiData = [
    {
      title: "Noise partnership",
      description:
        "Partner with us to silence noise and create peaceful communities worldwide.",
      icon: noise,
    },
    {
      title: "Pharmacy partnership",
      description:
        "Partner with us to silence noise and create peaceful communities worldwide.",
      icon: pharmacy,
    },
    {
      title: "New plan",
      description:
        "Partner with us to silence noise and create peaceful communities worldwide.",
      icon: notes,
    },
    {
      title: "Key Insights from Mayank Bathwal",
      description:
        "Mayank has been responsible for setting up the latest venture of Aditya Birla Capital Limited in the health insurance space. With his expertise and...",
      icon: noise,
    },
  ];
  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <Text style={styles.title}>Latest from ABHI</Text>
        <Text style={styles.exploreMore}>Explore More</Text>
      </View>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.cardWrapper}
      >
        {latestFromAbhiData.map((item, index) => (
          <View key={index} style={styles.card}>
            <View style={styles.cardHeader}>
              <Image source={item.icon} style={styles.icon} />
              <View style={styles.comingSoonBadge}>
                <MaterialIcons
                  name="lock"
                  size={14}
                  color="#F5A623"
                  style={{ marginRight: 6 }}
                />
                <Text style={styles.comingSoonText}>Coming Soon</Text>
              </View>
            </View>
            <View style={{ opacity: 0.5 }}>
              <Text style={styles.cardTitle}>{item.title}</Text>
              <Text style={styles.cardDescription}>{item.description}</Text>
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}
