import { View, Text } from "react-native";
import React from "react";
import { styles } from "./styles/HeaderWithoutIcon.style";
import { useNavigation } from "@react-navigation/native";

const HeaderWithouIcon = ({
  title,
  isDrawerNavigator = false,
  rightButton,
}) => {
  const navigation = useNavigation();
  const handleNavigation = () => {
    navigation.navigate("BottomTabs");
  };
  return (
    <View style={styles.container}>
      {/* Left Item */}
      <View style={styles.leftContainer}>
        <Text style={styles.title}>{title}</Text>
      </View>

      {/* Right Item */}
      <View style={styles.rightContainer}>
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
    </View>
  );
};

export default HeaderWithouIcon;
