import AsyncStorage from "@react-native-async-storage/async-storage";
import { useNavigation } from "@react-navigation/native";
import React, { useRef } from "react";
import {
  Animated,
  Modal,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import {
  AgentCodeDataVar,
  AgentCodeState,
  SessionIdState,
  TokenState,
} from "../../../../apollo/GlobalState";
import FAQ_ICON from "../../../assets/BottomTab/FAQ_icon.svg";
import LOGOUT_ICON from "../../../assets/BottomTab/logout_icon.svg";
import PROFILE_ICON from "../../../assets/BottomTab/profile_icon.svg";
import { moderateScale, verticalScale } from "../../../res/scaling-utils";
import { logoutApi } from "./logoutApi";
import styles from "./style";

const ProfileModal = ({ isVisible, toggleModal }) => {
  const slideAnim = useRef(new Animated.Value(-200)).current;
  const [showModal, setShowModal] = React.useState(isVisible);
  const navigation = useNavigation();

  React.useEffect(() => {
    if (isVisible) {
      setShowModal(true);
      // StatusBar.setHidden(true);
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }).start();
    } else {
      Animated.timing(slideAnim, {
        toValue: -240,
        duration: 300,
        useNativeDriver: true,
      }).start(() => {
        setShowModal(false);
        // StatusBar.setHidden(false);
      });
    }
  }, [isVisible]);

  return (
    <Modal
      visible={showModal}
      transparent={true}
      animationType="none"
      onRequestClose={toggleModal}
      testID="Modal"
      accessibilityLabel="Modal"
      accessible={false}
    >
      <TouchableWithoutFeedback
        testID="action"
        accessibilityLabel="action"
        accessible={false}
        onPress={toggleModal}
      >
        <View style={styles.modalOverlay}>
          <Animated.View
            style={[
              styles.modalContent,
              { transform: [{ translateY: slideAnim }] },
            ]}
          >
            <View style={styles.profileContainer}>
              <View style={styles.rowContainer}>
                <TouchableOpacity
                  style={styles.tappableView}
                  onPress={() => {
                    toggleModal();
                    navigation.navigate("CustomerProfile");
                  }}
                >
                  <View style={styles.viewImage}>
                    <PROFILE_ICON
                      width={moderateScale(24)}
                      height={verticalScale(24)}
                    />
                  </View>
                  <Text style={styles.viewText}>View Profile</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.tappableView}
                  onPress={() => {
                    toggleModal();
                    navigation.navigate("FaqPage");
                  }}
                >
                  <View style={styles.viewImage}>
                    <FAQ_ICON
                      width={moderateScale(24)}
                      height={verticalScale(24)}
                    />
                  </View>
                  <Text style={styles.viewText}>FAQs</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.tappableView}
                  onPress={async () => {
                    toggleModal();

                    try {
                      // get sessionId and token
                      const sessionId =
                        SessionIdState() ||
                        (await AsyncStorage.getItem("sessionId"));

                      const agentCode = AgentCodeState();

                      if (sessionId && agentCode) {
                        const response = await logoutApi(sessionId, agentCode);
                        console.log(
                          "Logout API Success:",
                          response?.statusCode
                        );
                      }
                      // Clear states and storage
                      SessionIdState("");
                      TokenState("");
                      AgentCodeState("");
                      AgentCodeDataVar({});
                      await AsyncStorage.multiRemove([
                        "AgentFirstName",
                        "sessionId",
                        "token",
                      ]);
                      // navigate to login
                      setTimeout(() => {
                        navigation.reset({
                          index: 0,
                          routes: [{ name: "Login" }],
                        });
                      }, 600);
                    } catch (e) {
                      console.error("Logout failed", e);
                    }
                  }}
                >
                  <View style={styles.viewImage}>
                    <LOGOUT_ICON
                      width={moderateScale(24)}
                      height={verticalScale(24)}
                    />
                  </View>
                  <Text style={styles.viewText}>Logout</Text>
                </TouchableOpacity>
              </View>
            </View>
          </Animated.View>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
};

export default ProfileModal;
