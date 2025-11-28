// import { Text, View } from "react-native";
// import React from "react";
// import { styles } from "./style";
// import GenericButton from "../../ButtonsUIs/GenericButton";
// import { scale } from "../../../res/scaling-utils";

// const Questionnaire = ({ label, name, setOpenBottomSheet, handleSelect }) => {
//   let matchedDigit = name.match(/\d+$/);
//   let index = matchedDigit[0];
//   const handleQuestionnaire = () => {
//     setOpenBottomSheet((prev) => !prev);
//   };
//   return (
//     <View style={{ gap: 10, marginBottom: 8 }}>
//       <Text style={styles.question}>{`${index}. ${label}`}</Text>
//       <GenericButton
//         title={"Select"}
//         onPress={() => handleSelect(name)}
//         mainContainerStyle={[styles.selectBtnContainer]}
//         textStyles={styles.selectBtnText}
//         disabled={false}
//         disabledBackgroundColor="#767D93"
//       />
//     </View>
//   );
// };

// export default Questionnaire;

import { Text, View } from "react-native";
import React, { useState, useEffect } from "react";
import { styles } from "./style";
import GenericButton from "../../ButtonsUIs/GenericButton";

const Questionnaire = ({
  label,
  name,
  setOpenBottomSheet,
  handleSelect,
  formData,
}) => {
  const [validKeys, setValidKeys] = useState([]);
  let matchedDigit = name.match(/\d+$/);
  let index = matchedDigit[0];

  useEffect(() => {
    if (!matchedDigit) return;
    if (formData) {
      let key = `productQuestions${index}`;

      if (formData.hasOwnProperty(key)) {
        const foundKeys = Object.keys(formData[key]).filter(
          (subKey) => formData[key][subKey] === true
        );
        setValidKeys(foundKeys);
      }
    }
  }, [formData, name]);

  return (
    <View style={{ gap: 10, marginBottom: 8 }}>
      <Text style={styles.question}>{`${index}. ${label}`}</Text>
      <View style={styles.buttonContainer}>
        <GenericButton
          title={"Select"}
          onPress={() => handleSelect(name)}
          mainContainerStyle={[styles.selectBtnContainer]}
          textStyles={styles.selectBtnText}
          disabled={false}
          disabledBackgroundColor="#767D93"
        />

        {validKeys.length > 0 && (
          <Text style={styles.validKeysText}>{validKeys.join("   ")}</Text>
        )}
      </View>
    </View>
  );
};

export default Questionnaire;
