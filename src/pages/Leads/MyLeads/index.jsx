import Ionicons from "@expo/vector-icons/Ionicons";
import {
  useFocusEffect,
  useIsFocused,
  useNavigation,
} from "@react-navigation/native";
import React, { useCallback, useEffect, useState } from "react";
import { FlatList, Platform, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { AgentCodeState } from "../../../../apollo/GlobalState";
import FILTER_ICON from "../../../assets/AllQuotes/Filter.svg";
import DOWNLOAD_ICON from "../../../assets/BottomTab/icon_download.svg";
import HeaderWithouIcon from "../../../components/Header/HeaderWithouIcon";
import Loader from "../../../components/Loader";
import Pagination from "../../../components/Pagination/Pagination";
import { scale, verticalScale } from "../../../res/scaling-utils";
import LeadsCard from "./LeadsCard";
import {
  assigneLead,
  exportLead,
  fetchProductList,
  getLeadList,
  getMyReportingUsers,
} from "./MyLeadsAPI/AllLeadsAPI";
import NoData from "./NoDataComponent/index";
import { styles } from "./style";

import { Buffer } from "buffer";
import * as FileSystem from "expo-file-system";
import * as Sharing from "expo-sharing";
import { Alert } from "react-native";
import Toast from "react-native-toast-message";
import XLSX from "xlsx";
import FilterBottomSheet from "../../../components/Filter/FilterBottomSheet";
import QuickFilter from "../../../components/Filter/QuickFilter";
import SearchBar from "../../../components/Filter/SearchBar";
import TwoColumnMultiSelect from "../../../components/Filter/TwoColumnMultiSelect";
import { filterOptionsData } from "../../../components/Filter/data";
import OverlayLoadingComponent from "../../../components/OverlayLoadingComponent";
import DateInput from "../../../components/TextInputUIs/DateInput";
import GenericButton from "../../../components/ButtonsUIs/GenericButton";
import NoDataFoundPage from "../../../components/noDataFound/NoDataFoundPage";
import { gaCustomEvent } from "../../../utils/commonFunctions";
import { gaEventClickName, gaEventName } from "../../../utils/stringConstants";

export default function MyLeads({ route }) {
  const DashboardSearchValue = route?.params?.searchValue;

  const [localStatus, setLocalStatus] = useState("");
  const [localFilteredTimeFrame, setLocalFilteredTimeFrame] = useState("");

  useEffect(() => {
    setLocalStatus(route?.params?.status || "");
    setLocalFilteredTimeFrame(route?.params?.filteredTimeFrame || "");
  }, [route?.params]);

  const navigation = useNavigation();
  const [isLoading, setIsLoading] = useState(true);
  const [leadData, setLeadData] = useState([]);
  const [refreshing, setRefreshing] = useState(false);
  const [totalRecords, setTotalRecords] = useState(0);
  const [filtersInitialized, setFiltersInitialized] = useState(false);

  const [leadDataPayload, setLeadDataPayload] = useState({
    productName: "",
    agentCode: AgentCodeState(),
    name: "",
    leadNumber: "",
    email: "",
    leadAssigne: "",
    policyType: "",
    startDate: null,
    endDate: null,
    pageNumber: 1,
    pageSize: 10,
    mobileNumber: "",
    filterType: "all",
    leadStatus: "",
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
  const [productList, setProductList] = useState([]);
  const [productNameFilter, setProductNameFilter] = useState("");
  const [selectecLeadStatus, setSelectedLeadStatus] = useState("");
  const [overlayLoading, setOverlayLoading] = useState(false);

  const [reportingUsers, setReportingUsers] = useState([]);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    const currentDate = new Date();
    let DashboardStartDate = new Date(currentDate);

    switch (localFilteredTimeFrame) {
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
    const endDateFormatted = localFilteredTimeFrame
      ? formatDate(currentDate)
      : null;
    const startDateFormatted = formatDate(DashboardStartDate);

    const leadStatusToSet = [
      "Open",
      "In progress",
      "Won",
      "Lost",
      "Lead Aged",
    ].includes(localStatus)
      ? localStatus
      : "";

    const updatedPayload = {
      ...leadDataPayload,
      endDate: endDateFormatted,
      startDate: startDateFormatted,
      leadStatus: leadStatusToSet,
      leadNumber: DashboardSearchValue || "",
      pageNumber: 1,
    };

    setStartDate(startDateFormatted);
    setEndDate(endDateFormatted);
    setSelectedLeadStatus(leadStatusToSet);
    setSearchState((prev) => ({
      ...prev,
      selectedType: DashboardSearchValue ? "Lead ID" : "",
      searchValue: DashboardSearchValue || "",
    }));

    setAppliedFilterCount(
      [leadStatusToSet, startDateFormatted, endDateFormatted].filter(Boolean)
        .length
    );

    setLeadDataPayload(updatedPayload);
    setFiltersInitialized(true);
  }, [localStatus, DashboardSearchValue, localFilteredTimeFrame]);

  useEffect(() => {
    if (filtersInitialized) {
      getLeadData();
    }
  }, [leadDataPayload, filtersInitialized]);

  const handleSearch = (value) => {
    const searchKeyMapping = {
      "Lead ID": "leadNumber",
      "Mobile Number": "mobileNumber",
      Name: "name",
      "Email ID": "email",
      "Assigned To": "leadAssigne",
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
      setLeadDataPayload((prevPayload) => {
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
    gaCustomEvent(gaEventName.MyLeadsFilterTabClick, {
      button_type: gaEventClickName.FilterClick,
      filter_name: filterType || "All",
      number_of_claims: count || 0,
    });
    setLeadDataPayload((prev) => ({
      ...prev,
      filterType,
      pageNumber: 1,
    }));
  };

  const handlePageChange = (page) => {
    setLeadDataPayload((prev) => ({
      ...prev,
      pageNumber: page,
    }));
  };

  const handleMainFilterChange = () => {
    let count = totalFilterApplied();
    setLeadDataPayload((prev) => ({
      ...prev,
      endDate,
      startDate,
      productName: productNameFilter,
      policyType: selectedFilters,
      leadStatus: selectecLeadStatus,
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
    setSelectedLeadStatus("");
    setAppliedFilterCount(0);
    setLeadDataPayload((prev) => ({
      ...prev,
      endDate: null,
      productName: "",
      startDate: null,
      requestType: "",
      pageNumber: 1,
      leadStatus: "",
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
    if (selectecLeadStatus) {
      count += selectecLeadStatus.split(",").filter(Boolean).length;
    }
    if (startDate) {
      count++;
    }
    if (endDate) count++;

    return count;
  };

  const getLeadData = async () => {
    setIsLoading(true);
    try {
      const Leads = await getLeadList(leadDataPayload);
      setLeadData(Leads || []);
      const totalRecordsCount = (() => {
        switch (leadDataPayload.filterType) {
          case "all":
            return Leads?.totalRecords || 0;
          case "Assigned Leads":
            return Leads?.assignLeads || 0;
          case "Unassigned Leads":
            return Leads?.unassignLeads || 0;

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

  // useEffect(() => {
  //   if (isFocused) {
  //     getLeadData();
  //   }
  // }, [isFocused, leadDataPayload]);

  const onRefresh = async () => {
    setRefreshing(true);
    try {
      await getLeadData();
    } catch (error) {
      console.error("Error during refresh:", error);
    } finally {
      setRefreshing(false);
    }
  };

  const quickClaimFilters = [
    { label: "All ", count: leadData?.totalRecords || 0, value: "all" },
    {
      label: "Assigned ",
      count: leadData?.assignLeads || 0,
      value: "Assigned Leads",
    },
    {
      label: "Unassigned ",
      count: leadData?.unassignLeads || 0,
      value: "Unassigned Leads",
    },
  ];

  const searchLeadTypes = [
    "Lead ID",
    "Mobile Number",
    "Name",
    "Email ID",
    "Assigned To",
  ];

  const validationRules = {
    "Lead ID": {
      regex: /^[A-Z0-9/\s]*$/,
      keyboardType: "default",
      maxLength: 20,
    },
    "Mobile Number": {
      regex: /^[6-9][0-9]{9}$/,
      keyboardType: "phone-pad",
      maxLength: 10,
    },
    Name: {
      regex: /^\s*[a-zA-Z]{1,20}(\s+[a-zA-Z]{1,20}){0,2}\s*$/,
      keyboardType: "default",
      maxLength: 50,
    },
    "Email ID": {
      regex: /^\s*[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}\s*$/,
      keyboardType: "email-address",
      maxLength: 50,
    },
    "Assigned To": {
      regex: /^[a-zA-Z0-9\s]+$/,
      keyboardType: "default",
      maxLength: 20,
    },
  };

  useEffect(() => {
    if (!isFocused) {
      setLeadData([]);
      setTotalRecords(0);
      setLeadDataPayload({
        productName: "",
        agentCode: AgentCodeState(),
        name: "",
        leadNumber: "",
        email: "",
        leadAssigne: "",
        policyType: "",
        startDate: null,
        endDate: null,
        pageNumber: 1,
        pageSize: 10,
        mobileNumber: "",
        filterType: "all",
        leadStatus: "",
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
      setOpenFilter(false);
      setSelectedLeadStatus("");
      setSelectedLeadStatus("");
      setLocalStatus("");
      setLocalFilteredTimeFrame("");
    }
  }, [isFocused]);

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      const data = await getMyReportingUsers();
      setReportingUsers(data);
      setIsLoading(false);
    };

    fetchData();
  }, []);

  const getBulkLead = async () => {
    try {
      setOverlayLoading(true);

      const response = await exportLead(leadDataPayload);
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
    const getProductList = async () => {
      const payload = { agentCode: AgentCodeState() };
      const data = await fetchProductList(payload);

      const transformedData = data?.map((item) => ({
        label: item.productName,
        value: item.productName,
        partnerId: item.partnerId,
        productId: item.productId,
      }));

      setProductList(transformedData);
    };

    getProductList();
  }, []);

  const handleAssigneLeads = async (selectedAgent, leadNumber) => {
    try {
      setIsLoading(true);
      const response = await assigneLead(selectedAgent, leadNumber);
      // console.log("Assigned Lead:", response?.assignedTo);
      // console.log("Assigned Lead.......>>>:", selectedAgent, leadNumber);
      if (response?.assignedTo !== " " || response?.assignedTo !== null) {
        getLeadData();
      }
    } catch (error) {
      console.log("Error assigning lead:", error.message);
    } finally {
      setIsLoading(false);
    }
  };

  const renderLeadsCard = ({ item }) => {
    const handleDownload = () => {
      downloadExcel(item);
    };

    const downloadExcel = async (leadData) => {
      try {
        if (!leadData) {
          Alert.alert("No Data", "No data available to download.");
          return;
        }

        const data = [
          {
            "Lead ID": leadData.leadNumber,
            "Agent Code": leadData.agentCode,
            Name: `${leadData?.firstName} ${leadData.middleName || ""} ${
              leadData.lastName
            }`,
            "Phone Number": leadData.phoneNumber,
            Email: leadData.email,
            DOB: leadData.dob,
            Age: leadData.age,
            Gender: leadData.gender,
            "Marital Status": leadData.maritalStatus,
            Occupation: leadData.occupation,
            Education: leadData.education,
            "Interested Product": leadData.interestedProductName,
            "Lead Status": leadData.leadStatus,
            "Created On": leadData.createdon,
          },
        ];

        const worksheet = XLSX.utils.json_to_sheet(data);
        const workbook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(workbook, worksheet, "Lead Data");

        const excelBuffer = XLSX.write(workbook, {
          type: "array",
          bookType: "xlsx",
        });
        const base64Data = Buffer.from(excelBuffer).toString("base64");

        const fileUri =
          FileSystem.documentDirectory + `Lead_${leadData.leadNumber}.xlsx`;
        await FileSystem.writeAsStringAsync(fileUri, base64Data, {
          encoding: FileSystem.EncodingType.Base64,
        });

        await Sharing.shareAsync(fileUri);
      } catch (error) {
        console.error("Error downloading Excel:", error);
        Alert.alert("Error", "Failed to download the file.");
      }
    };

    const interestedProductItem = productList.find(
      (product) => product.value === item.interestedProductName
    );

    return (
      <LeadsCard
        leadData={item}
        handleAssigneLeads={handleAssigneLeads}
        handleDownload={handleDownload}
        interestedProductItem={interestedProductItem}
        options={reportingUsers}
      />
    );
  };

  return (
    <SafeAreaView style={styles.safeAreaView}>
      <View style={styles.headerWrapper}>
        <HeaderWithouIcon
          title={"My Leads"}
          rightButton={
            <View style={{ flexDirection: "row", gap: scale(5) }}>
              <TouchableOpacity
                style={styles.raiseClaimButton}
                onPress={() => {
                  gaCustomEvent(gaEventName.MyleadCreateLeadClick, {
                    button_type: gaEventClickName.Button,
                  });
                  navigation.navigate("UpdateLeads");
                }}
              >
                <View style={styles.buttonContent}>
                  <Ionicons name="add" size={16} color="#fff" />
                  <Text style={styles.buttonText}>Create Lead</Text>
                </View>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.raiseClaimButton}
                onPress={() => {
                  gaCustomEvent(gaEventName.MyleadUploadLeadsClick, {
                    button_type: gaEventClickName.Button,
                  });
                  navigation.navigate("UploadLead");
                }}
              >
                <View style={styles.buttonContent}>
                  <Text style={styles.buttonText}>Upload Leads</Text>
                </View>
              </TouchableOpacity>
            </View>
          }
        />
      </View>
      <View style={{ flex: 1, gap: verticalScale(10) }}>
        <View
          style={{
            height: verticalScale(43),
            zIndex: 999,
            flexDirection: "row",
            gap: scale(10),
          }}
        >
          <SearchBar
            searchTypes={searchLeadTypes}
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
                <View style={{ gap: verticalScale(12) }}>
                  <Text style={styles.filterSubHeaderText}>Lead Status</Text>
                  <TwoColumnMultiSelect
                    data={filterOptionsData?.leadStatus}
                    selectedValues={selectecLeadStatus}
                    onSelect={setSelectedLeadStatus}
                  />
                </View>
                <View
                  style={{
                    gap: verticalScale(8),
                    marginTop: verticalScale(12),
                  }}
                >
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
                <Text style={styles.filterSubHeaderText}>Products</Text>
                <TwoColumnMultiSelect
                  data={productList}
                  selectedValues={productNameFilter}
                  onSelect={setProductNameFilter}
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
          selectedFilter={leadDataPayload.filterType}
          filters={quickClaimFilters}
        />
        <OverlayLoadingComponent
          isVisible={overlayLoading}
          errorMessage={"Loading..."}
        />
        <View style={{ flex: 1 }}>
          {isLoading ? (
            <Loader loading={true} text={"Loading Leads..."} />
          ) : leadData?.leadList?.length == 0 ? (
            <NoDataFoundPage />
          ) : (
            <FlatList
              data={leadData?.leadList}
              ItemSeparatorComponent={() => (
                <View style={{ height: verticalScale(10) }} />
              )}
              renderItem={renderLeadsCard}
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
              currentPage={leadDataPayload.pageNumber}
              totalPages={Math.ceil(totalRecords / 10)}
              onPageChange={handlePageChange}
            />
          </View>
        )}
      </View>
    </SafeAreaView>
  );
}
