import React, { useEffect, useRef, useState } from "react";
import { View, Text, TextInput, TouchableOpacity } from "react-native";
import { styles } from "./style";
import DropdownComponent from "../../../TextInputUIs/Dropdown";
import {
  moderateScale,
  scale,
  verticalScale,
} from "../../../../res/scaling-utils";
import FILTER_WHITE_ICON from "../../../../assets/AllQuotes/Filter_white.svg";
import FILTER_ICON from "../../../../assets/AllQuotes/Filter.svg";
import DOWNLOAD_ICON from "../../../../assets/BottomTab/icon_download.svg";
import MAGNIFY_ICON from "../../../../assets/Search/magnify_icon";
import FilterSlide from "../../../Filter/FilterSlide";

export default function SearchAndFilter({
  leadID,
  setLeadID,
  mobileNumber,
  setLeadMobileNumber,
  name,
  setName,
  email,
  setLeadEmail,
  assignedTo,
  setAssignedTo,
  endorsementID,
  setEndorsementID,
  policyNumber,
  setPolicyNumber,
  memberName,
  setMemberName,
  endorsementMobileNumber,
  setEndorsementMobileNumber,
  setEndorsementEmail,
  setMobileNumber,
  endorsementEmail,
  setEmail,
  selectedOption,
  setSelectedOption,
  onpressFilter,
  handleSubmit,
  selectedCount,
  pageType,
  handleFilterPress,
  setUiStatus,
  AllLeads,
  AssignLeads,
  UnassignLeads,
  AllEndosement,
  ActiveCount,
  ClosedCount,
  CancelledCount,
  uiStatus,
  handlebulkDownload,
  // for proposals
  proposalMobileNumber,
  setProposalMobileNumber,
  proposalName,
  setProposalName,
  proposalNumber,
  setProposalNumber,
  proposalLeadId,
  setProposalLeadId,
  proposalEmailId,
  setProposalEmailId,
  proposalStatus,
  setProposalStatus,
  allTotalRecords,
  lessThanThirdyDays,
  thirtyToSixtyDays,
  sixtyToNinetyDays,
  quoteMobileNumber,
  setQuoteMobileNumber,
  quoteProposerName,
  setQuoteProposerName,
  quoteProposalNumber,
  setQuoteProposalNumber,
  quoteId,
  setQuoteId,
}) {
  const inputRef = useRef(null);
  const [validationError, setValidationError] = useState("");
  const [isSearchEnabled, setIsSearchEnabled] = useState(false);

  const validateInput = (text) => {
    let error = "";
    let isValid = true;

    // Skip initial validation error if text is empty but field was selected
    if (!text.trim() && selectedOption) {
      // Don't show "This field is required" initially when a dropdown option is selected
      error = "";
      isValid = true;
    } else {
      switch (selectedOption) {
        case "mobileNumber":
        case "endorsementMobileNumber":
        case "proposalMobileNumber":
          if (!/^\d{10}$/.test(text)) {
            error = "Enter a valid 10-digit mobile number.";
            isValid = false;
          }
          break;

        case "policyNumber":
          if (!/^\d{2}-\d{2}-\d{7}-\d{2}$/.test(text)) {
            error = "Enter a valid policy number.";
            isValid = false;
          }
          break;

        case "name":
        case "proposalName":
        case "memberName":
        case "proposalStatus":
          if (!/^[a-zA-Z\s]+$/.test(text)) {
            error = "Name should contain only letters and spaces.";
            isValid = false;
          }
          break;

        case "email":
        case "endorsementEmail":
        case "proposalEmailID":
          if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text)) {
            error = "Please enter a valid email address.";
            isValid = false;
          }
          break;

        case "endorsementID":
          if (!/^\d+$/.test(text)) {
            error = "Enter Valid Endorsement No.";
            isValid = false;
          }
          break;
        case "leadID":
          if (!/^\d+$/.test(text)) {
            error = "Enter Valid Lead No.";
            isValid = false;
          }
          break;

        case "proposalLeadID":
          if (!/^\d+$/.test(text)) {
            error = "Enter Valid ProposalLeadID .";
            isValid = false;
          }
          break;
        case "proposalNumber":
          if (!/^\d+$/.test(text)) {
            error = "Enter Valid Proposal No.";
            isValid = false;
          }
          break;

        default:
          break;
      }
    }

    setValidationError(error);
    setIsSearchEnabled(isValid); // Enable search only if input is valid
  };

  // Add useEffect to clear the error when the dropdown option changes
  useEffect(() => {
    setValidationError(""); // Clear error when dropdown option changes
  }, [selectedOption]);

  // Dynamic dropdown options based on `pageType`
  const getOptions = () => {
    switch (pageType) {
      case "leads":
        return [
          { name: "Lead ID", value: "leadID" },
          { name: "Mobile Number", value: "mobileNumber" },
          { name: "Name", value: "name" },
          { name: "Email ID", value: "email" },
          { name: "Assigned To", value: "AgentCode" },
        ];
      case "endorsements":
        return [
          { name: "Endorsement ID", value: "endorsementID" },
          { name: "Policy Number", value: "policyNumber" },
          { name: "Member Name", value: "memberName" },
          { name: "Mobile Number", value: "endorsementMobileNumber" },
          { name: "Email ID", value: "endorsementEmail" },
        ];
      case "proposals":
        return [
          { name: "Mobile Number", value: "proposalMobileNumber" },
          { name: "Proposal Number", value: "proposalNumber" },
          { name: "Proposal Name", value: "proposalName" },
          { name: "Lead ID", value: "proposalLeadID" },
          { name: "Email ID", value: "proposalEmailID" },
          { name: "Proposal Status", value: "proposalStatus" },
        ];
      case "quotes":
        return [
          { name: "Mobile Number ", value: "proposerMobileNumber" },
          { name: "Proposal Name", value: "proposalName" },
          { name: "Proposer Number", value: "proposerNumber" },
          { name: "Quote Id", value: "quoteId" },
        ];

      default:
        return [];
    }
  };
  const getOptionName = () => {
    const option = options.find((opt) => opt.value === selectedOption);
    return option ? option.name : "";
  };

  const options = getOptions();

  // Dynamic quick filter data based on `pageType`
  const getFilterData = () => {
    switch (pageType) {
      case "leads":
        return [
          `All Leads (${AllLeads})`,
          `Assigned Leads (${AssignLeads})`,
          `Unassigned Leads (${UnassignLeads})`,
        ];
      // return ["All Leads", "Assigned Leads", `Unassigned Leads`];
      case "endorsements":
        return [
          `All (${AllEndosement})`,
          // `Active (${ActiveCount})`,
          // `Resolved (${ClosedCount})`,
          // `Cancelled (${CancelledCount})`,
        ];
      case "proposals":
        return [
          `all (${allTotalRecords})`,
          `<30DaysCreated (${lessThanThirdyDays})`,
          `30-60DaysCreated (${thirtyToSixtyDays})`,
          `60-90DaysCreated (${sixtyToNinetyDays})`,
        ];
      case "quotes":
        return [
          `all (${allTotalRecords})`,
          `<30DaysCreated (${lessThanThirdyDays})`,
          `30-60DaysCreated (${thirtyToSixtyDays})`,
          `60-90DaysCreated (${sixtyToNinetyDays})`,
        ];
      default:
        return [];
    }
  };

  const data = getFilterData();

  // Clear all states dynamically based on the `pageType`
  const clearStates = () => {
    if (pageType === "leads") {
      setLeadID("");
      setLeadMobileNumber("");
      setName("");
      setLeadEmail("");
      setAssignedTo("");
    } else if (pageType === "endorsements") {
      setEndorsementID("");
      setPolicyNumber("");
      setMemberName("");
      setEndorsementMobileNumber("");
      setEndorsementEmail("");
    } else if (pageType === "proposals") {
      setProposalMobileNumber("");
      setProposalNumber("");
      setProposalName("");
      setProposalLeadId("");
      setProposalEmailId("");
      setProposalStatus("");
    } else if (pageType === "quotes") {
      setQuoteMobileNumber("");
      setQuoteProposerName("");
      setQuoteProposalNumber("");
      setQuoteId("");
    }
  };

  const handleDropdownChange = (selectedValue) => {
    setSelectedOption(selectedValue);
    clearStates();
    setTimeout(() => {
      inputRef.current?.focus();
    }, 100);
  };

  const handleSearchChange = (text) => {
    validateInput(text);
    if (pageType === "leads") {
      switch (selectedOption) {
        case "leadID":
          setLeadID(text);
          break;
        case "mobileNumber":
          setLeadMobileNumber(text);
          break;
        case "name":
          setName(text);
          break;
        case "email":
          setLeadEmail(text);
          break;
        case "AgentCode":
          setAssignedTo(text);
          break;
        default:
          break;
      }
    } else if (pageType === "endorsements") {
      switch (selectedOption) {
        case "endorsementID":
          setEndorsementID(text);
          break;
        case "policyNumber":
          setPolicyNumber(text);
          break;
        case "memberName":
          setMemberName(text);
          break;
        case "endorsementMobileNumber":
          setEndorsementMobileNumber(text);
          break;
        case "endorsementEmail":
          setEndorsementEmail(text);
          break;
        default:
          break;
      }
    } else if (pageType === "proposals") {
      switch (selectedOption) {
        case "proposalMobileNumber":
          setProposalMobileNumber(text);
          break;
        case "proposalNumber":
          setProposalNumber(text);
          break;
        case "proposalName":
          setProposalName(text);
          break;
        case "proposalLeadID":
          setProposalLeadId(text);
          break;
        case "proposalEmailID":
          setProposalEmailId(text);
          break;
        case "proposalStatus":
          setProposalStatus(text);
          break;
        default:
          break;
      }
    } else if (pageType === "quotes") {
      switch (selectedOption) {
        case "proposerMobileNumber":
          setQuoteMobileNumber(text);
          break;
        case "proposalName":
          setQuoteProposerName(text);
          break;
        case "proposerNumber":
          setQuoteProposalNumber(text);
          break;
        case "quoteId":
          setQuoteId(text);
          break;
        default:
          break;
      }
    }
  };

  // Get input value dynamically based on the selected option
  const getInputValue = () => {
    if (pageType === "leads") {
      switch (selectedOption) {
        case "leadID":
          return leadID;
        case "mobileNumber":
          return mobileNumber;
        case "name":
          return name;
        case "email":
          return email;
        case "AgentCode":
          return assignedTo;
        default:
          return "";
      }
    } else if (pageType === "endorsements") {
      switch (selectedOption) {
        case "endorsementID":
          return endorsementID;
        case "policyNumber":
          return policyNumber;
        case "memberName":
          return memberName;
        case "endorsementMobileNumber":
          return endorsementMobileNumber;
        case "endorsementEmail":
          return endorsementEmail;
        default:
          return "";
      }
    } else if (pageType === "proposals") {
      switch (selectedOption) {
        case "proposalMobileNumber":
          return proposalMobileNumber;
        case "proposalNumber":
          return proposalNumber;
        case "proposalName":
          return proposalName;
        case "proposalLeadID":
          return proposalLeadId;
        case "proposalEmailID":
          return proposalEmailId;
        case "proposalStatus":
          return proposalStatus;
        default:
          return "";
      }
    } else if (pageType === "quotes") {
      switch (selectedOption) {
        case "proposerMobileNumber":
          return quoteMobileNumber;
        case "proposalName":
          return quoteProposerName;
        case "proposerNumber":
          return quoteProposalNumber;
        case "quoteId":
          return quoteId;
        default:
          return "";
      }
    }

    return "";
  };

  return (
    <View style={styles.searchAndQuickFilterContainer}>
      <View>
        <View style={styles.outerContainer}>
          {/* Search Input */}
          <View style={styles.mainContainer}>
            <MAGNIFY_ICON />
            <TextInput
              ref={inputRef}
              style={styles.inputField}
              placeholder={
                selectedOption ? `Enter ${getOptionName()}` : "Search"
              }
              placeholderTextColor="#797979"
              onChangeText={handleSearchChange}
              value={getInputValue()}
              onSubmitEditing={isSearchEnabled ? handleSubmit : null}
            />

            {/* Dropdown */}
            <View
              style={{
                height: verticalScale(35),
                width: scale(45),
                justifyContent: "center",
                // borderWidth: 1,
              }}
            >
              <DropdownComponent
                options={options}
                selectedValue={selectedOption}
                onValueChange={handleDropdownChange}
                scrollOffset={0}
                hidePlaceHolder={true}
              />
            </View>
          </View>

          {/* Filter Button */}
          <TouchableOpacity
            style={[
              styles.filterButton,
              { backgroundColor: selectedCount === 0 ? "#fff" : "#c7222a" },
            ]}
            onPress={onpressFilter}
          >
            {selectedCount !== 0 ? <FILTER_WHITE_ICON /> : <FILTER_ICON />}
            <Text
              style={[
                styles.filterText,
                { color: selectedCount === 0 ? "#c7222a" : "#fff" },
              ]}
            >
              Filters
            </Text>
            <Text style={{ color: selectedCount === 0 ? "#c7222a" : "#fff" }}>
              ({selectedCount})
            </Text>
          </TouchableOpacity>
          {(pageType === "leads" ||
            pageType === "endorsements" ||
            pageType === "claims") && (
            <TouchableOpacity
              style={styles.downloadButton}
              onPress={handlebulkDownload}
            >
              <DOWNLOAD_ICON
                height={moderateScale(21)}
                width={moderateScale(21)}
              />
            </TouchableOpacity>
          )}
        </View>
        {validationError ? (
          <Text style={styles.errorText}>{validationError}</Text>
        ) : (
          <Text style={styles.errorText}> </Text>
        )}
      </View>

      {/* Quick Filters */}
      <View style={styles.quickFilterContainer}>
        <Text style={styles.quickfilterText}>Quick filters</Text>
        <View style={styles.QuickFilters}>
          <FilterSlide
            data={data}
            onFilterChange={handleFilterPress}
            uiStatus={uiStatus}
          />
        </View>
      </View>
    </View>
  );
}
