import { useState, React } from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import styles from "./style";
import CheckIcon from "react-native-vector-icons/MaterialIcons"; // Green check icon
import GenericButton from "../../components/ButtonsUIs/GenericButton";
import { KeyboardAvoidingView } from "react-native";
import Header from "../../components/Header/Header";
import { Platform } from "react-native";
import CloseIcon from "react-native-vector-icons/MaterialIcons"; // Red cross icon
import PaymentDetailsPopup from "../../components/Modal/PaymentModal/PaymentModal";
import { MaterialIcons } from "@expo/vector-icons";
import FormProgressHeader from "../../components/LeadsForm/FormProgressHeader";
import OnlinePayment from "../../components/OnlinePayment";
import OR from "../../components/OnlinePayment/OR";
import FontAwesome5 from "@expo/vector-icons/FontAwesome5";
import { moderateScale, verticalScale } from "../../res/scaling-utils";
import { StatusBar, ScrollView } from "react-native";
import { useNavigation } from "@react-navigation/native";
import SharePaymentLinkModal from "./../../components/TextInputUIs/SharePaymentLink";

const PaymentDetails = () => {
  const navigation = useNavigation();

  const [isPopupVisible, setPopupVisible] = useState(false);
  const [visibleContainer, setVisibleContainer] = useState(1);
  const [paymentInfo, setPaymentInfo] = useState(false);
  const [openSharePaymentLink, setOpenSharePaymentLink] = useState(false);
  // const [openPaymentModal, setOpenPaymentModal] = useState(false);
  const handleBackNavigation = () => {
    navigation.goBack();
  };

  const handleEditPress = () => {
    setPopupVisible(true); // Show the popup
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <View style={{ backgroundColor: "#fff", flex: 1 }}>
        <SafeAreaView style={styles.safeAreaView}>
          <Header
            title={"Proposal"}
            onPress={handleBackNavigation}
            isDrawerNavigator={true}
          />
          <StatusBar barStyle={"dark-content"} />
          <View style={{ gap: moderateScale(16), flex: 1 }}>
            <FormProgressHeader
              currentBarHeader={"Payment"}
              currentBar={7}
              totalBars={9}
              renderButton={{
                label: "Edit",
                onPress: handleEditPress,
                icon: <MaterialIcons name="edit" size={14} color="#C7222A" />,
              }}
            />
            <ScrollView
              showsVerticalScrollIndicator={false}
              contentContainerStyle={{
                gap: moderateScale(20),
                paddingBottom: verticalScale(20),
              }}
            >
              <Text style={styles.cardTitle}>Share payment link</Text>
              <View style={styles.contactContainer}>
                <View style={styles.contactRow}>
                  <Text style={styles.contactLabel}>Contact number</Text>
                  <Text style={styles.contactValue}>+91 9717838216</Text>
                </View>
                <View style={styles.contactRow}>
                  <Text style={styles.contactLabel}>Email address</Text>
                  <Text style={styles.contactValue}>shourya@gmail.com</Text>
                </View>

                {!paymentInfo ? (
                  // <GenericButton title={"Send Link"} onPress={() => setOpenSharePaymentLink(true)} /> : null
                  <GenericButton
                    title={"Send Link"}
                    onPress={() => setPaymentInfo(true)}
                  />
                ) : null}
                {paymentInfo && visibleContainer === 1 && (
                  <View style={styles.detailsCard}>
                    <View style={styles.contentWrapper}>
                      <View style={styles.topRow}>
                        <View style={styles.iconCircleGreen}>
                          <CheckIcon name="check" size={16} color="#fff" />
                        </View>
                        <Text style={styles.paymentText}>
                          Payment link is sent to customer's mobile number and
                          email ID
                        </Text>
                      </View>
                      <TouchableOpacity style={styles.resendLink}>
                        <Text style={styles.resendLinkText}>Resend Link</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                )}

                {paymentInfo && visibleContainer === 2 && (
                  <View style={styles.detailsCard}>
                    <View style={styles.detailRow}>
                      <View style={styles.iconCircleGreen}>
                        <CheckIcon name="check" size={16} color="#fff" />
                      </View>
                      <Text style={styles.paymentText}>
                        Your payment of Total Premium/ incl tax is successful
                      </Text>
                      <View style={styles.iconCircle}>
                        <MaterialIcons
                          name="cancel"
                          size={16}
                          color="#4D4D4D"
                        />
                      </View>
                    </View>
                  </View>
                )}

                {paymentInfo && visibleContainer === 3 && (
                  <View style={styles.detailsCard}>
                    <View style={styles.detailRow}>
                      <View>
                        <FontAwesome5
                          name="exclamation-triangle"
                          size={24}
                          color="#F7A500"
                        />{" "}
                      </View>
                      <Text style={styles.paymentText}>Payments pending</Text>
                      <TouchableOpacity style={styles.resendLink}>
                        <Text style={styles.resendLinkText}>Resend Link</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                )}

                {paymentInfo && visibleContainer === 4 && (
                  <View style={styles.detailsCard}>
                    <View style={styles.detailRow}>
                      <View style={styles.iconCircleRed}>
                        <CloseIcon name="close" size={16} color="#fff" />
                      </View>
                      <Text style={styles.paymentText}>
                        Oops! Your payment was unsuccessful. Please try again
                      </Text>
                    </View>
                  </View>
                )}
              </View>

              {!paymentInfo ? (
                <>
                  <OR />
                  <OnlinePayment />
                </>
              ) : null}
            </ScrollView>
          </View>
          <View>
            {visibleContainer === 3 && (
              <View style={styles.detailCardReducedWidth}>
                <View style={styles.detailRow}>
                  <Text style={styles.paymentText}>
                    Proceed through the next details for policy creation
                  </Text>
                </View>
              </View>
            )}
          </View>
          {paymentInfo ? (
            <>
              <View style={styles.fixedButtonsContainer}>
                <GenericButton
                  title={"Continue"}
                  onPress={() => {
                    navigation.navigate("PolicyConfirmationPage");
                  }}
                  paddingVertical={"none"}
                  mainContainerStyle={styles.continueBtnContainer}
                  textStyles={styles.btnText}
                />
              </View>
            </>
          ) : null}
        </SafeAreaView>
      </View>
      <PaymentDetailsPopup
        isVisible={isPopupVisible}
        onClose={() => setPopupVisible(false)}
      />
      <SharePaymentLinkModal
        openModal={openSharePaymentLink}
        setOpenModal={setOpenSharePaymentLink}
        isGoBackButton={true}
      />
    </KeyboardAvoidingView>
  );
};

export default PaymentDetails;
