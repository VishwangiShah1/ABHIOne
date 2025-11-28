import { FlatList, Text, TouchableOpacity, View } from "react-native";
import React, { useState } from "react";
import { styles } from "./SelectPolicyType.style";
import FAMILYFLOATER_ICON from "../../../assets/LeadsCreation/familyFloterPolicy_icon.svg";
import MULTIINDIVIDUAL_ICON from "../../../assets/LeadsCreation/multiIndividualPolicy_icon.svg";
import SELECTED_ICON from "../../../assets/LeadsCreation/selectPolicyType_image.svg";
import BULB_ICON from "../../../assets/Dashboard/bulb-icon.svg";
import UpSellOffers from "../../../components/DashboardComponent/UpSellOffers";

export default function SelectPolicyType({ select, setSelect }) {
  // const [select, setSelect] = useState("1");
  const handlePress = (id) => {
    setSelect(id);
  };
  const familyPolicyData = [
    {
      id: "1",
      heading: "Family Floater Policy",
      key: "Family Floater",
      icon: <FAMILYFLOATER_ICON />,
      description:
        "A family floater health insurance is a type of policy where you and your family share the same cover amount.",
    },
    {
      id: "2",
      heading: "Multi-individual Policy",
      key: "Multi Individual",
      icon: <MULTIINDIVIDUAL_ICON />,
      description:
        "A multi-individual health insurance is a type of policy wherein each member has their own cover amount.",
    },
  ];

  return (
    <View style={styles.mainContainer}>
      <Text style={styles.Mainheading}>Select policy type</Text>
      <View>
        {familyPolicyData.map((item) => (
          <TouchableOpacity
            key={item.id}
            style={[
              styles.outerContainer,
              { borderColor: select === item.key ? "#C7222A" : "#F1F3F6" },
            ]}
            onPress={() => handlePress(item.key)}
            activeOpacity={1}
          >
            <View style={{ flexDirection: "row" }}>
              <View style={styles.headingContainer}>
                <View>{item.icon}</View>
                <Text style={styles.heading}>{item.heading}</Text>
              </View>
              {select === item.key && (
                <View style={styles.selectedImage}>
                  <SELECTED_ICON />
                </View>
              )}
            </View>
            <View>
              <Text style={styles.description}>{item.description}</Text>
            </View>
          </TouchableOpacity>
        ))}
      </View>
      <UpSellOffers
        icon={<BULB_ICON />}
        description={
          "You can edit members to change back to family floater policy."
        }
      />
    </View>
  );
}
