import { useIsFocused, useNavigation } from "@react-navigation/native";
import * as FileSystem from "expo-file-system";
import * as Sharing from "expo-sharing";
import React, { useCallback, useEffect, useState } from "react";
import { FlatList, Platform, Text, TouchableOpacity, View } from "react-native";
import Toast from "react-native-toast-message";
import { AgentCodeState } from "../../../apollo/GlobalState";
import FILTER_ICON from "../../assets/AllQuotes/Filter.svg";
import FilterBottomSheet from "../../components/Filter/FilterBottomSheet";
import QuickFilter from "../../components/Filter/QuickFilter";
import SearchBar from "../../components/Filter/SearchBar";
import TwoColumnMultiSelect from "../../components/Filter/TwoColumnMultiSelect";
import { filterOptionsData } from "../../components/Filter/data";
import Loader from "../../components/Loader";
import Pagination from "../../components/Pagination/Pagination";
import DateInput from "../../components/TextInputUIs/DateInput";
import { scale, verticalScale } from "../../res/scaling-utils";
import NoData from "../Leads/MyLeads/NoDataComponent";
import MoreOptionBottomsheet from "./MoreOptionBottomsheet";
import {
  downloadProposalPdf,
  fetchProductList,
  fetchShareProposals,
  getProposalsList,
} from "./ProposalsAPI";
import ProposalsCard from "./ProposalsCard";
import { styles } from "./style";
import GenericButton from "../../components/ButtonsUIs/GenericButton";
import NoDataFoundPage from "../../components/noDataFound/NoDataFoundPage";
import { gaEventClickName, gaEventName } from "../../utils/stringConstants";
import { gaCustomEvent } from "../../utils/commonFunctions";

