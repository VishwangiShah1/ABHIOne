import React, { useEffect, useState } from "react";
import { Text, View } from "react-native";
import PreferenceDropDown from "../../../components/CreateLeads/PreferenceDropDowns";
import CommonBottomSheet from "../../../components/Modal/BottomSheetModal/BottomSheetModal";
import { styles } from "./styles";

import GenericButton from "../../../components/ButtonsUIs/GenericButton";
import ChronicConditonModal from "../../../components/TextInputUIs/ChronicConditionModal";
import GenericCheckBox from "../../../components/TextInputUIs/GenericCheckBox";
import MemberDetailsModal from "../../../components/TextInputUIs/MemberDetailsModal";
import PolicyTypeModal from "../../../components/TextInputUIs/PolicyTypeModal";
import SliderInput from "../../../components/TextInputUIs/Slider";
import { moderateScale, verticalScale } from "../../../res/scaling-utils";

const EditPreferences = (props) => {
  const {
    formData,
    pincodeData,
    MemberSumInsured,
    members,
    setMembers,
    setFormSumInsured,
    productPorting,
    setProductPorting,
    isChronicSelected,
    setIsChronicSelected,
    setSelectedPolicyType,
    setMemberDetails,
    selectedPolicyType,
    value,
    setValue,
    sumInsuredValues,
  } = props;
  // console.log("family --- member",formData.quoteData.insuredMemberDetails)
  // console.log("My form Data", JSON.stringify(formData));
  const memberKeys = Object.keys(formData?.quoteData?.insuredMembers);
  const insuredMembers = [];
  let kidsCount = 0;

  memberKeys?.forEach((member) => {
    if (
      member.toLowerCase().includes("son") ||
      member.toLowerCase().includes("daughter")
    ) {
      if (formData?.quoteData?.insuredMembers[member]) kidsCount++;
    } else if (formData?.quoteData?.insuredMembers[member]) {
      insuredMembers.push(member);
    }
  });

  if (kidsCount > 0) {
    insuredMembers.push(`${kidsCount} Kids`);
  }

  const [sumInsured, setSumInsured] = useState(0);
  const [openChronicConditon, setOpenChronicCondition] = useState(false);
  const [selectedConditions, setSelectedConditions] = useState([]);

  // const [openProductType, setOpenProductType] = useState(false);
  // const [selectedProductType, setSelectedProductType] = useState([]);
  const [openMemberDetails, setOpenMemberDetails] = useState();
  const [openPolicyTypeModal, setOpenPolicyTypeModal] = useState();

  // Update selected conditions when apply is clicked in the modal
  const updateSelectedConditions = (conditions) => {
    setSelectedConditions(conditions);
    // console.log("chronic=-=--=>", selectedConditions);
  };
  const updateSelectedPolicyType = (condition) => {
    setSelectedPolicyType(condition);
    // console.log("policy=-=--=>", selectedPolicyType);
  };

  const updateMemberDetails = (members, selectedMembers) => {
    setMemberDetails((prev) => {
      const selectedKeys = Object.keys(selectedMembers).filter(
        (key) => selectedMembers[key].checked === true
      );

      const filteredMembers = prev.filter((member) => {
        return selectedKeys.some((key) => {
          if (selectedMembers[key]?.checked === true) {
            return member.id === key || member.relation === key;
          }
          return false;
        });
      });

      const updatedMemberDetails = members.map((member) => {
        const existingMember = prev.find((m) => m.relation === member.relation);
        return {
          ...member,
          chronicDiseases: existingMember ? existingMember.chronicDiseases : "",
        };
      });

      const mergedMemberDetails = filteredMembers.map((member) => {
        const updatedMember = updatedMemberDetails.find(
          (m) => m.relation === member.relation
        );

        return updatedMember || member;
      });

      const newMembers = updatedMemberDetails.filter(
        (member) => !filteredMembers.some((m) => m.relation === member.relation)
      );

      return [...mergedMemberDetails, ...newMembers];
    });
  };
  // const updateSelectedProductType = (conditions) => {
  //   setSelectedProductType(conditions);
  // };

  useEffect(() => {
    const SIValue = sumInsuredValues[value - 1].label;
    setFormSumInsured(sumInsuredValues[value - 1].value);
    if (SIValue.endsWith("L")) {
      setSumInsured(`${parseFloat(SIValue)} Lakhs`);
    } else if (SIValue.endsWith("Cr")) {
      setSumInsured(`${parseFloat(SIValue)} Crores`);
    }
  }, [value]);

  useEffect(() => {
    setSelectedPolicyType(formData?.quoteData?.memberPolicyType);
  }, [formData?.quoteData?.memberPolicyType]);

  useEffect(() => {
    const chronicDiseasesString =
      formData?.quoteData?.insuredMemberDetails[0]?.chronicDiseases;

    const chronicDiseasesArray =
      typeof chronicDiseasesString === "string" &&
      chronicDiseasesString.trim() !== ""
        ? chronicDiseasesString?.split(",")?.map((item) => item.trim())
        : []; // Fallback to an empty array if it's not a valid string.

    // console.log("Chronic diseases array in modal", chronicDiseasesArray);
    setSelectedConditions(chronicDiseasesArray);
  }, [formData?.quoteData?.insuredMemberDetails[0]?.chronicDiseases]);

  const CheckBoxContent = ({ item }) => {
    const checkBoxContentStyles = {
      color: "#2E2E2E",
      fontWeight: "600",
      fontSize: moderateScale(14),
      lineHeight: verticalScale(16.8),
    };

    return <Text style={checkBoxContentStyles}>{item}</Text>;
  };

  return (
    <>
      <CommonBottomSheet props={{ ...props }}>
        <View style={styles.mainContainer}>
          <View style={styles.dropDownContainer}>
            <PreferenceDropDown
              title={"Policy Type"}
              selectedItems={selectedPolicyType}
              handleDropDownPress={() =>
                setOpenPolicyTypeModal(!openPolicyTypeModal)
              }
            />
            <PolicyTypeModal
              openModal={openPolicyTypeModal}
              setOpenModal={setOpenPolicyTypeModal}
              selectedPolicyType={selectedPolicyType}
              updateSelectedConditions={updateSelectedPolicyType}
              isGoBackButton={true}
            />
            <PreferenceDropDown
              title={"Showing 12 plans for"}
              selectedItems={insuredMembers.join(", ")}
              handleDropDownPress={() =>
                setOpenMemberDetails(!openMemberDetails)
              }
            />
            <MemberDetailsModal
              openModal={openMemberDetails}
              setOpenModal={setOpenMemberDetails}
              policyType={selectedPolicyType}
              // updateSelectedConditions={updateSelectedConditions}
              isGoBackButton={true}
              formData={formData}
              // handleMemberDetailsChange={handleMemberDetailsChange}
              updateMemberDetails={updateMemberDetails}
              pincodeData={pincodeData}
              sumInsured={MemberSumInsured}
              members={members}
              setMembers={setMembers}
            />
            <View style={styles.sliderComponent}>
              <Text style={styles.title}>Selected Sum Insured</Text>
              <Text style={styles.sumInsuredText}>₹{sumInsured}</Text>

              <SliderInput
                value={value}
                setValue={setValue}
                sliderValues={sumInsuredValues.map((item) => item.label)}
              />
            </View>
            {/* <PreferenceDropDown
              title={"Chronic"}
              selectedItems={selectedConditions}
              handleDropDownPress={() =>
                setOpenChronicCondition(!openChronicConditon)
              }
            /> */}

            {/* <ChronicConditonModal
              openModal={openChronicConditon}
              setOpenModal={setOpenChronicCondition}
              selectedConditions={selectedConditions}
              updateSelectedConditions={updateSelectedConditions}
              isGoBackButton={true}
              isEditableOpen={props.openModal}
            /> */}

            <View>
              <GenericCheckBox
                checked={isChronicSelected}
                setChecked={setIsChronicSelected}
                RenderInsideComponent={CheckBoxContent}
                item={"Select if chronic conditions?"}
                type={"type5"}
                borderColor={"#2E2E2E"}
              />
            </View>

            <View>
              <GenericCheckBox
                checked={productPorting}
                setChecked={setProductPorting}
                RenderInsideComponent={CheckBoxContent}
                item={"Select if you want product porting"}
                type={"type5"}
                borderColor={"#2E2E2E"}
              />
            </View>
            {/* <View style={styles.twodropdownContaineer}>
              <View style={{ width: "100%" }}>
                <PreferenceDropDown
                  title={"Product"}
                  selectedItems={selectedProductType}
                  handleDropDownPress={() =>
                    setOpenProductType(!openProductType)
                  }
                />
                <ProductTypeModal
                  openModal={openProductType}
                  setOpenModal={setOpenProductType}
                  updateSelectedConditions={updateSelectedProductType}
                  isGoBackButton={true}
                  isEditableOpen={props.openModal}
                />
              </View>
            </View> */}
          </View>
        </View>
      </CommonBottomSheet>
    </>
  );
};

export default EditPreferences;
