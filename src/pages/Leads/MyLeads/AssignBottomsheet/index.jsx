import { View, Text, TouchableOpacity } from "react-native";
import React, { useEffect, useState } from "react";
import { styles } from "./style";
import CommonBottomSheet from "../../../../components/Modal/BottomSheetModal/BottomSheetModal";
import DropdownComponent from "../../../../components/TextInputUIs/Dropdown";
import GenericButton from "../../../../components/ButtonsUIs/GenericButton";

export default function AssignBottonsheet(props) {
  const [options, setOptions] = useState([]);

  console.log(props?.options);
  // handelAssigneLeads

  const updateStringToObjects = (optionsString) => {
    const optionsArray = optionsString
      .split(",")
      .map((option) => option.trim());

    return optionsArray.map((option) => ({
      name: option,
      value: option,
    }));
  };

  useEffect(() => {
    const data = updateStringToObjects(props?.options[0]);
    setOptions(data);
  }, []);

  //   const options = ["2100443-Pavan Marella"];
  const [isDropdownFocused, setIsDropdownFocused] = useState(false);
  const [selectedAgent, setSelectedAgent] = useState("");

  const handlepress = () => {
    props.setOpenModal(false);
  };

  const handleSave = () => {
    // handelAssigneLeads(selectedAgent, props.leadNumber)
    props.handleAssigneLeads(selectedAgent, props.leadNumber);
    props.setOpenModal(false);
  };
  /// new data of
  return (
    <>
      <CommonBottomSheet props={props}>
        <View style={styles.Outercontainer}>
          <View style={styles.headingContainer}>
            <Text style={styles.headingText}>Assigne Leads</Text>
          </View>

          <View
            style={{
              minHeight: isDropdownFocused ? 60 * options?.length + 48 : 0,
            }}
          >
            <DropdownComponent
              label={"Select Agent"}
              options={options && options}
              selectedValue={selectedAgent}
              // onValueChange={(value) => setSelectedAgent(value)}
              onValueChange={(ans) => setSelectedAgent(ans)}
              scrollOffset={0}
            />
          </View>

          <View style={styles.btncontainer}>
            <GenericButton title={"Save"} onPress={handleSave} />
            {/* <TouchableOpacity
              style={{ alignItems: "center" }}
              onPress={handlepress}
            >
              <Text style={styles.cancelbtn}>Cancel</Text>
            </TouchableOpacity> */}
          </View>
        </View>
      </CommonBottomSheet>
    </>
  );
}
