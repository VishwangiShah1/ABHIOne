import React, { useEffect, useState } from "react";
import { View, Text, FlatList } from "react-native";
import { styles } from "./MemberDetails.style";
import CheckBoxInput from "../../../components/TextInputUIs/CheckBoxInput";
import FamilyFloaterData from "./familyFloaterData.json";
import MultiIndividualData from "./multiIndividualData.json";
import GenericButton from "../../../components/ButtonsUIs/GenericButton";
import ADD from "../../../assets/ADD.svg";
import Toast from "react-native-toast-message";

const MemberDetails = ({
  policyType,
  onChangeMemberDetails,
  initialInsuredMembers,
  title,
  pincodeData,
  sumInsured,
  logSelection,
  control,
  initialInsuredMembersDetails = null,
  members,
  setMembers,
  proposerGender,
  setLatestToast,
  isChronic,
  insuredMemberDetails,
  selectedPolicyType,
}) => {
  const memberRelationCodes = {
    Self: 24,
    Spouse: 13,
    Mother: 22,
    Father: 20,
    Son: 23,
    Daughter: 19,
    Husband: 21,
  };

  const [familyPair, setFamilyPair] = useState("");
  const [selectedFamilyPair, setSelectedFamilyPair] = useState([]);
  const [kidCount, setKidCount] = useState(0);

  const imageMapping = {
    "assets/Self.png": require("../../../assets/Self.png"),
    "assets/Spouse.png": require("../../../assets/Spouse.png"),
    "assets/Son.png": require("../../../assets/Son.png"),
    "assets/Daughter.png": require("../../../assets/Daughter.png"),
    "assets/Father.png": require("../../../assets/Father.png"),
    "assets/Mother.png": require("../../../assets/Mother.png"),
  };

  const [formMemberData, setFormMemberData] = useState(members || []);
  const [checkedStates, setCheckedStates] = useState(
    Object.keys(initialInsuredMembers || {}).reduce((acc, key) => {
      acc[key] = {
        checked: initialInsuredMembers[key],
        dob: null,
      };
      return acc;
    }, {})
  );

  // useEffect(() => {
  //   setCheckedStates((prevCheckedStates) =>
  //     Object.keys(initialInsuredMembers || {}).reduce((acc, key) => {
  //       acc[key] = {
  //         checked: initialInsuredMembers[key],
  //         dob: prevCheckedStates[key]?.dob || null,
  //       };
  //       return acc;
  //     }, {})
  //   );
  // }, [initialInsuredMembers]);

  useEffect(() => {
    setMembers((prevMembers) =>
      prevMembers.map((relation) => {
        if (relation.id === "R001") {
          return {
            ...relation,
            gender: proposerGender,
            imagePath:
              proposerGender === "M" ? "assets/Self.png" : "assets/Spouse.png",
          };
        } else if (relation.id === "R002" || relation.id === "110") {
          return {
            ...relation,
            gender: proposerGender === "M" ? "F" : "M",
            imagePath:
              proposerGender === "M" ? "assets/Spouse.png" : "assets/Self.png",
          };
        }
        return relation;
      })
    );
  }, [proposerGender]);

  useEffect(() => {
    if (initialInsuredMembersDetails) {
      const updatedCheckedStates = Object.keys(
        initialInsuredMembers || {}
      ).reduce((acc, key) => {
        const matchedMemberDetail = initialInsuredMembersDetails.find(
          (memberDetail) => memberDetail.relation === key
        );

        if (matchedMemberDetail) {
          const { memberdob } = matchedMemberDetail;

          const formattedDob = memberdob
            ? memberdob
                .split("-")
                .slice(1)
                .concat(memberdob.split("-")[0])
                .join("/") // mm/dd/yyyy
            : null;

          acc[key] = { checked: initialInsuredMembers[key], dob: formattedDob };
        }

        return acc;
      }, {});

      setCheckedStates(updatedCheckedStates);
    }
  }, []);

  const [visibleItemsCount, setVisibleItemsCount] = useState(6);

  const calculateAgeAndFormattedDOB = (dob) => {
    if (!dob) return { age: null, formattedDOB: null };
    let age = null;
    let formattedDOB = null;

    if (dob.length === 10) {
      // Split the dob string into components
      const [month, day, year] = dob.split("/").map(Number);

      // Ensure valid numbers were parsed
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

  // useEffect(() => {
  //   const data =
  //     policyType === "Family Floater"
  //       ? FamilyFloaterData?.data?.relationShip
  //       : MultiIndividualData?.data?.relationShip;

  //   setFormMemberData(data || []);
  // }, [policyType]);

  useEffect(() => {
    setFormMemberData(members);
  }, [members]);

  useEffect(() => {
    let count = 0;
    const selectedMembers = formMemberData
      .filter((member) => checkedStates[member.name]?.checked)
      .map((member) => {
        const { age, formattedDOB } = calculateAgeAndFormattedDOB(
          checkedStates[member.name]?.dob
        );

        const relationshipType = formMemberData.find(
          (m) => m?.name === member.name
        );

        if (member.name.includes("Son") || member.name.includes("Daughter")) {
          count += 1;
        }

        return {
          relationshipType: relationshipType
            ? JSON.stringify(relationshipType)
            : "",
          memberRelationCode: relationshipType
            ? relationshipType?.relationCode
            : "",
          relation: member.name,
          roomCategory: "",
          memberAge: age || null,
          sumInsured: sumInsured || "",
          isChronic: isChronic ? "Yes" : "No",
          chronicDiseases: null,
          zone: pincodeData?.zone || null,
          upgradableZones: pincodeData?.upgradableZones,
          memberGender:
            member.name === "Self" ||
            member.name.startsWith("Son") ||
            member.name === "Father" ||
            member.name === "Father-In-Law"
              ? "M"
              : "F",
          memberdob: formattedDOB || null,
          pincode: pincodeData?.pincode || null,
          city: pincodeData?.city || null,
          zoneValue: pincodeData?.zoneValue || null,
          state: pincodeData?.state || null,
        };
      });

    setKidCount(count);

    if (initialInsuredMembersDetails) {
      onChangeMemberDetails(selectedMembers, checkedStates);
    } else {
      onChangeMemberDetails(selectedMembers);
    }
  }, [formMemberData, checkedStates, pincodeData, sumInsured]);

  // const handleCheckBoxChange = (id, name) => {
  //   // console.log("handleCheckBoxChange: ",id, name);
  //   if (logSelection && control) {
  //     logSelection(name, control, !checkedStates[id].checked);
  //   }
  //   setFormMemberData((prevData) => {
  //     const updatedData = [...prevData];
  //     const itemIndex = updatedData.findIndex((item) => item.id === id);

  //     if (updatedData[itemIndex]?.isIncrement) {
  //       const baseName = name?.slice(0, -1);
  //       const currentNumber = parseInt(name?.slice(-1)) || 1;
  //       const nextDynamicName = `${baseName}${currentNumber + 1}`;

  //       const dynamicMemberIndex = updatedData.findIndex(
  //         (item) => item.value === nextDynamicName
  //       );

  //       if (dynamicMemberIndex !== -1) {
  //         updatedData.splice(dynamicMemberIndex, 1);
  //       } else {
  //         const newDynamicMember = {
  //           id: updatedData[itemIndex].id + updatedData.length,
  //           imagePath: updatedData[itemIndex].imagePath,
  //           isIncrement: true,
  //           name: nextDynamicName,
  //           value: nextDynamicName,
  //         };
  //         updatedData.push(newDynamicMember);
  //       }
  //     }

  //     return updatedData;
  //   });

  //   // Update the `checkedStates`
  //   setCheckedStates((prevCheckedStates) => {
  //     if (prevCheckedStates?.[id]) {
  //       return {
  //         ...prevCheckedStates,
  //         [id]: {
  //           ...prevCheckedStates[id],
  //           checked: !prevCheckedStates[id]?.checked,
  //         },
  //       };
  //     } else if (prevCheckedStates?.[name]) {
  //       return {
  //         ...prevCheckedStates,
  //         [name]: {
  //           ...prevCheckedStates[name],
  //           checked: !prevCheckedStates[name]?.checked,
  //         },
  //       };
  //     }

  //     return {
  //       ...prevCheckedStates,
  //       [id]: {
  //         ...prevCheckedStates[id],
  //         checked: !prevCheckedStates[id]?.checked,
  //       },
  //     };
  //   });
  // };

  const handleCheckBoxChange = (id, name) => {
    if (logSelection && control) {
      logSelection(name, control, !checkedStates[name]?.checked);
    }

    const relationshipType = formMemberData?.find((obj) => obj?.value === name);

    let isSelected = !checkedStates[name].checked;
    const isSpouse = relationshipType.relationCode === "13";
    const isLiveInPartner = relationshipType.relationCode === "110";
    const isMother = relationshipType?.relationCode === "22";
    const isFather = relationshipType?.relationCode === "20";
    const isMotherInLaw = relationshipType?.relationCode === "LIW";
    const isFatherInLaw = relationshipType?.relationCode === "FRI";

    const MotherInLawSelected = insuredMemberDetails?.some(
      (member) => member.relation === "Mother-In-Law"
    );
    const fatherInLawSelected = insuredMemberDetails?.some(
      (member) => member.relation === "Father-In-Law"
    );

    const motherSelected = insuredMemberDetails?.some(
      (member) => member.relation === "Mother"
    );
    const fatherSelected = insuredMemberDetails?.some(
      (member) => member.relation === "Father"
    );

    const spouseSelected = insuredMemberDetails?.some(
      (member) => member.relation === "Spouse"
    );

    const liveInPartnerSelected = insuredMemberDetails?.some(
      (member) => member.relation === "Live-In-Partner"
    );
    if (
      (isMother && isFather && liveInPartnerSelected) ||
      (isLiveInPartner && fatherSelected && motherSelected) ||
      (isMother && liveInPartnerSelected) ||
      (isLiveInPartner && motherSelected) ||
      (isFather && liveInPartnerSelected) ||
      (isLiveInPartner && fatherSelected) ||
      (isMotherInLaw && isFatherInLaw && liveInPartnerSelected) ||
      (isLiveInPartner && fatherInLawSelected && MotherInLawSelected) ||
      (isMotherInLaw && liveInPartnerSelected) ||
      (isLiveInPartner && MotherInLawSelected) ||
      (isFatherInLaw && liveInPartnerSelected) ||
      (isLiveInPartner && fatherInLawSelected)
    ) {
      Toast.show({
        type: "error",
        position: "bottom",
        text1:
          "Cannot select Mother, Father, Mother-In-Law, Father-In-Law and Live-In-Partner together",
        visibilityTime: 2000,
        bottomOffset: 100,
        swipeable: false,
      });
      return;
    }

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
          console.log("labelIndex: ", labelIndex);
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
      kidCount >= 4 &&
      isSelected &&
      (relationshipType.name.includes("Son") ||
        relationshipType.name.includes("Daughter")) &&
      selectedPolicyType == "Family Floater"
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

    setFormMemberData((prevData) => {
      const updatedData = [...prevData];
      const itemIndex = updatedData.findIndex((item) => item.name === name);

      if (updatedData[itemIndex]?.isIncrement) {
        const baseName = name?.replace(/\d+$/, "");
        const currentNumber = parseInt(name?.match(/\d+$/)?.[0]) || 1;
        const nextDynamicName = `${baseName}${currentNumber + 1}`;

        const dynamicMemberIndex = updatedData.findIndex(
          (item) => item.name === nextDynamicName
        );

        if (dynamicMemberIndex !== -1) {
          // updatedData.splice(dynamicMemberIndex, 1);
        } else {
          const newDynamicMember = {
            ...updatedData[itemIndex],
            name: nextDynamicName,
            value: nextDynamicName,
            id: updatedData[itemIndex].id,
          };

          updatedData.push(newDynamicMember);
        }
      }

      return updatedData;
    });

    setCheckedStates((prevCheckedStates) => ({
      ...prevCheckedStates,
      [name]: {
        ...prevCheckedStates[name],
        checked: !prevCheckedStates[name]?.checked,
      },
    }));
  };

  // const handleDOBChange = (id, dob) => {
  //   setCheckedStates((prevCheckedStates) => ({
  //     ...prevCheckedStates,
  //     [id]: {
  //       ...prevCheckedStates[id],
  //       dob,
  //     },
  //   }));
  // };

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
      <View key={item.id} style={{ marginVertical: 8 }}>
        <CheckBoxInput
          key={checkedStates[item.name]?.checked}
          checked={
            checkedStates[item.id]?.checked ||
            checkedStates[item?.name]?.checked ||
            false
          }
          setChecked={() => handleCheckBoxChange(item.id, item.name)}
          DOB={
            checkedStates[item.id]?.dob ||
            checkedStates[item?.name]?.dob ||
            null
          }
          setDOB={(dob) => handleDOBChange(item?.name, dob)}
          showDOB={logSelection ? false : true}
          item={item}
          imageMapping={imageMapping}
          policyType={policyType}
          setLatestToast={setLatestToast}
        />
      </View>
    );
  };

  return (
    <View>
      <Text style={styles.subHeading}>{title}</Text>
      <View>
        {formMemberData.slice(0, visibleItemsCount).map((item) => (
          <View key={item.value}>{renderMemberDetailsItem({ item })}</View>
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

export default MemberDetails;
