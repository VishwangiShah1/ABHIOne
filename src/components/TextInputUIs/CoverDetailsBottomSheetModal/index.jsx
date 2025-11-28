import { View, Text } from "react-native";
import React from "react";
import CommonBottomSheet from "../../Modal/BottomSheetModal/BottomSheetModal";
import WHITEBG_CHECK_ICON from "../../../assets/PlanDetail/whiteBGTickMark.svg";

import { styles } from "./style";
import { scale } from "../../../res/scaling-utils";

export default function CoverdetailsBottomSheetModal(props) {
  const hardCodeData =
    "Get a fixed cash amount daily in addition\nto your insurance benefits when you get\nhospitalised";
  return (
    <CommonBottomSheet props={{ ...props }}>
      <View style={styles.coverHeading}>
        <View style={{ gap: scale(16) }}>
          <Text style={styles.heading}>{props.coverDetails?.featureName}</Text>
          <Text style={styles.description}>
            {props.coverDetails?.featureDescription === null
              ? hardCodeData
              : props.coverDetails?.featureDescription}
          </Text>
          <View style={{ paddingLeft: scale(4), gap: scale(8) }}>
            <View style={{ flexDirection: "row", gap: 8 }}>
              <WHITEBG_CHECK_ICON />
              <Text style={styles.tickText}>Semi-DeluX Room</Text>
            </View>
            <View style={{ flexDirection: "row", gap: scale(8) }}>
              <WHITEBG_CHECK_ICON />
              <Text>Nunc vulputate libero et velit</Text>
            </View>
            <View style={{ flexDirection: "row", gap: scale(8) }}>
              <WHITEBG_CHECK_ICON />
              <Text>Class aptent taciti sociosqu</Text>
            </View>
          </View>
        </View>
      </View>
    </CommonBottomSheet>
  );
}
