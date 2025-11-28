import { View, Text } from "react-native";
import React from "react";
import CommonBottomSheet from "../../Modal/BottomSheetModal/BottomSheetModal";
import MemberDetails from "../../../pages/CreateLeads/MemberDetails/MemberDetails";
import GenericButton from "../../ButtonsUIs/GenericButton";
import { styles } from "./styles";

const MemberDetailsModal = (props) => {
  const {
    formData,
    updateMemberDetails,
    policyType,
    pincodeData,
    sumInsured,
    members,
    setMembers,
  } = props;
  // console.log("insuredMembers=-=-",formData.quoteData.insuredMembers);
  const handleApply = () => {
    props.setOpenModal(false);
  };

  return (
    <CommonBottomSheet props={{ ...props }}>
      <View style={styles.outerContainer}>
        <Text style={styles.heading}>MEMBER DETAILS</Text>
        <MemberDetails
          policyType={policyType}
          initialInsuredMembers={formData?.quoteData?.insuredMembers}
          initialInsuredMembersDetails={
            formData?.quoteData?.insuredMemberDetails
          }
          onChangeMemberDetails={updateMemberDetails}
          pincodeData={pincodeData}
          sumInsured={sumInsured}
          members={members}
          setMembers={setMembers}
          // initialInsuredMembersDetails={
          //   formData?.quoteData?.insuredMemberDetails
          // }
        />
        <GenericButton title={"Apply"} onPress={handleApply} />
      </View>
    </CommonBottomSheet>
  );
};

export default MemberDetailsModal;
