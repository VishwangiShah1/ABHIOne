import { BottomSheetModal, BottomSheetScrollView } from "@gorhom/bottom-sheet";
import { BlurView } from "expo-blur";
import { StatusBar } from "expo-status-bar";
import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  Dimensions,
  Image,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import CROSS_ICON from "../../../assets/AllQuotes/crossIcon.svg";
import { styles } from "./BottomSheetModal.styles.js";
import { verticalScale } from "../../../res/scaling-utils.js";

const CommonBottomSheet = ({ children, props, snapPoints, dashboard }) => {
  const sheetRef = useRef(null);
  const [viewHeight, setViewHeight] = useState(0);
  const [showGoBackButton, setShowGoBackButton] = useState(true);

  const handleSheetChange = useCallback((index) => {
    if (index === -1) {
      props.setOpenModal(false);
      setShowGoBackButton(false);
      if (props?.isEndorsementModule) {
        props?.setIsOtpRefresed(false);
      }
    }
  }, []);

  const handleClosePress = useCallback(() => {
    // Hide the button immediately and close the modal

    if (!props?.disableBackgroundClose) {
      sheetRef.current?.close();
      setShowGoBackButton(false);
      setTimeout(() => {
        props.setOpenModal(false);
      }, 300);
    }
    if (props?.isEndorsementModule) {
      props?.setIsOtpRefresed(false);
    }
  }, []);

  const handleGoBackPress = () => {
    // Hide the button immediately and close the modal

    sheetRef.current?.close();
    setShowGoBackButton(false);
    setTimeout(() => {
      props.setOpenModal(false);
    }, 300);
    props?.setOpenModal(false);
    if (props?.isEndorsementModule) {
      props?.setIsOtpRefresed(false);
    }
    if (props?.handleModalClose) {
      props?.handleModalClose();
    }
  };

  useEffect(() => {
    if (props.openModal) {
      sheetRef.current?.present();
      setShowGoBackButton(true);
    } else {
      sheetRef.current?.dismiss();
    }
  }, [props.openModal]);

  const BackdropComponent = () => {
    return (
      <TouchableWithoutFeedback onPress={handleClosePress}>
        <BlurView
          style={[styles.absolute, { backgroundColor: "rgba(0, 0, 0, 0.5)" }]}
          tint="dark"
          intensity={12}
        >
          {props?.isGoBackButton &&
            showGoBackButton &&
            !props?.crossButtonFunction && (
              <TouchableOpacity
                style={[
                  {
                    ...styles.goBackButton,
                    margin: props?.bgColorTrasparent ? -15 : 0,
                  },
                  { bottom: viewHeight ? viewHeight + 35 : 35 },
                ]}
                onPress={handleGoBackPress}
                testID="goBackButton"
                accessibilityLabel="goBackButton"
                accessible={true}
              >
                <View style={styles.goBackIconContainer} accessible={true}>
                  <Image
                    source={require("../../../assets/BottomSheetModal/G0_BACK.png")}
                    resizeMode="contain"
                    style={{ flex: 1 }}
                  />
                </View>
                <Text
                  style={styles.goBackButtonText}
                  testID="goBackText"
                  accessibilityLabel="Go Back"
                  accessible={true}
                >
                  Go Back
                </Text>
              </TouchableOpacity>
            )}
        </BlurView>
      </TouchableWithoutFeedback>
    );
  };

  return (
    <>
      <StatusBar style="dark" />
      <BottomSheetModal
        stackBehavior="push"
        ref={sheetRef}
        enableDynamicSizing={true}
        testID="commonBottomSheet"
        accessibilityLabel="commonBottomSheet"
        accessible={false}
        maxDynamicContentSize={
          dashboard
            ? Dimensions.get("screen").height * 0.6
            : Dimensions.get("screen").height * 0.85
        }
        onChange={handleSheetChange}
        style={styles.sheetContainer}
        backdropComponent={BackdropComponent}
        backgroundComponent={() => (
          <View
            testID="bottomSheetBackground"
            accessibilityLabel="bottomSheetBackground"
            accessible={true}
            style={[
              props?.isGoBackButton || props?.applyCustomStyling
                ? {
                    ...styles.background2,
                    backgroundColor: props?.bgColorTrasparent
                      ? "transparent"
                      : "#fff",
                  }
                : styles.background,
              props?.customStyle,
            ]}
          />
        )}
        enablePanDownToClose={props?.crossButtonFunction ? false : true}
        onClose={() => {
          console.log("Modal closed");
          props.setOpenModal(false);
        }}
        handleIndicatorStyle={{ display: "none" }}
        enableHandlePanningGesture={true}
        enableContentPanningGesture={false}
      >
        {props?.crossButtonFunction && (
          <TouchableOpacity
            style={styles.closeButton}
            onPress={props.crossButtonFunction}
            testID="closeButton"
            accessibilityLabel="closeButton"
            accessible={true}
          >
            <CROSS_ICON />
          </TouchableOpacity>
        )}

        {props?.headerComponent && props?.headerComponent}

        <BottomSheetScrollView
          contentContainerStyle={[
            styles.mainContainer,
            {
              minHeight: props?.minimumHeight
                ? props?.minimumHeight
                : verticalScale(50),
            },
          ]}
          testID="bottomSheetScrollView"
          accessibilityLabel="bottomSheetScrollView"
          accessible={false}
          keyboardShouldPersistTaps="handled"
          scrollEnabled={props?.scrollEnabled}
        >
          <View
            onLayout={(event) => {
              const { height } = event.nativeEvent.layout;
              setViewHeight(height);
              setShowGoBackButton(true);
            }}
            testID="bottomSheetContent"
            accessibilityLabel="bottomSheetContent"
            accessible={false}
          >
            {children}
          </View>
        </BottomSheetScrollView>

        {props?.fotterComponent && props?.fotterComponent}
      </BottomSheetModal>
    </>
  );
};

export default CommonBottomSheet;
