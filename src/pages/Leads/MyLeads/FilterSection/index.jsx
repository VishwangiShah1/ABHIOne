import { View, Text, TouchableOpacity, ScrollView } from "react-native";
import React, { useState } from "react";
import CommonBottomSheet from "../../../../components/Modal/BottomSheetModal/BottomSheetModal";
import CROSS_ICON from "../../../../assets/AllQuotes/crossIcon.svg";
import { styles } from "./style";
import CheckBoxGroup from "./CheckBoxGroup";
import GenericButton from "../../../../components/ButtonsUIs/GenericButton";
import DateInput from "../../../../components/TextInputUIs/DateInput";
import { scale } from "../../../../res/scaling-utils";

export default function FilterSection(props) {
  const {
    producstName,
    selectedConditions,
    setSelectedConditions,
    selectedPolicyType,
    setSelectedPolicyType,
    selectedClaimType,
    setSelectedClaimType,
    selectedProducts,
    setSelectedProducts,
    startDate,
    setStartDate,
    endDate,
    setEndDate,
    setOpenModal,
    setSelectedCount,
    myLead,
    endosmentType,
    selectEndosmentType,
    setSelectedEndosmentType,
    handleCancelPress,
    proposals,
    quotes,
    // handleCrossbtn,
  } = props;

  // const [selectEndosmentType, setSelectedEndosmentType] = useState([]);

  const productItems = producstName?.map((product) => ({
    name: product.productName,
    value: product.productName,
  }));

  const leadStatus = [
    { name: "Open", value: "Open" },
    { name: "In progress", value: "In progress" },
    { name: "Won", value: "Won" },
    { name: "Lost", value: "Lost" },
    { name: "Lead Aged", value: "Lead Aged" },
  ];

  const policyType = [
    { name: "Multi Individual", value: "Multi Individual" },
    { name: "Family Floater", value: "Family Floater" },
  ];

  const claimType = [
    { name: "Cashless", value: "Cashless" },
    { name: "Reimbursement", value: "Reimbursement" },
  ];

  const EndorsementType = [
    { name: "Aadhar Card Update", value: "Aadhar Card Update" },
    { name: "Pancard Update", value: "Pancard Update" },
    {
      name: "Change my Primary Registered Number",
      value: "Change my Primary Registered Number",
    },
    { name: "Change my Alternate Number", value: "Change my Alternate Number" },
    { name: "Change in my Email ID", value: "Change in my Email ID" },
    {
      name: "Change my Alternate Email ID",
      value: "Change my Alternate Email ID",
    },
    { name: "Change of Nominee", value: "Change of Nominee" },
  ];

  const handleSelectCondition = (condition) => {
    setSelectedConditions((prev) => {
      if (prev?.includes(condition)) {
        setSelectedCount((count) => count - 1); // Decrement count
        return prev.filter((item) => item !== condition); // Deselect item
      } else {
        setSelectedCount((count) => count + 1); // Increment count
        return [...prev, condition]; // Select item
      }
    });
  };

  const handleSelectPolicyType = (type) => {
    setSelectedPolicyType((prev) => {
      if (prev?.includes(type)) {
        setSelectedCount((count) => count - 1); // Decrement count
        return prev.filter((item) => item !== type); // Deselect item
      } else {
        setSelectedCount((count) => count + 1); // Increment count
        return [...prev, type]; // Select item
      }
    });
  };
  const handleSelectEndorsementType = (type) => {
    setSelectedEndosmentType((prev) => {
      if (prev?.includes(type)) {
        setSelectedCount((count) => count - 1); // Decrement count
        return prev.filter((item) => item !== type); // Deselect item
      } else {
        setSelectedCount((count) => count + 1); // Increment count
        return [...prev, type]; // Select item
      }
    });
  };

  const handleSelectClaimType = (type) => {
    setSelectedClaimType((prev) => {
      if (prev?.includes(type)) {
        setSelectedCount((count) => count - 1); // Decrement count
        return prev.filter((item) => item !== type); // Deselect item
      } else {
        setSelectedCount((count) => count + 1); // Increment count
        return [...prev, type]; // Select item
      }
    });
  };

  const handleSelectProduct = (product) => {
    setSelectedProducts((prev) => {
      if (prev?.includes(product)) {
        setSelectedCount((count) => count - 1); // Decrement count
        return prev.filter((item) => item !== product); // Deselect item
      } else {
        setSelectedCount((count) => count + 1); // Increment count
        return [...prev, product]; // Select item
      }
    });
  };

  const handleApply = () => {
    props.onApplyFilter(true);
    setOpenModal(false);
  };

  return (
    <CommonBottomSheet props={{ ...props }}>
      <View style={styles.outerContainer}>
        <View style={styles.topContainer}>
          <Text style={styles.ActionText}>Filter</Text>
          <TouchableOpacity
            style={styles.crossIcon}
            onPress={() => {
              setOpenModal(false);
              // handleCrossbtn();
            }}
          >
            <CROSS_ICON />
          </TouchableOpacity>
        </View>

        <ScrollView style={{ flex: 1 }}>
          {/* Lead Status */}
          {myLead && (
            <View style={styles.leadStatusContainer}>
              <CheckBoxGroup
                title="Lead Status"
                items={leadStatus}
                selectedItems={selectedConditions}
                onItemSelect={handleSelectCondition}
              />
            </View>
          )}

          {/* Date Range */}
          {(myLead || endosmentType || proposals || quotes) && (
            <View style={styles.leadStatusContainer}>
              <Text style={styles.titleText}>Date Range</Text>
              <View style={styles.dateContainer}>
                <View style={styles.calenderContainer}>
                  <DateInput
                    placeholder="Start Date"
                    value={startDate}
                    onChangeText={(date) => setStartDate(date)}
                    selectedDate={startDate}
                    filter={true}
                    maximumDate={endDate}
                  />
                </View>
                <View style={styles.calenderContainer}>
                  <DateInput
                    placeholder="End Date"
                    value={endDate}
                    onChangeText={(date) => setEndDate(date)}
                    selectedDate={endDate}
                    filter={true}
                    minimumDate={startDate}
                  />
                </View>
              </View>
            </View>
          )}

          {!myLead && !proposals && !quotes && (
            <View style={styles.leadStatusContainer}>
              <CheckBoxGroup
                title="Endorsement Type"
                items={EndorsementType}
                selectedItems={selectEndosmentType}
                onItemSelect={handleSelectEndorsementType}
              />
            </View>
          )}

          {/* Policy Type */}
          {(myLead || proposals) && (
            <View style={styles.leadStatusContainer}>
              <CheckBoxGroup
                title="Policy Type"
                items={policyType}
                selectedItems={selectedPolicyType}
                onItemSelect={handleSelectPolicyType}
              />
            </View>
          )}

          {/* Claim Type */}
          {!myLead && !endosmentType && !proposals && !quotes && (
            <View style={styles.leadStatusContainer}>
              <CheckBoxGroup
                title="Claim Type"
                items={claimType}
                selectedItems={selectedClaimType}
                onItemSelect={handleSelectClaimType}
              />
            </View>
          )}

          {/* Product Names */}
          {(myLead || proposals || quotes) && (
            <View style={styles.leadStatusContainer}>
              <CheckBoxGroup
                title="Products"
                items={productItems}
                selectedItems={selectedProducts}
                onItemSelect={handleSelectProduct}
              />
            </View>
          )}
        </ScrollView>

        <View
          style={{
            flexDirection: "row",
            gap: scale(10),
          }}
        >
          <View style={{ flex: 1 }}>
            <GenericButton
              title={"Clear"}
              onPress={handleCancelPress}
              mainContainerStyle={styles.SubmitBtnMainContiner}
              backgroundColor="#E6E6E6"
              textColor="#C7222A"
            />
          </View>
          <View style={{ flex: 1 }}>
            <GenericButton
              title={"Apply"}
              mainContainerStyle={styles.SubmitBtnMainContiner}
              onPress={handleApply}
            />
          </View>
        </View>
      </View>
    </CommonBottomSheet>
  );
}
