import { View, Text, Image, TouchableOpacity } from "react-native";
import React from "react";
import { styles } from "./styles/HeaderWithIcon.style";
import BACK_ICON from "../../assets/Back.png";
import ACTIVEFIT_ICON from "../../assets/PlanDetail/ActiveFit_Icon.svg";
import { moderateScale } from "react-native-size-matters";

const HeaderWithIcon = ({ title, onPress }) => {
  return (
    <View style={styles.topContainer}>
      <View style={{ flexDirection: "row", gap: moderateScale(10) }}>
        <TouchableOpacity style={styles.backBarContainer} onPress={onPress}>
          <Image source={BACK_ICON} style={styles.logo} />
        </TouchableOpacity>
        <View style={styles.textContainer}>
          <Text style={styles.textContent}>{title}</Text>
        </View>
      </View>
      <View>
        <ACTIVEFIT_ICON />
      </View>
    </View>
  );
};

export default HeaderWithIcon;
