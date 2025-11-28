import {
  View,
  Text,
  FlatList,
  TextInput,
  TouchableOpacity,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import React, { useEffect, useRef, useState } from "react";
import CommonBottomSheet from "../../Modal/BottomSheetModal/BottomSheetModal";
import MAGNIFY_ICON from "../../../assets/Search/magnify_icon.svg";
import { styles } from "./style";
import { AgentCodeState } from "../../../../apollo/GlobalState";

export default function TeamView({
  openModal,
  setOpenModal,
  teamList = [],
  customStyle,
  headerComponent,
  fotterComponent,
  searchQuery,
  setSearchQuery,
}) {
  const filteredData = teamList?.filter((member) => {
    const query = searchQuery || "";
    const name = member?.firstName ?? "";
    const code = member?.agentCode ?? "";
    return name.includes(query) || code.includes(query);
  });

  const handleMemberPress = (member) => {
    AgentCodeState(member?.agentCode);
    setSearchQuery("");
    Keyboard.dismiss();
    setOpenModal(false);
  };
  useEffect(() => {
    setSearchQuery("");
  }, [openModal]);

  return (
    <CommonBottomSheet
      props={{
        openModal,
        setOpenModal,
        customStyle,
        headerComponent,
        fotterComponent,
      }}
      dashboard={true}
    >
      <View style={styles.mainContainer}>
        <View style={styles.teamListContainer}>
          {filteredData?.length > 0 ? (
            filteredData.map((item) => (
              <TouchableOpacity
                key={item.agentCode}
                style={styles.itemContainer}
                onPress={() => handleMemberPress(item)}
              >
                <Text style={styles.itemText}>
                  {item.firstName} ({item.agentCode})
                </Text>
              </TouchableOpacity>
            ))
          ) : (
            <Text style={styles.noResultText}>No team member found</Text>
          )}
        </View>
      </View>
    </CommonBottomSheet>
  );
}
