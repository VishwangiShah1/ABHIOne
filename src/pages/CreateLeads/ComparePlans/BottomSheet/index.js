import { View, Text, ScrollView, Image } from "react-native";
import React, { useEffect, useState } from "react";
import { styles } from "./styles";
import CommonBottomSheet from "../../../../components/Modal/BottomSheetModal/BottomSheetModal";
import GenericCheckBox from "../../../../components/TextInputUIs/GenericCheckBox";
import GenericButton from "../../../../components/ButtonsUIs/GenericButton";
import { getIconSource } from "../../../../components/CardUIs/PlansCard";
import { useNavigation } from "@react-navigation/native";

const ComparePlansBottomSheet = (props) => {
  const [checkedStates, setCheckedStates] = useState({});
  const [compareData, setCompareData] = useState([]);
  const navigation = useNavigation();

  const PLANS_ICONS = {
    ActiveOne: require("../../../../assets/PlanDetail/ActiveOne.png"),
    ActiveHealth: require("../../../../assets/PlanDetail/ActiveHealth.png"),
  };

  const handleNavigate = async () => {
    await props.updateNavigationSource("ComparePlans");
    navigation.navigate("ComparePlans", {
      compareData,
      resetState: () => {
        setCompareData([]);
      },
    });

    props.setOpenModal(false);
  };

  const handleCheckBoxChange = (id, plan) => {
    setCheckedStates((prevCheckedStates) => {
      const newCheckedStates = {
        ...prevCheckedStates,
      };

      if (newCheckedStates[id]) {
        delete newCheckedStates[id];
      } else {
        newCheckedStates[id] = plan;
      }

      const trueCount = Object.keys(newCheckedStates).length;

      if (trueCount > 2) {
        const keysToUncheck = Object.keys(newCheckedStates);
        const firstKeyToUncheck = keysToUncheck[0];
        delete newCheckedStates[firstKeyToUncheck];
      }

      const updatedData1 = Object.values(newCheckedStates);

      setCompareData(updatedData1);

      return newCheckedStates;
    });
  };

  // useEffect(() => {
  //   console.log(compareData, "CHECKEDSTATES");
  // }, [checkedStates]);

  const CheckBoxContent = ({ item }) => {
    return (
      <View style={styles.checkboxContentContainer}>
        <Image
          source={getIconSource(item.imageUrl)}
          style={styles.policyIcon}
        />
        <Text style={styles.mainTitle}>{item?.productName}</Text>
      </View>
    );
  };

  const renderCheckBoxes = () => {
    return props?.plansData.map((plan, index) => (
      <GenericCheckBox
        checked={checkedStates[plan?.productId] || false}
        setChecked={() => handleCheckBoxChange(plan?.productId, plan)}
        item={plan}
        RenderInsideComponent={CheckBoxContent}
        type={"type3"}
        disabled={
          Object.values(checkedStates).filter(Boolean).length >= 2 &&
          !checkedStates[plan?.productId]
        }
      />
    ));
  };

  return (
    <>
      <CommonBottomSheet props={props}>
        <View style={styles.container}>
          <Text style={styles.headerText}>Select plans to be compared</Text>
          <View style={{ gap: 18 }}>{renderCheckBoxes()}</View>
        </View>
        <View style={styles.compareButton}>
          <GenericButton
            textStyles={styles.compareButtonText}
            title={"Compare"}
            onPress={() => {
              if (compareData.length === 2) {
                handleNavigate();
              }
            }}
          />
        </View>
      </CommonBottomSheet>
    </>
  );
};

export default ComparePlansBottomSheet;
