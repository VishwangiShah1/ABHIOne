import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import React, { useEffect, useState } from "react";
import CommonBottomSheet from "../../../components/Modal/BottomSheetModal/BottomSheetModal";
import DOWNLOAD_ICON from "../../../assets/BottomTab/icon_download.svg";
import SHARE_ICON from "../../../assets/Your_Profile/icon_profile_share.svg";
import { styles } from "./style";

export default function MoreOptionBottomsheet(props) {
  const [selectedOption, setSelectedOption] = useState(null);

  const handlePress = async () => {
    if (props.selectedShareItem) {
      await props.getShareProposals(props.selectedShareItem); // Call API with selected proposal
    }
    props.setOpenModal(false); // Close the modal after API call
  };
  useEffect(() => {
    if (!props.openModal) {
      // Reset selected option when modal closes
      setSelectedOption(null);
    }
  }, [props.openModal]);

  return (
    <CommonBottomSheet props={{ ...props }}>
      <View style={styles.container}>
        <Text style={styles.shareText}>Share</Text>
        {/* <TouchableOpacity
          style={styles.option}
          onPress={() => handlePress("ShareKycLink")}
        > */}
        {/* <Icon name="file-download" size={20} style={styles.icon} />
          <View style={styles.iconBackground}>
            <DOWNLOAD_ICON height={16} width={16} />
          </View>

          <Text
            style={[
              styles.text,
              // selectedOption === "ShareKycLink" && styles.selectedText,
            ]}
          >
            ShareKycLink
          </Text> */}
        {/* </TouchableOpacity> */}

        <TouchableOpacity
          style={styles.option}
          onPress={() => handlePress("SharePaymentLink")}
        >
          {/* <Icon name="share" size={20} style={styles.icon} /> */}
          <View style={styles.iconBackground}>
            <SHARE_ICON height={16} width={16} />
          </View>
          <Text
            style={[
              styles.text,
              // selectedOption === "SharePaymentLink" && styles.selectedText,
            ]}
          >
            Proposal Summary
          </Text>
        </TouchableOpacity>
      </View>
    </CommonBottomSheet>
  );
}