export default function Proposals({
  setIsDownloading,
  filteredTimeFrame,
  status,
  DashboardSearchValue,
  setLocalStatus,
  setLocalFilteredTimeFrame,
}) {
  // const [optionLoading, setOptionLoading] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [proposalsData, setProposalsData] = useState([]);
  const [refreshing, setRefreshing] = useState(false);
  const [totalRecords, setTotalRecords] = useState(0);
  const [proposalsPayload, setProposalsPayload] = useState({
    proposer: "",
    productVarientName: "",
    proposalNumber: "",
    applicationNumber: "",
    agentCode: AgentCodeState(),
    policyType: "",
    paymentMethod: "",
    proposalStatus: "",
    startDate: null,
    endDate: null,
    pageNumber: 1,
    pageSize: 10,
    mobileNumber: "",
    filterType: "all",
    email: "",
    leadId: "",
  });
  const isFocused = useIsFocused();
  const [searchState, setSearchState] = useState({
    selectedType: "",
    isDropdownVisible: false,
    searchValue: "",
  });
  const [openFilter, setOpenFilter] = useState(false);
  const [selectedFilters, setSelectedFilters] = useState("");
  const [paymentFilters, setPaymentFilters] = useState("");
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [appliedFilterCount, setAppliedFilterCount] = useState(0);
  const [productNameFilter, setProductNameFilter] = useState("");
  const [moreOptionModal, setMoreOptionModal] = useState(false);
  const [selectedShareItem, setSelectedShareItem] = useState(null);
  const [shareProposalsData, setShareProposalsData] = useState([]);
  const navigation = useNavigation();

  const [productList, setProductList] = useState([]);
  const [errors, setErrors] = useState({});
  const [filtersInitialized, setFiltersInitialized] = useState(false);

  useEffect(() => {
    const fetchProductLists = async () => {
      const payload = { agentCode: AgentCodeState() };
      const data = await fetchProductList(payload);

      const transformedData = data?.map((item) => ({
        label: item.productName,
        value: item.productName,
      }));

      setProductList(transformedData);
    };

    fetchProductLists();
  }, []);

  useEffect(() => {
    const hasStatus = !!status;
    const hasSearchValue = !!DashboardSearchValue;

    const currentDate = new Date();
    let DashboardStartDate = new Date(currentDate);

    switch (filteredTimeFrame) {
      case "Last7Days":
        DashboardStartDate.setDate(currentDate.getDate() - 7);
        break;
      case "Monthly":
        DashboardStartDate.setMonth(currentDate.getMonth() - 1);
        break;
      case "Quaterly":
        DashboardStartDate.setMonth(currentDate.getMonth() - 3);
        break;
      case "Yearly":
        DashboardStartDate.setFullYear(currentDate.getFullYear() - 1);
        break;
      default:
        DashboardStartDate = null;
    }

    const formatDate = (date) => date?.toISOString().split("T")[0];
    const endDateFormatted =
      filteredTimeFrame !== "" ? formatDate(currentDate) : null;
    const startDateFormatted = formatDate(DashboardStartDate);

    let updatedPayload = {
      ...proposalsPayload,
      pageNumber: 1,
    };

    if (hasStatus) {
      updatedPayload = {
        ...updatedPayload,
        startDate: startDateFormatted,
        endDate: endDateFormatted,
        proposalStatus: status,
      };

      setStartDate(startDateFormatted);
      setEndDate(endDateFormatted);

      const count = [startDateFormatted, endDateFormatted].filter(
        Boolean
      ).length;
      setAppliedFilterCount(count);

      setSearchState((prev) => ({
        ...prev,
        selectedType: "Proposal Status",
        searchValue: status,
      }));
    }

    if (hasSearchValue) {
      updatedPayload = {
        ...updatedPayload,
        proposalNumber: DashboardSearchValue,
        pageNumber: 1,
      };

      setSearchState((prev) => ({
        ...prev,
        selectedType: "proposal Number",
        searchValue: DashboardSearchValue,
      }));
    }

    setProposalsPayload(updatedPayload);
    setFiltersInitialized(true);
  }, [status, DashboardSearchValue, filteredTimeFrame]);

  useEffect(() => {
    if (filtersInitialized) {
      fetchProposals();
    }
  }, [proposalsPayload, filtersInitialized]);

  //  useEffect(() => {
  //   if (isFocused) {
  //     fetchProposals();
  //   }
  // }, [isFocused, proposalsPayload]);

  const handleSearch = (value) => {
    const searchKeyMapping = {
      "Lead ID": "leadId",
      "Email ID": "email",
      "Proposer Name": "proposer",
      "Proposal Status": "proposalStatus",
      "proposal Number": "proposalNumber",
      "Application Number": "applicationNumber",
      "Mobile Number": "mobileNumber",
      "Payment Method": "paymentMethod",
    };

    if (
      Object.values(errors).some((error) => error && error.trim() !== "") &&
      value !== "Clear"
    ) {
      Toast.show({
        position: "bottom",
        type: "error",
        text1: "Invalid Search Input",
        visibilityTime: 3000,
        bottomOffset: 120,
        swipeable: false,
      });
      return;
    }

    const keyToUpdate = searchKeyMapping[searchState.selectedType];

    if (keyToUpdate) {
      setProposalsPayload((prevPayload) => {
        // Reset all search type states keys to empty strings
        const resetPayload = Object.keys(searchKeyMapping).reduce(
          (acc, key) => {
            const mappedKey = searchKeyMapping[key];
            acc[mappedKey] = "";
            return acc;
          },
          {}
        );

        return {
          ...prevPayload,
          ...resetPayload,
          ...(value !== "Clear" && { [keyToUpdate]: searchState.searchValue }),
          pageNumber: 1,
        };
      });
      setErrors({});
    }
  };

  const handleFilterChange = (filterType, count) => {
    gaCustomEvent(gaEventName.MyProposalsFilterTabClick, {
      button_type: gaEventClickName.FilterClick,
      filter_name: filterType || "All",
      number_of_claims: count || 0,
    });
    setProposalsPayload((prev) => ({
      ...prev,
      filterType,
      pageNumber: 1,
    }));
  };

  const handlePageChange = (page) => {
    setProposalsPayload((prev) => ({
      ...prev,
      pageNumber: page,
    }));
  };

  const handleMainFilterChange = () => {
    let count = totalFilterApplied();
    setProposalsPayload((prev) => ({
      ...prev,
      endDate,
      startDate,
      productVarientName: productNameFilter,
      policyType: selectedFilters,
      paymentMethod: paymentFilters,
      pageNumber: 1,
    }));
    setAppliedFilterCount(count);
    setOpenFilter(!openFilter);
  };

  const handleClearMainFilterChange = () => {
    setStartDate(null);
    setEndDate(null);
    setSelectedFilters("");
    setPaymentFilters("");
    setProductNameFilter("");
    setAppliedFilterCount(0);
    setProposalsPayload((prev) => ({
      ...prev,
      endDate: null,
      startDate: null,
      requestType: "",
      productVarientName: "",
      policyType: "",
      paymentMethod: "",
      pageNumber: 1,
    }));
    setOpenFilter(!openFilter);
  };

  const handleCloseMainFilter = () => {
    if (appliedFilterCount === 0) {
      setStartDate(null);
      setEndDate(null);
      setSelectedFilters("");
      setPaymentFilters("");
    }
    setOpenFilter(false);
  };

  const totalFilterApplied = () => {
    let count = 0;
    if (selectedFilters) {
      count += selectedFilters.split(",").filter(Boolean).length;
    }
    if (paymentFilters) {
      count += paymentFilters.split(",").filter(Boolean).length;
    }
    if (productNameFilter) {
      count += productNameFilter.split(",").filter(Boolean).length;
    }
    if (startDate) count++;
    if (endDate) count++;

    return count;
  };

  const fetchProposals = async () => {
    setIsLoading(true);
    try {
      const Proposals = await getProposalsList(proposalsPayload);

      setProposalsData(Proposals || []);

      const totalRecordsCount = (() => {
        if (!Proposals || typeof Proposals !== "object") return 0;

        if (
          Proposals.hasOwnProperty("totalRecords") &&
          proposalsPayload?.filterType === "all"
        ) {
          return Proposals.totalRecords || 0;
        }
        if (
          Proposals.hasOwnProperty("createdInLessThan30DaysCount") &&
          proposalsPayload?.filterType === "<30DaysCreated"
        ) {
          return Proposals.createdInLessThan30DaysCount || 0;
        }
        if (
          Proposals.hasOwnProperty("createdIn30To60DaysCount") &&
          proposalsPayload?.filterType === "30-60DaysCreated"
        ) {
          return Proposals.createdIn30To60DaysCount || 0;
        }
        if (
          Proposals.hasOwnProperty("createdIn60To90DaysCount") &&
          proposalsPayload?.filterType === "60-90DaysCreated"
        ) {
          return Proposals.createdIn60To90DaysCount || 0;
        }

        return 0;
      })();

      setTotalRecords(totalRecordsCount);
    } catch (error) {
      console.error("Error fetching Proposals:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    try {
      await fetchProposals();
    } catch (error) {
      console.error("Error during refresh:", error);
    } finally {
      setRefreshing(false);
    }
  };

  const proposalsQuickFilters = [
    {
      label: "All",
      count: proposalsData?.totalRecords || 0,
      value: "all",
    },
    {
      label: "< 30 Days",
      count: proposalsData?.createdInLessThan30DaysCount || 0,
      value: "<30DaysCreated",
    },
    {
      label: " 30-60 days",
      count: proposalsData?.createdIn30To60DaysCount || 0,
      value: "30-60DaysCreated",
    },
    {
      label: "60-90 days",
      count: proposalsData?.createdIn60To90DaysCount || 0,
      value: "60-90DaysCreated",
    },
  ];

  const searchProposalsType = [
    "Lead ID",
    "Email ID",
    "Proposer Name",
    "Proposal Status",
    "proposal Number",
    "Application Number",
    "Mobile Number",
    "Payment Method",
  ];

  const validationRules = {
    "Lead ID": {
      regex: /^[A-Z0-9/\s]*$/,
      keyboardType: "default",
      maxLength: 20,
    },
    "Email ID": {
      regex: /^\s*[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}\s*$/,
      keyboardType: "email-address",
      maxLength: 50,
    },
    "Proposer Name": {
      regex: /^\s*[a-zA-Z]+(\s+[a-zA-Z]+)*\s{0,100}$/,
      keyboardType: "default",
      maxLength: 100,
    },
    "Proposal Status": {
      regex: /^[a-zA-Z&\s]+$/, // Assuming status names contain only letters and spaces
      keyboardType: "default",
      maxLength: 20,
    },
    "Payment Method": {
      regex: /^[a-zA-Z&\s]+$/, // Assuming status names contain only letters and spaces
      keyboardType: "default",
      maxLength: 20,
    },
    "Proposal Number": {
      regex: /^[A-Z0-9/\s]*$/, // Assuming it's alphanumeric with `/` and `-`
      keyboardType: "default",
      maxLength: 20,
    },
    "Application Number": {
      regex: /^[A-Z0-9/\s]*$/, // Assuming similar to proposal number
      keyboardType: "default",
      maxLength: 20,
    },
    "Mobile Number": {
      regex: /^[6-9][0-9]{9}$/,
      keyboardType: "numeric",
      maxLength: 10,
    },
  };

  useEffect(() => {
    if (!isFocused) {
      setProposalsData([]);
      setTotalRecords(0);
      setProposalsPayload({
        proposer: "",
        productVarientName: "",
        proposalNumber: "",
        applicationNumber: "",
        agentCode: AgentCodeState(),
        policyType: "",
        paymentMethod: "",
        proposalStatus: "",
        startDate: null,
        endDate: null,
        pageNumber: 1,
        pageSize: 10,
        mobileNumber: "",
        filterType: "all",
        email: "",
        leadId: "",
      });
      setSearchState({
        selectedType: "",
        isDropdownVisible: false,
        searchValue: "",
      });
      setStartDate(null);
      setEndDate(null);
      setSelectedFilters("");
      setPaymentFilters("");
      setAppliedFilterCount(0);
      setProductNameFilter("");
      setOpenFilter(false);
      setLocalStatus("");
      setLocalFilteredTimeFrame("");
    }
  }, [isFocused]);

  const handleDownload = async (proposalNumber) => {
    const payload = {
      proposalID: proposalNumber,
      generationType: "",
      isDownload: "",
      isProposal: true,
    };

    try {
      setIsDownloading(true);
      const response = await downloadProposalPdf(payload);

      if (response) {
        const base64Data = JSON.parse(JSON.parse(response.data)).byteArray;

        if (!base64Data) {
          throw new Error("Base64 data is invalid or missing");
        }

        const filename = `${proposalNumber}.pdf`;
        const uri = `${FileSystem.documentDirectory}${filename}`;

        await FileSystem.writeAsStringAsync(uri, base64Data, {
          encoding: FileSystem.EncodingType.Base64,
        });
        setIsDownloading(false);

        console.log("Proposal saved to temporary path:", uri);

        if (Platform.OS === "android") {
          const permissions =
            await FileSystem.StorageAccessFramework.requestDirectoryPermissionsAsync();

          if (permissions.granted) {
            const directoryUri = permissions.directoryUri;
            await FileSystem.StorageAccessFramework.createFileAsync(
              directoryUri,
              filename,
              "application/pdf"
            )
              .then(async (fileUri) => {
                await FileSystem.writeAsStringAsync(fileUri, base64Data, {
                  encoding: FileSystem.EncodingType.Base64,
                });

                console.log("File saved to storage:", fileUri);

                Toast.show({
                  type: "success",
                  position: "bottom",
                  text1: "File saved successfully!",
                  text2: `Saved at ${fileUri}`,
                  visibilityTime: 3000,
                  bottomOffset: 120,
                  swipeable: false,
                });
              })
              .catch((error) => {
                console.error("Error while saving file:", error);
                throw new Error("Failed to save file to storage.");
              });
          } else {
            console.warn("Permission denied. Sharing file instead.");

            await Sharing.shareAsync(uri);
          }
        } else {
          await Sharing.shareAsync(uri);
        }
      } else {
        setIsDownloading(false);
        throw new Error(response?.message || "Failed to download proposal.");
      }
    } catch (error) {
      setIsDownloading(false);
      console.error("Error while downloading:", error.message);

      Toast.show({
        type: "error",
        position: "bottom",
        text1: "Download failed!",
        text2: error.message || "An unexpected error occurred.",
        visibilityTime: 3000,
        bottomOffset: 120,
        swipeable: false,
      });
    }
  };

  const getShareProposals = async (item) => {
    const fullName = [item.firstName, item.lastName].filter(Boolean).join(" ");

    const payload = {
      emailId: item.proposerEmail || "",
      mobileNumber: item.mobileNo || "",
      name: `${item.firstName} ${item.lastName}`,
      agentCode: AgentCodeState() || "",
      proposalNumber: item?.proposalNumber || "",
      premiumAmount: item?.totalPremiumInt?.toString() || "0",
      productName: item?.productVarientName || "",
    };

    try {
      const data = await fetchShareProposals(payload);
      if (data) {
        console.log("Share Proposals data:", data);
        setShareProposalsData(data);
        Toast.show({
          type: "success",
          position: "bottom",
          text1: "Proposal Summary Info Shared successfully!",
          visibilityTime: 3000,
          bottomOffset: 120,
          swipeable: false,
        });
      } else {
        console.log("Unexpected response structure:", data);
      }
    } catch (error) {
      console.error("Error Fetching fetchShareProposals data:", error);
    }
  };

  const handleShareOption = (item) => {
    setSelectedShareItem(item);
    setMoreOptionModal(true);
  };

  const renderProposalsCard = ({ item }) => {
    const redirectProposalJourney = () => {
      navigation.navigate("ProposalJourney", {
        partnerId: item?.partnerId,
        productId: item?.productId,
        formId: item?.formId,
        proposalNumber: item?.proposalNumber,
        isLead: false,
        currentFormSequence: item?.formSequence,
        leadId: item?.leadId,
      });
    };

    return (
      <ProposalsCard
        ProposalsData={item}
        handleDownload={() => handleDownload(item?.proposalNumber)}
        handleShareOption={() => handleShareOption(item)}
        redirectProposalJourney={redirectProposalJourney}
      />
    );
  };

  return (
    <View style={{ flex: 1, gap: verticalScale(10) }}>
      <View
        style={{
          height: verticalScale(43),
          zIndex: 99,
          flexDirection: "row",
          gap: scale(10),
        }}
      >
        <SearchBar
          searchTypes={searchProposalsType}
          searchState={searchState}
          setSearchState={setSearchState}
          onSearch={handleSearch}
          setErrors={setErrors}
          validationRules={validationRules}
        />
        <View
          style={{
            gap: scale(10),
            flexDirection: "row",
            justifyContent: "flex-end",
          }}
        >
          <TouchableOpacity
            style={styles.icon1}
            onPress={() => setOpenFilter(!openFilter)}
          >
            <View style={styles.iconWithBadge}>
              <FILTER_ICON height={verticalScale(20)} width={scale(20)} />
              {appliedFilterCount > 0 && (
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>{appliedFilterCount}</Text>
                </View>
              )}
            </View>
          </TouchableOpacity>
          <FilterBottomSheet
            openModal={openFilter}
            setOpenModal={setOpenFilter}
            handleApply={handleMainFilterChange}
            handleClear={handleClearMainFilterChange}
            handleClose={handleCloseMainFilter}
            fotterComponent={
              <View style={styles.footerContainer}>
                <View style={{ flex: 1 }}>
                  <GenericButton
                    title={"Clear"}
                    onPress={handleClearMainFilterChange}
                    mainContainerStyle={styles.buttonContainer}
                    backgroundColor="#E6E6E6"
                    textColor="#C7222A"
                    paddingVertical={"none"}
                  />
                </View>
                <View style={{ flex: 1 }}>
                  <GenericButton
                    title={"Apply"}
                    mainContainerStyle={styles.buttonContainer}
                    onPress={handleMainFilterChange}
                    paddingVertical={"none"}
                  />
                </View>
              </View>
            }
          >
            <View style={{ gap: verticalScale(12) }}>
              <Text style={styles.filterSubHeaderText}>Date Range</Text>
              <View style={styles.dateContainer}>
                <View style={styles.calenderContainer}>
                  <DateInput
                    placeholder="Start Date"
                    value={startDate}
                    onChangeText={(date) => setStartDate(date)}
                    selectedDate={startDate}
                    filter={true}
                    maximumDate={endDate}
                  />
                </View>
                <View style={styles.calenderContainer}>
                  <DateInput
                    placeholder="End Date"
                    value={endDate}
                    onChangeText={(date) => setEndDate(date)}
                    selectedDate={endDate}
                    filter={true}
                    minimumDate={startDate}
                  />
                </View>
              </View>
            </View>
            <View style={{ gap: verticalScale(12) }}>
              <Text style={styles.filterSubHeaderText}>Products</Text>
              <TwoColumnMultiSelect
                data={productList}
                selectedValues={productNameFilter}
                onSelect={setProductNameFilter}
              />
            </View>
            <View style={{ gap: verticalScale(12) }}>
              <Text style={styles.filterSubHeaderText}>Policy Type</Text>
              <TwoColumnMultiSelect
                data={filterOptionsData?.policyType}
                selectedValues={selectedFilters}
                onSelect={setSelectedFilters}
              />
            </View>
            <View style={{ gap: verticalScale(12) }}>
              <Text style={styles.filterSubHeaderText}>Payment Method</Text>
              <TwoColumnMultiSelect
                data={filterOptionsData?.paymentMethod}
                selectedValues={paymentFilters}
                onSelect={setPaymentFilters}
              />
            </View>
          </FilterBottomSheet>
        </View>
      </View>
      {errors[searchState?.selectedType] ? (
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>
            {errors[searchState?.selectedType]}
          </Text>
        </View>
      ) : null}
      <QuickFilter
        onFilterChange={handleFilterChange}
        selectedFilter={proposalsPayload.filterType}
        filters={proposalsQuickFilters}
      />
      <View style={{ flex: 1 }}>
        {isLoading ? (
          <Loader loading={true} text={"Loading Proposals..."} />
        ) : proposalsData?.proposalList?.length == 0 ? (
          <NoDataFoundPage />
        ) : (
          <FlatList
            data={proposalsData?.proposalList}
            ItemSeparatorComponent={() => (
              <View style={{ height: verticalScale(10) }} />
            )}
            keyExtractor={(item) => item?.policyNumber?.toString()}
            renderItem={renderProposalsCard}
            refreshing={refreshing}
            onRefresh={onRefresh}
            contentContainerStyle={{
              paddingBottom: verticalScale(10),
            }}
            showsVerticalScrollIndicator={false}
          />
        )}
      </View>
      {totalRecords > 0 && (
        <View style={{ paddingBottom: verticalScale(10) }}>
          <Pagination
            currentPage={proposalsPayload.pageNumber}
            totalPages={Math.ceil(totalRecords / 10)}
            onPageChange={handlePageChange}
          />
        </View>
      )}
      <MoreOptionBottomsheet
        openModal={moreOptionModal}
        setOpenModal={setMoreOptionModal}
        selectedShareItem={selectedShareItem}
        getShareProposals={getShareProposals}
      />
    </View>
  );
}
