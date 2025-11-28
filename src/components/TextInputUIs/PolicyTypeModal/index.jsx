import React, { useState } from "react";
import { FlatList, Text, View } from "react-native";
import GenericButton from "../../ButtonsUIs/GenericButton";
import CommonBottomSheet from "../../Modal/BottomSheetModal/BottomSheetModal";
import GenericRadioBtn from "../GenericRadioBtn";
import { styles } from "./styles";

export default function PolicyTypeModal(props) {
  const [selectedPolicyType, setSelectedPolicyType] = useState(
    props.selectedPolicyType
  );
  const data = [
    { name: "Family Floater", id: 1 },
    { name: "Multi Individual", id: 2 },
  ];

  const handleApply = () => {
    props.updateSelectedConditions(selectedPolicyType);
    props.setOpenModal(false);
  };

  return (
    <CommonBottomSheet props={{ ...props }}>
      <View style={styles.outerContainer}>
        <Text style={styles.heading}>SELECT POLICY TYPE</Text>
        <View style={styles.checkboxContainer}>
          <FlatList
            data={data}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({ item }) => {
              return (
                <GenericRadioBtn
                  isChecked={selectedPolicyType === item.name}
                  setChecked={() => setSelectedPolicyType(item.name)}
                  item={item}
                  RenderInsideComponent={() => (
                    <Text style={styles.policyText}>{item.name}</Text>
                  )}
                  type="type3"
                />
              );
            }}
          />

          <View style={{ gap: 16 }}>
            <GenericButton title={"Apply"} onPress={handleApply} />
          </View>
        </View>
      </View>
    </CommonBottomSheet>
  );
}
