import React, { useRef } from "react";
import {
  View,
  TextInput,
  TouchableOpacity,
  Text,
  TouchableWithoutFeedback,
} from "react-native";
import { styles } from "./style";
import MAGNIFY_ICON from "../../../assets/Search/magnify_icon.svg";
import DROPDOWN_ICON from "../../../assets/arrow-drop-down.svg";
import {
  moderateScale,
  scale,
  verticalScale,
} from "../../../res/scaling-utils";

const SearchBar = ({
  searchTypes,
  searchState,
  setSearchState,
  onSearch,
  isEndorsement = false,
  setErrors,
  validationRules,
}) => {
  const { selectedType, isDropdownVisible, searchValue } = searchState;
  const inputRef = useRef(null);

  const toggleDropdown = () => {
    setSearchState((prevState) => ({
      ...prevState,
      isDropdownVisible: !prevState.isDropdownVisible,
    }));
  };

  const selectType = (type) => {
    setSearchState((prevState) => ({
      ...prevState,
      selectedType: isEndorsement ? type.label : type,
      isDropdownVisible: false,
      searchValue: "",
      ...(isEndorsement ? { searchColumn: type.value } : {}),
    }));

    setTimeout(() => {
      if (inputRef.current) {
        inputRef.current.focus();
      }
    }, 100);
  };

  const handleSearchTrigger = () => {
    // console.log("selected type and value", selectedType, searchValue);
    if (selectedType && searchValue === "") {
      onSearch();
    }
    if (selectedType && searchValue) {
      onSearch();
      inputRef.current.blur();
    }
  };

  const validateInput = (type, value) => {
    if (!type || !validationRules[type]) return "";

    const { regex } = validationRules[type];

    return value && regex && !regex.test(value) ? `Enter Valid ${type}` : "";
  };

  return (
    <TouchableWithoutFeedback
      onPress={!selectedType ? toggleDropdown : undefined}
      disabled={!!selectedType} // Disable press if a search type is selected
      testID="search-bar"
      accessibilityLabel="search-bar"
    >
      <View
        style={[
          styles.container,
          isDropdownVisible && {
            height:
              verticalScale(18) + verticalScale(35) * (searchTypes.length + 1),
          },
        ]}
        testID="search-bar-container"
        accessibilityLabel="search-bar-container"
      >
        <View
          style={{ flexDirection: "row", zIndex: 99 }}
          testID="search-bar-row"
          accessibilityLabel="search-bar-row"
        >
          <TouchableOpacity
            style={styles.icon}
            onPress={!selectedType ? toggleDropdown : handleSearchTrigger}
            testID="search-icon"
            accessibilityLabel="search-icon"
          >
            <MAGNIFY_ICON height={verticalScale(20)} width={scale(20)} />
          </TouchableOpacity>
          <View
            style={{
              justifyContent: "center",
              flex: 1,
              marginHorizontal: scale(2),
              zIndex: 99,
            }}
            testID="search-input-container"
            accessibilityLabel="search-input-container"
          >
            <TextInput
              ref={inputRef}
              onPress={!selectedType ? toggleDropdown : null}
              placeholder={`Search${
                selectedType ? ` for ${selectedType}` : "..."
              }`}
              placeholderTextColor="#888"
              style={styles.input}
              value={searchValue}
              keyboardType={
                validationRules[selectedType]?.keyboardType || "default"
              }
              maxLength={validationRules[selectedType]?.maxLength || 50}
              onChangeText={(text) => {
                setSearchState({ ...searchState, searchValue: text });
                const errorMessage = validateInput(selectedType, text);
                setErrors({
                  [selectedType]: errorMessage,
                });
                if (text === "") {
                  onSearch("Clear"); // Trigger onSearch when input is cleared
                }
              }}
              returnKeyType="search"
              onSubmitEditing={handleSearchTrigger}
              editable={!!selectedType}
              testID="search-input"
              accessibilityLabel="search-input"
            />
          </View>

          <TouchableOpacity
            style={styles.icon}
            onPress={toggleDropdown}
            testID="dropdown-icon"
            accessibilityLabel="dropdown-icon"
          >
            <DROPDOWN_ICON height={verticalScale(24)} width={scale(24)} />
          </TouchableOpacity>
        </View>
        {isDropdownVisible && (
          <View
            style={styles.dropdownContainer}
            testID="dropdown"
            accessibilityLabel="dropdown"
          >
            {searchTypes.map((item) => (
              <TouchableOpacity
                style={[
                  styles.dropdownItem,
                  item === selectedType && {
                    backgroundColor: "#f1f3f6",
                    borderRadius: moderateScale(24),
                    paddingLeft: scale(10),
                    justifyContent: "center",
                  },
                ]}
                onPress={() => selectType(item)}
                testID={`dropdown-item-${item}`}
                accessibilityLabel={`dropdown-item-${item}`}
              >
                <Text
                  style={[
                    styles.dropdownText,
                    item === selectedType && { color: "black" },
                  ]}
                >
                  {isEndorsement ? item.label : item}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        )}
      </View>
    </TouchableWithoutFeedback>
  );
};

export default SearchBar;
