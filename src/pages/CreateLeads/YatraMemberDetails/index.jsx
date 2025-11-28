import _ from "lodash";
import React, { useEffect, useMemo, useRef, useState } from "react";
import { Text, View } from "react-native";
import ADD from "../../../assets/ADD.svg";
import GenericButton from "../../../components/ButtonsUIs/GenericButton";
import CheckBoxInput from "../../../components/TextInputUIs/CheckBoxInput";
import { styles } from "./style";
import Toast from "react-native-toast-message";

const YatraMemberDetails = ({
  onChangeMemberDetails,
  initialInsuredMembers,
  insuredMemberDetailsDummy,
  title,
  pincodeData,
  sumInsured,
  logSelection,
  control,
  checkboxOptions,
  appendInsuredMember,
  dynamicFormData,
  familyPair,
  setFamilyPair,
  selectedFamilyPair,
  setSelectedFamilyPair,
  kidCount,
  partnerId,
  productId,
  proposerGender,
}) => {
  const memberRelationCodes = {
    Self: 24,
    Spouse: 13,
    Son: 23,
    Daughter: 19,
    Father: 20,
    Mother: 22,
    Husband: 21,
  };

  const [formMemberData, setFormMemberData] = useState([]);
  const [checkedStates, setCheckedStates] = useState({});
  const prevInsuredMembers = useRef(null);

  const stableInitialInsuredMembers = useMemo(
    () => _.cloneDeep(initialInsuredMembers),
    [initialInsuredMembers]
  );

  useEffect(() => {
    if (!_.isEqual(prevInsuredMembers.current, initialInsuredMembers)) {
      setCheckedStates((prevCheckedStates) => {
        const newState = { ...prevCheckedStates };

        Object.keys(initialInsuredMembers || {}).forEach((key) => {
          if (newState[key]?.checked !== !!initialInsuredMembers[key]) {
            newState[key] = {
              checked: !!initialInsuredMembers[key],
              dob: prevCheckedStates[key]?.dob || null,
            };
          }
        });

        return newState;
      });

      prevInsuredMembers.current = initialInsuredMembers;
    }
  }, [initialInsuredMembers]);
  // useEffect(() => {
  //   if (!_.isEqual(prevInsuredMembers.current, stableInitialInsuredMembers)) {
  //     prevInsuredMembers.current = stableInitialInsuredMembers;

  //     setCheckedStates((prevState) =>
  //       Object.keys(stableInitialInsuredMembers || {}).reduce((acc, key) => {
  //         acc[key] = {
  //           checked: !!stableInitialInsuredMembers[key],
  //           dob: prevState[key]?.dob || null,
  //         };
  //         return acc;
  //       }, {})
  //     );
  //   }
  // }, []); // ! stableInitialInsuredMembers removed from dependency array might need to add it again.

  const [visibleItemsCount, setVisibleItemsCount] = useState(6);

  const calculateAgeAndFormattedDOB = (dob) => {
    if (!dob) return { age: null, formattedDOB: null };
    let age = null;
    let formattedDOB = null;

    if (dob.length === 10) {
      const [month, day, year] = dob.split("/").map(Number);
      if (!month || !day || !year || month > 12 || day > 31) {
        console.error("Invalid DOB format. Expected mm/dd/yyyy.");
        return { age: null, formattedDOB: null };
      }

      const dobDate = new Date(year, month - 1, day);
      const today = new Date();
      age =
        today.getFullYear() -
        dobDate.getFullYear() -
        (today <
        new Date(today.getFullYear(), dobDate.getMonth(), dobDate.getDate())
          ? 1
          : 0);
      formattedDOB = `${dobDate.getFullYear()}-${String(
        dobDate.getMonth() + 1
      ).padStart(2, "0")}-${String(dobDate.getDate()).padStart(2, "0")}`;
    }

    return { age, formattedDOB };
  };

  useEffect(() => {
    setFormMemberData(checkboxOptions || []);
  }, [checkboxOptions]);

  useEffect(() => {
    console.log("checkedStates-0987654-->>", checkedStates);
    const selectedMembers = formMemberData.map((member) => {
      return {
        relation: member.name,
        isChecked: checkedStates[member.name]?.checked ? true : false,
      };
    });
    // console.log("selectedMembers", selectedMembers);

    onChangeMemberDetails(selectedMembers);
  }, [formMemberData, checkedStates, pincodeData, sumInsured]);

  const handleCheckBoxChange = (name) => {
    const relationshipType = formMemberData?.find((obj) => obj?.value === name);
    const { gender, ...rest } = relationshipType;

    let isSelected = !checkedStates[name].checked;

    const isSpouse = relationshipType.memberRelationCode === "13";
    const isLiveInPartner = relationshipType.memberRelationCode === "110";
    const spouseSelected = initialInsuredMembers?.["Spouse"];
    const liveInPartnerSelected = initialInsuredMembers?.["Live-In-Partner"];

    if (
      (isSpouse && liveInPartnerSelected) ||
      (isLiveInPartner && spouseSelected)
    ) {
      Toast.show({
        type: "error",
        position: "bottom",
        text1: "Cannot select Spouse and Live-In-Partner together",
        visibilityTime: 2000,
        bottomOffset: 100,
        swipeable: false,
      });
      return;
    }

    if (relationshipType.pairKey) {
      if (familyPair == "" || relationshipType.pairKey == familyPair) {
        if (isSelected == true) {
          setFamilyPair(relationshipType.pairKey);
          if (!selectedFamilyPair.includes(relationshipType.name)) {
            setSelectedFamilyPair([
              ...selectedFamilyPair,
              relationshipType.name,
            ]);
          }
        } else {
          const labelIndex = selectedFamilyPair.indexOf(relationshipType.name);
          if (labelIndex > -1) {
            setSelectedFamilyPair((prev) => {
              prev.splice(labelIndex, 1);
              return [...prev];
            });
          }
          if (selectedFamilyPair.length === 0) {
            setFamilyPair("");
          }
        }
      } else {
        Toast.show({
          type: "error",
          position: "bottom",
          text1: "Invalid family combination",
          visibilityTime: 2000,
          bottomOffset: 100,
          swipeable: false,
        });
        return;
      }
    }

    if (
      Number(partnerId) == 57 &&
      Number(productId) == 46 &&
      kidCount > 1 &&
      isSelected &&
      (relationshipType.id == "R004" || relationshipType.id == "R003")
    ) {
      Toast.show({
        type: "error",
        position: "bottom",
        text1: "Cannot select more than 2 childrens",
        visibilityTime: 2000,
        bottomOffset: 100,
        swipeable: false,
      });
      return;
    }

    if (
      kidCount >= 4 &&
      isSelected &&
      (relationshipType.name.includes("Son") ||
        relationshipType.name.includes("Daughter")) &&
      dynamicFormData?.memberPolicyType == "Family Floater"
    ) {
      Toast.show({
        type: "error",
        position: "bottom",
        text1: "Cannot select more than 4 childrens",
        visibilityTime: 2000,
        bottomOffset: 100,
        swipeable: false,
      });
      return;
    }

    if (logSelection && control) {
      logSelection(name, control, isSelected, relationshipType, false);
    }

    // Update `checkedStates` with `name` instead of `id`

    console.log(
      "handleCheckBoxChange called for name:",
      name,
      checkedStates?.[name]
    );
    setCheckedStates((prevCheckedStates) => ({
      ...prevCheckedStates,
      [name]: {
        ...prevCheckedStates[name],
        checked: !prevCheckedStates[name]?.checked,
      },
    }));
  };

  const handleAddMembers = (name) => {
    const relationshipType = formMemberData?.find((obj) => obj?.value === name);
    const { gender, ...rest } = relationshipType;
    let newDynamicMember = null;

    const formDataCopy = [...formMemberData];
    const itemIndex = formDataCopy
      .map((item) => item?.id)
      .lastIndexOf(relationshipType?.id);

    if (formDataCopy[itemIndex]?.isIncrement) {
      const baseName = name?.slice(0, -1);
      const currentNumber = parseInt(name?.slice(-1)) || 1;
      const nextDynamicName = `${baseName}${currentNumber + 1}`;

      const dynamicMemberIndex = formDataCopy.findIndex(
        (item) => item.value === nextDynamicName
      );
      formDataCopy[itemIndex].isIncrement = false;
      if (dynamicMemberIndex !== -1) {
        // formDataCopy.splice(dynamicMemberIndex, 1);
      } else {
        newDynamicMember = {
          id: formDataCopy[itemIndex].id,
          imagePath: formDataCopy[itemIndex].imagePath,
          isIncrement: true,
          name: nextDynamicName,
          value: nextDynamicName,
          gender: formDataCopy[itemIndex]?.gender,
          productId: formDataCopy[itemIndex]?.productId,
          memberRelationCode: formDataCopy[itemIndex]?.memberRelationCode,
          validationRule: formDataCopy[itemIndex]?.validationRule,
        };
        formDataCopy.push(newDynamicMember);
      }
      appendInsuredMember(formDataCopy);
      // setFormMemberData(formDataCopy);
    }

    // if (logSelection && control) {
    //   logSelection(
    //     name,
    //     control,
    //     isSelected,
    //     relationshipType,
    //     false,
    // newDynamicMember
    //   );
    // }
  };

  const handleDOBChange = (name, dob) => {
    setCheckedStates((prevCheckedStates) => ({
      ...prevCheckedStates,
      [name]: {
        ...prevCheckedStates[name],
        dob,
      },
    }));
  };

  const handleAddMore = () => {
    setVisibleItemsCount((prevCount) => prevCount + 6);
  };

  const renderMemberDetailsItem = ({ item }) => {
    return (
      <View key={item.name} style={{ marginVertical: 8 }}>
        <CheckBoxInput
          key={initialInsuredMembers}
          checked={checkedStates[item.name]?.checked || false}
          setChecked={() => handleCheckBoxChange(item.name)}
          DOB={checkedStates[item.name]?.dob || null}
          setDOB={(dob) => handleDOBChange(item.name, dob)}
          showDOB={!logSelection}
          item={item}
          isIncrement={item?.isIncrement}
          handleAddMembers={() => handleAddMembers(item.name)}
          proposerGender={proposerGender}
        />
      </View>
    );
  };

  return (
    <View
      testID="memberView"
      accessible={false}
      accessibilityLabel="memberView"
    >
      <Text style={styles.subHeading}>{title}</Text>
      <View>
        {formMemberData.slice(0, visibleItemsCount).map((item) => (
          <View
            testID="memberViewList"
            accessible={false}
            accessibilityLabel="memberViewList"
            key={item.value}
          >
            {renderMemberDetailsItem({ item })}
          </View>
        ))}
      </View>

      {formMemberData.length > visibleItemsCount && (
        <GenericButton
          onPress={handleAddMore}
          SVG={
            <View style={styles.buttonContainer}>
              <ADD height={12} width={12} />
              <Text style={styles.buttonText}>Add More</Text>
            </View>
          }
          backgroundColor="#F1F3F6"
        />
      )}
    </View>
  );
};

export default YatraMemberDetails;
