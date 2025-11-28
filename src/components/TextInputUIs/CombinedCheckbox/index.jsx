import React from "react";
import { Text, View } from "react-native";
import GenericButton from "../../ButtonsUIs/GenericButton";
import ProposerCheckBox from "../ProposerCheckBox";
import { styles } from "./style";

const CombinedCheckbox = ({
  formControl,
  showOverlay,
  checked,
  setChecked,
  checkBoxType = "type4.1",
  paddingVertical = undefined,
}) => {
  let disabled;
  let disabledCheckbox;
  const handleChangeMember = () => {
    showOverlay(formControl.name);
  };
  let checkboxObj = formControl.subControls.find(
    (item) => item.type === "checkbox"
  );
  // console.log("checkboxObj--->>", checkboxObj);
  let checkboxBtn = formControl.subControls.find(
    (item) => item.type === "button"
  );
  disabledCheckbox = checkboxObj?.disabled;
  const CheckboxContent = ({ item }) => {
    return (
      <View style={styles.checkboxContentContainer}>
        <Text style={styles.checkboxTitle}>{checkboxObj?.label}</Text>
        {checkboxBtn && (
          <View>
            <GenericButton
              title={"Change Member"}
              onPress={() => handleChangeMember()}
              mainContainerStyle={styles.btnContainer}
              textStyles={styles.btnText}
              disabled={disabled ?? false}
              disabledBackgroundColor="#767D93"
              paddingVertical={paddingVertical}
            />
          </View>
        )}
      </View>
    );
  };
  return (
    <View
      testID="combinedcheckBox"
      accessible={false}
      accessibilityLabel="combinedcheckBox"
    >
      <ProposerCheckBox
        checked={checked}
        setChecked={setChecked}
        item={formControl}
        RenderInsideComponent={CheckboxContent}
        type={checkBoxType}
        disabled={disabledCheckbox}
      />
    </View>
  );
};

export default CombinedCheckbox;
