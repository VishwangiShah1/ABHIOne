import { View, Text } from "react-native";
import React from "react";
import { styles } from "./style";
import GREENTICK_ICON from "../../../assets/PlanDetail/greenTick_Icon.svg";
import PolicyCovers from "../PolicyCovers";
import UMBERELLA_ICON from "../../../assets/PlanDetail/umbrella.svg";
import HEART_ICON from "../../../assets/PlanDetail/heart-pulse.svg";

export default function OverViewPage() {
  const FeatureData = [
    {
      id: 1,
      icon: <GREENTICK_ICON />,
      desc: "Dolor sit amet, consectetur adipiscing elit.",
    },
    {
      id: 2,
      icon: <GREENTICK_ICON />,
      desc: "Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos.",
    },
    {
      id: 3,
      icon: <GREENTICK_ICON />,
      desc: "Nunc vulputate libero et velit interdum, ac aliquet odio mattis.",
    },
  ];
  const PolicyCoversDescription = [
    {
      id: 1,
      icon: <GREENTICK_ICON />,
      desc: "Dolor sit amet, consectetur adipiscing elit.",
    },
    {
      id: 2,
      icon: <GREENTICK_ICON />,
      desc: "Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos.",
    },
    {
      id: 3,
      icon: <GREENTICK_ICON />,
      desc: "Nunc vulputate libero et velit interdum, ac aliquet odio mattis.",
    },
  ];

  const policyCoversData = [
    { id: 1, icon: <UMBERELLA_ICON />, title: "Personal accident cover" },
    { id: 2, icon: <HEART_ICON />, title: "Critical illness cover" },
    // { id: 3, icon: <UMBERELLA_ICON />, title: "Travel protection cover" },
  ];

  return (
    <View style={{ gap: 20 }}>
      <View style={styles.featureContainer}>
        <Text style={styles.heading}>Features</Text>
        <View style={{ gap: 8 }}>
          {FeatureData.map((item) => (
            <View key={item.id} style={styles.iconTextContainer}>
              {item.icon}
              <Text style={styles.description}>{item.desc}</Text>
            </View>
          ))}
        </View>
      </View>
      <View style={styles.featureContainer}>
        <Text style={styles.heading}>Policy Covers</Text>
        <View style={{ gap: 8 }}>
          {PolicyCoversDescription.map((item) => (
            <View key={item.id} style={styles.iconTextContainer}>
              {item.icon}
              <Text style={styles.description}>{item.desc}</Text>
            </View>
          ))}
        </View>
      </View>
      <View style={styles.policyCover}>
        <Text style={styles.heading}>Covers included in your policy</Text>
        <View style={{ gap: 16 }}>
          {policyCoversData.map((item) => (
            <PolicyCovers key={item.id} icon={item.icon} title={item.title} />
          ))}
          {/* <PolicyCovers /> */}
        </View>
      </View>
    </View>
  );
}
