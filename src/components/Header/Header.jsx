import { View, Text, Image, TouchableOpacity } from "react-native";
import React from "react";
import { styles } from "./styles/Header.style";
import BACK_ICON from "../../assets/Back.png";
import DASHBOARD_ICON from "../../assets/BottomTab/DASHBOARD_ICON_SELECTED.svg";
import { useNavigation } from "@react-navigation/native";
import {
  AgentCodeState,
  filteredCartItemsVar,
  quotesFormDataVar,
} from "../../../apollo/GlobalState";

const Header = ({ title, onPress, isDrawerNavigator = false, rightButton }) => {
  const navigation = useNavigation();
  const handleNavigation = () => {
    quotesFormDataVar({
      agentCode: AgentCodeState(), // ensure AgentCodeState is defined before this call
      sumInsured: 500000,
      quoteData: {
        proposerPincode: "",
        proposerName: "",
        mobileNumber: "",
        proposerGender: "",
        typeOfBusiness: "NB",
        zoneValue: "",
        currentZone: "",
        upgradableZones: [],
        zone: "",
        isEmployee: false,
        sumInsured: 500000,
        numberOfInsuredMembers: null,
        familySize: "",
        memberPolicyType: "Family Floater",
        memberDobProposer: "",
        memberAgeProposer: null,
        isPortability: "No",
        isChronicCare: "N",
        insuredMembers: {},
        insuredMemberDetails: [],
      },
    });
    filteredCartItemsVar([]);
    navigation.navigate("BottomTabs");
  };
  return (
    <View style={styles.topContainer}>
      <View style={styles.topRightContainer}>
        <TouchableOpacity style={styles.backBarContainer} onPress={onPress}>
          <Image source={BACK_ICON} style={styles.logo} />
        </TouchableOpacity>
        <View style={styles.textContainer}>
          <Text style={styles.textContent}>{title}</Text>
        </View>
      </View>

      {/* Right Button */}
      {rightButton
        ? rightButton
        : isDrawerNavigator && (
            <TouchableOpacity
              style={styles.backBarContainerRight}
              onPress={handleNavigation}
            >
              <DASHBOARD_ICON />
            </TouchableOpacity>
          )}
    </View>
  );
};

export default Header;
