import Ionicons from "@expo/vector-icons/Ionicons";
import { useIsFocused, useNavigation } from "@react-navigation/native";
import * as FileSystem from "expo-file-system";
import * as Sharing from "expo-sharing";
import React, { useCallback, useEffect, useState } from "react";
import { FlatList, Platform, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Toast from "react-native-toast-message";
import FILTER_ICON from "../../../assets/AllQuotes/Filter.svg";
import DOWNLOAD_ICON from "../../../assets/BottomTab/icon_download.svg";
import FilterBottomSheet from "../../../components/Filter/FilterBottomSheet";
import QuickFilter from "../../../components/Filter/QuickFilter";
import SearchBar from "../../../components/Filter/SearchBar";
import TwoColumnMultiSelect from "../../../components/Filter/TwoColumnMultiSelect";
import { filterOptionsData } from "../../../components/Filter/data";
import HeaderWithouIcon from "../../../components/Header/HeaderWithouIcon";
import Loader from "../../../components/Loader";
import OverlayLoadingComponent from "../../../components/OverlayLoadingComponent";
import Pagination from "../../../components/Pagination/Pagination";
import DateInput from "../../../components/TextInputUIs/DateInput";
import {
  moderateScale,
  scale,
  verticalScale,
} from "../../../res/scaling-utils";
import NoData from "../../Leads/MyLeads/NoDataComponent";
import { exportLead, getClaimsList } from "../apis";
import ClaimCard from "./ClaimCard";
import { styles } from "./style";
import GenericButton from "../../../components/ButtonsUIs/GenericButton";
import { min } from "lodash";
import { borderWidth } from "../../../res/dimension";
import NoDataFoundPage from "../../../components/noDataFound/NoDataFoundPage";
import { gaEventClickName, gaEventName } from "../../../utils/stringConstants";
import { gaCustomEvent } from "../../../utils/commonFunctions";

export default function MyClaims({ route }) {
  // const status = route?.params?.status || null;
  const DashboardSearchValue = route?.params?.searchValue;

  const [localStatus, setLocalStatus] = useState("");

  useEffect(() => {
    setLocalStatus(route?.params?.status || "");
  }, [route?.params]);

  const navigation = useNavigation();
  const [isLoading, setIsLoading] = useState(true);
  const [claimsData, setClaimsData] = useState([]);
  const [refreshing, setRefreshing] = useState(false);
  const [totalRecords, setTotalRecords] = useState(0);
  const [claimDataPayload, setClaimsDataPayload] = useState({
    endDate: null,
    filterType: "",
    memberId: "",
    memberName: "",
    mobileNumber: "",
    pageNumber: 1,
    pageSize: 10,
    policyNumber: "",
    productVarientName: "",
    requestId: "",
    requestType: "",
    startDate: null,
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
  const [overlayLoading, setOverlayLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [filtersInitialized, setFiltersInitialized] = useState(false);

  const handleSearch = (value) => {
    const searchKeyMapping = {
      "Claim Number": "requestId",
      "Policy Number": "policyNumber",
      "Member Name": "memberName",
      "Member Id": "memberId",
      "Mobile Number": "mobileNumber",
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
      setClaimsDataPayload((prevPayload) => {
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
    gaCustomEvent(gaEventName.MyClaimFilterTabClick, {
      button_type: gaEventClickName.FilterClick,
      filter_name: filterType || "All",
      number_of_claims: count || 0,
    });

    setClaimsDataPayload((prev) => ({
      ...prev,
      filterType,
      pageNumber: 1,
    }));
  };

  const handlePageChange = (page) => {
    setClaimsDataPayload((prev) => ({
      ...prev,
      pageNumber: page,
    }));
  };

  const handleMainFilterChange = () => {
    let count = totalFilterApplied();
    setClaimsDataPayload((prev) => ({
      ...prev,
      endDate,
      startDate,
      requestType: selectedFilters,
      pageNumber: 1,
    }));
    setAppliedFilterCount(count);
    setOpenFilter(!openFilter);
  };

  const handleClearMainFilterChange = () => {
    setStartDate(null);
    setEndDate(null);
    setSelectedFilters("");
    setAppliedFilterCount(0);
    setClaimsDataPayload((prev) => ({
      ...prev,
      endDate: null,
      startDate: null,
      requestType: "",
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
    if (startDate) count++;
    if (endDate) count++;

    return count;
  };

  const fetchClaims = async () => {
    setIsLoading(true);
    try {
      const claims = await getClaimsList(claimDataPayload);
      setClaimsData(claims || []);
      const totalRecordsCount = (() => {
        switch (claimDataPayload.filterType) {
          case "":
            return claims?.totalRecords || 0;
          case "intimated":
            return claims?.intimated || 0;
          case "approved":
            return claims?.approved || 0;
          case "settled":
            return claims?.settled || 0;
          case "rejected":
            return claims?.rejected || 0;
          case "underDeficiency":
            return claims?.underDeficiency || 0;
          case "under Process":
            return claims?.underProcess || 0;
          default:
            return 0;
        }
      })();

      setTotalRecords(totalRecordsCount);
    } catch (error) {
      console.error("Error fetching claims:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const getBulkLead = async () => {
    try {
      setOverlayLoading(true);

      const response = await exportLead(claimDataPayload);
      return response?.data;
    } catch (error) {
      console.log("Error fetching bulkLead data:", error.message);
    } finally {
      setOverlayLoading(false);
    }
  };

  const handleBulkDownload = async () => {
    try {
      setOverlayLoading(true);

      const bulkDownload = await getBulkLead();

      if (
        !bulkDownload ||
        !bulkDownload.fileContentBase64 ||
        !bulkDownload.fileName
      ) {
        Toast.show({
          position: "bottom",
          type: "error",
          text1: "Failed to download file.",
          text2: "Invalid response from server.",
          visibilityTime: 3000,
          bottomOffset: 120,
          swipeable: false,
        });
        setIsLoading(false);
        return;
      }

      const { fileContentBase64, fileName } = bulkDownload;

      const xlsxFileName = fileName.endsWith(".xlsx")
        ? fileName
        : `${fileName}.xlsx`;

      const path = `${FileSystem.documentDirectory}${xlsxFileName}`;

      await FileSystem.writeAsStringAsync(path, fileContentBase64, {
        encoding: FileSystem.EncodingType.Base64,
      });

      Toast.show({
        position: "bottom",
        type: "success",
        text1: "Download Successful!",
        text2: "Check your files or share the document.",
        visibilityTime: 3000,
        bottomOffset: 120,
        swipeable: false,
      });

      if (Platform.OS === "android") {
        const permissions =
          await FileSystem.StorageAccessFramework.requestDirectoryPermissionsAsync();

        if (permissions.granted) {
          const directoryUri = permissions.directoryUri;
          try {
            const fileUri =
              await FileSystem.StorageAccessFramework.createFileAsync(
                directoryUri,
                xlsxFileName,
                "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
              );

            await FileSystem.writeAsStringAsync(fileUri, fileContentBase64, {
              encoding: FileSystem.EncodingType.Base64,
            });

            console.log("File successfully saved to:", fileUri);
            Toast.show({
              type: "success",
              position: "bottom",
              text1: "File saved successfully!",
              text2: `Saved at ${fileUri}`,
              visibilityTime: 3000,
              bottomOffset: 120,
              swipeable: false,
            });
          } catch (error) {
            console.error("Error while saving file:", error);
            throw new Error("Failed to save file to storage.");
          }
        } else {
          console.warn("Permission denied. Sharing file instead.");
          await Sharing.shareAsync(path);
        }
      } else {
        await Sharing.shareAsync(path);
      }
    } catch (error) {
      console.error("Error in handleBulkDownload:", error);

      Toast.show({
        type: "Error",
        position: "bottom",
        text1: "Failed to process the file download.",
        visibilityTime: 3000,
        bottomOffset: 120,
        swipeable: false,
      });
    } finally {
      setOverlayLoading(false);
    }
  };

  useEffect(() => {
    const hasStatus = !!localStatus;
    const hasSearchValue = !!DashboardSearchValue;

    let filteredClaimValue = "";

    if (hasStatus) {
      switch (localStatus) {
        case "Open Claims":
          filteredClaimValue = "intimated,Under Process,underDeficiency";
          break;
        case "Approved":
          filteredClaimValue = "approved";
          break;
        case "Rejected Claims":
          filteredClaimValue = "rejected";
          break;
        case "Settled Less Amount Claims":
          filteredClaimValue = "underDeficiency";
          break;
        case "Settled Full Amount Claims":
          filteredClaimValue = "settled";
          break;
        default:
          filteredClaimValue = "";
      }

      setSearchState((prev) => ({
        ...prev,
        selectedType: "Claim Status",
        searchValue: localStatus,
      }));
    }

    if (hasSearchValue) {
      setSearchState((prev) => ({
        ...prev,
        selectedType: "Claim Number",
        searchValue: DashboardSearchValue,
      }));
    }

    if (hasStatus || hasSearchValue) {
      setClaimsDataPayload((prev) => ({
        ...prev,
        requestId: hasSearchValue ? DashboardSearchValue : "",
        policyNumber: hasSearchValue ? "" : prev.policyNumber,
        memberName: hasSearchValue ? "" : prev.memberName,
        memberId: hasSearchValue ? "" : prev.memberId,
        mobileNumber: hasSearchValue ? "" : prev.mobileNumber,
        filterType: hasStatus ? filteredClaimValue : prev.filterType,
        startDate: null,
        endDate: null,
        pageNumber: 1,
        pageSize: 10,
        requestType: prev.requestType,
        productVarientName: prev.productVarientName,
      }));
    }
    setFiltersInitialized(true);
  }, [localStatus, DashboardSearchValue]);

  useEffect(() => {
    if (filtersInitialized) {
      fetchClaims();
    }
  }, [claimDataPayload, filtersInitialized]);

  // useEffect(() => {
  //   if (isFocused) {
  //     fetchClaims();
  //   }
  // }, [isFocused, claimDataPayload]);

  const renderClaimsCard = ({ item }) => {
    return <ClaimCard claimData={item} />;
  };

  const onRefresh = async () => {
    setRefreshing(true);
    try {
      await fetchClaims();
    } catch (error) {
      console.error("Error during refresh:", error);
    } finally {
      setRefreshing(false);
    }
  };

  const quickClaimFilters = [
    { label: "All", count: claimsData?.totalRecords || 0, value: "" },
    {
      label: "Intimated",
      count: claimsData?.intimated || 0,
      value: "intimated",
    },
    {
      label: "Under Process",
      count: claimsData?.underProcess || 0,
      value: "Under Process",
    },
    {
      label: "Under Deficiency",
      count: claimsData?.underDeficiency || 0,
      value: "underDeficiency",
    },
    { label: "Approved", count: claimsData?.approved || 0, value: "approved" },
    { label: "Settled", count: claimsData?.settled || 0, value: "settled" },
    { label: "Rejected", count: claimsData?.rejected || 0, value: "rejected" },
  ];

  const searchClaimTypes = [
    "Claim Number",
    "Policy Number",
    "Member Name",
    "Member Id",
    "Mobile Number",
  ];

  const validationRules = {
    "Claim Number": {
      regex: /^[A-Z0-9-]+$/,
      keyboardType: "default",
      maxLength: 20,
    },
    "Policy Number": {
      regex: /^\s*[0-9]{2}-[0-9]{2}-[0-9]{7}-[0-9]{2,}\s*$/,
      keyboardType: "default",
      maxLength: 20,
    },
    "Member Name": {
      regex: /^\s*[a-zA-Z]{1,20}(\s+[a-zA-Z]{1,20}){0,2}\s*$/,
      keyboardType: "default",
      maxLength: 50,
    },
    "Member Id": {
      regex: /^\s*[A-Z0-9]+\s*$/,
      keyboardType: "default",
      maxLength: 20,
    },
    "Mobile Number": {
      regex: /^[6-9][0-9]{9}$/,
      keyboardType: "phone-pad",
      maxLength: 10,
    },
  };

  useEffect(() => {
    if (!isFocused) {
      setClaimsData([]);
      setTotalRecords(0);
      setClaimsDataPayload({
        endDate: null,
        filterType: "",
        memberId: "",
        memberName: "",
        mobileNumber: "",
        pageNumber: 1,
        pageSize: 10,
        policyNumber: "",
        productVarientName: "",
        requestId: "",
        requestType: "",
        startDate: null,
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
      setLocalStatus("");
    }
  }, [isFocused]);

  return (
    <SafeAreaView style={styles.safeAreaView}>
      <View style={styles.headerWrapper}>
        <HeaderWithouIcon
          title={"My Claims"}
          rightButton={
            <TouchableOpacity
              style={styles.raiseClaimButton}
              onPress={() => {
                gaCustomEvent(gaEventName.MyClaimRaiseClaimClick, {
                  button_type: gaEventClickName.Button,
                });
                navigation.navigate("RaiseClaim");
              }}
            >
              <View style={styles.buttonContent}>
                <Ionicons name="add" size={moderateScale(16)} color="#fff" />
                <Text style={styles.buttonText}>Raise Claim</Text>
              </View>
            </TouchableOpacity>
          }
        />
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
            searchTypes={searchClaimTypes}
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
              scrollEnabled={false}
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
                <Text style={styles.filterSubHeaderText}>Claim Type</Text>
                <TwoColumnMultiSelect
                  data={filterOptionsData.claimType}
                  selectedValues={selectedFilters}
                  onSelect={setSelectedFilters}
                />
              </View>
            </FilterBottomSheet>

            <TouchableOpacity style={styles.icon2} onPress={handleBulkDownload}>
              <DOWNLOAD_ICON height={verticalScale(20)} width={scale(20)} />
            </TouchableOpacity>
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
          selectedFilter={claimDataPayload.filterType}
          filters={quickClaimFilters}
        />
        <OverlayLoadingComponent
          isVisible={overlayLoading}
          errorMessage={"Loading..."}
        />
        <View style={{ flex: 1 }}>
          {isLoading ? (
            <Loader loading={true} text={"Loading Claims..."} />
          ) : claimsData?.claimDetails?.length == 0 ? (
            <NoDataFoundPage />
          ) : (
            <FlatList
              data={claimsData?.claimDetails}
              ItemSeparatorComponent={() => (
                <View style={{ height: verticalScale(10) }} />
              )}
              renderItem={renderClaimsCard}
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
              currentPage={claimDataPayload.pageNumber}
              totalPages={Math.ceil(totalRecords / 10)}
              onPageChange={handlePageChange}
            />
          </View>
        )}
      </View>
    </SafeAreaView>
  );
}
