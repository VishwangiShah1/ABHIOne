import { useIsFocused } from "@react-navigation/native";
import React, { useCallback, useEffect, useState } from "react";
import { FlatList, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import QuickFilter from "../../components/Filter/QuickFilter";
import SearchBar from "../../components/Filter/SearchBar";
import HeaderWithouIcon from "../../components/Header/HeaderWithouIcon";
import Loader from "../../components/Loader";
import Pagination from "../../components/Pagination/Pagination";
import { scale, verticalScale } from "../../res/scaling-utils";
import NoData from "../Leads/MyLeads/NoDataComponent";
import { styles } from "./styles.js";

import { AgentCodeState } from "../../../apollo/GlobalState";
import FILTER_ICON from "../../assets/AllQuotes/Filter.svg";
import FilterBottomSheet from "../../components/Filter/FilterBottomSheet";
import TwoColumnMultiSelect from "../../components/Filter/TwoColumnMultiSelect";
import OverlayLoadingComponent from "../../components/OverlayLoadingComponent/index.jsx";
import RenewalCard from "../../components/Renewal/RenewalCard";
import DateInput from "../../components/TextInputUIs/DateInput";
import { getProductList, getRenewalList } from "./api";
import GenericButton from "../../components/ButtonsUIs/GenericButton.jsx";
import NoDataFoundPage from "../../components/noDataFound/NoDataFoundPage.jsx";
import { gaEventClickName, gaEventName } from "../../utils/stringConstants.js";
import { gaCustomEvent } from "../../utils/commonFunctions.js";

export default function Renewal({ route }) {
  const [localStatus, setLocalStatus] = useState("");

  useEffect(() => {
    setLocalStatus(route?.params?.dueStatus || "");
  }, [route?.params]);

  const [optionLoading, setOptionLoading] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [renewalsData, setRenewalsData] = useState([]);
  const [refreshing, setRefreshing] = useState(false);
  const [totalRecords, setTotalRecords] = useState(0);
  const [renewalListPayload, setRenewalListPayload] = useState({
    agentCode: AgentCodeState(),
    productName: "",
    policyType: "",
    startDate: null,
    endDate: null,
    pageNumber: 1,
    pageSize: 10,
    filterType: "all",
    searchString: "",
    searchColumn: "",
    autoDebit: "",
    tenure: "",
  });
  const isFocused = useIsFocused();
  const [searchState, setSearchState] = useState({
    selectedType: "",
    isDropdownVisible: false,
    searchValue: "",
  });
  const [openFilter, setOpenFilter] = useState(false);
  const [selectedFilters, setSelectedFilters] = useState("");
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [appliedFilterCount, setAppliedFilterCount] = useState(0);
  const [productNameFilter, setProductNameFilter] = useState("");
  const [autoDebitFilter, setAutoDebitFilter] = useState("");
  const [tenureFilter, setTenureFilter] = useState("");
  const [errors, setErrors] = useState({});
  const [filtersInitialized, setFiltersInitialized] = useState(false);

  const [policyTypes] = useState([
    { label: "Multi Individual", value: "Multi Individual" },
    { label: "Family Floater", value: "Family Floater" },
  ]);

  const [productList, setProductList] = useState([]);

  const [autoDebit] = useState([
    { label: "Yes", value: "True" },
    { label: "No", value: "False" },
  ]);

  const [tenure] = useState([
    { label: "1 Year", value: "1" },
    { label: "2 Year", value: "2" },
    { label: "3 Year", value: "3" },
  ]);

  useEffect(() => {
    const fetchProductList = async () => {
      const payload = { agentCode: AgentCodeState() };
      const data = await getProductList(payload);

      const transformedData = data?.map((item) => ({
        label: item,
        value: item,
      }));

      setProductList(transformedData);
    };

    fetchProductList();
  }, []);

  const handleSearch = (value) => {
    const searchKeyMapping = {
      "Mobile Number": "mobileNumber",
      "Proposer Name": "proposer",
      "Policy Number": "policyNumber",
      Email: "email",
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
      setRenewalListPayload((prevPayload) => {
        return {
          ...prevPayload,
          ...(value !== "Clear" && {
            searchString: searchState.searchValue,
            searchColumn: keyToUpdate,
          }),
          pageNumber: 1,
        };
      });
      setErrors({});
    }
  };

  const handleFilterChange = (filterType, count) => {
    gaCustomEvent(gaEventName.RenewalsFilterTabClick, {
      button_type: gaEventClickName.FilterClick,
      filter_name: filterType || "All",
      number_of_claims: count || 0,
    });
    setRenewalListPayload((prev) => ({
      ...prev,
      filterType,
      pageNumber: 1,
    }));
  };

  const handlePageChange = (page) => {
    setRenewalListPayload((prev) => ({
      ...prev,
      pageNumber: page,
    }));
  };

  const handleMainFilterChange = () => {
    let count = totalFilterApplied();
    setRenewalListPayload((prev) => ({
      ...prev,
      endDate,
      startDate,
      productName: productNameFilter,
      policyType: selectedFilters,
      autoDebit: autoDebitFilter,
      tenure: tenureFilter,
      pageNumber: 1,
    }));
    setAppliedFilterCount(count);
    setOpenFilter(!openFilter);
  };

  const handleClearMainFilterChange = () => {
    setStartDate(null);
    setEndDate(null);
    setSelectedFilters("");
    setProductNameFilter("");
    setAppliedFilterCount(0);
    setAutoDebitFilter("");
    setTenureFilter("");
    setRenewalListPayload((prev) => ({
      ...prev,
      endDate: null,
      startDate: null,
      requestType: "",
      productName: "",
      policyType: "",
      autoDebit: "",
      tenure: "",
      pageNumber: 1,
    }));
    setOpenFilter(!openFilter);
  };

  const handleCloseMainFilter = () => {
    if (appliedFilterCount === 0) {
      setStartDate(null);
      setEndDate(null);
      setSelectedFilters("");
    }
    setOpenFilter(false);
  };

  const totalFilterApplied = () => {
    let count = 0;
    if (selectedFilters) {
      count += selectedFilters.split(",").filter(Boolean).length;
    }
    if (productNameFilter) {
      count += productNameFilter.split(",").filter(Boolean).length;
    }
    if (startDate) count++;
    if (endDate) count++;
    if (autoDebitFilter) {
      count += autoDebitFilter.split(",").filter(Boolean).length;
    }
    if (tenureFilter) {
      count += tenureFilter.split(",").filter(Boolean).length;
    }

    return count;
  };

  const fetchRenewals = async () => {
    setIsLoading(true);
    try {
      const renewals = await getRenewalList(renewalListPayload);

      setRenewalsData(renewals || []);

      const totalRecordsCount = (() => {
        if (!renewals || typeof renewals !== "object") return 0;

        if (
          renewals.hasOwnProperty("totalRecords") &&
          renewalListPayload?.filterType === "all"
        ) {
          return renewals.totalRecords || 0;
        }
        if (
          renewals.hasOwnProperty("expiredCount") &&
          renewalListPayload?.filterType === "ExpiredPolicies"
        ) {
          return renewals.expiredCount || 0;
        }
        if (
          renewals.hasOwnProperty("expiringIn30To60DaysCount") &&
          renewalListPayload?.filterType === "30-60Days"
        ) {
          return renewals.expiringIn30To60DaysCount || 0;
        }
        if (
          renewals.hasOwnProperty("expiringInLessThan30DaysCount") &&
          renewalListPayload?.filterType === "<30DaysExpired"
        ) {
          return renewals.expiringInLessThan30DaysCount || 0;
        }
        if (
          renewals.hasOwnProperty("lapsedCount") &&
          renewalListPayload?.filterType === "Lapsed"
        ) {
          return renewals.lapsedCount || 0;
        }
        if (
          renewals.hasOwnProperty("dueTodayCount") &&
          renewalListPayload?.filterType === "dueToday"
        ) {
          return renewals.dueTodayCount || 0;
        }

        return 0;
      })();

      setTotalRecords(totalRecordsCount);
    } catch (error) {
      console.error("Error fetching renewals:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const renderRenewalCard = ({ item }) => {
    return (
      <View style={{ marginBottom: 4 }}>
        <RenewalCard
          policies={item}
          optionLoading={optionLoading}
          setOptionLoading={setOptionLoading}
        />
      </View>
    );
  };

  const onRefresh = async () => {
    setRefreshing(true);
    try {
      await fetchRenewals();
    } catch (error) {
      console.error("Error during refresh:", error);
    } finally {
      setRefreshing(false);
    }
  };

  const renewalsQuickFilters = [
    { label: "All", count: renewalsData?.totalRecords || 0, value: "all" },
    {
      label: "In Grace",
      count: renewalsData?.expiredCount || 0,
      value: "ExpiredPolicies",
    },
    {
      label: "< 30 days",
      count: renewalsData?.expiringInLessThan30DaysCount || 0,
      value: "<30DaysExpired",
    },
    {
      label: "30-60 days",
      count: renewalsData?.expiringIn30To60DaysCount || 0,
      value: "30-60Days",
    },
    {
      label: "Expired",
      count: renewalsData?.lapsedCount || 0,
      value: "Lapsed",
    },
    {
      label: "DueToday",
      count: renewalsData?.dueTodayCount || 0,
      value: "dueToday",
    },
    {
      label: "Renewed",
      count: renewalsData?.renewedCount || 0,
      value: "Renewed",
    },
  ];

  useEffect(() => {
    let filterTypeValue = "all";

    switch (localStatus) {
      case "Due Today":
        filterTypeValue = "dueToday";
        break;
      case "End of Grace Period Today":
      case "In Grace":
        filterTypeValue = "ExpiredPolicies";
        break;
      case "Due in 30 Days":
        filterTypeValue = "<30DaysExpired";
        break;
      case "Due in 60 Days":
        filterTypeValue = "30-60Days";
        break;
      case "Expired":
        filterTypeValue = "Lapsed";
        break;
      default:
        filterTypeValue = "all";
    }

    const updatedPayload = {
      filterType: filterTypeValue,
      productName: "",
      policyType: "",
      autoDebit: "",
      tenure: "",
      pageNumber: 1,
    };

    setRenewalListPayload((prev) => ({
      ...prev,
      ...updatedPayload,
    }));

    setFiltersInitialized(true);
  }, [localStatus]);

  useEffect(() => {
    if (filtersInitialized) {
      fetchRenewals();
    }
  }, [filtersInitialized, renewalListPayload]);

  // useEffect(() => {
  //   console.log("startDate-->", startDate);
  //   console.log("EndDate-->", endDate);
  // }, [startDate, endDate]);

  const searchRenewalType = [
    "Mobile Number",
    "Proposer Name",
    "Policy Number",
    "Email",
  ];

  const validationRules = {
    "Mobile Number": {
      regex: /^[6-9][0-9]{9}$/,
      keyboardType: "phone-pad",
      maxLength: 10,
    },
    "Proposer Name": {
      regex: /^\s*[a-zA-Z]+(\s+[a-zA-Z]+)*\s{0,100}$/,
      keyboardType: "default",
      maxLength: 100,
    },
    "Policy Number": {
      regex: /^\s*[0-9]{2}-[0-9]{2}-[0-9]{7}-[0-9]{2,}\s*$/,
      keyboardType: "default",
      maxLength: 20,
    },
    Email: {
      regex: /^\s*[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}\s*$/,
      keyboardType: "email-address",
      maxLength: 50,
    },
  };

  useEffect(() => {
    if (!isFocused) {
      setRenewalsData([]);
      setTotalRecords(0);
      setRenewalListPayload({
        agentCode: AgentCodeState(),
        productName: "",
        policyType: "",
        startDate: null,
        endDate: null,
        pageNumber: 1,
        pageSize: 10,
        filterType: "all",
        searchString: "",
        searchColumn: "",
        autoDebit: "",
        tenure: "",
      });
      setSearchState({
        selectedType: "",
        isDropdownVisible: false,
        searchValue: "",
      });
      setStartDate(null);
      setEndDate(null);
      setSelectedFilters("");
      setProductNameFilter("");
      setAppliedFilterCount(0);
      setAutoDebitFilter("");
      setTenureFilter("");
      setOpenFilter(false);
      setLocalStatus("");
    }
  }, [isFocused]);

  return (
    <SafeAreaView style={styles.safeAreaView}>
      <View style={styles.headerWrapper}>
        <HeaderWithouIcon title={"Renewal"} />
      </View>
      <OverlayLoadingComponent isVisible={optionLoading} />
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
            searchTypes={searchRenewalType}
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
                <Text style={styles.filterSubHeaderText}>Auto-debit</Text>
                <TwoColumnMultiSelect
                  data={autoDebit}
                  selectedValues={autoDebitFilter}
                  onSelect={setAutoDebitFilter}
                />
              </View>
              <View style={{ gap: verticalScale(12) }}>
                <Text style={styles.filterSubHeaderText}>Tenure</Text>
                <TwoColumnMultiSelect
                  data={tenure}
                  selectedValues={tenureFilter}
                  onSelect={setTenureFilter}
                />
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
                  data={policyTypes}
                  selectedValues={selectedFilters}
                  onSelect={setSelectedFilters}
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
          selectedFilter={renewalListPayload.filterType}
          filters={renewalsQuickFilters}
        />
        <View style={{ flex: 1 }}>
          {isLoading ? (
            <Loader loading={true} text={"Loading Renewals..."} />
          ) : renewalsData?.length === 0 ? (
            <NoDataFoundPage />
          ) : renewalsData?.renewalsList?.length === 0 ? (
            <NoDataFoundPage />
          ) : (
            <FlatList
              data={renewalsData?.renewalsList}
              ItemSeparatorComponent={() => (
                <View style={{ height: verticalScale(10) }} />
              )}
              // keyExtractor={(item) => item?.policyNumber?.toString()}
              renderItem={renderRenewalCard}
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
              currentPage={renewalListPayload.pageNumber}
              totalPages={Math.ceil(totalRecords / 10)}
              onPageChange={handlePageChange}
            />
          </View>
        )}
      </View>
    </SafeAreaView>
  );
}
