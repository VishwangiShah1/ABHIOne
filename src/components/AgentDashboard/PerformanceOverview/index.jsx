import React, { useEffect, useState } from "react";
import { FlatList, Text, TouchableOpacity, View } from "react-native";
import AGENT_ACTIVATION_ICON from "../../../assets/Dashboard/agentActivation_icon";
import AGENT_RECRUITMENT_ICON from "../../../assets/Dashboard/agentRecruitment_icon";
import CALENDER_ICON from "../../../assets/Dashboard/dashboardCalender";
import POLICYSOLD_ICON from "../../../assets/Dashboard/policySold_icon";
import PREMIUM_ICON from "../../../assets/Dashboard/premium_icon";
import TEAMVIEW_ICON from "../../../assets/Dashboard/teamView_icon";
import TIP_ICON from "../../../assets/Dashboard/tips_icon";
import { styles } from "./style";

import DropdownComponent from "../../TextInputUIs/Dropdown";
import PerformanceOverviewCard from "./PerformanceOverviewCard";
import PerformanceOverviewCardYTD from "./PerformanceOverviewCardYTD";
import { gaCustomEvent } from "../../../utils/commonFunctions";
import { gaEventClickName, gaEventName } from "../../../utils/stringConstants";

export default function PerformanceOverview({
  myPerformanceData = [],
  setDropdownSelections,
  dropdownSelections,
  teamList,
  handleTeamViewPress,
}) {
  const options = [
    { name: "Monthly", value: "Monthly" },
    { name: "Quarterly", value: "Quarterly" },
    { name: "Yearly", value: "Yearly" },
  ];

  const convertToLac = (amount) => {
    return amount >= 100000 ? (amount / 100000).toFixed(2) + "L" : amount;
  };
  const performanceData = [
    {
      // row1
      id: "1",
      title: "Policies Sold",
      value:
        myPerformanceData.length > 0
          ? myPerformanceData[0]?.nops > 0
            ? myPerformanceData[0]?.nops
            : "--"
          : "--",
      // description: `Policies sold as per selected range ${res.data[0][el]}`,
      date: new Date().toLocaleDateString(),
      icon: <POLICYSOLD_ICON />,
      type: "text",
      class: "",
    },
    {
      // row1
      id: "2",
      title: "Premium",
      value:
        myPerformanceData?.length > 0
          ? myPerformanceData[0]?.premiumEarned > 0
            ? `₹ ${convertToLac(myPerformanceData[0]?.premiumEarned)}`
            : "₹ --"
          : "--",
      description: `${convertToLac(
        myPerformanceData?.length > 0
          ? myPerformanceData[0]?.premiumEarned
          : "--"
      )} of monthly goal achieved`,
      date: new Date().toLocaleDateString(),
      icon: <PREMIUM_ICON />,
      type: "progress",
      progress: 70, // Example percentage
      class: "premium",
    },
    // {
    //   id: "3",
    //   title: "Commission Earned",
    //   value: myPerformanceData[0]?.commissionEarned >0?myPerformanceData[0]?.commissionEarned : "--",
    // description: `You can potentially earned ${res.data[0][el]}`,
    //   date: new Date().toLocaleDateString(),
    //   icon: <POLICYSOLD_ICON />,
    //   type: "action",
    //   class: "commission-earned",
    // },
    // {
    //   id: "4",
    //   title: "Cross Sell(GWP)",
    //   value: myPerformanceData[0]?.crossSellGWP >0?myPerformanceData[0]?.crossSellGWP : "--",
    //   date: new Date().toLocaleDateString(),
    //   icon: <POLICYSOLD_ICON />,
    //   type: "action",
    //   class: "cross-sell",
    // },
    {
      // row1
      id: "6",
      title: "Agent Activation",
      value:
        myPerformanceData?.length > 0
          ? myPerformanceData[0]?.agentActivationMTD > 0
            ? myPerformanceData[0]?.agentActivationMTD
            : "--"
          : "--",
      // description: `70% of monthly goal achieved ${myPerformanceData[0]?.agentActivationMTD}`,
      date: new Date().toLocaleDateString(),
      icon: <AGENT_ACTIVATION_ICON />,
      type: "progress",
      progress: 50, // Example percentage
      class: "agent-activation",
    },
    {
      // row1
      id: "5",
      title: "Agent Recruitment",
      value:
        myPerformanceData?.length > 0
          ? myPerformanceData[0]?.agentRecruitmentMTD > 0
            ? myPerformanceData[0]?.agentRecruitmentMTD
            : "--"
          : "--",
      date: new Date().toLocaleDateString(),
      icon: <AGENT_RECRUITMENT_ICON />,
      type: "text",
      class: "agent-recruitment",
    },

    // {
    //   id: "7",
    //   title: "Loss Ratio(%)",
    //   value:
    //     myPerformanceData[0]?.lossRatio > 0
    //       ? myPerformanceData[0]?.lossRatio
    //       : "--",
    //   // description: "70% of monthly goal achieved",
    //   date: new Date().toLocaleDateString(),
    //   icon: <POLICYSOLD_ICON />,
    //   type: "percentage",
    //   progress: 85, // Example percentage
    //   class: "loss-ratio",
    // },
    // {
    //   id: "8",
    //   title: "Claim Count",
    //   value:
    //     myPerformanceData[0]?.claimCount > 0
    //       ? myPerformanceData[0]?.claimCount
    //       : "--",
    //   description: `You can potentially earn ${myPerformanceData[0]?.claimCount} more with just 2 more policies`,
    //   date: new Date().toLocaleDateString(),
    //   icon: <POLICYSOLD_ICON />,
    //   type: "action",
    //   class: "claim-count",
    // },
  ];
  const performanceDataYTD = [
    {
      id: "7",
      title: "Loss Ratio(%)",
      value:
        myPerformanceData?.length > 0
          ? myPerformanceData[0]?.lossRatio > 0
            ? myPerformanceData[0]?.lossRatio
            : "--"
          : "--",
      description: "70% of monthly goal achieved",
      date: new Date().toLocaleDateString(),
      icon: <POLICYSOLD_ICON />,
      type: "percentage",
      progress: 85,
      class: "loss-ratio",
    },
    {
      id: "8",
      title: "Claim Count",
      value:
        myPerformanceData?.length > 0
          ? myPerformanceData[0]?.claimCount > 0
            ? myPerformanceData[0]?.claimCount
            : "--"
          : "--",
      description: `You can potentially earn ${myPerformanceData[0]?.claimCount} more with just 2 more policies`,
      date: new Date().toLocaleDateString(),
      icon: <POLICYSOLD_ICON />,
      type: "action",
      class: "claim-count",
    },
  ];

  const handleDropdownChange = (key, value) => {
    gaCustomEvent(gaEventName.DashboardPerformanceOverview, {
      button_type: gaEventClickName.Select,
      selected_option: value,
    });
    setDropdownSelections((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const getPrformance = ({ item }) => {
    return <PerformanceOverviewCard item={item} />;
  };
  const getPrformanceYTD = ({ item }) => {
    return <PerformanceOverviewCardYTD item={item} />;
  };

  return (
    <View style={styles.mainContainer}>
      <View style={styles.headingAndDropdown}>
        <Text style={styles.heading}>Performance Overview</Text>

        <View style={{ width: "29%" }}>
          <DropdownComponent
            options={options}
            selectedValue={dropdownSelections.performanceTimeFarame}
            onValueChange={(value) =>
              handleDropdownChange("performanceTimeFarame", value)
            }
            scrollOffset={0}
            myperformance={true}
          />
        </View>
        {/* <View style={styles.tips}>
          <TIP_ICON width={24} height={24} />
          <Text style={styles.tipsText}>
            You've converted 10% more people this month compared to last month
          </Text>
        </View> */}
      </View>
      {Array.isArray(teamList) && teamList.length > 0 && (
        <View style={styles.outerCalenderView}>
          {/* <View style={styles.timeFrame}> */}
          {/* <TouchableOpacity style={styles.detailedMis}>
          <Text style={styles.detailedMisText}>DETAILED MIS</Text>
        </TouchableOpacity> */}
          {Array.isArray(teamList) && teamList.length > 0 && (
            <TouchableOpacity
              style={styles.calender}
              onPress={handleTeamViewPress}
            >
              <Text style={styles.calendertext}>Team View</Text>
              <TEAMVIEW_ICON />
            </TouchableOpacity>
          )}
          {/* </View> */}
        </View>
      )}

      <FlatList
        data={performanceData}
        keyExtractor={(item) => item.id}
        renderItem={getPrformance}
        horizontal
        scrollEnabled={Array.isArray(teamList) && teamList.length !== 0}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ gap: 8 }}
      />
      <FlatList
        data={performanceDataYTD}
        keyExtractor={(item) => item.id}
        renderItem={getPrformanceYTD}
        horizontal
        showsHorizontalScrollIndicator={false}
        scrollEnabled={performanceDataYTD.length > 2}
        contentContainerStyle={{ gap: 8 }}
      />
    </View>
  );
}
