import { View, Text, TouchableOpacity } from "react-native";
import React, { useEffect } from "react";
import RIGHTARROW from "../../../assets/Dashboard/red_rightArrow_icon";
import CALENDER_ICON from "../../../assets/Dashboard/dashboardCalender";
import { styles } from "./style";
import DropdownComponent from "../../TextInputUIs/Dropdown";
import BusinessOverviewCard from "./BusinessOverviewCard";
import { gaCustomEvent } from "../../../utils/commonFunctions";
import { gaEventClickName, gaEventName } from "../../../utils/stringConstants";

export default function BusinessOverview({
  businessSummaryData = [],
  setDropdownSelections,
  dropdownSelections,
  businessSummaryClaimData,
  businessSymmaryCustomer,
}) {
  const options = [
    { name: "Last 7 Days", value: "Last7Days" },
    { name: "Monthly", value: "Monthly" },
    { name: "Quaterly", value: "Quaterly" },
    { name: "Yearly", value: "Yearly" },
  ];

  const handleDropdownChange = (key, value) => {
    gaCustomEvent(gaEventName.DashboardBusinessOverviewSelect, {
      button_type: gaEventClickName.Select,
      selected_option: value,
    });
    setDropdownSelections((prev) => ({
      ...prev,
      [key]: value,
    }));
  };
  return (
    <View style={styles.mainContainer}>
      <View style={styles.headingAndfilterSection}>
        <View style={styles.headingSection}>
          <Text style={styles.headingText}>Business Overview</Text>
          {/* <View style={styles.detailedMisSection}>
            <Text style={styles.detailedMisText}>Detailed MIS</Text>
            <View style={styles.rightArrowbtn}>
              <RIGHTARROW />
            </View>
          </View> */}
          <View style={{ width: "35%" }}>
            <DropdownComponent
              options={options}
              selectedValue={dropdownSelections.businessTimeFrame}
              onValueChange={(value) =>
                handleDropdownChange("businessTimeFrame", value)
              }
              scrollOffset={0}
              myperformance={true}
            />
          </View>
        </View>
        {/* <View style={styles.timeFrame}>
          <TouchableOpacity style={styles.calender}>
            <Text style={styles.calendertext}>As of 24th July 2024</Text>
            <CALENDER_ICON />
          </TouchableOpacity>

          <View style={{ width: "35%" }}>
            <DropdownComponent
              options={options}
              selectedValue={dropdownSelections.businessTimeFrame}
              onValueChange={(value) =>
                handleDropdownChange("businessTimeFrame", value)
              }
              scrollOffset={0}
              myperformance={true}
            />
          </View>
        </View> */}
      </View>
      <View style={styles.businessOverviewContent}>
        <BusinessOverviewCard
          businessSummaryData={businessSummaryData}
          businessSummaryClaimData={businessSummaryClaimData}
          businessSymmaryCustomer={businessSymmaryCustomer}
          filteredTimeFrame={dropdownSelections.businessTimeFrame}
        />
      </View>
    </View>
  );
}
