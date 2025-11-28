import { View, Text } from "react-native";
import React from "react";
import { styles } from "./style";

const healthData = [
  {
    id: 1,
    heading: "Comprehensive Health Cover",
    desc: [
      "Modern Treatment methods covered ",
      "Avail Cashless Home Treatment ",
      "Avail Cashless Home Treatment ",
    ],
  },
  {
    id: 2,
    heading: "Chronic Management Program (OPD)",
    desc: [
      "Day 1 cover for chronic illnesses ",
      "Expert health coaches ",
      "Expert health coaches ",
    ],
  },

  {
    id: 3,
    heading: "Health Benefits",
    desc: [
      "Stay active and earn up to 100% of the premium as HealthReturns™",
      " Double your Sum Insured in 2 claim-free years (max up to 1 crore).",
    ],
  },
];

export default function ActivHealthPage() {
  return (
    <View style={styles.mainContainer}>
      {healthData.map((item) => (
        <View key={item.id}>
          <Text style={styles.heading}>{item.heading}</Text>
          <View style={{ marginTop: 8 }}>
            {item.desc.map((point, index) => (
              <View
                key={index}
                style={{ flexDirection: "row", marginBottom: 4 }}
              >
                <Text style={{ marginRight: 8 }}>•</Text>
                <Text style={styles.desc}>{point}</Text>
              </View>
            ))}
          </View>
        </View>
      ))}
    </View>
  );
}
