import React, { useState } from "react";
import { Text, TouchableOpacity, View } from "react-native";
import FASTER_ICON from "../../assets/Payment/Faster_icon.svg";
import { styles } from "./style";
import Tooltip from "react-native-walkthrough-tooltip";

export default function PaymentType({
  title,
  id,
  isSelected,
  onSelect,
  tooltip,
}) {
  const [tooltipVisible, setTooltipVisible] = useState(false);
  const formatTitle = (text) => {
    return text
      .replace(/([a-z])([A-Z])/g, "$1 $2")
      .replace(/^./, (char) => char.toUpperCase());
  };
  const optionContainerBgColor =
    (id === 1 || id === 2 || id === 3) && isSelected ? "#FFF4CE" : "#FFFFFF";

  const fasterProcessBoxBgColor =
    (id === 1 || id === 2) && isSelected ? "#FFFFFF" : "#FFF4CE";

  const borderColor = isSelected ? "#C7222A" : "#CCC"; // Highlight border for selected

  return (
    <TouchableOpacity
      onPress={onSelect}
      style={[
        styles.optionContainer,
        {
          backgroundColor: optionContainerBgColor,
          borderColor,
        },
      ]}
    >
      <Text style={styles.optionText}>{formatTitle(title)}</Text>
      {title.toLowerCase() !== "offline" && title.toLowerCase() !== "basba" && (
        <View
          style={[
            styles.fasterProcessBox,
            { backgroundColor: fasterProcessBoxBgColor },
          ]}
        >
          <View style={{ alignSelf: "center" }}>
            <FASTER_ICON />
          </View>
          <Text style={styles.fasterText}>Faster process</Text>
        </View>
      )}
      {title.toLowerCase() === "basba" && (
        <View style={styles.tooltipContainer}>
          <Tooltip
            isVisible={tooltipVisible}
            content={
              <Text style={{ color: "#000", fontSize: 12 }}>{tooltip}</Text>
            }
            placement="top"
            onClose={() => setTooltipVisible(false)}
            disableShadow={true}
          >
            <TouchableOpacity onPress={() => setTooltipVisible(true)}>
              <Text style={styles.infoIcon}>ⓘ</Text>
            </TouchableOpacity>
          </Tooltip>
        </View>
      )}
    </TouchableOpacity>
  );
}
