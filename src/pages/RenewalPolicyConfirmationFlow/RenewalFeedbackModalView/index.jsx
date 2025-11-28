import {
  View,
  Text,
  Image,
  TouchableOpacity,
  TextInput,
  Button,
  KeyboardAvoidingView,
} from "react-native";
import React, { useEffect, useState } from "react";
import { styles } from "./style";
import CommonBottomSheet from "../../../components/Modal/BottomSheetModal/BottomSheetModal";
import GenericButton from "../../../components/ButtonsUIs/GenericButton";
import { policyConstants } from "../../../utils/stringConstants";
import Star_Selected from "../../../assets/Star_selected.png";
import Start_Unselected from "../../../assets/Star_unselected.png";

const RenewalFeedbackModalView = (props) => {
  const [selectedStars, setSelectedStars] = useState(0);
  const [selectedItem, setSelectedItem] = useState([]);
  const [feedback, setFeedback] = useState("");

  const handlePress = (starIndex) => {
    setSelectedStars(starIndex);
  };

  // Handle navigation based on Skip or Submit actions
  const handleApply = () => {
    props.setOpenModal(false);
    if (props.onSkip) {
      props.onSkip(); // Navigate to the previous screen
    }
  };

  const handleSendFeedback = () => {
    // console.log('Feedback submitted:', feedback);
    alert("Feedback sent!");
    setTimeout(() => {
      setFeedback("");
      props.setOpenModal(false);
      if (props.onSubmit) {
        props.onSubmit(selectedStars, selectedItem, feedback); // Navigate to BottomTabs
      }
    }, 500);
  };

  const feedbackListItems = [
    { id: 1, text: "Seamless payment process" },
    { id: 2, text: "Ease of policy modification" },
    { id: 3, text: "Speed of policy renewal" },
    { id: 4, text: "Payment receipt & confirmation " },
  ];

  const handleItemPress = (text) => {
    setSelectedItem(text);
  };

  useEffect(() => {
    if (selectedStars > 3) {
      setFeedback("");
    }
  }, [selectedStars]);

  return (
    <>
      <CommonBottomSheet props={props}>
        <View style={styles.container}>
          <Text style={styles.headerText}>
            {policyConstants.Rate_Your_Experience}
          </Text>
          <Text style={styles.subHeaderText}>
            {policyConstants.your_feedback_Txt}
          </Text>

          <View>
            <Text style={styles.NoteText}>
              {policyConstants.Please_Rate_Online_Renewal_Text}
            </Text>

            <View style={styles.starsContainer}>
              {[1, 2, 3, 4, 5].map((star) => (
                <TouchableOpacity key={star} onPress={() => handlePress(star)}>
                  <Image
                    source={
                      star <= selectedStars ? Star_Selected : Start_Unselected
                    }
                    style={styles.star}
                  />
                </TouchableOpacity>
              ))}
            </View>

            {selectedStars > 0 && (
              <View style={styles.feedback_ListView}>
                <Text style={styles.ListHeaderText}>
                  {selectedStars <= 3
                    ? policyConstants.Why_arent_you_happy
                    : policyConstants.What_Impressed_you}
                </Text>
                {feedbackListItems.map((item) => {
                  const isSelected = selectedItem === item.text;
                  return (
                    <TouchableOpacity
                      key={item.id}
                      onPress={() => handleItemPress(item.text)}
                      style={[
                        styles.feedbackItem,
                        isSelected && styles.feedbackItemSelected,
                      ]}
                    >
                      <Text
                        style={[
                          styles.feedbackItemText,
                          isSelected && styles.feedbackItemTextSelected,
                        ]}
                      >
                        {item.text}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            )}
            {selectedStars <= 3 && (
              <View style={styles.feedback_MsgTxtView}>
                <Text style={styles.feedback_MsgHeading}>
                  {policyConstants.Improve_your_experience}
                </Text>
                <View style={styles.feedback_InputContainer}>
                  <TextInput
                    style={styles.feedback_TextInput}
                    placeholder="Enter your message"
                    onChangeText={(text) => setFeedback(text)}
                    multiline
                  />
                </View>
              </View>
            )}
          </View>
        </View>

        <View style={styles.ButtonView}>
          {selectedStars > 0 && (
            <GenericButton
              textStyles={styles.SubmitBtnTxt}
              mainContainerStyle={styles.SubmitBtnMainContiner}
              title={"Submit"}
              onPress={handleSendFeedback}
            />
          )}
          <GenericButton
            textStyles={styles.skipBtnText}
            textColor="#C7222A"
            backgroundColor="transparent"
            title={"Skip for now"}
            onPress={handleApply}
          />
        </View>
      </CommonBottomSheet>
    </>
  );
};

export default RenewalFeedbackModalView;
