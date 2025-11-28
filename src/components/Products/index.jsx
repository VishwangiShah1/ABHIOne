import { useReactiveVar } from "@apollo/client";
import React from "react";
import { Text, TouchableOpacity, Vibration, View } from "react-native";
import { AgentCodeDataVar } from "../../../apollo/GlobalState";
import CHECKED_ICON from "../../assets/AllQuotes/Checked.svg";
import DOWNLOAD_ICON from "../../assets/BottomTab/icon_download.svg";
import ACTIVONE_ICON from "../../assets/PlanDetail/ActiveOne_icon.svg";
import { scale, verticalScale } from "../../res/scaling-utils";
import RIGHT_RED_ARROW_ICON from "../../assets/PlanDetail/RIGHT_RED_ARROW_ICON.svg";
import { styles } from "./styles";
import { useNavigation } from "@react-navigation/native";

export default function Product({
  title,
  description,
  handleBuyNow,
  handleViewDetails,
  handleAddToCompare,
  isCompareDisabled,
  isSelected,
  handleDownloadClick,
  isLongPressed,
  setIsLongPressed,
  handleQuickQuoteJourney,
  isGetQuoteEnabled,
}) {
  const agentData = useReactiveVar(AgentCodeDataVar);
  const isBuyDisabled = agentData?.disableBuyJourney;
  const navigation = useNavigation();

  const handleLongPress = () => {
    setIsLongPressed(!isLongPressed);
    handleAddToCompare();
    Vibration.vibrate(30);
  };

  const handleCheckboxPress = () => {
    if (isLongPressed) {
      handleAddToCompare();
      Vibration.vibrate(30);
    }
  };

  // handleQuickQuoteJourney

  return (
    <TouchableOpacity
      style={[
        styles.outerContainer,
        { opacity: isCompareDisabled ? 0.5 : null },
      ]}
      onPress={handleCheckboxPress}
      onLongPress={handleLongPress}
      activeOpacity={0.7}
      disabled={isCompareDisabled}
      testID="productlistItem"
      accessibilityLabel="productlistItem"
      accessible={false}
    >
      <View style={styles.headingContainer}>
        <View style={styles.FirstheadingContainer}>
          <ACTIVONE_ICON />
          <Text style={styles.headingTitle}>{title}</Text>
        </View>
        {isLongPressed &&
          (isSelected ? (
            <CHECKED_ICON height={verticalScale(20)} width={scale(20)} />
          ) : (
            <TouchableOpacity
              onPress={handleCheckboxPress}
              style={styles.checkboxContainer}
              disabled={isCompareDisabled}
            ></TouchableOpacity>
          ))}
      </View>

      <View>
        <Text style={styles.desc}>{description}</Text>
      </View>
      <TouchableOpacity
        onPress={handleViewDetails}
        style={styles.productDetailView}
      >
        <Text style={styles.productDetailText}>{"View product details"}</Text>
        <RIGHT_RED_ARROW_ICON />
      </TouchableOpacity>

      <View style={styles.btnContainer}>
        {/* {!isBuyDisabled && ( */}
        <TouchableOpacity
          style={[
            styles.buybtn,
            isBuyDisabled && { backgroundColor: "#767D93" },
          ]}
          onPress={handleBuyNow}
          disabled={isBuyDisabled || isCompareDisabled}
          testID="BuyNowButton"
          accessibilityLabel="BuyNowButton"
          accessible={true}
        >
          <Text style={styles.text}>Buy Now</Text>
        </TouchableOpacity>
        {/* )} */}
        {isGetQuoteEnabled && (
          <TouchableOpacity
            style={styles.viewDetailBtn}
            onPress={handleQuickQuoteJourney}
            disabled={isCompareDisabled}
            testID="ViewDetailButton"
            accessibilityLabel="ViewDetailButton"
            accessible={true}
          >
            <Text style={styles.blacktext}>Get Quote</Text>
          </TouchableOpacity>
        )}

        {/* <TouchableOpacity
          style={[
            styles.comparebtn,
            isCompareDisabled && styles.disabledButton,
          ]}
          onPress={!isCompareDisabled ? handleAddToCompare : null}
        >
          {isSelected ? <COMPARERED_ICON /> : <COMPARE_ICON />}
        </TouchableOpacity> */}

        <TouchableOpacity
          style={styles.downloadContainer}
          onPress={handleDownloadClick}
          disabled={isCompareDisabled}
        >
          {/* <MaterialIcons name="file-download" size={20} color="#fff" /> */}
          <DOWNLOAD_ICON height={20} width={20} />
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
}
