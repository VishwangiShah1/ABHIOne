import React, { useCallback, useEffect, useState } from "react";
import { FlatList, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { AgentCodeState } from "../../../apollo/GlobalState";
import CustomersCard from "../../components/Customers/CustomersCard";
import SearchBar from "../../components/Filter/SearchBar";
import HeaderWithouIcon from "../../components/Header/HeaderWithouIcon";
import Loader from "../../components/Loader";
import { scale, verticalScale } from "../../res/scaling-utils";
import NoData from "../Leads/MyLeads/NoDataComponent";
import { fetchCustomersData, getProductList } from "./CustomersAPI";
import { styles } from "./style";

import { useIsFocused } from "@react-navigation/native";
import FILTER_ICON from "../../assets/AllQuotes/Filter.svg";
import FilterBottomSheet from "../../components/Filter/FilterBottomSheet";
import QuickFilter from "../../components/Filter/QuickFilter";
import TwoColumnMultiSelect from "../../components/Filter/TwoColumnMultiSelect";
import Pagination from "../../components/Pagination/Pagination";
import DateInput from "../../components/TextInputUIs/DateInput";
import GenericButton from "../../components/ButtonsUIs/GenericButton";
import NoDataFoundPage from "../../components/noDataFound/NoDataFoundPage";

export default function Customers({ route }) {
  const DashboardSearchValue = route?.params?.searchValue;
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
  const [totalRecords, setTotalRecords] = useState(0);
  const [errors, setErrors] = useState({});
  const [filtersInitialized, setFiltersInitialized] = useState(false);

  const [refreshing, setRefreshing] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [customerData, setCustomerData] = useState([]);
  const [customersPayload, setCustomersPayload] = useState({
    agentCode: AgentCodeState(),
    policyNumber: "",
    policyType: "",
    productName: "",
    applicationNumber: "",
    policyStatus: "",
    startDate: null,
    endDate: null,
    pageNumber: 1,
    pageSize: 10,
    receiptNo: "",
    name: "",
    emailID: "",
    mobileNumber: "",
    proposalNumber: "",
    pincode: "",
    filterType: "all",
  });
  const isFocused = useIsFocused();

  const [policyTypes] = useState([
    { label: "Multi Individual", value: "Multi Individual" },
    { label: "Family Floater", value: "Family Floater" },
  ]);

  const [productList, setProductList] = useState([]);

  const getCustomerData = async () => {
    try {
      setIsLoading(true);
      const customers = await fetchCustomersData(customersPayload);
      setCustomerData(customers || []);
      const totalRecordsCount = (() => {
        if (!customers || typeof customers !== "object") return 0;

        if (
          customers.hasOwnProperty("totalRecords") &&
          customersPayload?.filterType === "all"
        ) {
          return customers.totalRecords || 0;
        }
        return 0;
      })();

      setTotalRecords(totalRecordsCount);
    } catch (error) {
      console.log("error fetching the customers data", error.message);
      setCustomerData([]);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const fetchProductList = async () => {
      const payload = { agentCode: AgentCodeState() };
      const data = await getProductList(payload);

      const transformedData = data?.map((item) => ({
        label: item.productName,
        value: item.productName,
      }));

      setProductList(transformedData);
    };

    fetchProductList();
  }, []);

  const renderCustomersCard = ({ item }) => {
    return (
      <View style={{ marginBottom: verticalScale(16) }}>
        <CustomersCard customer={item} />
      </View>
    );
  };
  const onRefresh = async () => {
    setRefreshing(true);
    try {
      await getCustomerData();
    } catch (error) {
      console.error("Error during refresh:", error);
    } finally {
      setRefreshing(false);
    }
  };
  //   for filters

  const handleFilterChange = (filterType) => {
    setCustomersPayload((prev) => ({
      ...prev,
      filterType,
      pageNumber: 1,
    }));
  };

  const handlePageChange = (page) => {
    setCustomersPayload((prev) => ({
      ...prev,
      pageNumber: page,
    }));
  };

  const handleMainFilterChange = () => {
    let count = totalFilterApplied();
    setCustomersPayload((prev) => ({
      ...prev,
      endDate,
      startDate,
      productName: productNameFilter,
      policyType: selectedFilters,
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
    setCustomersPayload((prev) => ({
      ...prev,
      endDate: null,
      startDate: null,
      requestType: "",
      productName: "",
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

    return count;
  };

  useEffect(() => {
    if (DashboardSearchValue) {
      setSearchState((prev) => ({
        ...prev,
        selectedType: "Policy Number",
        searchValue: DashboardSearchValue,
      }));

      setCustomersPayload((prevPayload) => ({
        ...prevPayload,
        policyNumber: DashboardSearchValue,
        pageNumber: 1,
      }));
    }
    setFiltersInitialized(true);
  }, [DashboardSearchValue]);

  useEffect(() => {
    if (filtersInitialized) getCustomerData();
  }, [customersPayload, filtersInitialized]);

  // useEffect(() => {
  //   if (isFocused) getCustomerData();
  // }, [customersPayload, isFocused]);

  // start search
  const handleSearch = (value) => {
    const searchKeyMapping = {
      Name: "name",
      "Mobile Number": "mobileNumber",
      "Policy Number": "policyNumber",
      "Email ID": "emailID",
      "Application Number": "applicationNumber",
      "Policy Status": "policyStatus",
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
      setCustomersPayload((prevPayload) => {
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

  const searchRenewalType = [
    "Name",
    "Mobile Number",
    "Policy Number",
    "Email ID",
    "Application Number",
    "Policy Status",
  ];

  const validationRules = {
    Name: {
      regex: /^\s*[a-zA-Z]{1,20}(\s+[a-zA-Z]{1,20}){0,2}\s*$/,
      keyboardType: "default",
      maxLength: 50,
    },
    "Mobile Number": {
      regex: /^[6-9][0-9]{9}$/,
      keyboardType: "phone-pad",
      maxLength: 10,
    },
    "Policy Number": {
      regex: /^\s*[0-9]{2}-[0-9]{2}-[0-9]{7}-[0-9]{2,}\s*$/,
      keyboardType: "default",
      maxLength: 20,
    },
    "Email ID": {
      regex: /^\s*[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}\s*$/,
      keyboardType: "email-address",
      maxLength: 50,
    },
    "Application Number": {
      regex: /^[A-Z0-9/\s]*$/,
      keyboardType: "default",
      maxLength: 20,
    },
    "Proposal Status": {
      regex: /^[a-zA-Z\s]+$/,
      keyboardType: "default",
      maxLength: 20,
    },
  };

  const customersQuickFilters = [
    { label: "All", count: customerData.totalRecords || 0, value: "all" },
  ];
  useEffect(() => {
    if (!isFocused) {
      setCustomerData([]);
      setTotalRecords(0);
      setCustomersPayload({
        agentCode: AgentCodeState(),
        policyNumber: "",
        policyType: "",
        productName: "",
        applicationNumber: "",
        policyStatus: "",
        startDate: null,
        endDate: null,
        pageNumber: 1,
        pageSize: 10,
        receiptNo: "",
        name: "",
        emailID: "",
        mobileNumber: "",
        proposalNumber: "",
        pincode: "",
        filterType: "all",
      });
      setSearchState({
        selectedType: "",
        isDropdownVisible: false,
        searchValue: "",
      });
      setStartDate(null);
      setEndDate(null);
      setSelectedFilters("");
      setAppliedFilterCount(0);
      setOpenFilter(false);
    }
  }, [isFocused]);

  return (
    <SafeAreaView style={styles.safeAreaView}>
      <View style={styles.headerWrapper}>
        <HeaderWithouIcon title={"My Customers"} />
      </View>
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
          selectedFilter={customersPayload.filterType}
          filters={customersQuickFilters}
        />
        <View style={{ flex: 1 }}>
          {isLoading ? (
            <Loader loading={true} text={"Loading Customers..."} />
          ) : customerData?.customerList?.length == 0 ? (
            // <NoData />
            <NoDataFoundPage />
          ) : (
            <FlatList
              data={customerData?.customerList}
              renderItem={renderCustomersCard}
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
              currentPage={customersPayload.pageNumber}
              totalPages={Math.ceil(totalRecords / 10)}
              onPageChange={handlePageChange}
            />
          </View>
        )}
      </View>
    </SafeAreaView>
  );
}
