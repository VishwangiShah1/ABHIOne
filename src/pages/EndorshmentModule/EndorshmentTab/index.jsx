import Ionicons from "@expo/vector-icons/Ionicons";
import { useIsFocused, useNavigation } from "@react-navigation/native";
import React, { useEffect, useState } from "react";
import { FlatList, Platform, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { styles } from "./style";

import { AgentCodeState } from "../../../../apollo/GlobalState";
import FILTER_ICON from "../../../assets/AllQuotes/Filter.svg";
import DOWNLOAD_ICON from "../../../assets/BottomTab/icon_download.svg";
import EndorsementsCard from "../../../components/EndorshmentComponent/EndorsementCard";
import FilterBottomSheet from "../../../components/Filter/FilterBottomSheet";
import QuickFilter from "../../../components/Filter/QuickFilter";
import SearchBar from "../../../components/Filter/SearchBar";
import TwoColumnMultiSelect from "../../../components/Filter/TwoColumnMultiSelect";
import HeaderWithouIcon from "../../../components/Header/HeaderWithouIcon";
import Loader from "../../../components/Loader";
import Pagination from "../../../components/Pagination/Pagination";
import DateInput from "../../../components/TextInputUIs/DateInput";
import {
  moderateScale,
  scale,
  verticalScale,
} from "../../../res/scaling-utils";
import NoData from "../../Leads/MyLeads/NoDataComponent";
import {
  fetchEndorsementList,
  getDownloadEndorsement,
} from "./EndorsementListApi";

import { Buffer } from "buffer";
import * as FileSystem from "expo-file-system";
import * as Sharing from "expo-sharing";
import { Alert } from "react-native";
import Toast from "react-native-toast-message";
import XLSX from "xlsx";
import { filterOptionsData } from "../../../components/Filter/data";
import OverlayLoadingComponent from "../../../components/OverlayLoadingComponent";
import GenericButton from "../../../components/ButtonsUIs/GenericButton";
import NoDataFoundPage from "../../../components/noDataFound/NoDataFoundPage";
import { gaCustomEvent } from "../../../utils/commonFunctions";
import { gaEventClickName, gaEventName } from "../../../utils/stringConstants";

const EndorsementTab = () => {
  const navigation = useNavigation();
  const [isLoading, setIsLoading] = useState(true);
  const [endorsementData, setEndorsementData] = useState([]);
  const [refreshing, setRefreshing] = useState(false);
  const [totalRecords, setTotalRecords] = useState(0);
  const [endorsementPayload, setEndorsementPayload] = useState({
    agentCode: AgentCodeState(),
    fromDate: "",
    toDate: "",
    start: 0,
    length: 10,
    sortColumn: "RaisedOn",
    searchColumn: "",
    sortDirection: "DESC",
    searchString: "",
    products: [],
    requestType: [],
    uiStatus: "all",
  });
  const isFocused = useIsFocused();
  const [searchState, setSearchState] = useState({
    selectedType: "",
    isDropdownVisible: false,
    searchValue: "",
    searchColumn: "",
  });
  const [openFilter, setOpenFilter] = useState(false);
  const [selectedFilters, setSelectedFilters] = useState([]);
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [appliedFilterCount, setAppliedFilterCount] = useState(0);
  const [overlayLoading, setOverlayLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const handleSearch = (value) => {
    const searchKeyMapping = {
      "Endorsement No.": "caseId",
      "Policy Number": "policyNumber",
      "Member Name": "memberName",
      "Mobile Number": "mobileNumber",
      "Email ID": "emailId",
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

    const keyToUpdate = searchKeyMapping[searchState.selectedType] || ""; // Get correct key

    setEndorsementPayload((prevPayload) => ({
      ...prevPayload,
      searchColumn: searchState.searchColumn,
      searchString: value !== "Clear" ? searchState.searchValue : "",
      start: 0,
    }));

    setErrors({});
  };

  const handleFilterChange = (uiStatus) => {
    setEndorsementPayload((prev) => ({
      ...prev,
      start: 0,
    }));
  };

  const handlePageChange = (page) => {
    setEndorsementPayload((prev) => ({
      ...prev,
      start: (page - 1) * 10,
    }));
  };

  const handleMainFilterChange = () => {
    let count = totalFilterApplied();
    setEndorsementPayload((prev) => ({
      ...prev,
      fromDate,
      toDate,
      requestType: selectedFilters,
      start: 0,
    }));
    setAppliedFilterCount(count);
    setOpenFilter(!openFilter);
  };

  const handleClearMainFilterChange = () => {
    setFromDate("");
    setToDate("");
    setSelectedFilters([]);
    setAppliedFilterCount(0);
    setEndorsementPayload((prev) => ({
      ...prev,
      fromDate: "",
      toDate: "",
      requestType: [],
      start: 0,
    }));
    setOpenFilter(!openFilter);
  };

  const handleCloseMainFilter = () => {
    if (appliedFilterCount === 0) {
      setFromDate("");
      setToDate("");
      setSelectedFilters([]);
    }
    setOpenFilter(false);
  };

  const totalFilterApplied = () => {
    let count = 0;
    if (selectedFilters) {
      count += selectedFilters.length;
    }
    if (fromDate) count++;
    if (toDate) count++;

    return count;
  };

  const fetchEndorsement = async () => {
    setIsLoading(true);
    try {
      const endorsement = await fetchEndorsementList(endorsementPayload);
      setEndorsementData(endorsement || []);

      setTotalRecords(endorsementData?.totalRecords);
    } catch (error) {
      // console.error("Error fetching endorsement:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (isFocused) {
      fetchEndorsement();
    }
  }, [isFocused, endorsementPayload]);

  const getBulkEndorsement = async () => {
    try {
      setOverlayLoading(true);

      const response = await getDownloadEndorsement(endorsementPayload);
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

      const bulkDownload = await getBulkEndorsement();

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

  const downloadExcel = async (cardData) => {
    try {
      if (!cardData) {
        Alert.alert("No Data", "No data available to download.");
        return;
      }

      const data = [
        {
          "Case ID": cardData.caseId,
          "Policy Number": cardData.policyNumber,
          "Product Name": cardData.productName,
          "Member Name": cardData.memberName,
          "Contact Info": `${cardData.mobileNumber || "-"} ${
            cardData.emailId || ""
          }`,
          "Raised Date": cardData.raisedOn,
          Status: cardData.status,
          "Request Type": cardData.requestType,
        },
      ];

      const worksheet = XLSX.utils.json_to_sheet(data);
      const workbook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(workbook, worksheet, "Card Data");

      const excelBuffer = XLSX.write(workbook, {
        type: "array",
        bookType: "xlsx",
      });
      const base64Data = Buffer.from(excelBuffer).toString("base64");

      const fileUri =
        FileSystem.documentDirectory + `Endorsement_${cardData.caseId}.xlsx`;
      await FileSystem.writeAsStringAsync(fileUri, base64Data, {
        encoding: FileSystem.EncodingType.Base64,
      });

      if (Platform.OS === "android") {
        const permissions =
          await FileSystem.StorageAccessFramework.requestDirectoryPermissionsAsync();

        if (permissions.granted) {
          const directoryUri = permissions.directoryUri;
          await FileSystem.StorageAccessFramework.createFileAsync(
            directoryUri,
            `Endorsement_${cardData.caseId}.xlsx`,
            "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
          )
            .then(async (savedFileUri) => {
              await FileSystem.writeAsStringAsync(savedFileUri, base64Data, {
                encoding: FileSystem.EncodingType.Base64,
              });

              Toast.show({
                type: "success",
                position: "bottom",
                text1: "xlsx file saved successfully!",
                text2: `Saved at ${savedFileUri}`,
                visibilityTime: 3000,
                bottomOffset: 120,
                swipeable: false,
              });
            })
            .catch((error) => {
              console.error("Error while saving file:", error);
              throw new Error("Failed to save xlsx file to storage.");
            });
        } else {
          console.warn("Permission denied. Sharing file instead.");
          await Sharing.shareAsync(fileUri);
        }
      } else {
        await Sharing.shareAsync(fileUri);
      }
    } catch (error) {
      console.error("Error downloading Excel:", error);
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

  const renderEndorsementCard = ({ item }) => {
    const handleDownload = () => {
      downloadExcel(item); // Pass only the specific card data
    };
    return (
      <EndorsementsCard
        EndorsementData={item}
        handleDownload={handleDownload}
      />
    );
  };

  const onRefresh = async () => {
    setRefreshing(true);
    try {
      await fetchEndorsement();
    } catch (error) {
      console.error("Error during refresh:", error);
    } finally {
      setRefreshing(false);
    }
  };

  const quickClaimFilters = [
    { label: "All", count: endorsementData?.totalRecords || 0, value: "all" },
  ];

  const searchClaimTypes = [
    { label: "Endorsement No.", value: "caseId" },
    { label: "Policy Number", value: "policyNumber" },
    { label: "Member Name", value: "memberName" },
    { label: "Mobile Number", value: "mobileNumber" },
    { label: "Email ID", value: "emailId" },
  ];

  const validationRules = {
    "Endorsement No.": {
      regex: /^\s*[A-Z0-9-]+\s*$/,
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
    "Mobile Number": {
      regex: /^[6-9][0-9]{9}$/,
      keyboardType: "phone-pad",
      maxLength: 10,
    },
    "Email ID": {
      regex: /^\s*[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}\s*$/,
      keyboardType: "email-address",
      maxLength: 50,
    },
  };

  useEffect(() => {
    if (!isFocused) {
      setEndorsementData([]);
      setTotalRecords(0);
      setEndorsementPayload({
        agentCode: AgentCodeState(),
        fromDate: "",
        toDate: "",
        start: 0,
        length: 10,
        sortColumn: "RaisedOn",
        searchColumn: "",
        sortDirection: "DESC",
        searchString: "",
        products: [],
        requestType: [],
        uiStatus: "all",
      });
      setSearchState({
        selectedType: "",
        isDropdownVisible: false,
        searchValue: "",
      });
      setFromDate("");
      setToDate("");
      setSelectedFilters([]);
      setAppliedFilterCount(0);
      setOpenFilter(false);
    }
  }, [isFocused]);

  return (
    <SafeAreaView style={styles.safeAreaView}>
      <View style={styles.headerWrapper}>
        <HeaderWithouIcon
          title={"All Requests"}
          rightButton={
            <TouchableOpacity
              style={styles.raiseEndorsementButton}
              onPress={() => {
                gaCustomEvent(gaEventName.EndorsementNewRequestClick, {
                  button_type: gaEventClickName.Button,
                });
                navigation.navigate("EndorsementRequest");
              }}
            >
              <View style={styles.buttonContent}>
                <Ionicons name="add" size={moderateScale(16)} color="#fff" />
                <Text style={styles.buttonText}>New Requests</Text>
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
            isEndorsement={true}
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
                      value={fromDate}
                      onChangeText={(date) => setFromDate(date)}
                      selectedDate={fromDate}
                      filter={true}
                      maximumDate={toDate}
                    />
                  </View>
                  <View style={styles.calenderContainer}>
                    <DateInput
                      placeholder="End Date"
                      value={toDate}
                      onChangeText={(date) => setToDate(date)}
                      selectedDate={toDate}
                      filter={true}
                      minimumDate={fromDate}
                    />
                  </View>
                </View>
              </View>
              <View style={{ gap: verticalScale(12) }}>
                <Text style={styles.filterSubHeaderText}>Claim Type</Text>
                <TwoColumnMultiSelect
                  data={filterOptionsData.endorsementTypes}
                  selectedValues={selectedFilters}
                  onSelect={setSelectedFilters}
                  isEndorsement={true}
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
          selectedFilter={endorsementPayload.uiStatus}
          filters={quickClaimFilters}
        />
        <OverlayLoadingComponent
          isVisible={overlayLoading}
          errorMessage={"Loading..."}
        />
        <View style={{ flex: 1 }}>
          {isLoading ? (
            <Loader loading={true} text={"Loading endorsements..."} />
          ) : endorsementData?.length === 0 ? (
            <NoDataFoundPage />
          ) : endorsementData?.endorsementDetails?.length === 0 ? (
            <NoDataFoundPage />
          ) : (
            <FlatList
              data={endorsementData?.endorsementDetails}
              ItemSeparatorComponent={() => (
                <View style={{ height: verticalScale(10) }} />
              )}
              renderItem={renderEndorsementCard}
              refreshing={refreshing}
              onRefresh={onRefresh}
              contentContainerStyle={{
                paddingBottom: verticalScale(10),
              }}
              showsVerticalScrollIndicator={false}
            />
          )}
        </View>
        {endorsementData?.totalRecords > 0 && (
          <View style={{ paddingBottom: verticalScale(10) }}>
            <Pagination
              currentPage={endorsementPayload?.start / 10 + 1}
              totalPages={Math.ceil(endorsementData?.totalRecords / 10)}
              onPageChange={handlePageChange}
            />
          </View>
        )}
      </View>
    </SafeAreaView>
  );
};

export default EndorsementTab;
