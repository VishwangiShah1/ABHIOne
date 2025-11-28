import React, { useEffect, useState } from "react";
import { View, Text, TouchableOpacity, ScrollView, Image } from "react-native";
import CommonBottomSheet from "../../Modal/BottomSheetModal/BottomSheetModal";
import { styles } from "./styles";
import GenericButton from "../../ButtonsUIs/GenericButton";
import {
  moderateScale,
  scale,
  verticalScale,
} from "../../../res/scaling-utils";
import { spacingModerateScale } from "../../../res/ScaledSheet";
import colors from "../../../res/theme/colors";
import CHECKED_ICON from "../../../assets/AllQuotes/Checked.svg";
import Toast from "react-native-toast-message";

const ChronicConditonModal = (props) => {
  const {
    item,
    formData,
    chronicDiseasesData,
    setChronicDiseasesData,
    applyChronicDiseases,
  } = props;

  const [selectedTab, setSelectedTab] = useState(0);
  let updateMember = [];
  updateMember = formData?.quoteData?.insuredMemberDetails?.map((member) => {
    return {
      name: member?.relation,
      imagePath: member?.relationshipType
        ? JSON.parse(member?.relationshipType)?.imagePath
        : "",
    };
  });
  const imageMapping = {
    "assets/Self.png": require("../../../assets/Self.png"),
    "assets/Spouse.png": require("../../../assets/Spouse.png"),
    "assets/Son.png": require("../../../assets/Son.png"),
    "assets/Daughter.png": require("../../../assets/Daughter.png"),
    "assets/Father.png": require("../../../assets/Father.png"),
    "assets/Mother.png": require("../../../assets/Mother.png"),
  };

  const getImageSource = (member) => {
    if (member.imagePath && imageMapping[member.imagePath]) {
      return imageMapping[member.imagePath];
    }

    const relationMatch = Object.keys(imageMapping).find((key) => {
      const extractedName = key.replace("assets/", "").replace(".png", "");
      return member?.name?.includes(extractedName) || null;
    });

    return relationMatch ? imageMapping[relationMatch] : null;
  };

  const handleToggleDisease = (memberName, disease) => {
    setChronicDiseasesData((prev) => {
      const currentValue = prev[memberName] || "";
      const diseaseList = currentValue
        ? currentValue.split(",").filter(Boolean)
        : [];

      let updatedList;
      if (diseaseList.includes(disease)) {
        updatedList = diseaseList.filter((d) => d !== disease);
      } else {
        if (diseaseList.length >= 3) {
          Toast.show({
            type: "error",
            position: "bottom",
            text1: "You can select only 3 diseases for each member",
            visibilityTime: 2000,
            bottomOffset: 100,
            swipeable: false,
          });
          return prev;
        }
        updatedList = [...diseaseList, disease];
      }

      return {
        ...prev,
        [memberName]: updatedList.join(","),
      };
    });
  };

  const MAX_VISIBLE_ITEMS = 5;
  const ITEM_HEIGHT = verticalScale(42);

  return (
    <CommonBottomSheet props={props}>
      <View style={styles.mainContainer}>
        <View>
          <ScrollView
            showsHorizontalScrollIndicator={false}
            horizontal
            contentContainerStyle={{
              gap: scale(8),
            }}
          >
            {updateMember?.map((member, index) => (
              <TouchableOpacity
                key={index}
                onPress={() => setSelectedTab(index)}
                style={[
                  styles.tab,
                  {
                    backgroundColor:
                      selectedTab === index ? "#FEE0DD" : "#F9FAFB",
                    borderColor:
                      selectedTab === index
                        ? colors.primaryColors.vibrantRed
                        : "#E0E0E0",
                    borderWidth: moderateScale(1),
                  },
                ]}
              >
                <Image
                  style={{
                    width: spacingModerateScale.m5,
                    height: spacingModerateScale.m5,
                  }}
                  source={getImageSource(member)}
                />
                <Text
                  style={[
                    styles.tabText,
                    {
                      color:
                        selectedTab === index
                          ? colors.primaryColors.vibrantRed
                          : colors.primaryColors.darkGray,
                    },
                  ]}
                >
                  {member.name}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        <View style={{ flex: 1 }}>
          <View
            style={{
              flex: 1,
              maxHeight:
                item?.chronicDiseases?.length >= MAX_VISIBLE_ITEMS
                  ? ITEM_HEIGHT * MAX_VISIBLE_ITEMS + verticalScale(42)
                  : "auto",
            }}
          >
            <ScrollView
              scrollEnabled={item?.chronicDiseases?.length >= MAX_VISIBLE_ITEMS}
              showsVerticalScrollIndicator={false}
            >
              <View style={{ gap: verticalScale(24) }}>
                {item?.chronicDiseases?.map((disease, index) => {
                  const currentMember = updateMember[selectedTab]?.name;
                  const selectedDiseases =
                    chronicDiseasesData[currentMember] || "";
                  const isSelected = selectedDiseases
                    .split(",")
                    .includes(disease);

                  return (
                    <TouchableOpacity
                      key={index}
                      onPress={() =>
                        handleToggleDisease(currentMember, disease)
                      }
                      style={{
                        flexDirection: "row",
                        alignItems: "center",
                        justifyContent: "space-between",
                      }}
                    >
                      <Text
                        style={{
                          fontSize: moderateScale(14),
                          color: "#2E2E2E",
                          fontWeight: "500",
                        }}
                      >
                        {disease}
                      </Text>
                      <View
                        style={{
                          width: scale(18),
                          height: scale(18),
                          borderRadius: moderateScale(4),
                          borderWidth: isSelected ? 0 : 1,
                          borderColor: isSelected
                            ? colors.primaryColors.vibrantRed
                            : "#ccc",
                          backgroundColor: !isSelected
                            ? "transparent"
                            : undefined,
                        }}
                      >
                        {isSelected && <CHECKED_ICON />}
                      </View>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </ScrollView>
          </View>
        </View>

        <View
          style={{
            paddingBottom: verticalScale(16),
          }}
        >
          <GenericButton title={"Done"} onPress={applyChronicDiseases} />
        </View>
      </View>
    </CommonBottomSheet>
  );
};

export default ChronicConditonModal;
