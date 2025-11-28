import React, { useState } from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import styles from "./style";
import { LinearGradient } from "expo-linear-gradient";
import { Image } from "react-native";
import DiscountImage from "../../../assets/DiscountImage.png";

const NomineeDetails = () => {
  const [terms, setTerms] = useState(false);

  const nomineeData = [
    {
      name: "Kamlesh Bhatt",
      isProposer: true,
      height: "5.11 ft",
      weight: "62 kgs",
      dob: "10/10/2000",
      pancard: "ABCDE0123F",
      healthConditions: "Yes",
      discount: "10% Good Health Discount applied!",
    },
    // {
    //   name: "Mihir Sodawalla",
    //   isProposer: false,
    //   height: "5.3 ft",
    //   weight: "63 kgs",
    //   dob: "06/06/1990",
    //   pancard: "9768850231",
    //   healthConditions: "Yes",
    // },
    // {
    //   name: "Mihir Sodawalla",
    //   isProposer: false,
    //   height: "5.3 ft",
    //   weight: "63 kgs",
    //   dob: "06/06/1990",
    //   pancard: "9768850231",
    //   healthConditions: "Yes",
    // },
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Nominee Details</Text>
      {nomineeData.map((nominee, index) => (
        <View key={index} style={styles.nomineeCard}>
          <View style={styles.headerRow}>
            <Text style={styles.nomineeName}>{nominee.name}</Text>
            {nominee.isProposer && (
              <View style={styles.proposerBadge}>
                <Text style={styles.proposerText}>Proposer</Text>
              </View>
            )}
          </View>

          {/* Adjusted Info Grid */}
          <View style={styles.infoGrid}>
            <View style={styles.infoColumn}>
              <Text style={styles.label}>Height</Text>
              <Text style={styles.value}>{nominee.height}</Text>
              <Text style={styles.label}>Pan card</Text>
              <Text style={styles.value}>{nominee.pancard}</Text>
            </View>
            <View style={styles.infoColumn}>
              <Text style={styles.label}>Weight</Text>
              <Text style={styles.value}>{nominee.weight}</Text>
            </View>
            <View style={styles.infoColumn}>
              <Text style={styles.label}>DOB</Text>
              <Text style={styles.value}>{nominee.dob}</Text>
              <Text style={styles.label}>Health Conditions</Text>
              <Text style={styles.value}>{nominee.healthConditions}</Text>
            </View>
          </View>

          {nominee.discount && (
            <LinearGradient
              colors={["#D4FFE7", "#F9FAFB", "#FFF"]}
              style={styles.discountBanner}
            >
              <View style={styles.iconParentContainer}>
                <Image source={DiscountImage} />
              </View>
              <Text style={styles.discountText}>{nominee.discount}</Text>
            </LinearGradient>
          )}
        </View>
      ))}

      <View style={styles.termsRow}>
        {/* <View style={styles.checkbox}/> */}
        {/* <CheckBox style={styles.checkbox} /> */}
        <TouchableOpacity
          style={[
            styles.checkbox,
            terms && styles.checkedCheckbox, // Add checked style when `terms` is true
          ]}
          onPress={() => setTerms(!terms)} // Toggle terms state
        >
          {terms && (
            <MaterialIcons
              name="check"
              size={16}
              color="white" // Add a check icon when the box is checked
            />
          )}
        </TouchableOpacity>
        <Text style={styles.termsText}>
          {" "}
          I agree to the{" "}
          <Text style={styles.termsLink}>Terms & Conditions</Text>
        </Text>
      </View>
    </View>
  );
};

export default NomineeDetails;
