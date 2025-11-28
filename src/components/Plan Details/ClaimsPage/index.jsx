import { View, Text, TouchableOpacity } from "react-native";
import React from "react";
import { styles } from "./style";
import RIGHTARROW_ICON from "../../../assets/PlanDetail/RightArrow_Icon.svg";

const steps = [
  {
    step: "Step 1",
    heading: "Inform Us of Hospitalization",
    desc: "Visit Aditya Birla Health Insurance Plans page and explore the health insurance plans that the company offers. Check the detailed benefit of each policy and choose a policy that offers the most suitable coverage for your needs.",
    buttonText: "Notify Us",
  },
  {
    step: "Step 2",
    heading: "Submit Your Document",
    desc: "Visit Aditya Birla Health Insurance Plans page and explore the health insurance plans that the company offers. Check the detailed benefit of each policy and choose a policy that offers the most suitable coverage for your needs.",
    buttonText: "View Documents",
  },
  {
    step: "Step 3",
    heading: "Claim Your Reimbursement",
    desc: "Visit Aditya Birla Health Insurance Plans page and explore the health insurance plans that the company offers. Check the detailed benefit of each policy and choose a policy that offers the most suitable coverage for your needs.",
    buttonText: "Track Claim",
  },
];

export default function ClaimsPage() {
  return (
    <View style={styles.outerContainer}>
      {steps.map((step, index) => (
        <View key={index} style={styles.innerContainer}>
          <View style={{ gap: 8 }}>
            <Text style={styles.step}>{step.step}</Text>
            <Text style={styles.heading}>{step.heading}</Text>
            <Text style={styles.desc}>{step.desc}</Text>
            <TouchableOpacity style={styles.notifyUs}>
              <Text style={styles.notifyText}>{step.buttonText}</Text>
              <RIGHTARROW_ICON />
            </TouchableOpacity>
          </View>
        </View>
      ))}
    </View>
  );
}
