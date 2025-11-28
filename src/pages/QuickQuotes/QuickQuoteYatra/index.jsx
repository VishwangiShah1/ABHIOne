import { Animated, FlatList, ScrollView, Text, View } from "react-native";
import FormProgressHeader from "../../../components/LeadsForm/FormProgressHeader";
import Loader from "../../../components/Loader";
import { styles } from "./style";

import { useReactiveVar } from "@apollo/client";
import _ from "lodash";
import { forwardRef, useEffect, useRef, useState } from "react";
import Toast from "react-native-toast-message";
import {
  AgentCodeState,
  AgentPortabilityAndCategoryDetails,
  modifiedInsuredMembersVar,
} from "../../../../apollo/GlobalState";
import GenericButton from "../../../components/ButtonsUIs/GenericButton";
import { calculateAge, jsonParse } from "../../../components/CommonJS/commonJS";
import CommonBottomSheet from "../../../components/Modal/BottomSheetModal/BottomSheetModal";
import PaymentType from "../../../components/PaymentType";
import CombinedCheckbox from "../../../components/TextInputUIs/CombinedCheckbox";
import CustomMultipleCheckbox from "../../../components/TextInputUIs/CustomMultipleCheckbox";
import CustomRadio from "../../../components/TextInputUIs/CustomRadio";
import DateInput from "../../../components/TextInputUIs/DateInput";
import DropdownComponent from "../../../components/TextInputUIs/Dropdown";
import GenericCheckBox from "../../../components/TextInputUIs/GenericCheckBox";
import GenericInput from "../../../components/TextInputUIs/GenericInput";
import ProposerCheckBox from "../../../components/TextInputUIs/ProposerCheckBox";
import Questionnaire from "../../../components/TextInputUIs/Questionnaire";
import RadioButtonComponent from "../../../components/TextInputUIs/RadioButtonComponent";
import { scale } from "../../../res/scaling-utils";
import fetchWithEncryption from "../../../services/fetchWithEncryption";
import {
  getNatureOfDuty,
  getPincodeAndSIDetails,
  getPincodeDetails,
  getSumInsuredList,
} from "../../../utils/apis/global/globalAPI";
import { apisUrls } from "../../../utils/constants";
import YatraMemberDetails from "../../CreateLeads/YatraMemberDetails";

const RenderInput = forwardRef(
  (
    {
      item,
      onChange,
      shakeAnimation,
      hasError,
      scrollOffset,
      setFormData,
      formData,
      proposerOccupationData,
      images,
      juspayUrl,
      handleFileUpload,
      selectedBtn,
      setSelectedBtn,
      setOpenBottomSheet,
      showOverlay,
      allErrors,
      setValidationMessages,
      insuredMemberIndex = false,
      setOverlayLoading,
      selectedFile,
      updateAddCovers,
      premiumLoading,
      selectedTab,
      setSelectedTab,
      formIndex,
      covers,
      chronicMember,
      coverName,
      setCoversValidations,
      selectedPremiumAmount,
      checkBoxType,
      renderItemPayload,
      hospiCashData,
      setHospiCashData,
      setFormJsonData,
      updateChronicQuestions,
      userQuestion,
      isHealthAndLifestyle = false,
      formJsonData,
      parentIndex = false,
      familyPair,
      setFamilyPair,
      selectedFamilyPair,
      setSelectedFamilyPair,
      kidCount,
      setKidCount,
      partnerId,
      productId,
    },
    ref // Accept the ref here
  ) => {
    const {
      type,
      label,
      value,
      name,
      options,
      message,
      radioOptions,
      disabled,
      dynamicControls,
      methodName,
      onChangeMethod,
      required,
      visible,
      minLength,
      maxLength,
      validators,
      subControls,
    } = item;

    // const [idTypeData, setIdTypeData] = useState([]);
    // const [educationTypeData, setEducationTypeData] = useState([]);
    // const [maritalStatusData, setMaritalStatusData] = useState([]);
    const [memberKey, setMemberKey] = useState(null);
    const [errors, setErrors] = useState({});
    const [addOns, setAddOns] = useState([]);
    // const [apiData, setApiData] = useState({});

    useEffect(() => {
      if (item?.type === "displaycovers" && item?.methodName) {
        resolveMethod(item?.methodName, item)
          .then((data) => {
            setAddOns((prevAddOns) =>
              prevAddOns.length === 0 ? [...data] : prevAddOns
            );
          })
          .catch((error) => {
            console.error("Error resolving method:", error);
          });
      }
    }, [item]);

    if (
      ![
        "text",
        "select",
        "date",
        "email",
        "phonenumber",
        "idnumber",
        "radio",
        "button",
        "multiSelectCheckbox",
        "tabview",
        "paragraph",
        "number",
        "custom-radio",
        "combinedCheckbox",
        "questionnaire",
        "details",
        "fileupload",
        "summary",
        "banner",
        "checkbox",
        "image",
        "editableInfo",
        "password",
        "displaycovers",
        "multipleselect",
        "hospiCashInfo",
        "claimInfo",
        "chronicquestionnaire",
        "activePolicyInfo",
        "line",
        "questionnaireSummary",
        "textarea",
        // "customizeSelect",
        "portabilityInfo",
      ].includes(type)
    )
      return null;

    const handleChange = (text) => {
      if (
        onChangeMethod &&
        onChangeMethod !== "setForAllOtherMember" &&
        onChangeMethod !== "alterOccupationAndNatureOfDuty" &&
        onChangeMethod !== "getNatureOfWorkByOccupation" &&
        onChangeMethod !== "autoSelectControlValueForAllMembers" &&
        onChangeMethod !== "alterSumInsuredOptions" &&
        onChangeMethod !== "getSumInsured"
      ) {
        console.log("insuredMemberIndex----=--=---->>>>>", insuredMemberIndex);
        console.log("name for the zone-=-=-=-=---------------->>", name);

        // Needs to be removed once setFormSelfMember is implemented
        // if (onChangeMethod !== "setForSelfMember") {
        // Sent insuredMemberIndex as we need it in dynamicControlsForm
        resolveMethod(
          onChangeMethod,
          name,
          text,
          item,
          insuredMemberIndex,
          parentIndex
        );
        return;
        // }
      }

      if (insuredMemberIndex >= 0 && insuredMemberIndex !== false) {
        onChange(insuredMemberIndex, name, text);

        if (name === "pincode" && text.length == 6) {
          updateZoneAndSumInsured(insuredMemberIndex, text);
        }
      } else {
        onChange(name, text);
      }
    };

    const handleMemberDetailsChange = (members) => {
      setFormData((prev) => {
        const updatedInsuredMembers = members?.reduce((acc, member) => {
          acc[member.relation] = member?.isChecked;
          return acc;
        }, {});

        console.log("selectedMembers=====>>><<<>>>", members);

        // const updatedMemberDetails = members?.map((member) => {
        //   const existingMember = prev?.insuredMemberDetails?.find(
        //     (m) => m?.relation === member?.relation
        //   );
        //   return {
        //     ...member,
        //     chronicDiseases: existingMember ? existingMember.chronicDiseases : [],
        //   };
        // });

        const numberOfInsuredMembers = Object.values(
          updatedInsuredMembers
        ).filter(Boolean).length;

        return {
          ...prev,
          insuredMembers: updatedInsuredMembers,
          // insuredMemberDetails: updatedMemberDetails,
          numberOfInsuredMembers: numberOfInsuredMembers,
        };
      });

      setValidationMessages((prevState) => ({
        ...prevState,
        insuredMembers: false,
      }));
    };

    const handleInputChange = (index, fieldName, value) => {
      setFormData((prevFormData) => {
        if (!Array.isArray(prevFormData?.insuredMemberDetails)) {
          return prevFormData;
        }

        const updatedDetails = [...prevFormData.insuredMemberDetails];

        if (fieldName === "memberdob") {
          const age = value ? calculateAge(value) : null;

          const isInDays = typeof age === "string" && age.includes("days");
          const numericAge = !isNaN(parseInt(age, 10))
            ? parseInt(age, 10)
            : null;

          updatedDetails[index] = {
            ...updatedDetails[index],
            [fieldName]: value,
            memberAge: isInDays
              ? age
              : numericAge !== null
              ? numericAge.toString()
              : "",
          };
        } else {
          updatedDetails[index] = {
            ...updatedDetails[index],
            [fieldName]: value,
          };
        }

        return {
          ...prevFormData,
          insuredMemberDetails: updatedDetails,
        };
      });
      setValidationMessages((prevState) => {
        if (!Array.isArray(prevState?.insuredMemberDetails)) {
          return prevState;
        }

        let updatedValidationMessages = [...prevState.insuredMemberDetails];

        if (
          fieldName === "chronicDiseases" &&
          formData?.hasOwnProperty("productName") &&
          formData?.productName?.includes("VYTL")
        ) {
          const updatedValidationMessages = Array.isArray(
            prevState?.insuredMemberDetails
          )
            ? prevState.insuredMemberDetails.map((obj) => {
                if (typeof obj !== "object" || obj === null) return obj;

                return {
                  ...obj,
                  chronicDiseases: Object.prototype.hasOwnProperty.call(
                    obj,
                    "chronicDiseases"
                  )
                    ? obj.chronicDiseases
                    : false,
                };
              })
            : [];
        } else {
          updatedValidationMessages[index] = {
            ...updatedValidationMessages[index], // Preserve existing messages
            [fieldName]: false,
          };
        }

        return {
          ...prevState,
          insuredMemberDetails: updatedValidationMessages,
        };
      });
    };

    const handleCheckbox = (checked, keyToUpdate) => {
      // console.log(
      //   "-\n\n",
      //   name,
      //   checked?.marked,
      //   keyToUpdate,
      //   "\n\n-______-"
      // );
      if (checked?.marked == false) {
        global.changeControlVisibility("next", false);
        global.changeControlVisibility("recalculate", true);
      }
      updateAddCovers(
        name,
        keyToUpdate,
        checked?.marked,
        null,
        item?.subControls
      );
      if (checked?.marked) {
        showOverlay(item.name);
      } else {
        global.modifyCoversOfAS(name, false);
        if (item?.dependentAddOnControls) {
          // changeAddOnDependentControl(item, false); //! add this line to reset dependent addoncontrols

          const dependentCheckedMembers = [];

          Object.entries(formData[name]?.["addOnDetails"] || {}).forEach(
            ([member, fields]) => {
              const checkbox = fields.find(
                (field) => "memberCheckbox" in field
              );

              console.log(member, "member");
              if (checkbox?.memberCheckbox !== true) return;

              // if (isCheckedInDependent) {
              dependentCheckedMembers.push(member);
              // }
            }
          );

          // *Enable members who are checked in the current addOn for other addOns which are in dependentAddOnControls
          dependentCheckedMembers.forEach((member) => {
            disableSelectedMembersInDependent(
              item?.dependentAddOnControls,
              member,
              false
            );
          });
        }
      }
    };

    const renderInputComponent = () => {
      switch (type) {
        case "text":
        case "email":
        case "phonenumber":
        case "idnumber":
          return (
            <GenericInput
              name={name}
              type={type}
              placeholder={label}
              value={value}
              onChangeText={handleChange}
              isEditable={!disabled}
              required={required}
              maxLength={maxLength}
              validators={validators}
              setValidationMessages={setValidationMessages}
            />
          );
        case "number":
          return (
            <GenericInput
              name={name}
              type={type}
              placeholder={label}
              value={value}
              onChangeText={handleChange}
              isEditable={!disabled}
              required={required}
              keyboardType="numeric"
              maxLength={maxLength}
              validators={validators}
              setValidationMessages={setValidationMessages}
              onBlur={() => {
                // * TO HANDLE CONFIRM ACCOUNT NUMBER VALIDATION
                if (name === "confAccountNumber" || name === "accountNumber") {
                  if (formData?.accountNumber !== formData?.confAccountNumber) {
                    handleChange("");
                    Toast.show({
                      type: "error",
                      position: "bottom",
                      text1:
                        "AccountNumber and Confirm AccountNumber should be matched",
                      visibilityTime: 3000,
                      bottomOffset: 100,
                      swipeable: false,
                    });
                  }
                } else null;
              }}
            />
          );
        case "date":
          return (
            <DateInput
              key={value}
              placeholder={label}
              value={value}
              onChangeText={
                formIndex != 0
                  ? handleChange
                  : (text) => setForSelfMember([name, text])
              }
              selectedDate={value}
              required={required}
              minimumDate={item?.minDateLength && item?.minDateLength}
              isYatra={true}
            />
          );
        case "select":
          return (
            // <PickerInput
            //   label={label}
            //   onValueChange={(item) => handleChange(item)}
            //   options={getOptions()}
            //   selectedValue={value}
            // />
            <DropdownComponent
              label={label}
              onValueChange={
                // Needs to be removed once setForSelfMember is implemented
                item.onChangeMethod &&
                item.onChangeMethod !== "setForAllOtherMember" &&
                item.onChangeMethod !== "alterOccupationAndNatureOfDuty" &&
                item.onChangeMethod !== "getNatureOfWorkByOccupation" &&
                item.onChangeMethod !== "autoSelectControlValueForAllMembers" &&
                item.onChangeMethod !== "alterSumInsuredOptions" &&
                item.onChangeMethod !== "getSumInsured"
                  ? (type) => {
                      console.log(
                        item.onChangeMethod,
                        "on Change method in dropdown---------------------------------------"
                      );
                      if (
                        insuredMemberIndex >= 0 &&
                        insuredMemberIndex !== false
                      ) {
                        resolveMethod(
                          item.onChangeMethod,
                          name,
                          type,
                          insuredMemberIndex,
                          item,
                          parentIndex
                        );
                      } else {
                        resolveMethod(item.onChangeMethod, name, type, item); // ! changed type, name to name, type in parameters might need to change it again
                      }
                    }
                  : handleChange
              }
              // options={getOptions()}
              options={options}
              selectedValue={value}
              scrollOffset={scrollOffset}
              required={required}
              isDisabled={disabled}
            />
          );

        // case "customizeSelect":
        //   return (
        //     <CustomizeSelect
        //       label={label}
        //       options={options}
        //       onValueChange={(value) => {
        //         handleChange(value);
        //       }}
        //       selectedValue={value}
        //       required={required}
        //     />
        //   );
        case "radio":
          const handleOnValueChange = (prop) => {
            if (item?.onChangeMethod && global[item.onChangeMethod]) {
              if (
                item?.onChangeMethod === "changeHospiCoverDependentControls"
              ) {
                renderItemPayload.selectedObj = prop;
                global[item.onChangeMethod](renderItemPayload);
              } else if (
                item?.onChangeMethod === "changePreviousCurrentPolicyDetails"
              ) {
                global[item.onChangeMethod](prop, insuredMemberIndex);
              } else {
                global[item.onChangeMethod](prop);
                // handleChange(prop);
              }
            } else if (item?.onChangeMethod) {
              console.log(item?.onChangeMethod, "clicked");
            } else {
              if (item?.dependentControls) {
                if (prop?.value == "Y") {
                  global.changeMainFormDependentControls(
                    item,
                    true,
                    renderItemPayload?.member,
                    renderItemPayload?.questionName
                  );
                } else {
                  global.changeMainFormDependentControls(
                    item,
                    false,
                    renderItemPayload?.member,
                    renderItemPayload?.questionName
                  );
                }
              }
              // ! sends whole object to handleChange
              // handleChange(prop);
            }
          };
          return (
            <RadioButtonComponent
              placeholder={label}
              value={value}
              onValueChange={handleOnValueChange}
              radioOptions={radioOptions}
              name={name}
              handleValueChange={(key, value) => {
                if (insuredMemberIndex >= 0 && insuredMemberIndex !== false) {
                  onChange(insuredMemberIndex, key, value);
                } else {
                  onChange(key, value);
                }
              }}
              required={required}
              type={renderItemPayload?.radioBtnType ?? null}
            />
          );
        case "checkbox":
          return (
            <GenericCheckBox
              checked={value}
              setChecked={(checkboxItem) => {
                // ! Needs to be changed for insuredMembers
                if (setFormData && setValidationMessages) {
                  setFormData((prev) => {
                    const updatedFormData = {
                      ...prev,
                      [checkboxItem?.name]: !prev[checkboxItem?.name],
                    };

                    if (updatedFormData[checkboxItem?.name]) {
                      setValidationMessages((prevErrors) => ({
                        ...prevErrors,
                        [checkboxItem?.name]: false,
                      }));
                    }

                    return updatedFormData;
                  });
                } else if (
                  insuredMemberIndex >= 0 &&
                  insuredMemberIndex !== false
                ) {
                  if (
                    renderItemPayload?.coverMemberName &&
                    (hospiCashData?.familyGroup === item?.group ||
                      hospiCashData?.familyGroup === "")
                  ) {
                    if (!checkboxItem.marked) {
                      const updated = {
                        ...hospiCashData,
                        familyGroup: item?.group,
                        selectedFamilyMembers: [
                          ...hospiCashData?.selectedFamilyMembers,
                          item?.label,
                        ],
                        hospiCashSelected: !checkboxItem.marked,
                        hospiCashTab: renderItemPayload?.memberIndex,
                      };
                      const key = item?.name;
                      const value = !checkboxItem.marked;
                      onChange(renderItemPayload?.coverIndex, key, value);

                      setHospiCashData(updated);

                      //   setFormData((prev) => ({
                      //     ...prev,
                      //     insuredMemberDetails: prev?.insuredMemberDetails?.map(
                      //       (member, index) => {
                      //         if (index === renderItemPayload?.memberIndex) {
                      //           return {
                      //             ...member,
                      //             ...updated,
                      //           };
                      //         }
                      //         return member;
                      //       }
                      //     ),
                      //   }));
                    } else {
                      const updated = {
                        ...hospiCashData,
                        familyGroup:
                          hospiCashData?.selectedFamilyMembers?.length > 1
                            ? item?.group
                            : "",
                        selectedFamilyMembers:
                          hospiCashData?.selectedFamilyMembers?.filter(
                            (member) => member !== item?.label
                          ),
                        hospiCashSelected:
                          hospiCashData?.selectedFamilyMembers?.length > 1
                            ? !checkboxItem.marked
                            : false,
                        hospiCashTab:
                          hospiCashData?.selectedFamilyMembers?.length > 1
                            ? renderItemPayload?.memberIndex
                            : -1,
                      };

                      setHospiCashData(updated);
                      const key = item?.name;
                      const value = !checkboxItem.marked;
                      onChange(renderItemPayload?.coverIndex, key, value);

                      setFormData((prev) => ({
                        ...prev,
                        insuredMemberDetails: prev?.insuredMemberDetails?.map(
                          (member, index) => {
                            if (index === renderItemPayload?.memberIndex) {
                              return {
                                ...member,
                                ...updated,
                              };
                            }
                            return member;
                          }
                        ),
                      }));
                    }
                  } else {
                    const prevValue = formData?.insuredMemberDetails?.[
                      insuredMemberIndex
                    ]?.[item?.name]
                      ? true
                      : false;
                    if (item.hasOwnProperty("group")) {
                      onChange(insuredMemberIndex, item?.name, true);
                      setTimeout(() => {
                        onChange(insuredMemberIndex, item?.name, false);
                      }, 0);
                    } else {
                      onChange(insuredMemberIndex, item?.name, !prevValue);
                    }
                  }
                } else if (chronicMember) {
                  onChange(item?.name, !!!checkboxItem.marked);
                } else if (isHealthAndLifestyle) {
                  onChange(item?.name, !!!checkboxItem.marked);
                }
                if (item?.dependentControls) {
                  if (chronicMember) {
                    global.changeMainFormDependentControls(
                      item,
                      !!!checkboxItem.marked,
                      chronicMember,
                      coverName
                    );
                  } else if (renderItemPayload?.coverMemberName) {
                    // console.log("hey member", checkboxItem.marked, member);
                    if (
                      hospiCashData?.familyGroup === item?.group ||
                      hospiCashData?.familyGroup === ""
                    ) {
                      global.changeMainFormDependentControls(
                        item,
                        !!!checkboxItem.marked,
                        renderItemPayload?.coverMemberName,
                        null,
                        renderItemPayload?.memberIndex + 1
                      );
                    }
                  } else {
                    global.changeMainFormDependentControls(
                      item,
                      !!!checkboxItem.marked
                    );
                  }
                }
              }}
              item={item}
              RenderInsideComponent={({ item }) => (
                <View style={styles.checkboxContentContainer}>
                  <Text>{label}</Text>
                </View>
              )}
              type={checkBoxType ?? "type4.1"}
              disabled={disabled}
            />
          );
        case "button":
          let buttonStyle = {};
          if (styles[name]) {
            buttonStyle = styles[name];
          } else {
            buttonStyle = styles.btnContainer;
          }
          let className = item.class;
          return className.includes("paymentBtn") ? (
            <PaymentType
              title={item.name}
              id={item.name}
              isSelected={selectedBtn === item.name}
              onSelect={() => {
                if (methodName && global[methodName]) {
                  setSelectedBtn(item.name);
                  global[methodName](item);
                } else {
                  console.log("Method not found, performing fallback");
                }
              }}
            />
          ) : (
            <GenericButton
              title={label}
              onPress={() => {
                if (methodName && global[methodName]) {
                  if (
                    methodName == "addMoreClaimPolicies" ||
                    methodName == "addMorePortabilityPolicies" ||
                    methodName == "duplicatePortabilityPolicyForAllMembers"
                  ) {
                    global[methodName](
                      renderItemPayload?.controlName,
                      renderItemPayload?.memberIndex,
                      renderItemPayload?.innerControlIndex
                    );
                  } else if (methodName == "duplicateForAllMembers") {
                    global[methodName](renderItemPayload?.memberIndex);
                  } else {
                    global[methodName](item);
                  }
                } else {
                  console.log(
                    "Method not found, performing fallback",
                    methodName
                  );
                }
              }}
              mainContainerStyle={buttonStyle}
              textStyles={styles.btnText}
              disabled={disabled}
              disabledBackgroundColor="#767D93"
            />
          );
        case "multiSelectCheckbox":
          return (
            <YatraMemberDetails
              key={formData?.insuredMembers}
              initialInsuredMembers={formData?.insuredMembers}
              insuredMemberDetailsDummy={formData?.insuredMemberDetails}
              onChangeMemberDetails={handleMemberDetailsChange}
              logSelection={logSelection}
              control={item}
              checkboxOptions={item.selectCheckboxOptions}
              formIndex={formIndex}
              appendInsuredMember={appendInsuredMember}
              dynamicFormData={formData}
              familyPair={familyPair}
              setFamilyPair={setFamilyPair}
              selectedFamilyPair={selectedFamilyPair}
              setSelectedFamilyPair={setSelectedFamilyPair}
              kidCount={kidCount}
              partnerId={partnerId}
              productId={productId}
            />
          );
        case "questionnaire":
          if (item?.subControls) {
            return (
              <>
                <Questionnaire
                  name={name}
                  label={label}
                  setOpenBottomSheet={setOpenBottomSheet}
                  handleSelect={showOverlay}
                  formData={formData} // *To show Self Spouse or any other member that has answered questions
                />
              </>
            );
          } else if (item?.innerControls) {
            return (
              <View
                style={{
                  gap: 16,
                  borderWidth: 0.5,
                  borderColor: "#999",
                  borderRadius: 14,
                  paddingVertical: scale(13),
                  paddingHorizontal: scale(8),
                }}
              >
                {item?.innerControls?.map((innerControl) => {
                  const isVisible = innerControl?.visible ?? true;
                  if (!isVisible) return null;

                  const value = formData?.[coverName]?.["addOnDetails"]?.[
                    chronicMember
                  ]?.find((itemObj) =>
                    Object.keys(itemObj?.[item?.name] ?? {}).includes(
                      innerControl?.name
                    )
                  )?.[item?.name]?.[innerControl?.name];
                  const isRequired = innerControl?.validators?.some(
                    (validator) => validator?.required
                  );
                  const errorMessage =
                    allErrors[chronicMember]?.[item?.name]?.[innerControl?.name]
                      ?.message ||
                    innerControl?.validators?.find((v) => v.required)?.message;
                  const hasError =
                    allErrors[chronicMember]?.[item?.name]?.[
                      innerControl?.name
                    ];
                  const shakeAnim = hasError
                    ? shakeAnimation
                    : new Animated.Value(0);

                  return (
                    <RenderInput
                      key={innerControl?.name} // Ensure a unique key
                      item={{
                        ...innerControl,
                        value,
                        required: isRequired,
                        message: errorMessage,
                      }}
                      shakeAnimation={shakeAnim}
                      setFormData={setFormData}
                      formData={formData}
                      hasError={hasError}
                      onChange={(key, value) => {
                        setCoversValidations((prev) => ({
                          ...prev,
                          [chronicMember]: {
                            ...prev?.[chronicMember],
                            [item?.name]: {
                              ...prev?.[chronicMember]?.[item?.name],
                              [key]: false,
                            },
                          },
                        }));
                        updateAddCovers(
                          coverName,
                          key,
                          value,
                          chronicMember,
                          null,
                          item?.name
                        );
                      }}
                    />
                  );
                })}
              </View>
            );
          }
        // case "chronicquestionnaire":
        //   return (
        //     <ChronicQuestionnaireComponent
        //       name={name}
        //       label={label}
        //       subControls={item?.subControls}
        //       formData={formData}
        //       setFormData={setFormData}
        //       errors={allErrors}
        //       setFormJsonData={setFormJsonData}
        //       updateChronicQuestions={updateChronicQuestions}
        //       shakeAnimation={shakeAnimation}
        //       setValidationMessages={setValidationMessages}
        //     />
        //   );
        case "paragraph":
          let paragraphStyle = {};
          if (styles[name]) {
            paragraphStyle = styles[name];
          } else {
            paragraphStyle = styles.paragraph;
          }
          if (label?.includes("{{emailId}}")) {
            const parts = label.split("{{emailId}}");

            return (
              <Text style={paragraphStyle}>
                {parts[0]}
                {formData?.emailId && (
                  <Text style={styles.highlightedText}>{formData.emailId}</Text>
                )}
                {parts[1]}
              </Text>
            );
          }

          return <Text style={paragraphStyle}>{label}</Text>;

        case "custom-radio":
          return (
            <CustomRadio
              value={value || selectedPremiumAmount}
              name={name}
              radioOptions={radioOptions}
              formData={formData}
              setFormData={setFormData}
              premiumLoading={premiumLoading}
            />
          );
        case "combinedCheckbox":
          let checkboxControl = item?.subControls?.find(
            (obj) => obj?.type == "checkbox"
          );
          // console.log(
          //   formData?.[item?.name]?.[checkboxControl?.name],
          //   " ::: Heyyy"
          // );
          return item?.visible && item?.name === "waitingPED" ? (
            <DropdownComponent
              label={item?.subControls[0]?.label}
              onValueChange={(value) => {
                setFormData((prev) => ({
                  ...prev,
                  [item?.name]: {
                    ...prev?.[item?.name],
                    [item?.subControls[0]?.name]: value,
                  },
                }));
                global.changeControlVisibility("next", false);
                global.changeControlVisibility("recalculate", true);
              }}
              options={item?.subControls[0]?.options}
              selectedValue={
                formData?.[item?.name]?.[item?.subControls[0]?.name]
              }
            />
          ) : (
            <CombinedCheckbox
              key={formData?.[item?.name]?.[checkboxControl?.name]}
              formControl={item}
              showOverlay={showOverlay}
              checked={formData?.[item?.name]?.[checkboxControl?.name]}
              setChecked={(checked) =>
                handleCheckbox(checked, checkboxControl?.name)
              }
            />
          );
        case "details":
          return (
            <View style={{ gap: 16 }}>
              {dynamicControls?.map((allSubForm, formIndex) => {
                const foundObject = allSubForm.find(
                  (item) => item.name === "relation"
                );
                let matchingIndex;
                if (foundObject?.value) {
                  matchingIndex = formData?.insuredMemberDetails?.findIndex(
                    (member) => member?.relation === foundObject?.value
                  );
                }

                return (
                  formIndex != 0 &&
                  allSubForm.map((subControl, index) => {
                    // console.log(allErrors[subControl?.name], "HELLO ERROR");
                    const isVisible = subControl?.visible;
                    // const value = formData[subControl.name];
                    const value =
                      formData?.insuredMemberDetails?.[matchingIndex]?.[
                        subControl.name
                      ];
                    const isRequired = subControl.validators?.some(
                      (validator) => validator.required
                    );
                    const errorMessage =
                      allErrors?.[name]?.[formIndex - 1]?.[subControl?.name]
                        ?.message ||
                      subControl.validators?.find((v) => v.required)?.message;
                    const hasError =
                      allErrors?.[name]?.[formIndex - 1]?.[subControl?.name];
                    const shakeAnim = hasError
                      ? shakeAnimation
                      : new Animated.Value(0);

                    return (
                      isVisible && (
                        <RenderInput
                          key={index}
                          item={{
                            ...subControl,
                            value: value,
                            required: isRequired,
                            message: errorMessage,
                          }}
                          shakeAnimation={shakeAnimation}
                          hasError={hasError}
                          setValidationMessages={setValidationMessages}
                          scrollOffset={scrollOffset}
                          onChange={handleInputChange}
                          formData={formData}
                          insuredMemberIndex={matchingIndex}
                        />
                      )
                    );
                  })
                );
              })}
            </View>
          );
        case "multipleselect":
          const onChangeMethod = (value) => {
            if (insuredMemberIndex >= 0) {
              onChange(insuredMemberIndex, name, value);
            } else {
              onChange(name, value);
            }
          };
          return (
            <CustomMultipleCheckbox
              value={value}
              label={label}
              options={options}
              handleChangeupdate={onChangeMethod}
              scrollOffset={scrollOffset}
              required={required}
            />
          );
      }
    };

    return type != "button" ? (
      <Animated.View
        ref={ref}
        style={{ transform: [{ translateX: shakeAnimation }], width: "100%" }}
      >
        {renderInputComponent()}
        {hasError && <Text style={styles.errorText}>{message}</Text>}
      </Animated.View>
    ) : (
      renderInputComponent()
    );
  }
);

global.resolveMethod = async (methodName, ...args) => {
  let filteredArgs = args?.filter((arg) => arg !== undefined && arg !== null);
  let data = "";
  if (typeof global[methodName] === "function") {
    data = global[methodName](filteredArgs);
  }
  return data;
};

const HealthAndLifestyleContent = ({
  name,
  subControls,
  formData,
  setFormData,
  errors,
  setErrors,
  setFormJsonData,
  setOpenBottomSheet,
  updateProductQuestions,
  shakeAnimation,
  validateHealthAndLifestyleFormData,
}) => {
  const handleCheckbox = (checked, index, name) => {
    updateProductQuestions(name, subControls[index]?.name, checked);
    setFormJsonData((prevState) => {
      return {
        ...prevState,
        formSections: prevState.formSections.map((section) => {
          return {
            ...section,
            formControls: section.formControls.map((control) => {
              if (
                control?.subControls &&
                control?.type == "questionnaire" &&
                control?.name == name
              ) {
                control.subControls[index + 1].visible = checked;
                if (checked == true) {
                  return {
                    ...control,
                    subControls: control.subControls.map(
                      (subControl, subIndex) => {
                        if (subIndex === index + 1) {
                          // to select the control thats one ahead (current control => checkbox | next control => form)
                          let newInnerArrayControl =
                            subControl.innerArrayControl.map((innerArray) => {
                              return innerArray.map((innerItem) => ({
                                ...innerItem,
                              }));
                            });
                          if (newInnerArrayControl?.length <= 1) {
                            let updatedInnerArrayControl = [
                              ...newInnerArrayControl[0],
                            ];
                            // updatedInnerArrayControl[0].label = `label-${index}`;
                            newInnerArrayControl.push(updatedInnerArrayControl);
                            return {
                              ...subControl,
                              innerArrayControl: newInnerArrayControl,
                            };
                          } else {
                            return {
                              ...subControl,
                            };
                          }
                        }
                        return {
                          ...subControl,
                        };
                      }
                    ),
                  };
                } else {
                  return {
                    ...control,
                    subControls: control.subControls.map(
                      (subControl, subIndex) => {
                        if (subIndex === index + 1) {
                          // let newInnerArrayControl = [
                          //   ...subControl.innerArrayControl,
                          // ];
                          let updatedInnerArrayControl = [
                            [...subControl.innerArrayControl[0]],
                          ];
                          // updatedInnerArrayControl[0].label = `label-${index}`;
                          return {
                            ...subControl,
                            innerArrayControl: updatedInnerArrayControl,
                          };
                        }
                        return {
                          ...subControl,
                        };
                      }
                    ),
                  };
                }
              }
              return {
                ...control,
              };
            }),
          };
        }),
      };
    });
  };
  const handleAddDiseaseForm = (index, name) => {
    setFormJsonData((prevState) => {
      return {
        ...prevState,
        formSections: prevState.formSections.map((section) => {
          return {
            ...section,
            formControls: section.formControls.map((control) => {
              if (
                control?.subControls &&
                control?.type == "questionnaire" &&
                control?.name == name
              ) {
                return {
                  ...control,
                  subControls: control.subControls.map(
                    (subControl, subIndex) => {
                      if (subIndex === index) {
                        // let newInnerArrayControl = [
                        //   ...subControl.innerArrayControl,
                        // ];
                        // let newInnerArrayControl = [
                        //   ...subControl.innerArrayControl.map((innerArray) => {
                        //     return [...innerArray];
                        //   }),
                        // ];
                        let newInnerArrayControl =
                          subControl.innerArrayControl.map((innerArray) => {
                            return innerArray.map((innerItem) => ({
                              ...innerItem,
                            }));
                          });
                        let updatedInnerArrayControl = [
                          ...newInnerArrayControl[0],
                        ];
                        // updatedInnerArrayControl[0].label = `label-${Math.random()}`;
                        newInnerArrayControl.push(updatedInnerArrayControl);
                        return {
                          ...subControl,
                          innerArrayControl: newInnerArrayControl,
                        };
                      }
                      return {
                        ...subControl,
                      };
                    }
                  ),
                };
              }
              return {
                ...control,
              };
            }),
          };
        }),
      };
    });
  };
  const appendInnerArrayControls = (subcontrolName, index, name) => {
    // formData?.[name]?.[subcontrolName].forEach((form, idx) => {
    //   handleAddDiseaseForm(index + 1, name);
    // });
  };
  const handleDelete = (index, formCardIndex, subcontrolName) => {
    setFormData((prev) => {
      let updatedData = { ...prev[name] };

      if (Array.isArray(updatedData[subcontrolName])) {
        let updatedArray = [...updatedData[subcontrolName]];
        let deleteIndex = formCardIndex - 1;

        if (deleteIndex >= 0 && deleteIndex < updatedArray.length) {
          updatedArray.splice(deleteIndex, 1);
        } else {
          console.error(
            `Index ${deleteIndex} is out of bounds for ${subcontrolName}`
          );
          return prev;
        }

        return {
          ...prev,
          [name]: {
            ...updatedData,
            [subcontrolName]: updatedArray,
          },
        };
      } else {
        console.error(`${subcontrolName} is not an array`);
        return prev;
      }
    });
    setFormJsonData((prevState) => {
      return {
        ...prevState,
        formSections: prevState.formSections.map((section) => {
          return {
            ...section,
            formControls: section.formControls.map((control) => {
              if (control?.subControls && control?.type == "questionnaire") {
                return {
                  ...control,
                  subControls: control.subControls.map(
                    (subControl, subIndex) => {
                      if (subIndex === index) {
                        let newInnerArrayControl =
                          subControl.innerArrayControl.map((innerArray) =>
                            innerArray.map((innerItem) => ({
                              ...innerItem, // Ensure deep cloning of innerItem
                            }))
                          );
                        newInnerArrayControl.splice(formCardIndex, 1);
                        return {
                          ...subControl,
                          innerArrayControl: newInnerArrayControl,
                        };
                      }
                      return {
                        ...subControl,
                      };
                    }
                  ),
                };
              }
              return {
                ...control,
              };
            }),
          };
        }),
      };
    });
  };
  const handleDoneButton = (dynamicFormData, subControls) => {
    let errors = validateHealthAndLifestyleFormData(
      dynamicFormData,
      subControls
    );
    if (Object.keys(errors).length !== 0) {
      setErrors(errors);
      return;
    } else {
      setErrors({});
    }
    setOpenBottomSheet(false);
  };
  const checkboxCalled = useRef({});
  return (
    <View style={styles.bottomSheetContainer}>
      <View style={styles.bottomSheetHeaderSection}>
        <Text style={styles.bottomSheetHeading}>Add Disease</Text>
      </View>
      <View style={styles.bottomSheetFormSection}>
        {subControls?.map((subControl, index) => {
          if (index > 1) {
            if (subControl?.type === "checkbox") {
              let checkBoxValue = formData?.[name]?.[subControl?.name];
              if (
                checkBoxValue == true &&
                !checkboxCalled.current[subControl?.name]
              ) {
                // handleCheckbox(checkBoxValue, index, name);
                appendInnerArrayControls(
                  subControls[index + 1]?.name,
                  index,
                  name
                );
                checkboxCalled.current[subControl?.name] = true;
              }
              return (
                <View>
                  <ProposerCheckBox
                    checked={!!checkBoxValue}
                    setChecked={(item) =>
                      handleCheckbox(item?.marked, index, name)
                    }
                    item={subControl}
                    RenderInsideComponent={({ item }) => (
                      <View style={styles.checkboxContentContainer}>
                        <Text style={styles.diseaseCheckboxLabel}>
                          {subControl?.label}
                        </Text>
                      </View>
                    )}
                    type={"type6"}
                  />
                </View>
              );
            }
            if (subControl?.innerArrayControl && subControl.visible) {
              // console.log(subControl?.label, index);
              return (
                <View style={{ gap: 18 }}>
                  {subControl?.innerArrayControl.map(
                    (allSubForm, formCardIndex) => {
                      if (formCardIndex > 0) {
                        return (
                          <View style={styles.diseaseFormCard}>
                            {formCardIndex > 1 && (
                              <View style={styles.deleteButtonContainer}>
                                <TouchableOpacity
                                  style={styles.deleteButton}
                                  onPress={() =>
                                    handleDelete(
                                      index,
                                      formCardIndex,
                                      subControl?.name
                                    )
                                  }
                                >
                                  <DELETE_ICON_RED />
                                  {/* <Text style={styles.deleteButtonText}>
                                    Delete
                                  </Text> */}
                                </TouchableOpacity>
                              </View>
                            )}
                            {allSubForm.map((innerControl, idx) => {
                              // console.log("ssssssssss ", innerControl);
                              const isVisible = innerControl?.visible;

                              const value =
                                formData[name]?.[subControl?.name]?.[
                                  formCardIndex - 1
                                ]?.[innerControl.name];
                              const isRequired = innerControl.validators?.some(
                                (validator) => validator.required
                              );
                              const errorMessage =
                                errors[subControl?.name]?.[formCardIndex - 1]?.[
                                  innerControl.name
                                ]?.message ||
                                innerControl.validators?.find((v) => v.required)
                                  ?.message;
                              const hasError =
                                errors[subControl?.name]?.[formCardIndex - 1]?.[
                                  innerControl.name
                                ];
                              const shakeAnim = hasError
                                ? shakeAnimation
                                : new Animated.Value(0);
                              return (
                                isVisible && (
                                  <RenderInput
                                    key={idx}
                                    item={{
                                      ...innerControl,
                                      value,
                                      required: isRequired,
                                      message: errorMessage,
                                    }}
                                    shakeAnimation={shakeAnim}
                                    setFormData={setFormData}
                                    formData={formData}
                                    hasError={hasError}
                                    onChange={(key, value) => {
                                      setErrors((prevErrors) => ({
                                        ...prevErrors,
                                        [subControl?.name]: prevErrors[
                                          subControl?.name
                                        ]?.map((entry, idx) =>
                                          idx === formCardIndex - 1
                                            ? {
                                                ...entry,
                                                [innerControl?.name]: false,
                                              }
                                            : entry
                                        ),
                                      }));
                                      updateProductQuestions(
                                        name,
                                        key,
                                        value,
                                        subControl?.name,
                                        formCardIndex - 1
                                      );
                                    }}
                                    isHealthAndLifestyle={true}
                                  />
                                )
                              );
                            })}
                          </View>
                        );
                      }
                    }
                  )}
                  {subControl?.innerArrayControl.length > 1 && (
                    <View style={styles.bottomSheetAddBtnContainer}>
                      <GenericButton
                        title={"Add"}
                        onPress={() => handleAddDiseaseForm(index, name)}
                        mainContainerStyle={styles.smallBtnContainer}
                        textStyles={styles.btnText}
                        disabled={false}
                        disabledBackgroundColor="#767D93"
                      />
                    </View>
                  )}
                </View>
              );
            }
            if (subControl?.type === "button") {
              return (
                <View style={styles.bottomSheetDoneBtnContainer}>
                  <GenericButton
                    title={"Done"}
                    onPress={() =>
                      handleDoneButton(formData[name], subControls)
                    }
                    mainContainerStyle={styles.smallBtnContainer}
                    textStyles={styles.btnText}
                    disabled={false}
                    disabledBackgroundColor="#767D93"
                  />
                </View>
              );
            }
          }
        })}
      </View>
    </View>
  );
};

// Add covers starts

const AddCovers = ({
  name,
  subControls,
  formData,
  setFormData,
  errors,
  coversValidations,
  setCoversValidations,
  setFormJsonData,
  setOpenBottomSheet,
  handleFormDataChangeFunction,
  updateAddCovers,
  covers,
  setCovers,
  setChronicDiseases,
  disabledCovers,
  validationRules,
  formJsonData,
  validateNonQuestionnaireFormData,
  coverControl,
}) => {
  let member; // this will always have last value of form
  const handleCheckbox = (item, coreControl, member) => {
    // console.log("-\n\n", item, coreControl, "\n\n-______-");
    updateAddCovers(name, coreControl.name, item?.marked, member);
    if (coreControl.onChangeMethod) {
      resolveMethod(
        coreControl.onChangeMethod,
        item?.marked,
        coreControl,
        name
      );
    }
    if (coreControl?.dependentControls) {
      global.changeMainFormDependentControls(
        coreControl,
        item?.marked,
        member,
        name
      );
    }
  };

  const updateCoversWithSubControl = (subControl, data) => {
    setCovers((prevCovers) => {
      const updatedCovers = { ...prevCovers };

      Object.keys(data).forEach((member) => {
        const memberData = data[member];
        const memberChecked = memberData.some(
          (item) => item.memberCheckbox === true
        );

        if (!updatedCovers[member]) updatedCovers[member] = [];

        let coverId = null;
        let coverName = null;
        let addOnSumInsured = null;
        let weeklyCashLimit = null;
        let noOfDays = null;
        let plan = null;

        subControl.forEach((key) => {
          if (key.name === "addOnId") {
            coverId = key.value;
          } else if (key.name === "optionalCoverName") {
            coverName = key.value;
          }
        });

        memberData.forEach((item) => {
          if (item.addOnSumInsured) {
            addOnSumInsured = item.addOnSumInsured;
          } else if (item.roomType) {
            addOnSumInsured = item.roomType;
          } else if (item.plan) {
            plan = item.plan;
          }

          if (item?.weeklyCashLimit) {
            weeklyCashLimit = item.weeklyCashLimit;
          }
          if (item?.noOfDays) {
            noOfDays = item.noOfDays;
          }
        });

        // If addOnSumInsured is still undefined, check in formData.insuredMemberDetails
        if (!addOnSumInsured) {
          const insuredMember = formData?.insuredMemberDetails?.find(
            (insured) => insured.relation === member
          );

          if (insuredMember && insuredMember?.sumInsured) {
            addOnSumInsured = insuredMember.sumInsured;
          }
        }

        if (coverId && coverName) {
          const existingCoverIndex = updatedCovers[member].findIndex(
            (cover) => cover.coverId === coverId
          );

          if (memberChecked) {
            const coverObject = {
              coverId,
              value: addOnSumInsured,
              coverName,
            };

            if (weeklyCashLimit !== null) {
              coverObject.weeklyCashLimit = weeklyCashLimit;
            }
            if (noOfDays !== null) {
              coverObject.noOfDays = noOfDays;
            }
            if (plan !== null) {
              coverObject.plan = plan;
            }

            if (existingCoverIndex !== -1) {
              updatedCovers[member][existingCoverIndex] = coverObject;
            } else {
              updatedCovers[member].push(coverObject);
            }
          } else {
            if (existingCoverIndex !== -1) {
              updatedCovers[member].splice(existingCoverIndex, 1);
            }
          }
        }
      });
      return updatedCovers;
    });

    if (
      formData?.hasOwnProperty("isChronicCare") &&
      formData?.isChronicCare == "Y"
    ) {
      setChronicDiseases((prevDiseases) => {
        const updatedDiseases = { ...prevDiseases };

        Object.keys(data).forEach((member) => {
          const memberData = data[member];
          const memberChecked = memberData.some(
            (item) => item.memberCheckbox === true
          );

          if (!updatedDiseases[member]) updatedDiseases[member] = "";

          if (memberChecked) {
            let diseases = [];

            memberData.forEach((item) => {
              if (typeof item === "object" && !Array.isArray(item)) {
                Object.keys(item).forEach((key) => {
                  if (item[key] === true && key !== "memberCheckbox") {
                    diseases.push(key);
                  }
                });
              }
            });

            updatedDiseases[member] = diseases.join(", ");
          }
        });
        return updatedDiseases;
      });
    }
  };

  const createChronicQuestionnaireState = (
    key,
    member,
    receivedObject,
    checkedValue
  ) => {
    let formattedData;
    if (checkedValue) {
      formattedData = receivedObject.innerControls.reduce((acc, control) => {
        acc[control.name] = control.value;
        return acc;
      }, {});
    } else {
      formattedData = {};
    }
    setFormData((prevData) => ({
      ...prevData,
      [key]: {
        ...prevData[key],
        addOnDetails: {
          ...prevData[key].addOnDetails,
          [member]: prevData[key].addOnDetails[member].map((fieldObj) => {
            if (fieldObj[receivedObject.name] !== undefined) {
              return { [receivedObject.name]: formattedData };
            }
            return fieldObj;
          }),
        },
      },
    }));
  };

  function validateCoversFormData(dynamicFormData, jsonData) {
    let errors = {};
    Object.keys(dynamicFormData).forEach((member) => {
      const memberData = dynamicFormData[member];
      const memberJson = jsonData.find((m) => m.name === member);
      if (!memberJson) return;

      const coreControls = memberJson.coreControls || [];

      memberData.forEach((fieldObj) => {
        const fieldName = Object.keys(fieldObj)[0];
        const fieldValue = fieldObj[fieldName];

        const diseaseControl = coreControls.find(
          (control) => control.name === fieldName
        );

        if (!diseaseControl || typeof fieldValue !== "object") return;
        if (Object.keys(fieldValue).length === 0) return;

        const diseaseForm = fieldValue;
        const diseaseFormDefinition = diseaseControl;
        if (!diseaseFormDefinition || !diseaseFormDefinition.innerControls)
          return;

        let diseaseErrors = {};

        diseaseFormDefinition.innerControls.forEach((innerControl) => {
          const innerFieldName = innerControl.name;
          const innerFieldValue = diseaseForm[innerFieldName];
          const fieldValidators = innerControl.validators || [];
          let fieldErrors = {};

          // Required validation
          const requiredValidator = fieldValidators.find(
            (v) => v.validatorName === "required"
          );
          if (requiredValidator && innerFieldValue == "") {
            fieldErrors.message = requiredValidator.message;
          }

          // Pattern validation
          const patternValidator = fieldValidators.find((v) => v.pattern);
          if (patternValidator && innerFieldValue) {
            try {
              const regex = new RegExp(`^${patternValidator.pattern}$`);
              if (!regex.test(innerFieldValue)) {
                fieldErrors.message =
                  patternValidator.message || "Invalid format.";
              }
            } catch (error) {
              console.error(
                "Invalid regex pattern:",
                patternValidator.pattern,
                error
              );
              fieldErrors.message = "Invalid pattern provided.";
            }
          }

          if (Object.keys(fieldErrors).length > 0) {
            diseaseErrors[innerFieldName] = fieldErrors;
          }
        });

        if (Object.keys(diseaseErrors).length > 0) {
          if (!errors[member]) {
            errors[member] = {};
          }
          errors[member][diseaseControl?.name] = diseaseErrors;
        }
      });
    });
    return errors;
  }

  return (
    <View style={styles.bottomSheetContainer}>
      <View style={styles.bottomSheetHeaderSection}>
        <Text style={styles.bottomSheetHeading}>Select Member</Text>
      </View>
      <View style={styles.bottomSheetFormSection}>
        {subControls?.map((subControl, index) => {
          // console.log(subControl?.name, " ===--- \n");
          return (
            <View key={index}>
              {subControl?.type === "overlayControl" &&
                subControl?.innerSubControls?.map(
                  (innerSubControl, innerIndex) => {
                    member = innerSubControl?.name;
                    console.log(
                      innerIndex,
                      "innerIndex",
                      member,
                      innerSubControl
                    );
                    // Render coreControls if available
                    if (innerSubControl?.coreControls && innerIndex > 0) {
                      console.log("we are in checkbox");
                      return (
                        <View key={innerIndex} style={{ gap: 18 }}>
                          {innerSubControl?.coreControls?.map(
                            (coreControl, idx) => {
                              if (
                                coreControl?.type === "checkbox" &&
                                idx == 0
                              ) {
                                let tempValue = !!formData[name]?.[
                                  subControl?.name
                                ]?.[member]?.find((obj) =>
                                  obj?.hasOwnProperty(coreControl?.name)
                                )?.[coreControl?.name];
                                const memberCopy = member;
                                console.log(
                                  tempValue,
                                  memberCopy,
                                  "jhghhhjgfhhg"
                                );
                                let shouldHideUI =
                                  formData?.insuredMemberDetails?.some(
                                    (member) => {
                                      return (
                                        member?.relation === memberCopy &&
                                        name === "hlthMeter" &&
                                        (Number(member?.memberAge) < 18 ||
                                          member?.memberAge
                                            ?.toString()
                                            .includes("days"))
                                      );
                                    }
                                  );

                                let disableMember =
                                  formData?.insuredMemberDetails?.some(
                                    (member) => {
                                      if (member.relation !== memberCopy) {
                                        return false;
                                      }

                                      if (!Array.isArray(validationRules)) {
                                        return false;
                                      }

                                      // Check for age validation rule
                                      return validationRules?.some((rule) => {
                                        if (rule?.type === "ageValidation") {
                                          const memberAge = Number(
                                            member?.memberAge
                                          );
                                          return (
                                            (typeof rule?.minAge === "number" &&
                                              memberAge < rule.minAge) ||
                                            (typeof rule?.maxAge === "number" &&
                                              memberAge > rule.maxAge)
                                          );
                                        }
                                        return false;
                                      });
                                    }
                                  );

                                if (shouldHideUI) return null;
                                // console.log(coreControl, "itemf", formJsonData);
                                return (
                                  <View>
                                    <ProposerCheckBox
                                      key={tempValue}
                                      checked={tempValue}
                                      setChecked={(item) =>
                                        handleCheckbox(
                                          item,
                                          coreControl,
                                          memberCopy
                                        )
                                      }
                                      item={subControl}
                                      RenderInsideComponent={({ item }) => (
                                        <View
                                          style={
                                            styles.checkboxContentContainer
                                          }
                                        >
                                          <Text
                                            style={styles.diseaseCheckboxLabel}
                                          >
                                            {coreControl?.label}
                                          </Text>
                                        </View>
                                      )}
                                      type={"type6"}
                                      disabled={
                                        coreControl?.disabled ||
                                        ((disableMember ||
                                          disabledCovers.includes(name)) &&
                                          innerIndex != 1)
                                      }
                                    />
                                  </View>
                                );
                              } else if (idx > 0) {
                                let tempValue =
                                  formData[name]?.[subControl?.name]?.[
                                    member
                                  ] &&
                                  _.find(
                                    formData[name]?.[subControl?.name]?.[
                                      member
                                    ],
                                    (obj) =>
                                      obj?.hasOwnProperty(coreControl?.name)
                                  )?.[coreControl?.name];
                                const memberCopy = member;
                                const isVisible =
                                  coreControl.type == "text"
                                    ? false
                                    : coreControl?.visible ?? true;
                                const value = tempValue;
                                // console.log(value, " :: cover data");

                                // const value = formData[name]?.[subControl?.name]
                                const isRequired = coreControl.validators?.some(
                                  (validator) => validator.required
                                );
                                const errorMessage =
                                  errors[coreControl.name]?.message ||
                                  coreControl.validators?.find(
                                    (v) => v.required
                                  )?.message ||
                                  errors?.[memberCopy]?.[coreControl?.name];
                                const hasError =
                                  errors[coreControl.name] ||
                                  errors?.[memberCopy]?.[coreControl?.name];
                                const shakeAnim = new Animated.Value(0);

                                let disableMember =
                                  formData?.insuredMemberDetails?.some(
                                    (member) => {
                                      if (member.relation !== memberCopy) {
                                        return false;
                                      }

                                      if (!Array.isArray(validationRules)) {
                                        return false;
                                      }

                                      // Check for age validation rule
                                      return validationRules?.some((rule) => {
                                        if (rule?.type === "ageValidation") {
                                          const memberAge = Number(
                                            member?.memberAge
                                          );
                                          return (
                                            (typeof rule?.minAge === "number" &&
                                              memberAge < rule.minAge) ||
                                            (typeof rule?.maxAge === "number" &&
                                              memberAge > rule.maxAge)
                                          );
                                        }
                                        return false;
                                      });
                                    }
                                  );

                                return (
                                  isVisible && (
                                    <RenderInput
                                      key={idx}
                                      item={{
                                        ...coreControl,
                                        value,
                                        required: isRequired,
                                        message: errorMessage,
                                        disabled:
                                          coreControl?.disabled ||
                                          ((disableMember ||
                                            disabledCovers.includes(name)) &&
                                            innerIndex !== 1),
                                      }}
                                      shakeAnimation={shakeAnim}
                                      allErrors={coversValidations}
                                      setCoversValidations={
                                        setCoversValidations
                                      }
                                      setFormData={setFormData}
                                      formData={formData}
                                      hasError={hasError}
                                      chronicMember={memberCopy}
                                      coverName={name}
                                      onChange={(key, value) => {
                                        if (coreControl.onChangeMethod) {
                                          resolveMethod(
                                            coreControl.onChangeMethod,
                                            value,
                                            coreControl,
                                            name,
                                            memberCopy
                                          );
                                        }
                                        updateAddCovers(
                                          name,
                                          key,
                                          value,
                                          memberCopy
                                        );
                                        if (
                                          coreControl.type === "checkbox" &&
                                          innerSubControl?.coreControls[idx + 1]
                                            ?.type === "questionnaire"
                                        ) {
                                          createChronicQuestionnaireState(
                                            name,
                                            memberCopy,
                                            innerSubControl?.coreControls[
                                              idx + 1
                                            ],
                                            value
                                          );
                                        }
                                      }}
                                      updateAddCovers={updateAddCovers}
                                    />
                                  )
                                );
                              }
                            }
                          )}
                        </View>
                      );
                    }
                    // Render button if type is "button"
                    if (innerSubControl?.type === "button") {
                      const handleDoneButton = () => {
                        // setOpenBottomSheet(false);
                        // console.log(
                        //   subControls, '- ',
                        //   formData[name]?.[subControl?.name],
                        //   "addOn details"
                        // );
                        let errors = validateCoversFormData(
                          formData[name]?.[subControl?.name],
                          subControl?.["innerSubControls"]
                        );
                        if (Object.keys(errors).length !== 0) {
                          setCoversValidations(errors);
                          return;
                        } else {
                          setCoversValidations({});
                        }
                        let selectedMembers = Object.values(
                          formData[name]?.[subControl?.name] ?? {}
                        )
                          ?.map((member) => member[0]?.["memberCheckbox"])
                          .filter((val) => val === true).length;
                        errors = {};
                        errors = validateNonQuestionnaireFormData(
                          formData[name],
                          null,
                          subControl
                        );
                        // console.log(selectedMembers, " - selcted mems");
                        if (Object.keys(errors)?.length) {
                          return;
                        }
                        updateCoversWithSubControl(
                          subControls,
                          formData[name]?.[subControl?.name],
                          name
                        );
                        if (selectedMembers) {
                          updateAddCovers(name, "addOnCover", true);
                          changeControlVisibility("next", false);
                          changeControlVisibility("recalculate", true);
                          global.modifyCoversOfAS(name, true);
                          if (coverControl?.dependentAddOnControls) {
                            // changeAddOnDependentControl(coverControl, true);
                            Object.entries(
                              formData[name]?.[subControl?.name]
                            )?.forEach(([member, fields]) => {
                              const memberData =
                                formData?.[name]?.[subControl?.name]?.[member];
                              const planField = memberData?.find?.((mem) =>
                                mem?.hasOwnProperty("plan")
                              );

                              let isPAPremier = false;

                              if (planField?.plan) {
                                try {
                                  const parsedPlan = JSON.parse(planField.plan);
                                  isPAPremier =
                                    parsedPlan?.name === "PA Premier";
                                } catch (error) {
                                  console.warn(
                                    "Invalid plan JSON:",
                                    planField.plan
                                  );
                                }
                              }

                              const checkbox = fields.find((field) =>
                                field.hasOwnProperty("memberCheckbox")
                              );
                              if (
                                (checkbox?.memberCheckbox === true &&
                                  formData?.productName !== "Activ Secure") ||
                                (checkbox?.memberCheckbox === true &&
                                  formData?.productName === "Activ Secure" &&
                                  isPAPremier)
                              ) {
                                disableSelectedMembersInDependent(
                                  coverControl?.dependentAddOnControls,
                                  member,
                                  true,
                                  isPAPremier ? coverControl?.name : null
                                );
                              } else if (checkbox?.memberCheckbox !== true) {
                                let isMemberChecked = false;

                                coverControl?.dependentAddOnControls?.forEach(
                                  (item) => {
                                    const key = item?.dependentAddOnName;

                                    if (formData?.hasOwnProperty(key)) {
                                      Object.entries(
                                        formData[key]?.[subControl?.name]
                                      )?.forEach(
                                        ([innerMember, innerFields]) => {
                                          if (innerMember === member) {
                                            const innerCheckbox =
                                              innerFields.find((innerField) =>
                                                innerField.hasOwnProperty(
                                                  "memberCheckbox"
                                                )
                                              );
                                            if (
                                              innerCheckbox &&
                                              innerCheckbox?.memberCheckbox ===
                                                true
                                            ) {
                                              isMemberChecked = true;
                                            }
                                          }
                                        }
                                      );
                                    }
                                  }
                                );
                                if (!isMemberChecked) {
                                  disableSelectedMembersInDependent(
                                    coverControl?.dependentAddOnControls,
                                    member,
                                    false,
                                    isPAPremier ? coverControl?.name : null
                                  );
                                }
                              }
                            });

                            if (
                              formData?.insuredMemberDetails &&
                              selectedMembers ===
                                formData?.insuredMemberDetails?.length
                            ) {
                              // changeAddOnDependentControl(coverControl, true); //! add this line to reset dependent addoncontrols
                            }
                          }
                        } else {
                          global.modifyCoversOfAS(name, false);
                          updateAddCovers(name, "addOnCover", false);
                          if (coverControl?.dependentAddOnControls) {
                            Object.entries(
                              formData[name]?.[subControl?.name] || {}
                            ).forEach(([member, fields]) => {
                              const checkbox = fields.find(
                                (field) => "memberCheckbox" in field
                              );
                              if (checkbox?.memberCheckbox === true) return;

                              const isMemberCheckedInAnyDependent =
                                coverControl?.dependentAddOnControls?.some(
                                  (item) => {
                                    const key = item?.dependentAddOnName;
                                    const dependentData =
                                      formData?.[key]?.[subControl?.name];
                                    if (
                                      !dependentData ||
                                      !dependentData[member]
                                    )
                                      return false;

                                    return dependentData[member].some(
                                      (innerField) =>
                                        innerField?.memberCheckbox === true
                                    );
                                  }
                                );

                              if (!isMemberCheckedInAnyDependent) {
                                disableSelectedMembersInDependent(
                                  coverControl?.dependentAddOnControls,
                                  member,
                                  false
                                );
                              }
                            });
                          }
                        }

                        setOpenBottomSheet(false);
                      };
                      return (
                        <View
                          key={innerIndex}
                          style={styles.bottomSheetDoneBtnContainer}
                        >
                          <GenericButton
                            title={"Done"}
                            onPress={() => handleDoneButton()}
                            mainContainerStyle={styles.smallBtnContainer}
                            textStyles={styles.btnText}
                            disabled={false}
                            disabledBackgroundColor="#767D93"
                          />
                        </View>
                      );
                    }
                  }
                )}
            </View>
          );
        })}
      </View>
    </View>
  );
};

export default function QuickQuoteYatra({
  formJsonData,
  setFormJsonData,
  formIndex,
  setFormIndex,
  setPrevFormData,
  prevFormData,
  productId,
  partnerId,
  formSequence,
  pageLoading,
  scrollViewRef,
  validationMessages,
  setValidationMessages,
  selectedPremiumAmount = null,
  dynamicFormData,
  setDynamicFormData,
  handleSubmit,
  updateQuoteData,
  defaultAddOnLocation,
  covers,
  setCovers,
}) {
  const [scrollOffset, setScrollOffset] = useState(0);
  const [proposerOccupationData, setProposerOccupationData] = useState([]);
  const [selectedBtn, setSelectedBtn] = useState();
  const [overlayLoading, setOverlayLoading] = useState(false);
  const shakeAnimation = useRef(new Animated.Value(0)).current;
  const [formMemberData, setFormMemberData] = useState(null);

  const [familyPair, setFamilyPair] = useState("");
  const [selectedFamilyPair, setSelectedFamilyPair] = useState([]);
  const [kidCount, setKidCount] = useState(0);
  const [premiumLoading, setPremiumLoading] = useState(false);
  // const [covers, setCovers] = useState([]);
  const [quoteNumbers, setQuoteNumbers] = useState([]);
  const [tenureAmount, setTenureAmount] = useState([]);
  const [discountList, setDiscountList] = useState([]);
  const [taxList, setTaxList] = useState([]);
  const [basePremiumList, setBasePremiumList] = useState([]);
  const [openBottomSheet, setOpenBottomSheet] = useState(false);
  const [selectedControlName, setSelectedControlName] = useState();
  const [errors, setErrors] = useState({});
  const [coversValidations, setCoversValidations] = useState({});
  const [chronicDiseases, setChronicDiseases] = useState([]);
  const [disabledCovers, setDisabledCovers] = useState([]);
  const [designationOptionsByRelation, setDesignationOptionsByRelation] =
    useState({});
  const modifiedInsuredMembers = useReactiveVar(modifiedInsuredMembersVar);
  const latestPremiumCallToken = useRef(null);

  const handleScroll = (event) => {
    const offset = event.nativeEvent.contentOffset.y;
    setScrollOffset(offset);
  };

  const showOverlay = (name) => {
    // console.log("showOverlayy: ", name);
    setOpenBottomSheet((prev) => !prev);
    setSelectedControlName(name);
  };

  global.changeAddOnDependentControl = (control, isCoverSelected) => {
    let visibility = isCoverSelected ? false : true;
    global.changeMainFormDependentControls(control, visibility);
    // if (!isCoverSelected) {
    //   updateAddCovers(
    //     control?.name,
    //     "addOnCover",
    //     false,
    //     null,
    //     control?.subControls
    //   );
    // }
  };

  global.disableSelectedMembersInDependent = (
    dependentAddOnControls,
    selectedMember,
    checkboxSelect
  ) => {
    if (!dependentAddOnControls || !selectedMember) return;

    setFormJsonData((prevFormJsonData) => {
      const updatedSections = prevFormJsonData?.formSections?.map((section) => {
        const updatedFormControls = section.formControls?.map((controls) => {
          const isDependent = dependentAddOnControls?.some(
            (item) => item.dependentAddOnName === controls?.name
          );

          if (!isDependent) return controls;

          const updatedSubControls = controls?.subControls?.map(
            (subControl) => {
              const updatedInnerSubControls = subControl?.innerSubControls?.map(
                (innerSubControl) => {
                  if (innerSubControl?.name !== selectedMember)
                    return innerSubControl;

                  const updatedCoreControls =
                    innerSubControl?.coreControls?.map((coreControl) => {
                      if (
                        coreControl?.name === "memberCheckbox" ||
                        coreControl?.name === "addOnSumInsured"
                      ) {
                        return {
                          ...coreControl,
                          disabled: !!checkboxSelect, // force boolean
                        };
                      }
                      return coreControl;
                    });

                  return {
                    ...innerSubControl,
                    coreControls: updatedCoreControls,
                  };
                }
              );

              return {
                ...subControl,
                innerSubControls: updatedInnerSubControls,
              };
            }
          );

          return {
            ...controls,
            subControls: updatedSubControls,
          };
        });

        return {
          ...section,
          formControls: updatedFormControls,
        };
      });

      return {
        ...prevFormJsonData,
        formSections: updatedSections,
      };
    });
  };

  const zoneRuleCoverValidation = (zoneRule, control) => {
    let addOnControl = _.cloneDeep(control[0]);
    let addOnCoverControl = null;
    let addOnDetailsControl = null;
    addOnControl?.subControls?.forEach((control) => {
      if (control?.name === "addOnCover") {
        addOnCoverControl = control;
      }
      if (control?.name === "addOnDetails") {
        addOnDetailsControl = control;
      }
    });

    if (!addOnDetailsControl) return;

    let isAnyMemberEligible = false;

    addOnDetailsControl?.innerSubControls?.map((member, index, arr) => {
      if (member.name === "demoType" || member.name === "doneButton") {
        return member;
      }

      const matchingMember = _.cloneDeep(
        dynamicFormData?.insuredMemberDetails?.find(
          (insuredMember) => member?.name === insuredMember.relation
        )
      );

      if (!matchingMember) return;

      const selectedZone = matchingMember.zone;
      const selectedSumInsured = parseInt(matchingMember?.sumInsured, 10);
      const zoneConfig = zoneRule.zones[selectedZone];

      if (!zoneConfig) return;

      const minSumInsured = zoneConfig.minSumInsured;
      const maxSumInsured = zoneConfig.maxSumInsured;

      // Clone coreControls first
      let updatedCoreControls = [...member.coreControls];

      const memberControlCheckboxIndex = updatedCoreControls.findIndex(
        (control) => control.name === "memberCheckbox"
      );

      const memberControlCheckbox =
        updatedCoreControls[memberControlCheckboxIndex];

      if (
        memberControlCheckbox &&
        (selectedSumInsured < minSumInsured ||
          selectedSumInsured > maxSumInsured)
      ) {
        memberControlCheckbox.disabled = true;
      } else {
        memberControlCheckbox.disabled = false;
        isAnyMemberEligible = true;
      }

      if (dynamicFormData?.tenure && isAnyMemberEligible) {
        addOnControl.visible = dynamicFormData?.tenure == 1 ? false : true;
      } else {
        addOnControl.visible = isAnyMemberEligible;
      }

      disableForAllOtherMembers(control);

      setTimeout(() => {
        setFormJsonData((prevState) => {
          const updatedState = {
            ...prevState,
            formSections: prevState?.formSections.map((section) => {
              return {
                ...section,
                formControls: section.formControls.map((ctrl) => {
                  if (ctrl?.name === addOnControl?.name) {
                    return {
                      ...addOnControl, // *Changed ctrl to addOnControl to save the updated control
                      subControls: ctrl?.subControls?.map((subCtrl) => {
                        if (subCtrl?.name === "addOnCover") {
                          return { ...addOnCoverControl };
                        }
                        if (subCtrl?.name === "addOnDetails") {
                          return { ...addOnDetailsControl };
                        }
                        return subCtrl;
                      }),
                    };
                  }
                  return ctrl;
                }),
              };
            }),
          };
          return updatedState;
        });
      }, 0);
    });
  };

  const genderRuleValidation = (genderRule, control) => {
    let addOnControl = _.cloneDeep(control[0]);
    let addOnCoverControl = null;
    let addOnDetailsControl = null;
    const minAge = genderRule?.minAgeThreshold;
    addOnControl?.subControls?.forEach((control) => {
      if (control?.name === "addOnCover") {
        addOnCoverControl = control;
      }
      if (control?.name === "addOnDetails") {
        addOnDetailsControl = control;
      }
    });

    if (addOnDetailsControl) {
      addOnDetailsControl?.innerSubControls?.map((member, index, arr) => {
        if (member.name === "demoType" || member.name === "doneButton") {
          return member;
        }

        const matchingMember = _.cloneDeep(
          dynamicFormData?.insuredMemberDetails?.find(
            (insuredMember) => member?.name === insuredMember.relation
          )
        );

        // Clone coreControls first
        let updatedCoreControls = [...member.coreControls];

        const memberControlCheckboxIndex = updatedCoreControls.findIndex(
          (control) => control.name === "memberCheckbox"
        );

        const addOnSumInsuredControl = member?.coreControls?.find(
          (control) => control.name === "addOnSumInsured"
        );

        const memberControlCheckbox =
          updatedCoreControls[memberControlCheckboxIndex];

        if (
          matchingMember &&
          (matchingMember?.memberGender != genderRule.applicableGender ||
            parseInt(matchingMember.memberAge) < minAge)
        ) {
          if (memberControlCheckbox) {
            memberControlCheckbox.disabled = true;
          }
          if (addOnSumInsuredControl) {
            addOnSumInsuredControl.disabled = true;
          }
        }

        setTimeout(() => {
          setFormJsonData((prevState) => {
            const updatedState = {
              ...prevState,
              formSections: prevState?.formSections.map((section) => {
                return {
                  ...section,
                  formControls: section.formControls.map((ctrl) => {
                    if (ctrl?.name === addOnControl?.name) {
                      return {
                        ...ctrl,
                        subControls: ctrl?.subControls?.map((subCtrl) => {
                          if (subCtrl?.name === "addOnCover") {
                            return { ...addOnCoverControl };
                          }
                          if (subCtrl?.name === "addOnDetails") {
                            return { ...addOnDetailsControl };
                          }
                          return subCtrl;
                        }),
                      };
                    }
                    return ctrl;
                  }),
                };
              }),
            };
            return updatedState;
          });
        }, 0);
      });
    }
  };

  global.zoneWiseHideOptionsValidation = (optionsRule, control) => {
    if (!control?.name || !optionsRule?.zones) return;

    const clonedControl = _.cloneDeep(control);

    setDynamicFormData((prev) => {
      const updated = _.cloneDeep(prev);
      const coverName = clonedControl.name;
      const addOnDetails = updated[coverName]?.addOnDetails || {};
      const insuredMembers = updated.insuredMemberDetails || [];

      Object.keys(addOnDetails).forEach((relation) => {
        const memberArray = addOnDetails[relation];
        const matchingMember = insuredMembers.find(
          (member) => member.relation === relation
        );

        if (!matchingMember) return;

        const selectedZone = matchingMember.zone;
        const allowedOptionNames = optionsRule.zones[selectedZone];
        if (!allowedOptionNames) return;

        memberArray.forEach((memberObj) => {
          const currentValue = memberObj?.addOnSumInsured;

          // Filter options based on allowed ones for this zone
          if (clonedControl?.subControls) {
            clonedControl.subControls.forEach((subCtrl) => {
              if (
                subCtrl.name === "addOnDetails" &&
                Array.isArray(subCtrl.innerSubControls)
              ) {
                subCtrl.innerSubControls.forEach((innerSubCtrl) => {
                  if (
                    innerSubCtrl.name === relation &&
                    Array.isArray(innerSubCtrl.coreControls)
                  ) {
                    innerSubCtrl.coreControls.forEach((coreCtrl) => {
                      if (
                        coreCtrl.name === "addOnSumInsured" &&
                        Array.isArray(coreCtrl.options)
                      ) {
                        // Filter options
                        coreCtrl.options = coreCtrl.options.filter((option) =>
                          allowedOptionNames.includes(option.name)
                        );

                        const isOptionAllowed = coreCtrl.options.some(
                          (option) => option.value === currentValue
                        );

                        if (!isOptionAllowed && coreCtrl.options.length > 0) {
                          const defaultOptionValue = coreCtrl.options[0]?.value;
                          memberObj.addOnSumInsured = defaultOptionValue;
                          coreCtrl.value = defaultOptionValue;
                        }
                      }
                    });
                  }
                });
              }
            });
          }
        });
      });

      updated[coverName].addOnDetails = addOnDetails;
      return updated;
    });

    // Update formJsonData after dynamicFormData
    setTimeout(() => {
      setFormJsonData((prevState) => {
        const updatedState = {
          ...prevState,
          formSections: prevState.formSections.map((section) => ({
            ...section,
            formControls: section.formControls.map((ctrl) =>
              ctrl?.name === control.name ? clonedControl : ctrl
            ),
          })),
        };
        return updatedState;
      });
    }, 0);

    // Optional: Disable for all other members if needed
    if (global.disableForAllOtherMembers) {
      global.disableForAllOtherMembers(control);
    }
  };

  global.checkForAgeValidations = (control) => {
    if (Array.isArray(control)) {
      control = control[0];
    }

    const clonedControl = _.cloneDeep(control);
    const ageValidationRule = clonedControl?.validationRules?.find(
      (rule) => rule.type === "ageValidation"
    );

    let addOnDataState = {};

    let maxAge = null;
    let minAge = null;

    if (ageValidationRule) {
      if (typeof ageValidationRule.maxAge === "number") {
        maxAge = ageValidationRule.maxAge;
      }

      if (typeof ageValidationRule.minAge === "number") {
        minAge = ageValidationRule.minAge;
      } else if (
        typeof ageValidationRule.minAge === "string" &&
        ageValidationRule.minAge.includes("days")
      ) {
        const days = parseInt(
          ageValidationRule.minAge.replace("days", "").trim(),
          10
        );
        minAge = days / 365;
      }
    }

    if (maxAge === null || minAge === null) {
      console.warn("MaxAge or MinAge not defined in validation rules.");
      return;
    }

    // 1. Create updated addOnDetails and updated control copy in the state
    setDynamicFormData((prev) => {
      const updated = _.cloneDeep(prev);
      const coverName = clonedControl.name;
      const addOnDetails = updated[coverName]?.addOnDetails || {};
      const insuredMembers = updated.insuredMemberDetails || [];

      insuredMembers.forEach((member) => {
        let memberAge = null;
        const age = member?.memberAge;

        if (typeof age === "string") {
          memberAge = age.includes("days")
            ? parseInt(age.replace("days", "").trim(), 10) / 365
            : parseInt(age);
        } else if (typeof age === "number") {
          memberAge = age;
        }

        if (memberAge != null && (memberAge > maxAge || memberAge < minAge)) {
          const relation = member.relation;

          // Remove from addOnDetails
          if (addOnDetails[relation]) {
            delete addOnDetails[relation];
          }

          // Remove from cloneControl.innerSubControls
          clonedControl.subControls?.forEach((subControl) => {
            if (Array.isArray(subControl.innerSubControls)) {
              const index = subControl.innerSubControls.findIndex(
                (item) => item.name === relation
              );
              if (index !== -1) {
                subControl.innerSubControls.splice(index, 1);
              }
            }
          });
        }
      });

      updated[coverName].addOnDetails = addOnDetails;
      addOnDataState = updated[coverName];
      return updated;
    });

    // 2. Update the formJsonData (outside of setDynamicFormData to avoid race conditions)
    setTimeout(() => {
      setFormJsonData((prevState) => {
        const newControl = _.cloneDeep(clonedControl); // clone again just to be extra safe
        const updatedState = {
          ...prevState,
          formSections: prevState?.formSections?.map((section) => {
            return {
              ...section,
              formControls: section.formControls.map((ctrl) => {
                if (ctrl?.name === control?.name) {
                  return newControl;
                }
                return ctrl;
              }),
            };
          }),
        };
        return updatedState;
      });
    }, 0);

    // console.log(addOnDataState, "updated state");
    return [addOnDataState];
  };

  useEffect(() => {
    console.log(
      "insuredMemberDetails changed: ",
      dynamicFormData?.insuredMemberDetails
    );
  }, [dynamicFormData?.insuredMemberDetails]);

  useEffect(() => {
    console.log(covers, " - covers in QQYatra");
  }, [covers]);

  global.getAllProposerOccupation = async (props) => {
    let control = props[0];
    const payload = { agentCode: AgentCodeState() };
    const url = apisUrls.PROPOSER_OCCUPATION;
    try {
      const response = await fetchWithEncryption(url, {
        method: "POST",
        body: JSON.stringify(payload),
      });
      // setProposerOccupationData(response?.data);
      // console.log(response?.data, control.name);
      setOptions(response?.data, control.name);
    } catch (error) {
      console.error("Error fetching occupation, ", error.message);
    }
  };

  global.getNatureOfDuty = async (props) => {
    let control = props[0];
    const url = apisUrls.GET_NATURE_OF_DUTY;
    try {
      const response = await fetchWithEncryption(url, {
        method: "GET",
      });
      setOptions(response?.data, control.name);
    } catch (error) {
      console.error("Error fetching NatureOfDuty, ", error.message);
    }
  };

  global.getInsuredOccupation = async (props) => {
    let control = props[0];
    const url = apisUrls.GET_OCCUPATION;
    try {
      const response = await fetchWithEncryption(url, {
        method: "GET",
      });
      setOptions(response?.data, control.name);
    } catch (error) {
      console.error("Error fetching InsuredOccupation, ", error.message);
    }
  };

  global.getNomineeRelationShip = async (props) => {
    let control = props[0];
    const url = apisUrls.GET_NOMINEE_RELATIONSHIP;
    try {
      const response = await fetchWithEncryption(url, {
        method: "GET",
      });
      setOptions(response?.data, control.name);
    } catch (error) {
      console.error("Error fetching NomineeRelationship, ", error.message);
    }
  };

  global.checkForAgeValidations = (control) => {
    if (Array.isArray(control)) {
      control = control[0];
    }

    const clonedControl = _.cloneDeep(control);
    const ageValidationRule = clonedControl?.validationRules?.find(
      (rule) => rule.type === "ageValidation"
    );

    let addOnDataState = {};

    let maxAge = null;
    let minAge = null;

    if (ageValidationRule) {
      if (typeof ageValidationRule.maxAge === "number") {
        maxAge = ageValidationRule.maxAge;
      }

      if (typeof ageValidationRule.minAge === "number") {
        minAge = ageValidationRule.minAge;
      } else if (
        typeof ageValidationRule.minAge === "string" &&
        ageValidationRule.minAge.includes("days")
      ) {
        const days = parseInt(
          ageValidationRule.minAge.replace("days", "").trim(),
          10
        );
        minAge = days / 365;
      }
    }

    if (maxAge === null || minAge === null) {
      console.warn("MaxAge or MinAge not defined in validation rules.");
      return;
    }

    // 1. Create updated addOnDetails and updated control copy in the state
    setDynamicFormData((prev) => {
      const updated = _.cloneDeep(prev);
      const coverName = clonedControl.name;
      const addOnDetails = updated[coverName]?.addOnDetails || {};
      const insuredMembers = updated.insuredMemberDetails || [];

      insuredMembers.forEach((member) => {
        let memberAge = null;
        const age = member?.memberAge;

        if (typeof age === "string") {
          memberAge = age.includes("days")
            ? parseInt(age.replace("days", "").trim(), 10) / 365
            : parseInt(age);
        } else if (typeof age === "number") {
          memberAge = age;
        }

        if (memberAge != null && (memberAge > maxAge || memberAge < minAge)) {
          const relation = member.relation;

          // Remove from addOnDetails
          if (addOnDetails[relation]) {
            delete addOnDetails[relation];
          }

          // Remove from cloneControl.innerSubControls
          clonedControl.subControls?.forEach((subControl) => {
            if (Array.isArray(subControl.innerSubControls)) {
              const index = subControl.innerSubControls.findIndex(
                (item) => item.name === relation
              );
              if (index !== -1) {
                subControl.innerSubControls.splice(index, 1);
              }
            }
          });
        }
      });

      updated[coverName].addOnDetails = addOnDetails;
      addOnDataState = updated[coverName];
      return updated;
    });

    // 2. Update the formJsonData (outside of setDynamicFormData to avoid race conditions)
    setTimeout(() => {
      setFormJsonData((prevState) => {
        const newControl = _.cloneDeep(clonedControl); // clone again just to be extra safe
        const updatedState = {
          ...prevState,
          formSections: prevState?.formSections?.map((section) => {
            return {
              ...section,
              formControls: section.formControls.map((ctrl) => {
                if (ctrl?.name === control?.name) {
                  return newControl;
                }
                return ctrl;
              }),
            };
          }),
        };
        return updatedState;
      });
    }, 0);

    // console.log(addOnDataState, "updated state");
    return [addOnDataState];
  };

  const memberSumInsuredValidationMethod = (memberSumInsuredValidationRule) => {
    console.log(
      "memberSumInsuredValidationMethod: ",
      memberSumInsuredValidationRule
    );
    let minValue = null;
    let isSelf = null;
    setTimeout(() => {
      setFormJsonData((prevForm) => {
        const updatedForm = {
          ...prevForm,
          formSections: prevForm.formSections.map((section) => {
            if (section.sectionTitle !== "Optional Covers") return section;

            return {
              ...section,
              formControls: section.formControls.map((control) => {
                if (control.name !== "accident") return control;

                return {
                  ...control,
                  subControls: control.subControls?.map((subControl) => {
                    if (subControl.name !== "addOnDetails") return subControl;

                    return {
                      ...subControl,
                      innerSubControls: subControl.innerSubControls?.map(
                        (innerSubControl) => {
                          const isKid =
                            innerSubControl.name?.includes("Son") ||
                            innerSubControl.name?.includes("Daughter");

                          const matchingMember =
                            dynamicFormData.insuredMemberDetails?.find(
                              (member) =>
                                member?.relation === innerSubControl.name
                            );

                          let minSumInsured, maxSumInsured;

                          if (isKid) {
                            const memberRules =
                              memberSumInsuredValidationRule.kids;
                            ({ maxSumInsured, minSumInsured } = memberRules);

                            if (
                              memberRules.ageBasedRules &&
                              parseInt(matchingMember?.memberAge || "0", 10) <
                                memberRules.ageBasedRules.ageThreshold
                            ) {
                              maxSumInsured =
                                memberRules.ageBasedRules.maxSumInsured;
                              minSumInsured =
                                memberRules.ageBasedRules.minSumInsured;
                            }
                          } else if (
                            innerSubControl.name !== "demoType" &&
                            innerSubControl.name !== "doneButton"
                          ) {
                            const memberRules =
                              memberSumInsuredValidationRule.adults;
                            ({ maxSumInsured, minSumInsured } = memberRules);

                            if (
                              memberRules.proposerSIRule &&
                              matchingMember?.relation === "Self" &&
                              matchingMember.relation ===
                                memberRules.proposerSIRule.memberName
                            ) {
                              maxSumInsured =
                                memberRules.proposerSIRule.maxSumInsured;
                              minSumInsured =
                                memberRules.proposerSIRule.minSumInsured;
                              isSelf = true;
                              minValue = minSumInsured;
                            }

                            if (
                              memberRules.ageBasedRules &&
                              parseInt(matchingMember?.memberAge || "0", 10) <
                                memberRules.ageBasedRules.ageThreshold
                            ) {
                              maxSumInsured =
                                memberRules.ageBasedRules.maxSumInsured;
                              minSumInsured =
                                memberRules.ageBasedRules.minSumInsured;
                            }
                          } else {
                            return innerSubControl;
                          }

                          return {
                            ...innerSubControl,
                            coreControls: innerSubControl.coreControls?.map(
                              (coreControl) => {
                                if (coreControl.name !== "addOnSumInsured")
                                  return coreControl;

                                return {
                                  ...coreControl,
                                  options: coreControl.options?.filter(
                                    (option) =>
                                      option.value >= minSumInsured &&
                                      option.value <= maxSumInsured
                                  ),
                                };
                              }
                            ),
                          };
                        }
                      ),
                    };
                  }),
                };
              }),
            };
          }),
        };

        return updatedForm;
      });

      if (isSelf && minValue) {
        setDynamicFormData((prevData) => {
          const updatedSelfArray =
            prevData?.accident?.addOnDetails?.Self?.map((item) => {
              if (item?.addOnSumInsured !== undefined) {
                return {
                  ...item,
                  addOnSumInsured: minValue,
                };
              }
              return item;
            }) || [];

          const updatedInsuredMembers =
            prevData.insuredMemberDetails?.map((member) => {
              if (member.relation !== "Self") return member;

              return {
                ...member,
                covers: member.covers?.map((cover) => {
                  if (cover.coverId !== "ADPTD") return cover;

                  return {
                    ...cover,
                    value: minValue,
                  };
                }),
              };
            }) || [];

          return {
            ...prevData,
            accident: {
              ...prevData.accident,
              addOnDetails: {
                ...prevData.accident?.addOnDetails,
                Self: updatedSelfArray,
              },
            },
            insuredMemberDetails: updatedInsuredMembers,
          };
        });
      }
    }, 100);
  };

  global.zoneWiseHideOptionsValidation = (optionsRule, control) => {
    if (!control?.name || !optionsRule?.zones) return;

    const clonedControl = _.cloneDeep(control);

    setDynamicFormData((prev) => {
      const updated = _.cloneDeep(prev);
      const coverName = clonedControl.name;
      const addOnDetails = updated[coverName]?.addOnDetails || {};
      const insuredMembers = updated.insuredMemberDetails || [];

      Object.keys(addOnDetails).forEach((relation) => {
        const memberArray = addOnDetails[relation];
        const matchingMember = insuredMembers.find(
          (member) => member.relation === relation
        );

        if (!matchingMember) return;

        const selectedZone = matchingMember.zone;
        const allowedOptionNames = optionsRule.zones[selectedZone];
        if (!allowedOptionNames) return;

        memberArray.forEach((memberObj) => {
          const currentValue = memberObj?.addOnSumInsured;

          // Filter options based on allowed ones for this zone
          if (clonedControl?.subControls) {
            clonedControl.subControls.forEach((subCtrl) => {
              if (
                subCtrl.name === "addOnDetails" &&
                Array.isArray(subCtrl.innerSubControls)
              ) {
                subCtrl.innerSubControls.forEach((innerSubCtrl) => {
                  if (
                    innerSubCtrl.name === relation &&
                    Array.isArray(innerSubCtrl.coreControls)
                  ) {
                    innerSubCtrl.coreControls.forEach((coreCtrl) => {
                      if (
                        coreCtrl.name === "addOnSumInsured" &&
                        Array.isArray(coreCtrl.options)
                      ) {
                        // Filter options
                        coreCtrl.options = coreCtrl.options.filter((option) =>
                          allowedOptionNames.includes(option.name)
                        );

                        const isOptionAllowed = coreCtrl.options.some(
                          (option) => option.value === currentValue
                        );

                        if (!isOptionAllowed && coreCtrl.options.length > 0) {
                          const defaultOptionValue = coreCtrl.options[0]?.value;
                          memberObj.addOnSumInsured = defaultOptionValue;
                          coreCtrl.value = defaultOptionValue;
                        }
                      }
                    });
                  }
                });
              }
            });
          }
        });
      });

      updated[coverName].addOnDetails = addOnDetails;
      return updated;
    });

    // Update formJsonData after dynamicFormData
    setTimeout(() => {
      setFormJsonData((prevState) => {
        const updatedState = {
          ...prevState,
          formSections: prevState.formSections.map((section) => ({
            ...section,
            formControls: section.formControls.map((ctrl) =>
              ctrl?.name === control.name ? clonedControl : ctrl
            ),
          })),
        };
        return updatedState;
      });
    }, 0);

    // Optional: Disable for all other members if needed
    if (global.disableForAllOtherMembers) {
      global.disableForAllOtherMembers(control);
    }
  };

  global.zoneWiseOptionRuleValidation = (optionsRule, control) => {
    if (!control?.name || !optionsRule?.zones) return;

    const clonedControl = _.cloneDeep(control);

    setDynamicFormData((prev) => {
      const updated = _.cloneDeep(prev);
      const coverName = clonedControl.name;
      const addOnDetails = updated[coverName]?.addOnDetails || {};
      const insuredMembers = updated.insuredMemberDetails || [];

      Object.keys(addOnDetails).forEach((relation) => {
        const memberArray = addOnDetails[relation];
        const matchingMember = insuredMembers.find(
          (member) => member.relation === relation
        );

        if (!matchingMember) return;

        const selectedZone = matchingMember.zone;
        const zoneConfig = optionsRule.zones[selectedZone];
        if (!zoneConfig) return;

        const allowedOptionLabel = zoneConfig.selectedOption;

        memberArray.forEach((memberObj) => {
          const currentValue = memberObj?.addOnSumInsured;

          if (currentValue !== allowedOptionLabel) {
            memberObj.addOnSumInsured = allowedOptionLabel;

            // Update the formJsonData options for tooltips and value setting
            if (clonedControl?.subControls) {
              clonedControl.subControls.forEach((subCtrl) => {
                if (
                  subCtrl.name === "addOnDetails" &&
                  Array.isArray(subCtrl.innerSubControls)
                ) {
                  subCtrl.innerSubControls.forEach((innerSubCtrl) => {
                    if (
                      innerSubCtrl.name === relation &&
                      Array.isArray(innerSubCtrl.coreControls)
                    ) {
                      innerSubCtrl.coreControls.forEach((coreCtrl) => {
                        if (
                          coreCtrl.name === "addOnSumInsured" &&
                          Array.isArray(coreCtrl.options)
                        ) {
                          coreCtrl.options.forEach((option) => {
                            if (option.name === allowedOptionLabel) {
                              option.visibleToolTipTable = true;
                              coreCtrl.value = option.value;
                            } else {
                              option.visibleToolTipTable = false;
                            }
                          });
                        }
                      });
                    }
                  });
                }
              });
            }
          }
          // Always disable the input field (as per original logic)
          memberObj.addOnSumInsuredDisabled = true;
        });
      });

      updated[coverName].addOnDetails = addOnDetails;
      return updated;
    });

    // Update formJsonData after dynamicFormData
    setTimeout(() => {
      setFormJsonData((prevState) => {
        const updatedState = {
          ...prevState,
          formSections: prevState.formSections.map((section) => {
            return {
              ...section,
              formControls: section.formControls.map((ctrl) => {
                if (ctrl?.name === control.name) {
                  return clonedControl;
                }
                return ctrl;
              }),
            };
          }),
        };
        return updatedState;
      });
    }, 0);

    // Optional: Disable for all other members if needed (stub)
    if (global.disableForAllOtherMembers) {
      global.disableForAllOtherMembers(control);
    }
  };

  global.disableControlForAllOtherMembers = (control) => {
    let addOnControl = _.cloneDeep(control[0]);
    let addOnDetailsControl = null;

    addOnControl?.subControls?.forEach((control) => {
      if (control?.name === "addOnDetails") {
        addOnDetailsControl = control;
      }
    });

    if (
      addOnControl.name == "burnBenefit" ||
      addOnControl.name == "brokenBonesBenefit" ||
      addOnControl.name == "deductible"
    ) {
      if (addOnDetailsControl) {
        addOnDetailsControl?.innerSubControls?.map((member, index, arr) => {
          if (
            member.name === "demoType" ||
            member.name === "doneButton" ||
            index == 1
          ) {
            return member;
          }

          // Clone coreControls first
          let updatedCoreControls = [...member.coreControls];

          const memberControlCheckboxIndex = updatedCoreControls.findIndex(
            (control) => control.name === "memberCheckbox"
          );

          const addOnSumInsuredControlIndex = updatedCoreControls?.findIndex(
            (control) => control.name === "addOnSumInsured"
          );

          const addOnSumInsuredControl =
            updatedCoreControls[addOnSumInsuredControlIndex];

          const memberControlCheckbox =
            updatedCoreControls[memberControlCheckboxIndex];

          if (addOnSumInsuredControl) {
            addOnSumInsuredControl.disabled = true;
          }

          if (index !== 0 && addOnSumInsuredControl) {
            updatedCoreControls[addOnSumInsuredControlIndex] = {
              ...addOnSumInsuredControl,
            };
          }

          // *** Uncomment below two if blocks if checkbox is needed to be disabled through this function
          // if (memberControlCheckbox) {
          //   memberControlCheckbox.disabled = true;
          // }

          // if (index !== 0 && memberControlCheckbox) {
          //   updatedCoreControls[memberControlCheckboxIndex] = {
          //     ...memberControlCheckbox,
          //   };
          // }

          return {
            ...member,
            coreControls: updatedCoreControls,
          };
        });
      }
    } else if (addOnControl.name === "hospitalCashBenefits") {
      if (addOnDetailsControl) {
        const updatedInnerSubControls =
          addOnDetailsControl?.innerSubControls?.map((member, index) => {
            if (
              member.name === "demoType" ||
              member.name === "doneButton" ||
              index == 1
            ) {
              return member;
            }

            let updatedCoreControls = [...member.coreControls];

            const noOfDaysControlIndex = updatedCoreControls.findIndex(
              (control) => control.name === "noOfDays"
            );

            const noOfDaysControl = updatedCoreControls[noOfDaysControlIndex];

            if (noOfDaysControl) {
              noOfDaysControl.disabled = true;

              // Update the control in the array
              updatedCoreControls[noOfDaysControlIndex] = {
                ...noOfDaysControl,
              };
            }

            return {
              ...member,
              coreControls: updatedCoreControls,
            };
          });

        // Update the innerSubControls and trigger re-render if needed
        addOnDetailsControl.innerSubControls = updatedInnerSubControls;
      }
    }

    setTimeout(() => {
      setFormJsonData((prevState) => {
        const updatedState = {
          ...prevState,
          formSections: prevState?.formSections.map((section) => {
            return {
              ...section,
              formControls: section.formControls.map((ctrl) => {
                if (ctrl?.name === addOnControl?.name) {
                  return {
                    ...ctrl,
                    subControls: ctrl?.subControls?.map((subCtrl) => {
                      if (subCtrl?.name === "addOnDetails") {
                        return { ...addOnDetailsControl };
                      }
                      return subCtrl;
                    }),
                  };
                }
                return ctrl;
              }),
            };
          }),
        };
        return updatedState;
      });
    }, 0);
  };

  global.disableMemberCheckBoxUnderAge = (control) => {
    let addOnControl = _.cloneDeep(control[0]);
    let addOnDetailsControl = null;

    addOnControl?.subControls?.forEach((control) => {
      if (control?.name === "addOnDetails") {
        addOnDetailsControl = control;
      }
    });

    if (addOnDetailsControl) {
      addOnDetailsControl?.innerSubControls?.map((member, index, arr) => {
        if (member.name === "demoType" || member.name === "doneButton") {
          return member;
        }

        // Clone coreControls first
        let updatedCoreControls = [...member.coreControls];

        const memberControlCheckboxIndex = updatedCoreControls.findIndex(
          (control) => control.name === "memberCheckbox"
        );

        const memberControlCheckbox =
          updatedCoreControls[memberControlCheckboxIndex];

        const newMember = dynamicFormData?.insuredMemberDetails?.find(
          (mem) => mem?.relation === member?.name
        );

        if (
          Number(newMember?.memberAge) < 18 &&
          (newMember?.annualIncome == "" ||
            newMember?.annualIncome == undefined)
        ) {
          memberControlCheckbox.disabled = true;
        }
        updatedCoreControls[memberControlCheckboxIndex] = {
          ...memberControlCheckbox,
        };

        return {
          ...member,
          coreControls: updatedCoreControls,
        };
      });
    }

    setTimeout(() => {
      setFormJsonData((prevState) => {
        const updatedState = {
          ...prevState,
          formSections: prevState?.formSections.map((section) => {
            return {
              ...section,
              formControls: section.formControls.map((ctrl) => {
                if (ctrl?.name === addOnControl?.name) {
                  return {
                    ...ctrl,
                    subControls: ctrl?.subControls?.map((subCtrl) => {
                      if (subCtrl?.name === "addOnDetails") {
                        return { ...addOnDetailsControl };
                      }
                      return subCtrl;
                    }),
                  };
                }
                return ctrl;
              }),
            };
          }),
        };
        return updatedState;
      });
    }, 0);
  };

  global.disableMemberCheckboxForNonPASelection = (control) => {
    let addOnControl = _.cloneDeep(control[0]);
    let addOnDetailsControl = null;

    addOnControl?.subControls?.forEach((control) => {
      if (control?.name === "addOnDetails") {
        addOnDetailsControl = control;
      }
    });

    if (addOnDetailsControl) {
      let paMembers = Object.entries(covers)
        .filter(
          ([memberName, cvrs]) =>
            Array.isArray(cvrs) &&
            cvrs.some((cover) => cover.coverId === "ACCD")
        )
        .map(([memberName]) => memberName);

      addOnDetailsControl?.innerSubControls?.map((member, index, arr) => {
        if (member.name === "demoType" || member.name === "doneButton") {
          return member;
        }

        // Clone coreControls first
        let updatedCoreControls = [...member.coreControls];

        const memberControlCheckboxIndex = updatedCoreControls.findIndex(
          (control) => control.name === "memberCheckbox"
        );

        const memberControlCheckbox =
          updatedCoreControls[memberControlCheckboxIndex];

        const hasPACover = paMembers?.includes(member?.name);
        if (!hasPACover) {
          memberControlCheckbox.disabled = true;
        }

        updatedCoreControls[memberControlCheckboxIndex] = {
          ...memberControlCheckbox,
        };

        return {
          ...member,
          coreControls: updatedCoreControls,
        };
      });
    }

    setTimeout(() => {
      setFormJsonData((prevState) => {
        const updatedState = {
          ...prevState,
          formSections: prevState?.formSections.map((section) => {
            return {
              ...section,
              formControls: section.formControls.map((ctrl) => {
                if (ctrl?.name === addOnControl?.name) {
                  return {
                    ...ctrl,
                    subControls: ctrl?.subControls?.map((subCtrl) => {
                      if (subCtrl?.name === "addOnDetails") {
                        return { ...addOnDetailsControl };
                      }
                      return subCtrl;
                    }),
                  };
                }
                return ctrl;
              }),
            };
          }),
        };
        return updatedState;
      });
    }, 0);
  };

  global.disableMemberCheckboxForNoIncomeAndNonPASelection = (control) => {
    const addOnControl = _.cloneDeep(control[0]);
    const coverName = control[1];

    let addOnDetailsControl = addOnControl?.subControls?.find(
      (ctrl) => ctrl.name === "addOnDetails"
    );

    if (!addOnDetailsControl) return;

    const paMembers = Object.entries(covers)
      .filter(
        ([_, cvrs]) =>
          Array.isArray(cvrs) && cvrs.some((cover) => cover.coverId === "ACCD")
      )
      .map(([memberName]) => memberName);

    addOnDetailsControl?.innerSubControls?.map((member, index, arr) => {
      if (member.name === "demoType" || member.name === "doneButton") {
        return member;
      }

      // Clone coreControls first
      let updatedCoreControls = [...member.coreControls];
      const annualIncome = dynamicFormData?.insuredMemberDetails?.find(
        (mem) => mem?.relation === member?.name
      )?.annualIncome;

      const memberControlCheckboxIndex = updatedCoreControls.findIndex(
        (control) => control.name === "memberCheckbox"
      );

      const memberControlCheckbox =
        updatedCoreControls[memberControlCheckboxIndex];
      if (addOnControl?.name == "temporaryTotalDisablementBenefit") {
        const occupation = dynamicFormData?.[coverName]?.addOnDetails?.[
          member?.name
        ]?.find((m) => m?.occupation)?.occupation;
        const occupationRisk = dynamicFormData?.[coverName]?.addOnDetails?.[
          member?.name
        ]?.find((m) => m?.occupationRisk)?.occupationRisk;
        const occupationValue = occupation
          ? jsonParse(occupation, "value")
          : "";
        const occupationRiskValue = occupationRisk
          ? jsonParse(occupationRisk, "id")
          : "";

        const isEligible =
          occupationRiskValue != "3" &&
          annualIncome != "" &&
          occupationValue != "O464" &&
          occupationRiskValue != "" &&
          occupationValue != "";
        const hasPACover = paMembers?.includes(member?.name);
        if (!isEligible || !hasPACover) {
          if (memberControlCheckbox) {
            memberControlCheckbox.disabled = true;
          }
        }
      } else if (
        addOnControl?.name == "loanProtect" ||
        addOnControl?.name == "emiProtect"
      ) {
        const isEligible = annualIncome !== "";
        const hasPACover = paMembers?.includes(member?.name);
        if (!isEligible || !hasPACover) {
          if (memberControlCheckbox) {
            memberControlCheckbox.disabled = true;
          }
        }
      }
      updatedCoreControls[memberControlCheckboxIndex] = {
        ...memberControlCheckbox,
      };

      return {
        ...member,
        coreControls: updatedCoreControls,
      };
    });

    // Update the form JSON
    setTimeout(() => {
      setFormJsonData((prevState) => {
        return {
          ...prevState,
          formSections: prevState?.formSections?.map((section) => {
            return {
              ...section,
              formControls: section.formControls.map((ctrl) => {
                if (ctrl?.name === addOnControl?.name) {
                  return {
                    ...ctrl,
                    subControls: ctrl.subControls.map((subCtrl) => {
                      if (subCtrl.name === "addOnDetails") {
                        return { ...addOnDetailsControl };
                      }
                      return subCtrl;
                    }),
                  };
                }
                return ctrl;
              }),
            };
          }),
        };
      });
    }, 0);
  };

  const mergeCoversIntoDynamicForm = () => {
    const globalCoversByRelation = modifiedInsuredMembersVar();

    if (
      !dynamicFormData?.insuredMemberDetails ||
      !Array.isArray(dynamicFormData.insuredMemberDetails)
    ) {
      console.warn("Invalid or missing insuredMemberDetails.");
      return;
    }

    const updatedData = _.cloneDeep(dynamicFormData);

    updatedData.insuredMemberDetails = updatedData.insuredMemberDetails.map(
      (member) => {
        const { relation, covers: existingCovers = [] } = member;

        const newCoversFromGlobal = globalCoversByRelation?.[relation];

        if (!relation || !Array.isArray(newCoversFromGlobal)) {
          return member; // no update needed
        }

        let occupationCode = "";
        let natureOfDutyCode = "";

        const updatedCovers = [...existingCovers];

        newCoversFromGlobal.forEach((incomingCover) => {
          const index = updatedCovers.findIndex(
            (existingCover) => existingCover.coverId === incomingCover.coverId
          );

          if (incomingCover?.coverId === "PA") {
            occupationCode = (() => {
              try {
                return (
                  JSON.parse(
                    updatedData?.accident?.addOnDetails?.[relation]?.find(
                      (i) => i.occupation
                    )?.occupation
                  )?.value || null
                );
              } catch {
                return "";
              }
            })();
            natureOfDutyCode = (() => {
              try {
                return (
                  JSON.parse(
                    updatedData?.accident?.addOnDetails?.[relation]?.find(
                      (i) => i.occupationRisk
                    )?.occupationRisk
                  )?.value || null
                );
              } catch {
                return "";
              }
            })();
          }

          if (index !== -1) {
            const existingCover = updatedCovers[index];
            if (!_.isEqual(existingCover.value, incomingCover.value)) {
              updatedCovers[index] = {
                ...existingCover,
                ...incomingCover, // update value (and optionally name)
              };
            }
          } else {
            // Add new cover if not found
            updatedCovers.push({ ...incomingCover });
          }
        });

        return {
          ...member,
          covers: updatedCovers,
          natureOfDutyCode: natureOfDutyCode || member?.natureOfDutyCode || "",
          occupationCode: occupationCode || member?.occupationCode || "",
        };
      }
    );

    setDynamicFormData((prev) => ({
      ...prev,
      ...updatedData,
    }));
  };

  useEffect(() => {
    mergeCoversIntoDynamicForm();

    // ! Below code is written to call setPremiumAmount function explicityly to get the premium with the updated covers uncomment if needed
    // setTimeout(() => {
    //   if (Platform.OS === "android") {
    //     const totalPremiumControl = _.cloneDeep(
    //       formJsonData?.formSections
    //         ?.flatMap((formSection) =>
    //           formSection.formControls?.find(
    //             (control) => control.name === "totalPremium"
    //           )
    //         )
    //         .find(Boolean)
    //     );
    //     global.setPremiumAmount([totalPremiumControl]);
    //   }
    // }, 0);
  }, [modifiedInsuredMembers]);

  global.defaultAddOn = (control) => {
    if (defaultAddOnLocation === "backward") return; // *Stop if user is going back or resuming from same screen to prevent resetting covers/addOns
    let addOnControl = _.cloneDeep(control[0]);
    let addOnCoverControl = null;
    let addOnDetailsControl = null;
    let addOnIdControl = null;
    let addOnCoverNameControl = null;
    addOnControl?.subControls?.forEach((control) => {
      if (control?.name === "addOnCover") {
        addOnCoverControl = control;
      }
      if (control?.name === "addOnDetails") {
        addOnDetailsControl = control;
      }
      if (control?.name === "addOnId") {
        addOnIdControl = control;
      }
      if (control?.name === "optionalCoverName") {
        addOnCoverNameControl = control;
      }
    });
    let addOnData = dynamicFormData?.[addOnControl?.name];
    let modifiedInsuredMemberDetails = _.cloneDeep(
      dynamicFormData?.insuredMemberDetails
    );
    if (!addOnDetailsControl || !addOnData) {
      console.log("Add-on details control or data is not found.");
      return;
    }
    // console.log(
    //   "asdfghjkl: ",
    //   "addOnData: ",
    //   addOnData,
    //   // "\n addOnCoverControl: ",
    //   // addOnCoverControl,
    //   "\n addOnDetailsControl: ",
    //   addOnDetailsControl,
    //   "\n addOnIdControl: ",
    //   addOnIdControl,
    //   "\n addOnCoverNameControl: ",
    //   addOnCoverNameControl
    // );
    const updateAddOnData = (key, value, member) => {
      // console.log("updateAddOnData:: ", key, member, addOnData);
      if (addOnData?.["addOnDetails"]?.[member]) {
        const memberData = addOnData?.["addOnDetails"]?.[member];

        if (Array.isArray(memberData)) {
          const itemToUpdate = memberData.find((obj) =>
            obj.hasOwnProperty(key)
          );
          if (itemToUpdate) {
            itemToUpdate[key] = value;
          }
          // console.log("addOnDataa after: ", addOnData);
        }
      }
    };
    if (addOnCoverNameControl?.value.includes("Personal Accident")) {
      // console.log("till here");
      let shouldEnableAddOnCover = false;
      let isSelfPresent = false;
      let cityLevelDisabled = false;
      let isCityValidationApplicable = false;

      const ageValidationRule = addOnControl.validationRules?.find(
        (rule) => rule.type === "ageValidation"
      );
      if (ageValidationRule) {
        const data = checkForAgeValidations(addOnControl);
        addOnData = data[0];
      }
      const memberSumInsuredValidationRule = addOnControl.validationRules?.find(
        (rule) => rule.type === "memberLevelSumInsured"
      );
      if (memberSumInsuredValidationRule) {
        memberSumInsuredValidationMethod(memberSumInsuredValidationRule);
      }
      // console.log("addOnData after: ", addOnControl);
      const zoneValidationRule = addOnControl.validationRules?.find(
        (rule) => rule.type === "zoneWiseValidation"
      );
      const portabilityValidationRule = addOnControl.validationRules?.find(
        (rule) => rule.type === "portability"
      );

      const isPortabilityRuleAvailable =
        portabilityValidationRule &&
        dynamicFormData["typeOfBusiness"] === "Roll Over";

      // * Wrote the logic below
      // if (isPortabilityRuleAvailable) {
      //   setPortabilityValidationRule(portabilityValidationRule, addOnControl);
      // }

      addOnDetailsControl?.innerSubControls?.forEach((member, index) => {
        if (
          index !== 0 &&
          index !== addOnDetailsControl?.innerSubControls?.length - 1
        ) {
          let memberControlCheckbox = member?.coreControls?.find(
            (control) => control.name === "memberCheckbox"
          );
          let occupationControl = member?.coreControls?.find(
            (control) => control.name === "occupation"
          );
          let occupationRiskControl = member?.coreControls?.find(
            (control) => control.name === "occupationRisk"
          );
          const addOnSumInsuredControl = member?.coreControls?.find(
            (control) => control.name === "addOnSumInsured"
          );
          if (memberControlCheckbox?.disabled) {
            console.log(`Skipping disabled member: ${member?.name}`);
            return;
          }
          const matchingMember = _.cloneDeep(
            dynamicFormData?.insuredMemberDetails?.find(
              (insuredMember) => member?.name === insuredMember.relation
            )
          );

          // Merged Portability Validation Logic

          if (isPortabilityRuleAvailable) {
            let minSumInsured = portabilityValidationRule?.minSumInsured;
            let maxSumInsured = portabilityValidationRule?.maxSumInsured;

            const policyRule = portabilityValidationRule?.policyRules?.find(
              (rule) => rule?.policyType === dynamicFormData?.memberPolicyType
            );

            if (policyRule?.ageBasedRules && matchingMember) {
              const {
                minAgeThreshold,
                maxAgeThreshold,
                belowMinThreshold,
                aboveMaxThreshold,
              } = policyRule.ageBasedRules;

              const memberAge = parseInt(matchingMember?.memberAge);

              if (memberAge < minAgeThreshold && belowMinThreshold) {
                minSumInsured =
                  belowMinThreshold?.minSumInsured || minSumInsured;
                maxSumInsured =
                  belowMinThreshold?.maxSumInsured || maxSumInsured;

                if (member?.name === matchingMember?.relation) {
                  let memberControlCheckbox = member?.coreControls?.find(
                    (control) => control.name === "memberCheckbox"
                  );
                  let occupationControl = member?.coreControls?.find(
                    (control) => control.name === "occupation"
                  );
                  let occupationRiskControl = member?.coreControls?.find(
                    (control) => control.name === "occupationRisk"
                  );
                  const addOnSumInsuredControl = member?.coreControls?.find(
                    (control) => control.name === "addOnSumInsured"
                  );
                  if (memberControlCheckbox) {
                    memberControlCheckbox.disabled =
                      belowMinThreshold?.disabled;
                  }
                  if (occupationControl) {
                    occupationControl.disabled = belowMinThreshold?.disabled;
                  }
                  if (occupationRiskControl) {
                    occupationRiskControl.disabled =
                      belowMinThreshold?.disabled;
                  }
                  if (addOnSumInsuredControl) {
                    addOnSumInsuredControl.disabled =
                      belowMinThreshold?.disabled;
                  }
                }
              } else if (memberAge > maxAgeThreshold && aboveMaxThreshold) {
                minSumInsured =
                  aboveMaxThreshold?.minSumInsured || minSumInsured;
                maxSumInsured =
                  aboveMaxThreshold?.maxSumInsured || maxSumInsured;

                if (member?.name === matchingMember?.relation) {
                  let memberControlCheckbox = member?.coreControls?.find(
                    (control) => control.name === "memberCheckbox"
                  );
                  let occupationControl = member?.coreControls?.find(
                    (control) => control.name === "occupation"
                  );
                  let occupationRiskControl = member?.coreControls?.find(
                    (control) => control.name === "occupationRisk"
                  );
                  const addOnSumInsuredControl = member?.coreControls?.find(
                    (control) => control.name === "addOnSumInsured"
                  );
                  if (memberControlCheckbox) {
                    memberControlCheckbox.disabled =
                      aboveMaxThreshold?.disabled;
                  }
                  if (occupationControl) {
                    occupationControl.disabled = aboveMaxThreshold?.disabled;
                  }
                  if (occupationRiskControl) {
                    occupationRiskControl.disabled =
                      aboveMaxThreshold?.disabled;
                  }
                  if (addOnSumInsuredControl) {
                    addOnSumInsuredControl.disabled =
                      aboveMaxThreshold?.disabled;
                  }
                }
              }
            }

            member.coreControls = member.coreControls.map((coreControl) => {
              if (coreControl?.name === "addOnSumInsured") {
                const filteredOptions = coreControl?.options?.filter(
                  (option) =>
                    parseInt(option?.value) >= minSumInsured &&
                    parseInt(option?.value) <= maxSumInsured
                );
                return {
                  ...coreControl,
                  options: filteredOptions,
                };
              }
              return coreControl;
            });
          }

          const cityValidationRule = addOnControl?.validationRules?.find(
            (rule) => rule.type === "cityWiseValidation"
          );
          if (cityValidationRule) {
            isCityValidationApplicable = cityValidationRule.cityList.some(
              (city) => city === matchingMember?.city
            );
            if (isCityValidationApplicable) {
              cityLevelDisabled = true;
            }
          }

          if (isPortabilityRuleAvailable) {
            if (
              isPortabilityRuleAvailable &&
              portabilityValidationRule?.policyRules
            ) {
              const policyRule = portabilityValidationRule.policyRules.find(
                (rule) => rule?.policyType === dynamicFormData?.memberPolicyType
              );

              if (policyRule?.ageBasedRules) {
                const minAgeThreshold =
                  policyRule.ageBasedRules?.minAgeThreshold;
                const maxAgeThreshold =
                  policyRule.ageBasedRules?.maxAgeThreshold;

                if (parseInt(matchingMember?.memberAge) < minAgeThreshold) {
                  const belowMinThresholdRules =
                    policyRule.ageBasedRules?.belowMinThreshold;
                  if (belowMinThresholdRules && memberControlCheckbox) {
                    updateAddOnData(
                      memberControlCheckbox?.name,
                      belowMinThresholdRules.selected,
                      memberControlCheckbox?.label
                    );
                    if (belowMinThresholdRules.disabled) {
                      memberControlCheckbox.disabled = true;
                    }
                  }
                } else if (
                  parseInt(matchingMember?.memberAge) > maxAgeThreshold
                ) {
                  const aboveMaxThresholdRules =
                    policyRule.ageBasedRules.aboveMaxThreshold;
                  if (aboveMaxThresholdRules && memberControlCheckbox) {
                    updateAddOnData(
                      memberControlCheckbox?.name,
                      aboveMaxThresholdRules.selected,
                      memberControlCheckbox?.label
                    );
                    if (aboveMaxThresholdRules.disabled) {
                      memberControlCheckbox.disabled = true;
                    }
                  }
                } else {
                  const withinThresholdRules =
                    policyRule.ageBasedRules.withinThreshold;
                  if (withinThresholdRules && memberControlCheckbox) {
                    if (
                      dynamicFormData.hasOwnProperty(addOnControl.name) &&
                      dynamicFormData[addOnControl.name].addOnCover == true
                    ) {
                      let existingValue =
                        dynamicFormData[addOnControl.name].addOnDetails;

                      Object.keys(existingValue).forEach((memberKey) => {
                        if (memberKey == member?.name) {
                          // if (existingValue[memberKey]['memberCheckbox'] == true) {
                          //   memberControlCheckbox.setValue(withinThresholdRules.selected);
                          // }

                          existingValue[memberKey].forEach((item) => {
                            if (
                              item.hasOwnProperty("memberCheckbox") &&
                              item.memberCheckbox == true
                            ) {
                              updateAddOnData(
                                memberControlCheckbox?.name,
                                withinThresholdRules.selected,
                                memberControlCheckbox?.label
                              );
                            }
                          });
                        }
                      });

                      if (!existingValue.hasOwnProperty(key)) {
                        updateAddOnData(
                          memberControlCheckbox?.name,
                          withinThresholdRules.selected,
                          memberControlCheckbox?.label
                        );
                      }
                    } else if (
                      !dynamicFormData.hasOwnProperty(addOnControl.name)
                    ) {
                      updateAddOnData(
                        memberControlCheckbox?.name,
                        withinThresholdRules.selected,
                        memberControlCheckbox?.label
                      );
                    } else if (
                      dynamicFormData.hasOwnProperty(addOnControl.name) &&
                      dynamicFormData[addOnControl.name].addOnCover == false
                    ) {
                      updateAddOnData(
                        memberControlCheckbox?.name,
                        withinThresholdRules.selected,
                        memberControlCheckbox?.label
                      );
                    }

                    // No disable logic for withinThreshold, keeping it enabled
                    if (
                      withinThresholdRules.disabled &&
                      (dynamicFormData.memberPolicyType ===
                        "Multi Individual" ||
                        (dynamicFormData.memberPolicyType ===
                          "Family Floater" &&
                          !(
                            matchingMember.relation.includes("Son") ||
                            matchingMember.relation.includes("Daughter")
                          )))
                    ) {
                      memberControlCheckbox.disabled = true;
                    }
                  }
                }
              }
            }
          }

          if (
            !isPortabilityRuleAvailable &&
            !portabilityValidationRule &&
            memberControlCheckbox &&
            (!cityValidationRule ||
              (cityValidationRule && isCityValidationApplicable))
          ) {
            // console.log("memberControlCheckbox: ", memberControlCheckbox);
            // addOnData[memberControlCheckbox?.label] = true;

            if (
              AgentPortabilityAndCategoryDetails()?.channel?.trim() ===
                "AGENCY" &&
              member?.name === "Self"
            ) {
              updateAddOnData(
                memberControlCheckbox?.name,
                true,
                memberControlCheckbox?.label
              );
            } else if (
              AgentPortabilityAndCategoryDetails()?.channel?.trim() !==
                "AGENCY" ||
              isCityValidationApplicable
            ) {
              updateAddOnData(
                memberControlCheckbox?.name,
                true,
                memberControlCheckbox?.label
              );
            }
            if (matchingMember?.relation === "Self") {
              isSelfPresent = true;
              // let zoneValidationRuleApplicable = false;
              // if (zoneValidationRule) {
              //   zoneValidationRuleApplicable =
              //     dynamicFormData?.insuredMemberDetails.some(
              //       (insuredMember) => insuredMember.zone === "Zone I"
              //     );
              // }
              // Disable the checkbox for 'Self'
              if (
                (isSelfPresent && !isPortabilityRuleAvailable) ||
                isPortabilityRuleAvailable
              ) {
                if (
                  AgentPortabilityAndCategoryDetails()?.channel?.trim() !=
                    "AGENCY" ||
                  (AgentPortabilityAndCategoryDetails()?.channel?.trim() ==
                    "AGENCY" &&
                    ((dynamicFormData?.productName &&
                      dynamicFormData?.productName.includes(
                        "Activ Health Plus"
                      )) ||
                      isCityValidationApplicable))
                ) {
                  memberControlCheckbox.disabled = true;
                }
              }
            }
            // console.log("isSelfPresent: ", isSelfPresent);
          }
          if (addOnCoverNameControl?.value.includes("Personal Accident")) {
            let matchingInnerControl =
              addOnDetailsControl?.innerSubControls?.find(
                (innerControl) => innerControl.name === member?.name
              );
            let coreControls = matchingInnerControl?.coreControls;

            if (occupationControl) {
              coreControls.forEach((coreControl) => {
                if (
                  coreControl.name === "occupation" &&
                  occupationControl.value === ""
                ) {
                  let defaultOption = JSON.stringify(coreControl.options?.[0]);

                  if (
                    dynamicFormData.hasOwnProperty(addOnControl?.name) &&
                    dynamicFormData[addOnControl?.name]?.addOnCover === true
                  ) {
                    let existingValues =
                      dynamicFormData?.[addOnControl?.name]?.addOnDetails;
                    Object.keys(existingValues).forEach((key) => {
                      if (key === member?.name) {
                        existingValues[key].forEach((item) => {
                          if (item.hasOwnProperty("occupation")) {
                            defaultOption = item.occupation;
                          }
                        });
                      }
                    });
                  }
                  updateAddOnData(
                    coreControl.name,
                    defaultOption,
                    member?.name
                  );
                }
              });
            }

            if (occupationRiskControl) {
              coreControls.forEach((coreControl) => {
                if (
                  coreControl.name === "occupationRisk" &&
                  occupationControl.value === ""
                ) {
                  let defaultOption = JSON.stringify(coreControl.options?.[0]);

                  if (
                    dynamicFormData.hasOwnProperty(addOnControl?.name) &&
                    dynamicFormData[addOnControl?.name]?.addOnCover === true
                  ) {
                    let existingValues =
                      dynamicFormData?.[addOnControl?.name]?.addOnDetails;
                    Object.keys(existingValues).forEach((key) => {
                      if (key === member?.name) {
                        existingValues[key].forEach((item) => {
                          if (item.hasOwnProperty("occupationRisk")) {
                            defaultOption = item.occupationRisk;
                          }
                        });
                      }
                    });
                  }
                  updateAddOnData(
                    coreControl.name,
                    defaultOption,
                    member?.name
                  );
                }
              });
            }

            if (addOnSumInsuredControl) {
              coreControls.forEach((coreControl) => {
                if (
                  coreControl.name === "addOnSumInsured" &&
                  occupationControl.value === ""
                ) {
                  let defaultOption = coreControl.options?.[0]?.value;

                  if (
                    dynamicFormData.hasOwnProperty(addOnControl?.name) &&
                    dynamicFormData[addOnControl?.name]?.addOnCover === true
                  ) {
                    let existingValues =
                      dynamicFormData?.[addOnControl?.name]?.addOnDetails;
                    Object.keys(existingValues).forEach((key) => {
                      if (key === member?.name) {
                        existingValues[key].forEach((item) => {
                          if (item.hasOwnProperty("addOnSumInsured")) {
                            defaultOption = item.addOnSumInsured;
                          }
                        });
                      }
                    });
                  }
                  updateAddOnData(
                    coreControl.name,
                    defaultOption,
                    member?.name
                  );
                }
              });
            }
          }
          if (!portabilityValidationRule || isPortabilityRuleAvailable) {
            modifiedInsuredMemberDetails = modifiedInsuredMemberDetails?.map(
              (insuredMember, index) => {
                if (insuredMember.relation === member?.name) {
                  let matchingMemberControl = addOnData?.addOnDetails?.[
                    member?.name
                  ]?.find((item) =>
                    item.hasOwnProperty("memberCheckbox")
                  )?.memberCheckbox;
                  if (!matchingMemberControl) {
                    console.log(
                      `Skipping member ${member?.name} as memberCheckbox is false`
                    );
                    return insuredMember;
                  }
                  shouldEnableAddOnCover = true;
                  const coverId = addOnIdControl?.value;
                  const coverName = addOnCoverNameControl?.value || "";

                  let addOnSumInsured = 0;
                  let coverFound = false;

                  let memberAddOnDetails =
                    addOnData?.addOnDetails?.[member?.name];
                  memberAddOnDetails.forEach((detail) => {
                    if (detail?.addOnSumInsured) {
                      addOnSumInsured = detail.addOnSumInsured;
                    } else if (detail?.roomType) {
                      addOnSumInsured = detail.roomType;
                    }

                    if (
                      coverName.includes("Personal Accident") &&
                      detail?.occupation
                    ) {
                      insuredMember.occupationCode = JSON.parse(
                        detail.occupation
                      ).value;
                    }

                    if (
                      coverName.includes("Personal Accident") &&
                      detail?.occupationRisk
                    ) {
                      insuredMember.natureOfDutyCode = JSON.parse(
                        detail.occupationRisk
                      ).value;
                    }
                  });
                  if (!insuredMember.covers) {
                    insuredMember.covers = [];
                  }

                  insuredMember.covers.forEach((cover) => {
                    if (cover.coverId === coverId) {
                      cover.value = jsonParse(addOnSumInsured, "value");
                      coverFound = true;
                    }
                  });

                  if (!coverFound) {
                    insuredMember.covers.push({
                      coverId,
                      value: jsonParse(addOnSumInsured, "value"),
                      coverName,
                    });
                  }
                }
                return insuredMember;
              }
            );
            // console.log(
            //   "modifiedInsuredMemberDetails: ",
            //   modifiedInsuredMemberDetails
            // );
          }
        }
      });

      if (shouldEnableAddOnCover) {
        let zoneValidationRuleApplicable = false;
        if (zoneValidationRule) {
          zoneValidationRuleApplicable =
            dynamicFormData?.insuredMemberDetails.some(
              (insuredMember) => insuredMember.zone === "Zone I"
            );
        }
        addOnData[addOnCoverControl?.name] = true;

        if (
          (isSelfPresent &&
            !zoneValidationRuleApplicable &&
            !isPortabilityRuleAvailable) ||
          isPortabilityRuleAvailable
        ) {
          if (
            dynamicFormData?.productName.includes("Activ Health Plus") ||
            cityValidationRule
          ) {
            addOnCoverControl.disabled = true;
          }
        } else if (
          (partnerId == "16" &&
            productId == "14" &&
            isSelfPresent &&
            zoneValidationRuleApplicable) ||
          isPortabilityRuleAvailable
        ) {
          addOnCoverControl.disabled = true;
        }
      } else {
        addOnData[addOnCoverControl?.name] = false;
      }
      setTimeout(() => {
        setFormJsonData((prevState) => {
          const updatedState = {
            ...prevState,
            formSections: prevState?.formSections.map((section) => {
              return {
                ...section,
                formControls: section.formControls.map((ctrl) => {
                  if (ctrl?.name === addOnControl?.name) {
                    return {
                      ...ctrl,
                      subControls: ctrl?.subControls?.map((subCtrl) => {
                        if (subCtrl?.name === "addOnCover") {
                          return { ...addOnCoverControl };
                        }
                        if (subCtrl?.name === "addOnDetails") {
                          return { ...addOnDetailsControl };
                        }
                        return subCtrl;
                      }),
                    };
                  }
                  return ctrl;
                }),
              };
            }),
          };
          return updatedState;
        });
        // setDynamicFormData((prev) => {
        //   const updated = _.cloneDeep(prev);
        //   updated[addOnControl?.name] = {
        //     ...addOnData,
        //   };
        //   updated.insuredMemberDetails = modifiedInsuredMemberDetails;
        //   return updated;
        // });

        setDynamicFormData((prev) => {
          const updated = _.cloneDeep(prev);
          updated[addOnControl?.name] = {
            ...addOnData,
          };

          return updated;
        });

        const currentState = modifiedInsuredMembersVar(); // get current global state (an object)

        if (typeof currentState !== "function") {
          const updatedState = { ...currentState }; // shallow copy

          modifiedInsuredMemberDetails?.forEach((modifiedMember) => {
            const { relation, covers = [] } = modifiedMember;

            if (!relation) return;

            // If there are already covers for this relation, merge them
            const existingCovers = updatedState[relation] || [];

            const mergedCovers = [...existingCovers];

            if (Array.isArray(covers)) {
              covers?.forEach((modifiedCover) => {
                const index = mergedCovers.findIndex(
                  (cover) => cover.coverId === modifiedCover.coverId
                );

                if (index !== -1) {
                  // Update existing cover
                  mergedCovers[index] = {
                    ...mergedCovers[index],
                    ...modifiedCover,
                  };
                } else {
                  // Add new cover
                  mergedCovers.push(modifiedCover);
                }
              });
            }

            updatedState[relation] = mergedCovers;
          });

          modifiedInsuredMembersVar(updatedState);
        }
      }, 0);
    } else {
      const validationRules = addOnControl?.validationRules || [];

      const ageValidationRule = addOnControl?.validationRules?.find(
        (rule) => rule.type === "ageValidation"
      );

      if (ageValidationRule) {
        checkForAgeValidations(addOnControl);
      }

      const optionsRule = addOnControl?.validationRules?.find(
        (rule) => rule.type === "zone-level-optionchanges"
      );

      if (optionsRule) {
        zoneWiseOptionRuleValidation(optionsRule, addOnControl);
      }

      const zoneWiseHideOptionsRule = addOnControl?.validationRules?.find(
        (rule) => rule.type === "zone-level-hide-options"
      );
      if (zoneWiseHideOptionsRule) {
        zoneWiseHideOptionsValidation(zoneWiseHideOptionsRule, addOnControl);
      }

      validationRules?.forEach((rule) => {
        const matchingRule =
          rule.policyType === dynamicFormData["memberPolicyType"] ? rule : null;

        if (matchingRule) {
          if (matchingRule.type == "policy-level") {
            const { allMemberSelected, allMemberDisabled } = matchingRule;

            if (allMemberSelected) {
              addOnDetailsControl?.innerSubControls?.map(
                (member, index, arr) => {
                  if (
                    member.name === "demoType" ||
                    member.name === "doneButton"
                  ) {
                    return member;
                  }

                  // Clone coreControls first
                  let updatedCoreControls = [...member.coreControls];

                  const memberControlCheckboxIndex =
                    updatedCoreControls.findIndex(
                      (control) => control.name === "memberCheckbox"
                    );

                  const addOnSumInsuredControl = member?.coreControls?.find(
                    (control) => control.name === "addOnSumInsured"
                  );

                  const RRTOControl = member?.coreControls?.find(
                    (control) => control?.name === "roomType"
                  );

                  const memberControlCheckbox =
                    updatedCoreControls[memberControlCheckboxIndex];

                  if (
                    index !== 0 &&
                    index !== arr.length - 1 &&
                    memberControlCheckbox &&
                    !memberControlCheckbox.disabled
                  ) {
                    addOnData[addOnCoverControl?.name] = true;

                    updateAddOnData(
                      memberControlCheckbox?.name,
                      true,
                      memberControlCheckbox?.label
                    );

                    // Now disable the checkbox after calling updateAddOnData
                    updatedCoreControls[memberControlCheckboxIndex] = {
                      ...memberControlCheckbox,
                    };

                    modifiedInsuredMemberDetails =
                      modifiedInsuredMemberDetails?.map(
                        (insuredMember, index) => {
                          if (insuredMember.relation === member?.name) {
                            let matchingMemberControl =
                              addOnData?.addOnDetails?.[member?.name]?.find(
                                (item) => item.hasOwnProperty("memberCheckbox")
                              )?.memberCheckbox;

                            if (!matchingMemberControl) {
                              console.log(
                                `Skipping member ${member?.name} as memberCheckbox is false`
                              );
                              return modifiedInsuredMemberDetails;
                            }

                            const coverId = addOnIdControl?.value;
                            const coverName =
                              addOnCoverNameControl?.value || "";

                            let addOnSumInsured = 0;
                            let coverFound = false;

                            let memberAddOnDetails =
                              addOnData?.addOnDetails?.[member?.name];
                            memberAddOnDetails.forEach((detail) => {
                              if (detail?.addOnSumInsured) {
                                addOnSumInsured = detail.addOnSumInsured;
                              } else if (detail?.roomType) {
                                addOnSumInsured = detail.roomType;
                              }
                            });
                            if (!insuredMember.covers) {
                              insuredMember.covers = [];
                            }

                            insuredMember.covers.forEach((cover) => {
                              if (cover.coverId === coverId) {
                                cover.value = jsonParse(
                                  addOnSumInsured,
                                  "value"
                                );
                                coverFound = true;
                              }
                            });

                            if (!coverFound) {
                              insuredMember.covers.push({
                                coverId,
                                value: jsonParse(addOnSumInsured, "value"),
                                coverName,
                              });
                            }
                          }
                          return insuredMember;
                        }
                      );
                  }

                  if (addOnSumInsuredControl) {
                    let value =
                      (Array.isArray(addOnSumInsuredControl?.options) &&
                      addOnSumInsuredControl.options.length > 0
                        ? addOnSumInsuredControl.options[0].value
                        : undefined) ??
                      modifiedInsuredMemberDetails?.find(
                        (m) => m?.relation === member?.name
                      )?.sumInsured;

                    updateAddOnData(
                      addOnSumInsuredControl?.name,
                      value,
                      member?.name
                    );
                  } else if (RRTOControl) {
                    updateAddOnData(
                      RRTOControl?.name,
                      RRTOControl?.options[0]?.value,
                      member?.name
                    );
                  }

                  modifiedInsuredMemberDetails =
                    modifiedInsuredMemberDetails?.map(
                      (insuredMember, index) => {
                        if (insuredMember.relation === member?.name) {
                          let matchingMemberControl = addOnData?.addOnDetails?.[
                            member?.name
                          ]?.find((item) =>
                            item.hasOwnProperty("memberCheckbox")
                          )?.memberCheckbox;
                          if (!matchingMemberControl) {
                            console.log(
                              `Skipping member ${member?.name} as memberCheckbox is false`
                            );
                            return modifiedInsuredMemberDetails;
                          }
                          const coverId = addOnIdControl?.value;
                          const coverName = addOnCoverNameControl?.value || "";

                          let addOnSumInsured = 0;
                          let coverFound = false;

                          let memberAddOnDetails =
                            addOnData?.addOnDetails?.[member?.name];
                          memberAddOnDetails.forEach((detail) => {
                            if (detail?.addOnSumInsured) {
                              addOnSumInsured = detail.addOnSumInsured;
                            } else if (detail?.roomType) {
                              addOnSumInsured = detail.roomType;
                            }
                          });
                          if (!insuredMember.covers) {
                            insuredMember.covers = [];
                          }

                          insuredMember.covers.forEach((cover) => {
                            if (cover.coverId === coverId) {
                              cover.value = jsonParse(addOnSumInsured, "value");
                              coverFound = true;
                            }
                          });

                          if (!coverFound) {
                            insuredMember.covers.push({
                              coverId,
                              value: jsonParse(addOnSumInsured, "value"),
                              coverName,
                            });
                          }
                        }
                        return insuredMember;
                      }
                    );

                  return {
                    ...member,
                    coreControls: updatedCoreControls,
                  };
                }
              );
            }

            if (allMemberDisabled) {
              addOnCoverControl.disabled = true;
              const updatedInnerSubControls =
                addOnDetailsControl?.innerSubControls?.map(
                  (member, index, arr) => {
                    if (
                      member.name === "demoType" ||
                      member.name === "doneButton"
                    ) {
                      return member;
                    }

                    // Clone coreControls first
                    let updatedCoreControls = [...member.coreControls];

                    const memberControlCheckboxIndex =
                      updatedCoreControls.findIndex(
                        (control) => control.name === "memberCheckbox"
                      );
                    const memberControlCheckbox =
                      updatedCoreControls[memberControlCheckboxIndex];

                    if (
                      index !== 0 &&
                      index !== arr.length - 1 &&
                      memberControlCheckbox &&
                      !memberControlCheckbox.disabled
                    ) {
                      // Now disable the checkbox after calling updateAddOnData
                      updatedCoreControls[memberControlCheckboxIndex] = {
                        ...memberControlCheckbox,
                        disabled: true,
                      };
                    }

                    return {
                      ...member,
                      coreControls: updatedCoreControls,
                    };
                  }
                );

              // Set updated control
              addOnDetailsControl = {
                ...addOnDetailsControl,
                innerSubControls: updatedInnerSubControls,
              };
            }

            // *Below code Regarding dependentControls in health Booster additional cover
            if (
              addOnControl.dependentAddOnControls &&
              Array.isArray(addOnControl.dependentAddOnControls)
            ) {
              addOnControl.dependentAddOnControls.forEach(
                (dependentControl) => {
                  console.log(dependentControl);
                  const dependentAddOnName =
                    dependentControl?.dependentAddOnName;
                  const requiredVisibility = dependentControl?.visibility;
                  global.changeMainFormDependentControls(
                    addOnControl,
                    requiredVisibility
                  );
                }
              );
            }

            setTimeout(() => {
              setFormJsonData((prevState) => {
                const updatedState = {
                  ...prevState,
                  formSections: prevState?.formSections.map((section) => {
                    return {
                      ...section,
                      formControls: section.formControls.map((ctrl) => {
                        if (ctrl?.name === addOnControl?.name) {
                          return {
                            ...ctrl,
                            subControls: ctrl?.subControls?.map((subCtrl) => {
                              if (subCtrl?.name === "addOnCover") {
                                return { ...addOnCoverControl };
                              }
                              if (subCtrl?.name === "addOnDetails") {
                                return { ...addOnDetailsControl };
                              }
                              return subCtrl;
                            }),
                          };
                        }
                        return ctrl;
                      }),
                    };
                  }),
                };
                return updatedState;
              });

              setDynamicFormData((prev) => {
                const updated = _.cloneDeep(prev);
                updated[addOnControl?.name] = {
                  ...addOnData,
                };

                return updated;
              });

              const currentState = modifiedInsuredMembersVar(); // get current global state (an object)

              if (typeof currentState !== "function") {
                const updatedState = { ...currentState }; // shallow copy

                modifiedInsuredMemberDetails?.forEach((modifiedMember) => {
                  const { relation, covers = [] } = modifiedMember;

                  if (!relation) return;

                  // If there are already covers for this relation, merge them
                  const existingCovers = updatedState[relation] || [];

                  const mergedCovers = [...existingCovers];

                  if (Array.isArray(covers)) {
                    covers?.forEach((modifiedCover) => {
                      const index = mergedCovers.findIndex(
                        (cover) => cover.coverId === modifiedCover.coverId
                      );

                      if (index !== -1) {
                        // Update existing cover
                        mergedCovers[index] = {
                          ...mergedCovers[index],
                          ...modifiedCover,
                        };
                      } else {
                        // Add new cover
                        mergedCovers.push(modifiedCover);
                      }
                    });
                  }

                  updatedState[relation] = mergedCovers;
                });

                modifiedInsuredMembersVar(updatedState);
              }
            }, 0);
          }

          if (matchingRule.type === "state-level") {
            const { states, sumInsuredThreshold, rules } = matchingRule;
            let shouldEnableAddOnCover = false;
            let isSelfPresent = false;

            addOnDetailsControl?.innerSubControls?.map((member, index, arr) => {
              if (member.name === "demoType" || member.name === "doneButton") {
                return member;
              }
              let isDisabledByAgeValidation = false;
              let isMemberStateApplicable = false;
              let isMemberSumInsuredApplicable = true;

              const matchingMember = _.cloneDeep(
                dynamicFormData?.insuredMemberDetails?.find(
                  (insuredMember) => member?.name === insuredMember.relation
                )
              );
              if (ageValidationRule) {
                if (
                  matchingMember?.memberAge > ageValidationRule?.maxAge ||
                  matchingMember?.memberAge < ageValidationRule?.minAge
                ) {
                  isDisabledByAgeValidation = true;
                }
              }

              if (states.includes(matchingMember?.state)) {
                isMemberStateApplicable = true;
              }

              if (parseInt(matchingMember?.sumInsured) > sumInsuredThreshold) {
                isMemberSumInsuredApplicable = false;
              }

              if (
                !isDisabledByAgeValidation &&
                isMemberStateApplicable &&
                isMemberSumInsuredApplicable
              ) {
                // Clone coreControls first
                let updatedCoreControls = [...member.coreControls];
                const isSelf = member?.name === "Self";

                // Fetch rule for the relation type (Self or Others)
                const memberRule = rules[isSelf ? "Self" : "Others"];

                if (isSelf) {
                  isSelfPresent = true;
                }

                const memberControlCheckboxIndex =
                  updatedCoreControls.findIndex(
                    (control) => control.name === "memberCheckbox"
                  );

                const addOnSumInsuredControl = member?.coreControls?.find(
                  (control) => control.name === "addOnSumInsured"
                );

                const RRTOControl = member?.coreControls?.find(
                  (control) => control?.name === "roomType"
                );

                const memberControlCheckbox =
                  updatedCoreControls[memberControlCheckboxIndex];

                if (
                  index !== 0 &&
                  index !== arr.length - 1 &&
                  memberControlCheckbox &&
                  !memberControlCheckbox.disabled
                ) {
                  if (memberRule?.selected) {
                    addOnData[addOnCoverControl?.name] = true;

                    updateAddOnData(
                      memberControlCheckbox?.name,
                      true,
                      memberControlCheckbox?.label
                    );

                    // Now disable the checkbox after calling updateAddOnData
                    updatedCoreControls[memberControlCheckboxIndex] = {
                      ...memberControlCheckbox,
                    };

                    modifiedInsuredMemberDetails =
                      modifiedInsuredMemberDetails?.map(
                        (insuredMember, index) => {
                          if (insuredMember.relation === member?.name) {
                            let matchingMemberControl =
                              addOnData?.addOnDetails?.[member?.name]?.find(
                                (item) => item.hasOwnProperty("memberCheckbox")
                              )?.memberCheckbox;

                            if (!matchingMemberControl) {
                              console.log(
                                `Skipping member ${member?.name} as memberCheckbox is false in state-level`
                              );
                              return modifiedInsuredMemberDetails;
                            }

                            const coverId = addOnIdControl?.value;
                            const coverName =
                              addOnCoverNameControl?.value || "";

                            let addOnSumInsured = 0;
                            let coverFound = false;

                            let memberAddOnDetails =
                              addOnData?.addOnDetails?.[member?.name];
                            memberAddOnDetails.forEach((detail) => {
                              if (detail?.addOnSumInsured) {
                                addOnSumInsured = detail.addOnSumInsured;
                              } else if (detail?.roomType) {
                                addOnSumInsured = detail.roomType;
                              }
                            });
                            if (!insuredMember.covers) {
                              insuredMember.covers = [];
                            }

                            insuredMember.covers.forEach((cover) => {
                              if (cover.coverId === coverId) {
                                cover.value = jsonParse(
                                  addOnSumInsured,
                                  "value"
                                );
                                coverFound = true;
                              }
                            });

                            if (!coverFound) {
                              insuredMember.covers.push({
                                coverId,
                                value: jsonParse(addOnSumInsured, "value"),
                                coverName,
                              });
                            }
                          }
                          return insuredMember;
                        }
                      );
                  }

                  if (memberRule?.disabled) {
                    addOnCoverControl.disabled = true;
                    memberControlCheckbox.disabled = true;
                  }
                }

                if (addOnSumInsuredControl) {
                  let value =
                    (Array.isArray(addOnSumInsuredControl?.options) &&
                    addOnSumInsuredControl.options.length > 0
                      ? addOnSumInsuredControl.options[0].value
                      : undefined) ??
                    modifiedInsuredMemberDetails?.find(
                      (m) => m?.relation === member?.name
                    )?.sumInsured;

                  updateAddOnData(
                    addOnSumInsuredControl?.name,
                    value,
                    member?.name
                  );
                } else if (RRTOControl) {
                  updateAddOnData(
                    RRTOControl?.name,
                    RRTOControl?.options[0]?.value,
                    member?.name
                  );
                }

                setTimeout(() => {
                  setFormJsonData((prevState) => {
                    const updatedState = {
                      ...prevState,
                      formSections: prevState?.formSections.map((section) => {
                        return {
                          ...section,
                          formControls: section.formControls.map((ctrl) => {
                            if (ctrl?.name === addOnControl?.name) {
                              return {
                                ...ctrl,
                                subControls: ctrl?.subControls?.map(
                                  (subCtrl) => {
                                    if (subCtrl?.name === "addOnCover") {
                                      return { ...addOnCoverControl };
                                    }
                                    if (subCtrl?.name === "addOnDetails") {
                                      return { ...addOnDetailsControl };
                                    }
                                    return subCtrl;
                                  }
                                ),
                              };
                            }
                            return ctrl;
                          }),
                        };
                      }),
                    };
                    return updatedState;
                  });

                  setDynamicFormData((prev) => {
                    const updated = _.cloneDeep(prev);
                    updated[addOnControl?.name] = {
                      ...addOnData,
                    };

                    return updated;
                  });

                  const currentState = modifiedInsuredMembersVar(); // get current global state (an object)

                  if (typeof currentState !== "function") {
                    const updatedState = { ...currentState }; // shallow copy

                    modifiedInsuredMemberDetails?.forEach((modifiedMember) => {
                      const { relation, covers = [] } = modifiedMember;

                      if (!relation) return;

                      // If there are already covers for this relation, merge them
                      const existingCovers = updatedState[relation] || [];

                      const mergedCovers = [...existingCovers];

                      if (Array.isArray(covers)) {
                        covers?.forEach((modifiedCover) => {
                          const index = mergedCovers.findIndex(
                            (cover) => cover.coverId === modifiedCover.coverId
                          );

                          if (index !== -1) {
                            // Update existing cover
                            mergedCovers[index] = {
                              ...mergedCovers[index],
                              ...modifiedCover,
                            };
                          } else {
                            // Add new cover
                            mergedCovers.push(modifiedCover);
                          }
                        });
                      }

                      updatedState[relation] = mergedCovers;
                    });

                    modifiedInsuredMembersVar(updatedState);
                  }
                }, 0);
              }
            });
          }

          if (matchingRule.type === "sumInsured-level") {
            if (matchingRule.policyType == "Family Floater") {
              if (
                matchingRule.visibleAddOn === "false" &&
                parseInt(dynamicFormData["sumInsured"]) >=
                  parseInt(matchingRule.sumInsuredThreshold)
              ) {
                setHiddenAddOns((prev) => [...prev, addOnControl?.name]);
              } else {
                setVisibleAddOns((prev) => [...prev, addOnControl?.name]);
              }
            } else if (matchingRule.policyType == "Multi Individual") {
              const { sumInsuredThreshold, rules } = matchingRule;

              addOnDetailsControl?.innerSubControls?.map(
                (member, index, arr) => {
                  if (
                    member.name === "demoType" ||
                    member.name === "doneButton"
                  ) {
                    return member;
                  }

                  const matchingMember = _.cloneDeep(
                    dynamicFormData?.insuredMemberDetails?.find(
                      (insuredMember) => member?.name === insuredMember.relation
                    )
                  );

                  // Clone coreControls first
                  let updatedCoreControls = [...member.coreControls];

                  const memberControlCheckboxIndex =
                    updatedCoreControls.findIndex(
                      (control) => control.name === "memberCheckbox"
                    );

                  const addOnSumInsuredControl = member?.coreControls?.find(
                    (control) => control.name === "addOnSumInsured"
                  );

                  const memberControlCheckbox =
                    updatedCoreControls[memberControlCheckboxIndex];

                  if (
                    index !== 0 &&
                    index !== arr.length - 1 &&
                    parseInt(matchingMember.sumInsured) >= sumInsuredThreshold
                  ) {
                    const memberRule =
                      rules[member?.name == "Self" ? "Self" : "Others"];

                    console.log(memberRule, "memberRule");

                    if (memberRule?.selected) {
                      addOnData[addOnCoverControl?.name] = true;

                      updateAddOnData(
                        memberControlCheckbox?.name,
                        true,
                        memberControlCheckbox?.label
                      );

                      // Now disable the checkbox after calling updateAddOnData
                      updatedCoreControls[memberControlCheckboxIndex] = {
                        ...memberControlCheckbox,
                      };
                    }

                    if (memberRule?.disabled) {
                      memberControlCheckbox.disabled = true;
                    }
                  }

                  setTimeout(() => {
                    setFormJsonData((prevState) => {
                      const updatedState = {
                        ...prevState,
                        formSections: prevState?.formSections.map((section) => {
                          return {
                            ...section,
                            formControls: section.formControls.map((ctrl) => {
                              if (ctrl?.name === addOnControl?.name) {
                                return {
                                  ...ctrl,
                                  subControls: ctrl?.subControls?.map(
                                    (subCtrl) => {
                                      if (subCtrl?.name === "addOnCover") {
                                        return { ...addOnCoverControl };
                                      }
                                      if (subCtrl?.name === "addOnDetails") {
                                        return { ...addOnDetailsControl };
                                      }
                                      return subCtrl;
                                    }
                                  ),
                                };
                              }
                              return ctrl;
                            }),
                          };
                        }),
                      };
                      return updatedState;
                    });

                    setDynamicFormData((prev) => {
                      const updated = _.cloneDeep(prev);
                      updated[addOnControl?.name] = {
                        ...addOnData,
                      };

                      return updated;
                    });
                  }, 0);
                }
              );
            }
          }

          if (
            matchingRule.type === "agency-level" &&
            AgentPortabilityAndCategoryDetails()?.isAgencyPartner
          ) {
            console.log("Inside agency-level");
            const { allMemberSelected, allMemberDisabled } = matchingRule;

            if (allMemberSelected) {
              addOnDetailsControl?.innerSubControls?.map(
                (member, index, arr) => {
                  if (
                    member.name === "demoType" ||
                    member.name === "doneButton"
                  ) {
                    return member;
                  }

                  // Clone coreControls first
                  let updatedCoreControls = [...member.coreControls];

                  const memberControlCheckboxIndex =
                    updatedCoreControls.findIndex(
                      (control) => control.name === "memberCheckbox"
                    );

                  const addOnSumInsuredControl = member?.coreControls?.find(
                    (control) => control.name === "addOnSumInsured"
                  );

                  const RRTOControl = member?.coreControls?.find(
                    (control) => control?.name === "roomType"
                  );

                  const memberControlCheckbox =
                    updatedCoreControls[memberControlCheckboxIndex];

                  if (
                    index !== 0 &&
                    index !== arr.length - 1 &&
                    memberControlCheckbox &&
                    !memberControlCheckbox.disabled
                  ) {
                    addOnData[addOnCoverControl?.name] = true;

                    updateAddOnData(
                      memberControlCheckbox?.name,
                      true,
                      memberControlCheckbox?.label
                    );

                    // Now disable the checkbox after calling updateAddOnData
                    updatedCoreControls[memberControlCheckboxIndex] = {
                      ...memberControlCheckbox,
                    };

                    modifiedInsuredMemberDetails =
                      modifiedInsuredMemberDetails?.map(
                        (insuredMember, index) => {
                          if (insuredMember.relation === member?.name) {
                            let matchingMemberControl =
                              addOnData?.addOnDetails?.[member?.name]?.find(
                                (item) => item.hasOwnProperty("memberCheckbox")
                              )?.memberCheckbox;

                            if (!matchingMemberControl) {
                              console.log(
                                `Skipping member ${member?.name} as memberCheckbox is false`
                              );
                              return modifiedInsuredMemberDetails;
                            }

                            const coverId = addOnIdControl?.value;
                            const coverName =
                              addOnCoverNameControl?.value || "";

                            let addOnSumInsured = 0;
                            let coverFound = false;

                            let memberAddOnDetails =
                              addOnData?.addOnDetails?.[member?.name];
                            memberAddOnDetails.forEach((detail) => {
                              if (detail?.addOnSumInsured) {
                                addOnSumInsured = detail.addOnSumInsured;
                              } else if (detail?.roomType) {
                                addOnSumInsured = detail.roomType;
                              }
                            });
                            if (!insuredMember.covers) {
                              insuredMember.covers = [];
                            }

                            insuredMember.covers.forEach((cover) => {
                              if (cover.coverId === coverId) {
                                cover.value = jsonParse(
                                  addOnSumInsured,
                                  "value"
                                );
                                coverFound = true;
                              }
                            });

                            if (!coverFound) {
                              insuredMember.covers.push({
                                coverId,
                                value: jsonParse(addOnSumInsured, "value"),
                                coverName,
                              });
                            }
                          }
                          return insuredMember;
                        }
                      );
                  }

                  if (addOnSumInsuredControl) {
                    let value =
                      (Array.isArray(addOnSumInsuredControl?.options) &&
                      addOnSumInsuredControl.options.length > 0
                        ? addOnSumInsuredControl.options[0].value
                        : undefined) ??
                      modifiedInsuredMemberDetails?.find(
                        (m) => m?.relation === member?.name
                      )?.sumInsured;

                    updateAddOnData(
                      addOnSumInsuredControl?.name,
                      value,
                      member?.name
                    );
                  } else if (RRTOControl) {
                    updateAddOnData(
                      RRTOControl?.name,
                      RRTOControl?.options[0]?.value,
                      member?.name
                    );
                  }

                  modifiedInsuredMemberDetails =
                    modifiedInsuredMemberDetails?.map(
                      (insuredMember, index) => {
                        if (insuredMember.relation === member?.name) {
                          let matchingMemberControl = addOnData?.addOnDetails?.[
                            member?.name
                          ]?.find((item) =>
                            item.hasOwnProperty("memberCheckbox")
                          )?.memberCheckbox;
                          if (!matchingMemberControl) {
                            console.log(
                              `Skipping member ${member?.name} as memberCheckbox is false`
                            );
                            return modifiedInsuredMemberDetails;
                          }
                          const coverId = addOnIdControl?.value;
                          const coverName = addOnCoverNameControl?.value || "";

                          let addOnSumInsured = 0;
                          let coverFound = false;

                          let memberAddOnDetails =
                            addOnData?.addOnDetails?.[member?.name];
                          memberAddOnDetails.forEach((detail) => {
                            if (detail?.addOnSumInsured) {
                              addOnSumInsured = detail.addOnSumInsured;
                            } else if (detail?.roomType) {
                              addOnSumInsured = detail.roomType;
                            }
                          });
                          if (!insuredMember.covers) {
                            insuredMember.covers = [];
                          }

                          insuredMember.covers.forEach((cover) => {
                            if (cover.coverId === coverId) {
                              cover.value = jsonParse(addOnSumInsured, "value");
                              coverFound = true;
                            }
                          });

                          if (!coverFound) {
                            insuredMember.covers.push({
                              coverId,
                              value: jsonParse(addOnSumInsured, "value"),
                              coverName,
                            });
                          }
                        }
                        return insuredMember;
                      }
                    );

                  return {
                    ...member,
                    coreControls: updatedCoreControls,
                  };
                }
              );
            }

            if (allMemberDisabled) {
              addOnCoverControl.disabled = true;
              const updatedInnerSubControls =
                addOnDetailsControl?.innerSubControls?.map(
                  (member, index, arr) => {
                    if (
                      member.name === "demoType" ||
                      member.name === "doneButton"
                    ) {
                      return member;
                    }

                    // Clone coreControls first
                    let updatedCoreControls = [...member.coreControls];

                    const memberControlCheckboxIndex =
                      updatedCoreControls.findIndex(
                        (control) => control.name === "memberCheckbox"
                      );
                    const memberControlCheckbox =
                      updatedCoreControls[memberControlCheckboxIndex];

                    if (
                      index !== 0 &&
                      index !== arr.length - 1 &&
                      memberControlCheckbox &&
                      !memberControlCheckbox.disabled
                    ) {
                      // Now disable the checkbox after calling updateAddOnData
                      updatedCoreControls[memberControlCheckboxIndex] = {
                        ...memberControlCheckbox,
                        disabled: true,
                      };
                    }

                    return {
                      ...member,
                      coreControls: updatedCoreControls,
                    };
                  }
                );

              // Set updated control
              addOnDetailsControl = {
                ...addOnDetailsControl,
                innerSubControls: updatedInnerSubControls,
              };
            }

            // *Below code Regarding dependentControls in health Booster additional cover
            if (
              addOnControl.dependentAddOnControls &&
              Array.isArray(addOnControl.dependentAddOnControls)
            ) {
              addOnControl.dependentAddOnControls.forEach(
                (dependentControl) => {
                  console.log(dependentControl);
                  const dependentAddOnName =
                    dependentControl?.dependentAddOnName;
                  const requiredVisibility = dependentControl?.visibility;
                  global.changeMainFormDependentControls(
                    addOnControl,
                    requiredVisibility
                  );
                }
              );
            }

            setTimeout(() => {
              setFormJsonData((prevState) => {
                const updatedState = {
                  ...prevState,
                  formSections: prevState?.formSections.map((section) => {
                    return {
                      ...section,
                      formControls: section.formControls.map((ctrl) => {
                        if (ctrl?.name === addOnControl?.name) {
                          return {
                            ...ctrl,
                            subControls: ctrl?.subControls?.map((subCtrl) => {
                              if (subCtrl?.name === "addOnCover") {
                                return { ...addOnCoverControl };
                              }
                              if (subCtrl?.name === "addOnDetails") {
                                return { ...addOnDetailsControl };
                              }
                              return subCtrl;
                            }),
                          };
                        }
                        return ctrl;
                      }),
                    };
                  }),
                };
                return updatedState;
              });

              setDynamicFormData((prev) => {
                const updated = _.cloneDeep(prev);
                updated[addOnControl?.name] = {
                  ...addOnData,
                };

                return updated;
              });

              const currentState = modifiedInsuredMembersVar(); // get current global state (an object)

              if (typeof currentState !== "function") {
                const updatedState = { ...currentState }; // shallow copy

                modifiedInsuredMemberDetails?.forEach((modifiedMember) => {
                  const { relation, covers = [] } = modifiedMember;

                  if (!relation) return;

                  // If there are already covers for this relation, merge them
                  const existingCovers = updatedState[relation] || [];

                  const mergedCovers = [...existingCovers];

                  if (Array.isArray(covers)) {
                    covers?.forEach((modifiedCover) => {
                      const index = mergedCovers.findIndex(
                        (cover) => cover.coverId === modifiedCover.coverId
                      );

                      if (index !== -1) {
                        // Update existing cover
                        mergedCovers[index] = {
                          ...mergedCovers[index],
                          ...modifiedCover,
                        };
                      } else {
                        // Add new cover
                        mergedCovers.push(modifiedCover);
                      }
                    });
                  }

                  updatedState[relation] = mergedCovers;
                });

                modifiedInsuredMembersVar(updatedState);
              }
            }, 0);
          }

          if (matchingRule.type === "city-level") {
            const { city, rules } = matchingRule;
            let shouldEnableAddOnCover = false;
            let isSelfPresent = false;

            addOnDetailsControl?.innerSubControls?.map((member, index, arr) => {
              if (member.name === "demoType" || member.name === "doneButton") {
                return member;
              }
              let isDisabledByAgeValidation = false;
              let isMemberStateApplicable = false;
              let isMemberSumInsuredApplicable = true;

              const matchingMember = _.cloneDeep(
                dynamicFormData?.insuredMemberDetails?.find(
                  (insuredMember) => member?.name === insuredMember.relation
                )
              );
              if (ageValidationRule) {
                if (
                  matchingMember.memberAge > ageValidationRule.maxAge ||
                  matchingMember.memberAge < ageValidationRule.minAge
                ) {
                  isDisabledByAgeValidation = true;
                }
              }

              if (city.includes(matchingMember?.city)) {
                isMemberStateApplicable = true;
              }

              // if (parseInt(matchingMember?.sumInsured) > sumInsuredThreshold) {
              //   isMemberSumInsuredApplicable = false;
              // }

              if (!isDisabledByAgeValidation && isMemberStateApplicable) {
                // Clone coreControls first
                let updatedCoreControls = [...member.coreControls];
                const isSelf = member?.name === "Self";

                // Fetch rule for the relation type (Self or Others)
                const memberRule = rules[isSelf ? "Self" : "Others"];

                if (isSelf) {
                  isSelfPresent = true;
                }

                const memberControlCheckboxIndex =
                  updatedCoreControls.findIndex(
                    (control) => control.name === "memberCheckbox"
                  );

                const addOnSumInsuredControl = member?.coreControls?.find(
                  (control) => control.name === "addOnSumInsured"
                );

                const RRTOControl = member?.coreControls?.find(
                  (control) => control?.name === "roomType"
                );

                const memberControlCheckbox =
                  updatedCoreControls[memberControlCheckboxIndex];

                if (
                  index !== 0 &&
                  index !== arr.length - 1 &&
                  memberControlCheckbox &&
                  !memberControlCheckbox.disabled
                ) {
                  if (memberRule?.selected) {
                    addOnData[addOnCoverControl?.name] = true;

                    updateAddOnData(
                      memberControlCheckbox?.name,
                      true,
                      memberControlCheckbox?.label
                    );

                    // Now disable the checkbox after calling updateAddOnData
                    updatedCoreControls[memberControlCheckboxIndex] = {
                      ...memberControlCheckbox,
                    };

                    modifiedInsuredMemberDetails =
                      modifiedInsuredMemberDetails?.map(
                        (insuredMember, index) => {
                          if (insuredMember.relation === member?.name) {
                            let matchingMemberControl =
                              addOnData?.addOnDetails?.[member?.name]?.find(
                                (item) => item.hasOwnProperty("memberCheckbox")
                              )?.memberCheckbox;

                            if (!matchingMemberControl) {
                              console.log(
                                `Skipping member ${member?.name} as memberCheckbox is false in city-level`
                              );
                              return modifiedInsuredMemberDetails;
                            }

                            const coverId = addOnIdControl?.value;
                            const coverName =
                              addOnCoverNameControl?.value || "";

                            let addOnSumInsured =
                              insuredMember?.sumInsured || 0;
                            let coverFound = false;

                            let memberAddOnDetails =
                              addOnData?.addOnDetails?.[member?.name];
                            memberAddOnDetails.forEach((detail) => {
                              if (detail?.addOnSumInsured) {
                                addOnSumInsured = detail.addOnSumInsured;
                              } else if (detail?.roomType) {
                                addOnSumInsured = detail.roomType;
                              }
                            });
                            if (!insuredMember.covers) {
                              insuredMember.covers = [];
                            }

                            insuredMember.covers.forEach((cover) => {
                              if (cover.coverId === coverId) {
                                cover.value = jsonParse(
                                  addOnSumInsured,
                                  "value"
                                );
                                coverFound = true;
                              }
                            });

                            if (!coverFound) {
                              insuredMember.covers.push({
                                coverId,
                                value: jsonParse(addOnSumInsured, "value"),
                                coverName,
                              });
                            }
                          }
                          return insuredMember;
                        }
                      );
                  }

                  if (memberRule?.disabled) {
                    addOnCoverControl.disabled = true;
                    memberControlCheckbox.disabled = true;
                  }
                }

                if (addOnSumInsuredControl) {
                  let value =
                    (Array.isArray(addOnSumInsuredControl?.options) &&
                    addOnSumInsuredControl.options.length > 0
                      ? addOnSumInsuredControl.options[0].value
                      : undefined) ??
                    modifiedInsuredMemberDetails?.find(
                      (m) => m?.relation === member?.name
                    )?.sumInsured;

                  updateAddOnData(
                    addOnSumInsuredControl?.name,
                    value,
                    member?.name
                  );
                } else if (RRTOControl) {
                  updateAddOnData(
                    RRTOControl?.name,
                    RRTOControl?.options[0]?.value,
                    member?.name
                  );
                }

                setTimeout(() => {
                  setFormJsonData((prevState) => {
                    const updatedState = {
                      ...prevState,
                      formSections: prevState?.formSections.map((section) => {
                        return {
                          ...section,
                          formControls: section.formControls.map((ctrl) => {
                            if (ctrl?.name === addOnControl?.name) {
                              return {
                                ...ctrl,
                                subControls: ctrl?.subControls?.map(
                                  (subCtrl) => {
                                    if (subCtrl?.name === "addOnCover") {
                                      return { ...addOnCoverControl };
                                    }
                                    if (subCtrl?.name === "addOnDetails") {
                                      return { ...addOnDetailsControl };
                                    }
                                    return subCtrl;
                                  }
                                ),
                              };
                            }
                            return ctrl;
                          }),
                        };
                      }),
                    };
                    return updatedState;
                  });

                  setDynamicFormData((prev) => {
                    const updated = _.cloneDeep(prev);
                    updated[addOnControl?.name] = {
                      ...addOnData,
                    };

                    return updated;
                  });

                  const currentState = modifiedInsuredMembersVar(); // get current global state (an object)

                  if (typeof currentState !== "function") {
                    const updatedState = { ...currentState }; // shallow copy

                    modifiedInsuredMemberDetails?.forEach((modifiedMember) => {
                      const { relation, covers = [] } = modifiedMember;

                      if (!relation) return;

                      // If there are already covers for this relation, merge them
                      const existingCovers = updatedState[relation] || [];

                      const mergedCovers = [...existingCovers];

                      if (Array.isArray(covers)) {
                        covers?.forEach((modifiedCover) => {
                          const index = mergedCovers.findIndex(
                            (cover) => cover.coverId === modifiedCover.coverId
                          );

                          if (index !== -1) {
                            // Update existing cover
                            mergedCovers[index] = {
                              ...mergedCovers[index],
                              ...modifiedCover,
                            };
                          } else {
                            // Add new cover
                            mergedCovers.push(modifiedCover);
                          }
                        });
                      }

                      updatedState[relation] = mergedCovers;
                    });

                    modifiedInsuredMembersVar(updatedState);
                  }
                }, 0);
              }
            });
          }
        }
      });

      const genderRule = validationRules?.find(
        (rule) => rule.type === "gender-level"
      );
      if (genderRule) {
        genderRuleValidation(genderRule, control);
      }

      const zoneRule = validationRules?.find(
        (rule) => rule.type === "zone-level-cover"
      );

      if (zoneRule) {
        zoneRuleCoverValidation(zoneRule, control);
      }

      const chronicCareRule = validationRules?.find(
        (rule) => rule.type === "mobileChronicCare"
      );

      if (chronicCareRule) {
        if (!addOnDetailsControl) return;

        addOnDetailsControl?.innerSubControls?.forEach((member) => {
          if (member.name === "demoType" || member.name === "doneButton")
            return;

          const matchingMember = _.cloneDeep(
            dynamicFormData?.insuredMemberDetails?.find(
              (insuredMember) => member?.name === insuredMember.relation
            )
          );
          if (!matchingMember) return;

          let updatedCoreControls = [...member.coreControls];

          const memberCheckboxIndex = updatedCoreControls.findIndex(
            (control) => control.name === "memberCheckbox"
          );
          const memberCheckbox = updatedCoreControls[memberCheckboxIndex];

          if (memberCheckbox) {
            memberCheckbox.disabled = true;
            const hasChronicDiseases = Object.keys(
              matchingMember?.chronicDiseases
            )?.length;
            if (hasChronicDiseases) {
              updateAddOnData(
                memberCheckbox?.name,
                true,
                matchingMember?.relation
              );
            }
          }

          const sumInsuredControl = member.coreControls.find(
            (control) => control.name === "addOnSumInsured"
          );

          // Update addOnData
          addOnData[addOnCoverControl?.name] = true;
          addOnCoverControl.disabled = true;

          // Update modifiedInsuredMemberDetails
          modifiedInsuredMemberDetails = modifiedInsuredMemberDetails.map(
            (insured) => {
              if (
                insured.relation === member.name &&
                typeof insured?.chronicDiseases == "object" &&
                Object.keys(insured.chronicDiseases)?.length
              ) {
                const coverId = addOnIdControl?.value;
                const coverName = addOnCoverNameControl?.value || "";
                const coverValue = sumInsuredControl?.options?.[0]?.value ?? 0;

                const newCover = {
                  coverId,
                  value: coverValue,
                  coverName,
                };

                const existing = insured.covers || [];
                const index = existing.findIndex((c) => c.coverId === coverId);

                if (index !== -1) {
                  existing[index] = { ...existing[index], ...newCover };
                } else {
                  existing.push(newCover);
                }

                return { ...insured, covers: existing };
              }
              return insured;
            }
          );
        });

        setTimeout(() => {
          setFormJsonData((prevState) => {
            const updatedState = {
              ...prevState,
              formSections: prevState?.formSections.map((section) => ({
                ...section,
                formControls: section.formControls.map((ctrl) => {
                  if (ctrl.name === addOnControl.name) {
                    return {
                      ...ctrl,
                      subControls: ctrl.subControls.map((subCtrl) => {
                        if (subCtrl.name === "addOnCover") {
                          return { ...addOnCoverControl };
                        }
                        if (subCtrl.name === "addOnDetails") {
                          return { ...addOnDetailsControl };
                        }
                        return subCtrl;
                      }),
                    };
                  }
                  return ctrl;
                }),
              })),
            };
            return updatedState;
          });

          setDynamicFormData((prev) => {
            const updated = _.cloneDeep(prev);
            updated[addOnControl?.name] = {
              ...addOnData,
            };
            return updated;
          });

          const currentState = modifiedInsuredMembersVar();

          if (typeof currentState !== "function") {
            const updatedState = { ...currentState };

            modifiedInsuredMemberDetails?.forEach((modifiedMember) => {
              const { relation, covers = [] } = modifiedMember;
              if (!relation) return;

              const existing = updatedState[relation] || [];
              const merged = [...existing];

              if (Array.isArray(covers)) {
                covers.forEach((cover) => {
                  const index = merged.findIndex(
                    (c) => c.coverId === cover.coverId
                  );
                  if (index !== -1) {
                    merged[index] = { ...merged[index], ...cover };
                  } else {
                    merged.push(cover);
                  }
                });
              }

              updatedState[relation] = merged;
            });

            modifiedInsuredMembersVar(updatedState);
          }
        }, 0);
      }

      const selfCheckRule = validationRules?.find(
        (rule) => rule.type === "self-check"
      );
      if (selfCheckRule) {
        // proposerCheckValidation(selfCheckRule, control);
        const isSelfPresent = dynamicFormData?.insuredMemberDetails?.some(
          (member) => member?.relation === "Self"
        );

        const applicableRule =
          isSelfPresent == true
            ? selfCheckRule?.rules?.ifSelfPresent
            : selfCheckRule?.rules?.ifSelfNotPresent;

        if (!addOnDetailsControl) return;

        addOnDetailsControl?.innerSubControls?.map((member, index, arr) => {
          if (member.name === "demoType" || member.name === "doneButton") {
            return member;
          }

          const matchingMember = _.cloneDeep(
            dynamicFormData?.insuredMemberDetails?.find(
              (insuredMember) => member?.name === insuredMember.relation
            )
          );

          // Clone coreControls first
          let updatedCoreControls = [...member.coreControls];

          const memberControlCheckboxIndex = updatedCoreControls.findIndex(
            (control) => control.name === "memberCheckbox"
          );

          const addOnSumInsuredControlIndex = updatedCoreControls.findIndex(
            (control) =>
              control.name === "addOnSumInsured" || control.name === "roomType"
          );

          const memberControlCheckbox =
            updatedCoreControls[memberControlCheckboxIndex];
          const addOnSumInsuredControl =
            updatedCoreControls[addOnSumInsuredControlIndex];

          if (memberControlCheckbox) {
            updateAddOnData(
              memberControlCheckbox?.name,
              applicableRule?.allMembersSelected,
              member?.name
            );

            if (member?.name == "Self") {
              if (applicableRule?.selfDisabled)
                memberControlCheckbox.disabled = true;
              else memberControlCheckbox.disabled = false;
            } else {
              if (applicableRule?.otherDisabled)
                memberControlCheckbox.disabled = true;
              else memberControlCheckbox.disabled = false;
            }
          }

          if (addOnSumInsuredControl && applicableRule.allMembersSelected) {
            // Update modifiedInsuredMemberDetails
            modifiedInsuredMemberDetails = modifiedInsuredMemberDetails.map(
              (insured) => {
                if (insured?.relation === member?.name) {
                  const coverId = addOnIdControl?.value;
                  const coverName = addOnCoverNameControl?.value || "";
                  const coverValue =
                    addOnSumInsuredControl?.options?.[0]?.value ?? 0;

                  const newCover = {
                    coverId,
                    value: coverValue,
                    coverName,
                  };

                  const existingCovers = Array.isArray(insured?.covers)
                    ? [...insured.covers]
                    : [];
                  const existingIndex = existingCovers.findIndex(
                    (c) => c.coverId === coverId
                  );

                  if (existingIndex !== -1) {
                    existingCovers[existingIndex] = {
                      ...existingCovers[existingIndex],
                      ...newCover,
                    };
                  } else {
                    existingCovers.push(newCover);
                  }

                  return {
                    ...insured,
                    covers: existingCovers,
                  };
                }

                return insured;
              }
            );
          }

          // Update addOnData (assumes addOnCoverControl?.name is valid)
          addOnData[addOnCoverControl?.name] =
            applicableRule?.allMembersSelected;
          if (applicableRule.selfDisabled) {
            addOnCoverControl.disabled = true;
          } else {
            addOnCoverControl.disabled = false;
          }

          setTimeout(() => {
            setFormJsonData((prevState) => {
              const updatedState = {
                ...prevState,
                formSections: prevState?.formSections.map((section) => ({
                  ...section,
                  formControls: section.formControls.map((ctrl) => {
                    if (ctrl.name === addOnControl.name) {
                      return {
                        ...ctrl,
                        subControls: ctrl.subControls.map((subCtrl) => {
                          if (subCtrl.name === "addOnCover") {
                            return { ...addOnCoverControl };
                          }
                          if (subCtrl.name === "addOnDetails") {
                            return { ...addOnDetailsControl };
                          }
                          return subCtrl;
                        }),
                      };
                    }
                    return ctrl;
                  }),
                })),
              };
              return updatedState;
            });

            setDynamicFormData((prev) => {
              const updated = _.cloneDeep(prev);
              updated[addOnControl?.name] = {
                ...addOnData,
              };
              return updated;
            });

            const currentState = modifiedInsuredMembersVar();

            if (typeof currentState !== "function") {
              const updatedState = { ...currentState };

              modifiedInsuredMemberDetails?.forEach((modifiedMember) => {
                const { relation, covers = [] } = modifiedMember;
                if (!relation) return;

                const existing = updatedState[relation] || [];
                const merged = [...existing];

                if (Array.isArray(covers)) {
                  covers.forEach((cover) => {
                    const index = merged.findIndex(
                      (c) => c.coverId === cover.coverId
                    );
                    if (index !== -1) {
                      merged[index] = { ...merged[index], ...cover };
                    } else {
                      merged.push(cover);
                    }
                  });
                }

                updatedState[relation] = merged;
              });

              modifiedInsuredMembersVar(updatedState);
            }
          }, 0);
        });
      }
    }
    // const totalPremiumControl = _.cloneDeep(
    //   formJsonData?.formSections
    //     ?.flatMap((formSection) =>
    //       formSection.formControls?.find(
    //         (control) => control.name === "totalPremium"
    //       )
    //     )
    //     .find(Boolean)
    // );
    // setTimeout(() => {
    //   setPremiumAmount([totalPremiumControl]);
    // }, 100);
  };

  global.modifyCoversOfAS = (coverName, checked) => {
    if (dynamicFormData.productVariant == "Active Secure") {
      if (checked) {
        if (coverName == "cancerSecure") {
          setFormJsonData((prevState) => {
            return {
              ...prevState,
              formSections: prevState.formSections.map((section) => {
                if (section.sectionTitle === "Cancer Secure") {
                  return {
                    ...section,
                    formControls: section.formControls.map((control) => {
                      if (control.name == "csSecondOpinion") {
                        return {
                          ...control,
                          visible: true,
                        };
                      }
                      return control;
                    }),
                  };
                }
                return section;
              }),
            };
          });
        } else if (coverName == "criticalIllness") {
          setFormJsonData((prevState) => {
            return {
              ...prevState,
              formSections: prevState.formSections.map((section) => {
                if (section.sectionTitle === "Critical Illness") {
                  return {
                    ...section,
                    formControls: section.formControls.map((control) => {
                      if (control.name == "ciSecondOpinion") {
                        return {
                          ...control,
                          visible: true,
                        };
                      }
                      return control;
                    }),
                  };
                }
                return section;
              }),
            };
          });
        } else if (coverName == "accident" || coverName == "accidentPlus") {
          setTimeout(() => {
            setFormJsonData((prevState) => {
              return {
                ...prevState,
                formSections: prevState.formSections.map((section) => {
                  return {
                    ...section,
                    formControls: section.formControls.map((control) => {
                      if (
                        coverName === "accident" &&
                        control.name === "accidentPlus"
                      ) {
                        return {
                          ...control,
                          visible: false,
                        };
                      }
                      if (
                        coverName == "accidentPlus" &&
                        control.name == "accident"
                      ) {
                        return {
                          ...control,
                          visible: false,
                        };
                      }
                      if (
                        [
                          "accidentPatienthospitalization",
                          "temporaryTotalDisablementBenefit",
                          "brokenBonesBenefit",
                          "burnBenefit",
                          "adventureSports",
                          "medicalExpenses",
                          "emergencyAssistance",
                          "emiProtect",
                          "loanProtect",
                          "comaBenefits",
                        ].includes(control.name)
                      ) {
                        if (control.methodName) {
                          global.resolveMethod(
                            control.methodName,
                            control,
                            coverName
                          );
                        }
                        return {
                          ...control,
                          visible: true,
                        };
                      }
                      return control;
                    }),
                  };
                }),
              };
            });
          }, 0);
        }
      } else {
        formJsonData?.formSections?.forEach((section) => {
          if (section?.sectionTitle === "Personal Accident") {
            section?.formControls?.forEach((control) => {
              if (
                ((control?.name != "accident" ||
                  control?.name != "accidentPlus") &&
                  coverName == "accident") ||
                coverName == "accidentPlus"
              ) {
                updateAddCovers(
                  control?.name,
                  "addOnCover",
                  false,
                  null,
                  control?.subControls
                );
              }
            });
          } else if (section?.sectionTitle === "Cancer Secure") {
            section?.formControls?.forEach((control) => {
              if (
                control?.name != "cancerSecure" &&
                coverName == "cancerSecure"
              ) {
                updateAddCovers(
                  control?.name,
                  "addOnCover",
                  false,
                  null,
                  control?.subControls
                );
              }
            });
          } else if (
            section?.sectionTitle === "Critical Illness" &&
            coverName == "criticalIllness"
          ) {
            section?.formControls?.forEach((control) => {
              if (control?.name != "criticalIllness") {
                updateAddCovers(
                  control?.name,
                  "addOnCover",
                  false,
                  null,
                  control?.subControls
                );
              }
            });
          }
        });

        if (coverName == "cancerSecure") {
          setFormJsonData((prevState) => {
            return {
              ...prevState,
              formSections: prevState.formSections.map((section) => {
                if (section.sectionTitle === "Cancer Secure") {
                  return {
                    ...section,
                    formControls: section.formControls.map((control) => {
                      if (control.name == "csSecondOpinion") {
                        return {
                          ...control,
                          visible: false,
                        };
                      }
                      return control;
                    }),
                  };
                }
                return section;
              }),
            };
          });
        } else if (coverName == "criticalIllness") {
          setFormJsonData((prevState) => {
            return {
              ...prevState,
              formSections: prevState.formSections.map((section) => {
                if (section.sectionTitle === "Critical Illness") {
                  return {
                    ...section,
                    formControls: section.formControls.map((control) => {
                      if (control.name == "ciSecondOpinion") {
                        return {
                          ...control,
                          visible: false,
                        };
                      }
                      return control;
                    }),
                  };
                }
                return section;
              }),
            };
          });
        } else if (coverName == "accident" || coverName == "accidentPlus") {
          // console.log(dynamicFormData, "dynamicFormData");
          setFormJsonData((prevState) => {
            return {
              ...prevState,
              formSections: prevState.formSections.map((section) => {
                return {
                  ...section,
                  formControls: section.formControls.map((control) => {
                    if (
                      coverName === "accident" &&
                      control.name === "accidentPlus"
                    ) {
                      return {
                        ...control,
                        visible: true,
                      };
                    }
                    if (
                      coverName == "accidentPlus" &&
                      control.name == "accident"
                    ) {
                      return {
                        ...control,
                        visible: true,
                      };
                    }
                    if (
                      [
                        "accidentPatienthospitalization",
                        "temporaryTotalDisablementBenefit",
                        "brokenBonesBenefit",
                        "burnBenefit",
                        "adventureSports",
                        "medicalExpenses",
                        "emergencyAssistance",
                        "emiProtect",
                        "loanProtect",
                        "comaBenefits",
                      ].includes(control.name)
                    ) {
                      // if (control.methodName) {
                      //   global.resolveMethod(control.methodName, control, parentControl);
                      // }
                      return {
                        ...control,
                        visible: false,
                      };
                    }
                    return control;
                  }),
                };
              }),
            };
          });
        }
      }
    }
  };

  const validateNonQuestionnaireFormData = (
    dynamicFormData,
    formControls,
    subControl = null
  ) => {
    const errors = {};
    let addOnDetailsData = dynamicFormData?.addOnDetails || {};
    const addOnDetailsControl =
      subControl === null
        ? formControls.find((control) => control.name === "addOnDetails")
        : subControl;

    if (
      !addOnDetailsControl ||
      !Array.isArray(addOnDetailsControl.innerSubControls)
    ) {
      return errors;
    }

    addOnDetailsControl.innerSubControls.forEach((memberControl) => {
      const memberName = memberControl.name;
      const memberData = addOnDetailsData?.[memberName];

      // Skip if not an array or if no coreControls (likely button like "doneButton")
      if (
        !Array.isArray(memberData) ||
        !Array.isArray(memberControl.coreControls)
      )
        return;

      // Find memberCheckbox value from data
      const checkboxObj = memberData.find((obj) =>
        obj.hasOwnProperty("memberCheckbox")
      );
      const isChecked = checkboxObj?.memberCheckbox === true;

      if (!isChecked) return;

      memberControl.coreControls.forEach((control, index) => {
        const controlName = control.name;
        const controlVisible =
          control.visibleLabel || control.type === "select"; // * had to write control.type as visibleLabel is false or not available in some cases of health boosters
        const valueObj = memberData[index] || {};
        const value = valueObj[controlName];

        if (
          controlVisible &&
          controlName !== "memberCheckbox" &&
          (value === "" || value === null || value === undefined) &&
          control?.type == "select"
        ) {
          if (!errors[memberName]) errors[memberName] = {};
          errors[memberName][controlName] = "This field is a required field.";
        }
      });
    });

    setErrors(errors);
    return errors;
  };

  useEffect(() => {}, []);

  global.getPremiumAmount = () => {
    setDynamicFormData((prevData) => {
      const updatedData = { ...prevData };

      if (!updatedData.insuredMemberDetails) return updatedData;

      updatedData.insuredMemberDetails = updatedData?.insuredMemberDetails?.map(
        (member) => {
          const relationKey = member.relation;
          if (covers[relationKey]) {
            return {
              ...member,
              covers: covers[relationKey] || [],
              chronicDiseases:
                updatedData?.hasOwnProperty("isChronicCare") &&
                updatedData?.isChronicCare == "Y" &&
                chronicDiseases[relationKey] != ""
                  ? chronicDiseases[relationKey]
                  : member.chronicDiseases,
              isChronic: chronicDiseases[relationKey] ? "YES" : "NO",
            };
          }

          return member;
        }
      );

      return updatedData;
    });

    const totalPremiumControl = _.cloneDeep(
      formJsonData?.formSections
        ?.flatMap((formSection) =>
          formSection.formControls?.find(
            (control) => control.name === "totalPremium"
          )
        )
        .find(Boolean)
    );

    setOverlayLoading(true);
    setPremiumLoading(true);
    console.log("member in getPremiumAmount4--->");

    setTimeout(() => global.setPremiumAmount([totalPremiumControl]), 1000);
    if (scrollViewRef) {
      scrollViewRef?.current?.scrollTo({ y: 0, animated: true });
    }
    global.changeControlVisibility("next", true);
    global.changeControlVisibility("recalculate", false);
  };

  global.changeControlDisability = (controlName, disable) => {
    setFormJsonData((prevState) => {
      return {
        ...prevState,
        formSections: prevState.formSections.map((section) => {
          return {
            ...section,
            formControls: section.formControls.map((control) => {
              if (control.name === controlName) {
                return {
                  ...control,
                  disabled: disable,
                };
              }
              return control;
            }),
          };
        }),
      };
    });
  };

  global.changeControlVisibility = (controlName, visibility) => {
    setFormJsonData((prevState) => {
      return {
        ...prevState,
        formSections: prevState.formSections.map((section) => {
          return {
            ...section,
            formControls: section.formControls.map((control) => {
              if (control.name === controlName) {
                return {
                  ...control,
                  visible: visibility,
                };
              }
              return control;
            }),
          };
        }),
      };
    });
  };

  global.setPremiumAmount = async (props) => {
    console.log(props, "props in setPremiumAmount");
    const thisCallToken = Symbol("premiumCall");
    latestPremiumCallToken.current = thisCallToken;
    // console.log(props, "props in setPremiumAmount");

    const QuoteNumber = [];
    const tenureAmount = [];
    const discountList = [];
    const taxList = [];
    const basePremiumList = [];
    const discountPercentageList = [];
    const data = await updateQuoteData();
    // data = { ...data, sumInsured: data?.insuredMemberDetails?.[0]?.sumInsured };
    // console.log(data, "data in setPremiumAmount");
    const bodyData = {
      agentCode: AgentCodeState(),
      productId: productId,
      quoteData: JSON.stringify(data),
    };
    try {
      setPremiumLoading(true);
      // setOverlayLoading(true);
      changeControlDisability("next", true);
      console.log(data, productId, "we are in setPremiumAmount");

      const response = await fetchWithEncryption(
        apisUrls.GET_QUOTE_FOR_SINGLE_PRODUCT,
        {
          method: "POST",
          body: JSON.stringify(bodyData),
        }
      );

      const res = response?.data;
      console.log(res, "<<<-----res in getQuoteForSingleProduct api!");

      for (let i = 1; i <= 3; i++) {
        const premiumKey = `tenure${i}Premium`;
        const discountKey = `t${i}DiscountAmount`;
        const Quote = `tenure${i}QuoteNumber`;
        const basePremiumKey = `t${i}BasePremium`;
        const taxKey = `t${i}TaxAmount`;
        const discountPercentageKey = `t${i}DiscountPercentage`;

        QuoteNumber.push(res[Quote]);

        tenureAmount[i - 1] = res[premiumKey]
          ? Math.round(parseFloat(res[premiumKey]))
          : 0;
        discountList[i - 1] = res[discountKey]
          ? parseFloat(res[discountKey])
          : 0;
        taxList[i - 1] = res[taxKey] ? parseFloat(res[taxKey]) : 0;
        basePremiumList[i - 1] = res[basePremiumKey]
          ? parseFloat(res[basePremiumKey])
          : 0;
        discountPercentageList[i - 1] = res[discountPercentageKey]
          ? parseFloat(res[discountPercentageKey])
          : 0;
      }

      if (dynamicFormData?.productName === "Arogya Sanjeevani") {
        // Only check 0th location
        disableNext = tenureAmount[0] === 0;
      } else if (dynamicFormData?.productName?.includes("Activ Care")) {
        // Skip checking the 2nd index (index 1 in array)
        disableNext = tenureAmount[0] === 0 || tenureAmount[1] === 0;
        // console.log(tenureAmount, disableNext);
      } else {
        disableNext = tenureAmount.some((amount) => amount === 0);
      }

      if (dynamicFormData?.productType != "AS") {
        // disableFormControl(form, disableNext == true ? true : false);
      } else if (dynamicFormData.productType == "AS") {
        // console.log(disableNext);

        // formJsonData.formSections.forEach((section) => {
        //   if (section.sectionTitle.includes("Total Premium")) {
        //     // this.collapsedSections[section.sectionTitle] = disableNext == true ? true : false;
        //     section.visible = disableNext == true ? false : true;
        //   }
        // });
        setFormJsonData((prevState) => ({
          ...prevState,
          formSections: prevState.formSections.map((section) => {
            if (section.sectionTitle.includes("Total Premium")) {
              return {
                ...section,
                visible: disableNext == true ? false : true,
              };
            }
            return section;
          }),
        }));
      }

      if (latestPremiumCallToken.current === thisCallToken) {
        setPremiumLoading(false);
        // setOverlayLoading(false);

        setQuoteNumbers(QuoteNumber);
        setTenureAmount(tenureAmount);
        setDiscountList(discountList);
        setTaxList(taxList);
        setBasePremiumList(basePremiumList);
        global.changeControlVisibility("next", true);
        global.changeControlVisibility("recalculate", false);
      }
    } catch (error) {
      if (latestPremiumCallToken.current === thisCallToken) {
        setPremiumLoading(false);
        // setOverlayLoading(false);
        console.log(error, "Error in getQuoteForSingleProduct api!");
      }
    } finally {
      if (latestPremiumCallToken.current === thisCallToken) {
        setPremiumLoading(false);
        setOverlayLoading(false);
        changeControlDisability("next", false);
      }
    }
    if (latestPremiumCallToken.current === thisCallToken) {
      let formControl = props[0];
      let totalItems = 1;
      if (formControl?.name == "totalPremium") {
        console.log(
          "formControl in setPremiumAmount00------>>",
          formControl,
          "tenureAmount",
          tenureAmount
        );
        if (formControl.radioOptions) {
          setTimeout(() => {
            const updatedRadioOptions = formControl.radioOptions.map(
              (options, index) => {
                if (index === 0) {
                  options.label = `₹ ${tenureAmount[index]}`;
                  options.year = "1 year";
                  options.value = tenureAmount[index] || 0;
                } else if (index === 1) {
                  totalItems = 2;
                  options.label = `₹ ${tenureAmount[index]}`;
                  options.value = tenureAmount[index] || 0;
                  options.year = "2 years";
                  options.discount = `${
                    discountPercentageList[index] || 7.5
                  }% off`;
                } else if (index === 2) {
                  totalItems = 3;
                  options.label = `₹ ${tenureAmount[index]}`;
                  options.value = tenureAmount[index] || 0;
                  options.year = "3 years";
                  options.discount = `${
                    discountPercentageList[index] || 10
                  }% off`;
                }
                return options;
              }
            );

            setFormJsonData((prevState) => {
              return {
                ...prevState,
                formSections: prevState?.formSections?.map((section) => {
                  return {
                    ...section,
                    formControls: section?.formControls?.map((control) => {
                      if (control.name === "totalPremium") {
                        if (dynamicFormData?.tenure?.length == 0) {
                          if (
                            selectedPremiumAmount &&
                            tenureAmount?.includes(selectedPremiumAmount)
                          ) {
                            const index = tenureAmount.indexOf(
                              selectedPremiumAmount
                            );

                            setDynamicFormData((prev) => ({
                              ...prev,
                              tenure: index + 1,
                            }));
                          } else {
                            setDynamicFormData((prev) => ({
                              ...prev,
                              tenure:
                                prev?.tenure?.length > 0
                                  ? prev?.tenure
                                  : totalItems,
                            }));
                          }
                        }
                        return {
                          ...control,
                          value:
                            dynamicFormData?.totalPremium?.length > 0
                              ? dynamicFormData?.totalPremium
                              : selectedPremiumAmount &&
                                tenureAmount?.includes(selectedPremiumAmount)
                              ? selectedPremiumAmount
                              : tenureAmount[tenureAmount?.length - 1],
                          radioOptions: updatedRadioOptions,
                        };
                      }
                      return control;
                    }),
                  };
                }),
              };
            });
          }, 0);
        }
      }
    }
  };

  useEffect(() => {
    if (dynamicFormData?.insuredMemberDetails?.length > 0) {
      dynamicFormData?.insuredMemberDetails?.map((member, index) => {
        const relation = member?.relation;
        if (member?.covers?.length > 0) {
          // console.log(member.covers, " - ", relation, " - - ", covers);
          setCovers((prevCovers) => ({
            ...prevCovers,
            [relation]: member?.covers,
          }));
        }
      });
    }
  }, [dynamicFormData?.insuredMemberDetails]);

  global.appendInsuredMember = (updatedInsuredMembers) => {
    setFormJsonData((prevState) => {
      const updatedFormSections = prevState.formSections.map((section) => ({
        ...section,
        formControls: section.formControls.map((control) =>
          control.name === "insuredMembers"
            ? { ...control, selectCheckboxOptions: updatedInsuredMembers }
            : control
        ),
      }));

      return { ...prevState, formSections: updatedFormSections };
    });
  };

  function updateAddCovers(
    coverName,
    keyToUpdate,
    newValue,
    member = null,
    cover,
    parentKey
  ) {
    // console.log(
    //   "Cover details in updateAddCovers: ",
    //   coverName,
    //   keyToUpdate,
    //   newValue,
    //   member,
    //   cover,
    //   parentKey
    // );

    if (keyToUpdate === "memberCheckbox" && newValue == false && member) {
      setErrors((prev) => ({
        ...prev,
        [member]: {},
      }));
    } else if (member) {
      setErrors((prev) => ({
        ...prev,
        [member]: {
          ...prev?.[member],
          [keyToUpdate]: null,
        },
      }));
    }

    let matchedCover = null;
    if (cover) {
      matchedCover = cover?.find((item) => item.name === "addOnId");
    }
    if (matchedCover) {
      // Remove the object from covers where coverId === matchedCover.value
      setCovers((prevCovers) => {
        if (!prevCovers || typeof prevCovers !== "object") {
          console.error("prevCovers is not an object", prevCovers);
          return {}; // Ensure we return a valid object
        }

        const updatedCovers = Object.keys(prevCovers).reduce((acc, member) => {
          const filteredCovers = Array.isArray(prevCovers[member])
            ? prevCovers[member].filter((c) => c.coverId !== matchedCover.value)
            : [];

          acc[member] = filteredCovers;
          return acc;
        }, {});

        return updatedCovers;
      });
    }
    setDynamicFormData((prev) => {
      let cover = { ...prev[coverName] };

      if (!cover) {
        console.error(`Cover "${coverName}" not found.`);
        return prev;
      }

      // If no specific member & disabling addOnCover, reset all members' details
      if (!member && keyToUpdate === "addOnCover" && newValue === false) {
        let resetAddOnDetails = {};

        Object.keys(cover.addOnDetails || {}).forEach((memberKey) => {
          resetAddOnDetails[memberKey] = cover.addOnDetails[memberKey].map(
            (item) => {
              return item.hasOwnProperty("memberCheckbox")
                ? { ...item, memberCheckbox: false }
                : Object.keys(item).reduce((acc, key) => {
                    const value = item[key];
                    acc[key] =
                      typeof value === "boolean"
                        ? false
                        : typeof value === "object" && value !== null
                        ? {}
                        : "";
                    return acc;
                  }, {});
            }
          );
        });

        return {
          ...prev,
          [coverName]: {
            ...cover,
            addOnCover: false,
            addOnDetails: resetAddOnDetails, // Reset member details with type preservation
          },
        };
      }

      if (!member) {
        return {
          ...prev,
          [coverName]: {
            ...cover,
            [keyToUpdate]: newValue, // Ensure direct update
          },
        };
      }

      if (!cover.addOnDetails?.[member]) {
        console.error(`Member "${member}" not found in cover "${coverName}".`);
        return prev;
      }

      let updatedMemberData = cover.addOnDetails[member].map((item) => {
        if (item.hasOwnProperty(keyToUpdate)) {
          return { ...item, [keyToUpdate]: newValue };
        }

        if (item[parentKey] && typeof item[parentKey] === "object") {
          return {
            ...item,
            [parentKey]: { ...item[parentKey], [keyToUpdate]: newValue },
          };
        }
        return item;
      });

      let isMemberUnchecked = updatedMemberData.some(
        (item) => item.memberCheckbox === false
      );

      // If unchecked, reset all values except memberCheckbox

      // ! Commented below code to keep the existing values as it is when member is unchecked
      // ! Uncomment if you want to reset all values when member is unchecked
      // ! But it will cause the overlapping issues in the dropdown fields in add ons
      // if (isMemberUnchecked) {
      //   updatedMemberData = updatedMemberData.map((item) =>
      //     item.hasOwnProperty("memberCheckbox")
      //       ? item
      //       : Object.keys(item).reduce((acc, key) => {
      //           const value = item[key];
      //           acc[key] =
      //             typeof value === "boolean"
      //               ? false
      //               : typeof value === "object" && value !== null
      //               ? {}
      //               : "";
      //           return acc;
      //         }, {})
      //   );
      // }
      if (isMemberUnchecked) {
        Toast.show({
          type: "error",
          position: "bottom",
          text1: `Please select ${member} to save the details`,
          visibilityTime: 2000,
          bottomOffset: 100,
          swipeable: false,
        });
      }

      let occupationCode = "";
      let natureOfDutyCode = "";

      const occupationObject = updatedMemberData.find((item) =>
        item.hasOwnProperty("occupation")
      );

      const natureOfDutyObject = updatedMemberData.find((item) =>
        item.hasOwnProperty("occupationRisk")
      );

      if (
        occupationObject &&
        coverName?.toLowerCase().includes("accident") &&
        !isMemberUnchecked
      ) {
        try {
          const parsedOccupation = JSON.parse(occupationObject.occupation);
          if (parsedOccupation && parsedOccupation.value) {
            occupationCode = parsedOccupation.value;
          }
        } catch (error) {
          console.log(
            "Invalid JSON in occupation:",
            occupationObject.occupation
          );
        }
      }

      if (
        natureOfDutyObject &&
        coverName?.toLowerCase().includes("accident") &&
        !isMemberUnchecked
      ) {
        try {
          const parsedNatureOfDuty = JSON.parse(
            natureOfDutyObject.occupationRisk
          );
          if (parsedNatureOfDuty && parsedNatureOfDuty.value) {
            natureOfDutyCode = parsedNatureOfDuty.value;
          }
        } catch (error) {
          console.log(
            "Invalid JSON in natureOfDuty:",
            natureOfDutyObject.occupationRisk
          );
        }
      }

      // **Updating insuredMemberDetails with occupationCode & natureOfDutyCode**
      const updatedInsuredMembers = prev.insuredMemberDetails?.map(
        (insured) => {
          if (insured.relation === member) {
            let updatedMember = { ...insured };

            if (occupationCode) {
              updatedMember.occupationCode = occupationCode;
            }

            if (natureOfDutyCode) {
              updatedMember.natureOfDutyCode = natureOfDutyCode;
            }

            return updatedMember;
          }
          return insured;
        }
      );

      return {
        ...prev,
        [coverName]: {
          ...cover,
          addOnDetails: {
            ...cover.addOnDetails,
            [member]: updatedMemberData, // Update member details properly
          },
        },
        insuredMemberDetails:
          updatedInsuredMembers || prev.insuredMemberDetails, // Keep existing if undefined
      };
    });
  }

  global.logSelection = (
    name,
    controls,
    checked,
    relationshipType,
    isQuote = false
  ) => {
    console.log("logselection call ho raha h kya?");

    setFormJsonData((prevState) => {
      const updatedFormSections = prevState.formSections.map((section) => {
        const updatedControls = section.formControls.map((control) => {
          if (control.name == controls.idProperty)
            console.log("control.visible", control?.visible);
          if (
            control.name == controls.idProperty &&
            control.dynamicControls &&
            control.visible == true
          ) {
            console.log("inside the if condition");
            if (checked) {
              console.log("checked ho gya h kya?", name);
              if (
                relationshipType.value.includes("Son") ||
                relationshipType.value.includes("Daughter")
              ) {
                setKidCount((prevCount) => prevCount + 1);
              }
              section.visible = true;
              let tempControl = control.dynamicControls[0].map((element) => ({
                ...element,
              }));
              tempControl[1].value = name;

              const genderIndex = tempControl?.findIndex(
                (item) => item?.name === "memberGender"
              );

              if (genderIndex !== -1) {
                if (name === "Spouse" || name === "Live-In-Partner") {
                  const selfGender = dynamicFormData?.proposerGender;
                  tempControl[genderIndex].value =
                    selfGender == "M" ? "F" : "M";
                  tempControl[genderIndex].disabled = true;
                } else {
                  tempControl[genderIndex].value = relationshipType?.gender;
                  tempControl[genderIndex].disabled = true;
                }
              }

              // console.log(tempControl[1].value, "HELLO VALUE");
              // tempControl[0].value = JSON.stringify(option);
              if (relationshipType?.validationRule) {
                try {
                  const validationRule = JSON.parse(
                    relationshipType.validationRule
                  );
                  if (!validationRule || typeof validationRule !== "object")
                    return;

                  if (!Array.isArray(tempControl)) return;

                  const foundObject = tempControl.find(
                    (item) => item && item.name === "memberAge"
                  );
                  if (!foundObject || !Array.isArray(foundObject.validators))
                    return;

                  // Replace matching validator based on validatorName
                  foundObject.validators = foundObject.validators.map(
                    (validator) =>
                      validator?.validatorName === validationRule.validatorName
                        ? validationRule
                        : validator
                  );
                } catch (error) {
                  return;
                }
              }
              control.dynamicControls?.push(tempControl);
              control.dynamicControls = control.dynamicControls?.filter(
                (subArray, index) =>
                  !(
                    index !== 0 &&
                    subArray?.some(
                      (item) => item?.name === "relation" && item?.value === ""
                    )
                  )
              );

              const result = {};
              tempControl.forEach((item) => {
                if (item.name && item.hasOwnProperty("value")) {
                  result[item.name] = item.value;
                }
              });

              if (relationshipType) {
                if (relationshipType?.relationCode) {
                  result["memberRelationCode"] = Number(
                    relationshipType?.relationCode
                  );
                }
                if (relationshipType?.gender) {
                  result["memberGender"] = relationshipType.gender;
                  result["preFix"] =
                    relationshipType.gender == "M" ? "Mr" : "Mrs";
                } else if (
                  relationshipType?.name === "Spouse" ||
                  relationshipType?.name === "Live-In-Partner"
                ) {
                  result["memberGender"] =
                    dynamicFormData?.proposerGender === "M" ? "F" : "M";
                  result["preFix"] =
                    dynamicFormData?.proposerGender === "M" ? "Mrs" : "Mr";
                }
                if (typeof relationshipType === "object") {
                  result["relationshipType"] = JSON.stringify(relationshipType);
                } else {
                  result["relationshipType"] = relationshipType;
                  const memberRelationCode =
                    JSON.parse(relationshipType)?.relationCode;
                  result["memberRelationCode"] = memberRelationCode;
                }
              }

              if (
                result &&
                dynamicFormData?.memberPolicyType === "Family Floater" &&
                dynamicFormData
              ) {
                Object.keys(dynamicFormData).forEach((key) => {
                  if (key === "proposerPincode") {
                    result["pincode"] = dynamicFormData[key] ?? result[key];
                  } else if (key === "zone") {
                    result[key] = dynamicFormData[key] ?? result[key];
                  } else if (key === "zoneValue") {
                    result[key] = dynamicFormData[key] ?? result[key];
                  } else if (key === "sumInsured") {
                    result[key] = dynamicFormData[key] ?? result[key];
                  } else if (
                    key === "deductibleAmount" &&
                    dynamicFormData[key] != ""
                  ) {
                    result[key] = dynamicFormData[key];
                  }
                });
              }

              setDynamicFormData((prev) => {
                const insuredMemberDetails = [
                  ...(prev?.insuredMemberDetails ?? []),
                ];

                const existingIndex = insuredMemberDetails.findIndex(
                  (member) => member?.relation === name
                );

                if (existingIndex !== -1) {
                  Object.keys(result).forEach((key) => {
                    const existingValue =
                      insuredMemberDetails[existingIndex][key];
                    const newValue = result[key];

                    if (existingValue === undefined || existingValue === null) {
                      insuredMemberDetails[existingIndex][key] = newValue;
                    } else if (newValue !== "" && existingValue !== newValue) {
                      insuredMemberDetails[existingIndex][key] = newValue;
                    } else {
                      insuredMemberDetails[existingIndex][key] = result[key];
                    }
                  });
                } else {
                  const newMember = { ...result };

                  insuredMemberDetails.push(newMember);
                }

                // If "Self" is selected, update its data
                if (name === "Self" && isQuote) {
                  insuredMemberDetails.forEach((member, index) => {
                    if (member.relation === "Self") {
                      Object.keys(result).forEach((key) => {
                        if (key in prev) {
                          const existingValue =
                            insuredMemberDetails[index][key];
                          const newValue = prev[key];

                          if (
                            (existingValue === undefined ||
                              existingValue === null ||
                              existingValue === "") &&
                            newValue !== ""
                          ) {
                            insuredMemberDetails[index][key] = newValue;
                          } else if (
                            existingValue !== newValue &&
                            newValue !== ""
                          ) {
                            insuredMemberDetails[index][key] = newValue;
                          }

                          // Handle specific key renaming while updating
                          if (key === "memberDobProposer") {
                            insuredMemberDetails[index]["memberdob"] =
                              prev[key];
                          } else if (key === "memberAgeProposer") {
                            insuredMemberDetails[index]["memberAge"] =
                              prev[key];
                          } else if (key === "proposerGender") {
                            insuredMemberDetails[index]["memberGender"] =
                              prev[key];
                          } else if (
                            key === "proposerPincode" &&
                            prev[key] &&
                            prev[key]?.length == 6
                          ) {
                            updateZoneAndSumInsured(index, prev[key]);
                            insuredMemberDetails[index]["pincode"] = prev[key];
                          } else if (key === "occupation") {
                            insuredMemberDetails[index][
                              "productMemberDesignation"
                            ] = prev[key];
                          }
                        }
                      });
                    }
                  });
                } else if (name === "Self") {
                  insuredMemberDetails.forEach((member, index) => {
                    if (member.relation === "Self") {
                      Object.keys(prev).forEach((key) => {
                        if (
                          member.hasOwnProperty(key) &&
                          prev.hasOwnProperty(key)
                        ) {
                          insuredMemberDetails[index][key] = prev[key];
                        } else if (key === "memberDobProposer") {
                          insuredMemberDetails[index]["memberdob"] = prev[key];
                        } else if (key === "memberAgeProposer") {
                          insuredMemberDetails[index]["memberAge"] = prev[key];
                        } else if (key === "proposerGender") {
                          insuredMemberDetails[index]["memberGender"] =
                            prev[key];
                        } else if (
                          key === "proposerPincode" &&
                          prev[key] &&
                          prev[key]?.length == 6
                        ) {
                          updateZoneAndSumInsured(index, prev[key]);
                          insuredMemberDetails[index]["pincode"] = prev[key];
                        } else if (key === "occupation") {
                          insuredMemberDetails[index][
                            "productMemberDesignation"
                          ] = prev[key];
                        }
                      });
                    }
                  });
                }

                return {
                  ...prev,
                  insuredMemberDetails,
                };
              });
            } else {
              if (
                relationshipType.value.includes("Son") ||
                relationshipType.value.includes("Daughter")
              ) {
                setKidCount((prevCount) => prevCount - 1);
              }
              section.visible = true;
              control.dynamicControls = control.dynamicControls?.filter(
                (subArray) => subArray[1]?.value !== name
              );

              // Remove the deselected member from state
              setDynamicFormData((prev) => ({
                ...prev,
                insuredMemberDetails: prev.insuredMemberDetails.filter(
                  (item) => item["relation"] !== name
                ),
              }));
            }
          }
          return control;
        });

        return { ...section, formControls: updatedControls };
      });
      console.log("updated log selection------->>", updatedFormSections);

      return { ...prevState, formSections: updatedFormSections };
    });
  };

  global.updateZoneAndSumInsured = async (index, pincode) => {
    try {
      const payload = {
        pincode: pincode,
        agentcode: AgentCodeState(),
        productId: productId,
        partnerId: partnerId,
      };
      setOverlayLoading(true);
      const data = await getPincodeAndSIDetails(payload);
      console.log("data for the getPincodeAndSIDetails----------=--->> ", data);

      if (data && Array.isArray(dynamicFormData?.insuredMemberDetails)) {
        setDynamicFormData((prevData) => {
          const updatedMembers = [...prevData.insuredMemberDetails];

          if (updatedMembers[index]) {
            const dataKeys = Object.keys(data).sort();
            const itemKeys = Object.keys(updatedMembers[index]).sort();

            // Find common keys
            const matchingKeys = dataKeys.filter((key) =>
              itemKeys.includes(key)
            );

            matchingKeys.forEach((key) => {
              if (key !== "sumInsured") {
                updatedMembers[index][key] = data[key];
              }
            });

            if (
              updatedMembers[index].hasOwnProperty("upgradableSumInsured") &&
              data.hasOwnProperty("sumInsuredList")
            ) {
              updatedMembers[index]["upgradableSumInsured"] =
                data.sumInsuredList;
            }
          }

          return {
            ...prevData,
            insuredMemberDetails: updatedMembers,
          };
        });
      }

      setFormJsonData((prev) => ({
        ...prev,
        formSections: prev?.formSections?.map((section) => {
          return {
            ...section,
            formControls: section?.formControls?.map((control) => {
              if (control?.name === "insuredMemberDetails") {
                if (control?.dynamicControls && control?.visible) {
                  return {
                    ...control,
                    dynamicControls: control?.dynamicControls?.map(
                      (innerControl, idx) => {
                        if (idx === index + 1) {
                          return innerControl?.map((item) => {
                            if (item?.name === "zoneValue" && item?.visible) {
                              item.options = data["upgradableZones"];
                            } else if (item?.name === "sumInsured") {
                              item.options = data["sumInsuredList"];
                            }
                            return item;
                          });
                        } else {
                          return innerControl;
                        }
                      }
                    ),
                  };
                }
                return control;
              }
              return control;
            }),
          };
        }),
      }));
      setOverlayLoading(false);
    } catch (error) {
      setOverlayLoading(false);
      Toast.show({
        type: "error",
        position: "bottom",
        text1: `${error.message || "No data found for this pincode."}`,
        visibilityTime: 2000,
        bottomOffset: 100,
        swipeable: false,
      });
    }
  };
  global.getCityStateByPinByCorressponding = async (props) => {
    if (!props[0]) return;

    let key = props[0];
    let value = props[1] || "";

    console.log(
      "getCityStateByPinByCorressponding---------------0--------------->>",
      props
    );

    setDynamicFormData((prev) => ({
      ...prev,
      [key]: value,
    }));

    if (value?.length === 6) {
      try {
        setOverlayLoading(true);
        const data = await getPincodeDetails(value);

        if (data) {
          setDynamicFormData((prev) => ({
            ...prev,
            correspondingCity: data.city || "",
            correspondingState: data.state || "",
          }));
        }
        setOverlayLoading(false);
      } catch (error) {
        setOverlayLoading(false);
        console.error("Error fetching pincode details:", error);
        Toast.show({
          type: "error",
          text1:
            error.message ||
            "Failed to fetch pincode details. Please try again later.",
          position: "bottom",
          swipeable: false,
          bottomOffset: 100,
          visibilityTime: 2500,
        });
      }
    } else {
      setDynamicFormData((prev) => ({
        ...prev,
        correspondingCity: "",
        correspondingState: "",
      }));
    }
  };

  global.getProposerRelationship = async () => {
    const url = apisUrls.GET_PROPOSER_RELATIONSHIPS;
    console.log(
      "dynamicFormData___________--->>",
      dynamicFormData?.memberPolicyType
    );
    const payload = {
      productId: productId.toString(),
      policyType:
        dynamicFormData?.memberPolicyType != ""
          ? dynamicFormData?.memberPolicyType
          : "Multi Individual",
    };
    console.log("payload for getProposerRelationship", payload);
    try {
      const response = await fetchWithEncryption(url, {
        method: "POST",
        body: JSON.stringify(payload),
      });
      setFormJsonData((prevState) => {
        return {
          ...prevState,
          formSections: prevState?.formSections?.map((section) => {
            return {
              ...section,
              formControls: section?.formControls?.map((control) => {
                if (control.name === "insuredMembers") {
                  console.log(
                    "Select Checkbox Options",

                    control?.selectCheckboxOptions,
                    response.data.relationShip
                  );
                  return {
                    ...control,
                    selectCheckboxOptions: response?.data?.relationShip,
                  };
                }
                return control;
              }),
            };
          }),
        };
      });
    } catch (error) {
      console.error("\nError calling getproposerrelationships api ");
    }
  };

  console.log("formJsonData----->", formJsonData);

  global.setForSelfMember = (props) => {
    const controlName = props[0];
    const eventValue = props[1];
    console.log("eventValue-0-0--------->>", eventValue);

    // *If and else if is for altering values of prefix and gender
    if (controlName === "proposerGender") {
      if (eventValue == "M" || eventValue == "OM") {
        setDynamicFormData((prev) => ({
          ...prev,
          [controlName]: eventValue,
          ["preFix"]: "Mr",
        }));
      } else if (eventValue == "F" || eventValue == "OF") {
        setDynamicFormData((prev) => ({
          ...prev,
          [controlName]: eventValue,
          ["preFix"]: "Mrs",
        }));
      }
    } else if (controlName == "preFix") {
      if (eventValue == "Mr" || eventValue == "Mx") {
        setDynamicFormData((prev) => ({
          ...prev,
          [controlName]: eventValue,
          ["proposerGender"]: "M",
        }));
      } else if (
        eventValue == "Mrs" ||
        eventValue == "Ms" ||
        eventValue === "Miss"
      ) {
        setDynamicFormData((prev) => ({
          ...prev,
          [controlName]: eventValue,
          ["proposerGender"]: "F",
        }));
      }
    } else {
      handleFormDataChangeFunction(controlName, eventValue);
    }

    setTimeout(() => {
      setDynamicFormData((prev) => {
        const insuredMemberDetails = [...prev.insuredMemberDetails];
        console.log("EventValue?.length==------>>", eventValue);
        const selfIndex = insuredMemberDetails.findIndex((item) => {
          const relation =
            item.relation ||
            (item.relationshipType
              ? JSON.parse(item.relationshipType).value
              : "");
          return relation === "Self";
        });

        console.log("selfIndex------==---==>>", selfIndex);

        if (selfIndex !== -1) {
          const selfMember = insuredMemberDetails[selfIndex];
          console.log("EventValue?.length==------22>>", eventValue);
          if (controlName === "memberDobProposer") {
            insuredMemberDetails[selfIndex] = {
              ...selfMember,
              memberdob: eventValue,
              memberAge: prev.memberAgeProposer,
            };
          } else if (controlName === "proposerPincode") {
            if (eventValue?.length == 6)
              updateZoneAndSumInsured(selfIndex, eventValue);
          } else if (controlName === "proposerGender") {
            insuredMemberDetails[selfIndex] = {
              ...selfMember,
              ["memberGender"]: eventValue,
            };
          } else if (
            insuredMemberDetails[selfIndex]?.hasOwnProperty(controlName)
          ) {
            insuredMemberDetails[selfIndex] = {
              ...selfMember,
              [controlName]: eventValue,
            };
          }
        }

        insuredMemberDetails.forEach((item, index) => {
          const relation =
            item.relation ||
            (item.relationshipType
              ? JSON.parse(item.relationshipType).value
              : "");

          if (relation === "Spouse" && controlName === "proposerGender") {
            insuredMemberDetails[index] = {
              ...item,
              memberGender: prev.proposerGender === "M" ? "F" : "M",
              preFix: prev.proposerGender === "M" ? "Mrs" : "Mr",
            };
          }
        });

        return {
          ...prev,
          insuredMemberDetails,
        };
      });
    }, 0);
  };

  global.changeControlDisability = (controlName, disable) => {
    setFormJsonData((prevState) => {
      return {
        ...prevState,
        formSections: prevState.formSections.map((section) => {
          return {
            ...section,
            formControls: section.formControls.map((control) => {
              if (control.name === controlName) {
                return {
                  ...control,
                  disabled: disable,
                };
              }
              return control;
            }),
          };
        }),
      };
    });
  };

  global.calculateEmployeeDiscount = (controls, item) => {
    global.getPremiumAmount();
    setFormJsonData((prevState) => {
      return {
        ...prevState,
        formSections: prevState?.formSections?.map((section) => {
          return {
            ...section,
            formControls: section?.formControls?.map((control) => {
              if (control.name === controls?.name) {
                return {
                  ...control,
                  disabled: true,
                };
              }
              return control;
            }),
          };
        }),
      };
    });
  };

  global.changeMainFormDependentControls = (
    selectedObj,
    visibility,
    member,
    coverName,
    memberIndex
  ) => {
    // ! Below code block is to call the getPremiumAmount
    if (
      selectedObj?.value === "N" &&
      selectedObj?.dependentControls?.some(
        (control) =>
          control.name === "employeeCalculate" && control.visibility === false
      )
    ) {
      if (
        dynamicFormData.hasOwnProperty("employeeId") &&
        dynamicFormData?.employeeId
      ) {
        setDynamicFormData((prevData) => ({
          ...prevData,
          employeeId: "",
        }));
        setTimeout(() => getPremiumAmount(), 200);
      }
      changeControlDisability("employeeCalculate", false);
    }

    let key;
    if (Array.isArray(selectedObj)) {
      key = selectedObj[0]; // ! made 0 to 1 as changed in DropDownComponent
      selectedObj = selectedObj[1]; // ! made 1 to 0 as changed in DropDownComponent
      if (isJsonObject(selectedObj)) {
        selectedObj = JSON.parse(selectedObj);
      }
    }

    if (key == "idProof") {
      const { dependentControls, ...rest } = selectedObj;
      handleFormDataChangeFunction(key, JSON.stringify(rest));
    } else if (key) {
      handleFormDataChangeFunction(key, selectedObj);
    }
    // if (member) console.log("member: ", member);
    // if (memberIndex >= 0) console.log("member Index: ", memberIndex);
    if (selectedObj?.dependentControls || selectedObj?.dependentAddOnControls) {
      const { dependentControls, dependentAddOnControls, ...rest } =
        selectedObj;
      let mapControls = dependentControls || dependentAddOnControls;
      console.log("mapControls", mapControls);
      // setInitializeFormFlag(false);
      mapControls.forEach((dependent) => {
        // Extract control name and visibility from either string or object
        const dependentName =
          typeof dependent === "string"
            ? dependent
            : dependent?.name ?? dependent?.dependentAddOnName;
        const dependentVisibility =
          typeof dependent === "string"
            ? visibility
            : dependent?.dependentAddOnName && visibility
            ? visibility
            : dependent.visibility;
        // console.log(
        //   "dependentName, dependentVisibility: ",
        //   dependentName,
        //   dependentVisibility
        // );
        setFormJsonData((prevState) => {
          let updatedFormJson = {
            ...prevState,
            formSections: prevState?.formSections?.map((section) => {
              return {
                ...section,
                formControls: section?.formControls?.map((control) => {
                  if (control.name === dependentName) {
                    return {
                      ...control,
                      visible:
                        dependentName == selectedObj?.name
                          ? false
                          : dependentVisibility,
                    };
                  } else if (control?.dynamicControls && memberIndex) {
                    if (control?.dynamicControls[memberIndex]) {
                      // console.log(
                      //   "has dynamic controls: ",
                      //   dependentName,
                      //   dependentVisibility
                      // );
                      return {
                        ...control,
                        dynamicControls: control?.dynamicControls?.map(
                          (dynamicControl, dIndex) => {
                            if (dIndex == memberIndex) {
                              return dynamicControl?.map((innerControl) => {
                                if (innerControl?.name === dependentName) {
                                  if (
                                    innerControl?.name ==
                                    "previousCurrentPolicyDetails"
                                  ) {
                                    let newInnerControl =
                                      _.cloneDeep(innerControl);
                                    newInnerControl?.innerArrayControl?.splice(
                                      1
                                    );
                                    newInnerControl?.innerArrayControl?.push(
                                      _.cloneDeep(
                                        newInnerControl?.innerArrayControl[0]
                                      )
                                    );
                                    return {
                                      ...newInnerControl,
                                      visible:
                                        dependentName == selectedObj?.name
                                          ? false
                                          : dependentVisibility,
                                    };
                                  } else {
                                    return {
                                      ...innerControl,
                                      visible:
                                        dependentName == selectedObj?.name
                                          ? false
                                          : dependentVisibility,
                                    };
                                  }
                                } else if (
                                  innerControl.subControls &&
                                  innerControl?.type == "hospiCashInfo"
                                ) {
                                  return {
                                    ...innerControl,
                                    subControls: innerControl?.subControls?.map(
                                      (allSubForm) => {
                                        if (allSubForm[0]?.label === member) {
                                          return allSubForm?.map(
                                            (subControl) => {
                                              if (
                                                subControl?.name ===
                                                dependentName
                                              ) {
                                                return {
                                                  ...subControl,
                                                  visible: dependentVisibility,
                                                };
                                              }
                                              return subControl;
                                            }
                                          );
                                        } else {
                                          return allSubForm;
                                        }
                                      }
                                    ),
                                  };
                                } else {
                                  return innerControl;
                                }
                              });
                            } else {
                              return dynamicControl;
                            }
                          }
                        ),
                      };
                    }
                  }
                  if (control.subControls && control?.name == coverName) {
                    // console.log("sub control: ", control.name);
                    return {
                      ...control,
                      subControls: control?.subControls?.map((subControl) => {
                        if (subControl?.innerSubControls) {
                          return {
                            ...subControl,
                            innerSubControls: subControl?.innerSubControls?.map(
                              (innerSubControl, idx) => {
                                if (
                                  idx > 0 &&
                                  innerSubControl?.coreControls &&
                                  innerSubControl?.name == member
                                ) {
                                  return {
                                    ...innerSubControl,
                                    coreControls:
                                      innerSubControl?.coreControls?.map(
                                        (coreControl) => {
                                          if (
                                            coreControl.name === dependentName
                                          ) {
                                            // console.log(
                                            //   dependentName,
                                            //   dependentVisibility,
                                            //   " dependent fields"
                                            // );
                                            if (
                                              !dependentVisibility &&
                                              coreControl.dependentControls
                                            ) {
                                              changeMainFormDependentControls(
                                                coreControl,
                                                false,
                                                member,
                                                coverName
                                              );
                                            }
                                            return {
                                              ...coreControl,
                                              visible: dependentVisibility,
                                            };
                                          }
                                          return coreControl;
                                        }
                                      ),
                                  };
                                }
                                return innerSubControl;
                              }
                            ),
                          };
                        } else if (
                          subControl?.innerControls &&
                          subControl?.name == member
                        ) {
                          return {
                            ...subControl,
                            innerControls: subControl?.innerControls?.map(
                              (innerControl, idx) => {
                                if (innerControl.name === dependentName) {
                                  // console.log(
                                  //   dependentName,
                                  //   dependentVisibility,
                                  //   member,
                                  //   control.label,
                                  //   " dependent fieldss"
                                  // );
                                  return {
                                    ...innerControl,
                                    visible: dependentVisibility ? true : false,
                                  };
                                } else {
                                  return innerControl;
                                }
                              }
                            ),
                          };
                        }
                        return subControl;
                      }),
                    };
                  }
                  if (
                    control.name == "nextNotWork" &&
                    (dependentName === "nextOffline" ||
                      dependentName === "nextOnline")
                  ) {
                    control.visible = false;
                    return {
                      ...control,
                      visible: false,
                    };
                  }
                  return control;
                }),
              };
            }),
          };
          // console.log("updatedFormJson", updatedFormJson);
          return updatedFormJson;
        });
      });
      // ! commented this to solve the issue of not showing the dependent controls for chronic
      // setInitializeFormFlag(true);
    }
  };

  global.appendForm = (members) => {
    members = members || [];
    let tempMemberControl;
    let tempInnerControl;
    const diseaseMap = {};
    const policyIndex =
      dynamicFormData?.memberPolicyType == "Family Floater" ? 1 : 0; //! For Family Floater, policyIndex is 1, for others it's 0
    dynamicFormData?.insuredMemberDetails?.forEach((member) => {
      const { relation, chronicDiseases } = member;

      if (chronicDiseases) {
        Object.entries(chronicDiseases).forEach(([disease, hasDisease]) => {
          if (hasDisease) {
            if (!diseaseMap[disease]) {
              diseaseMap[disease] = [];
            }
            diseaseMap[disease].push(relation);
          }
        });
      }
    });
    setFormJsonData((prevState) => {
      return {
        ...prevState,
        formSections: prevState.formSections.map((section) => {
          return {
            ...section,
            formControls: section.formControls.map((control, idx) => {
              if (
                control?.dynamicControls &&
                members.length > 0 &&
                // control?.dynamicControls?.length == 1 &&
                (idx == policyIndex || formJsonData?.formTitle !== "Leads") //! to append form only to the specific policy type form
              ) {
                let tempControl = control.dynamicControls[0].map((element) => {
                  // console.log("element: ", element);
                  if (
                    ((element?.type === "claimInfo" &&
                      element?.name != "previousPolicyDetails") ||
                      element?.type === "portabilityInfo") &&
                    element?.innerArrayControl &&
                    element?.innerArrayControl?.length == 1
                  ) {
                    let tempInnerArrayControl = element?.innerArrayControl[0];
                    tempInnerArrayControl.forEach((innerElement) => {
                      if (
                        innerElement?.methodName === "setPreviousPolicyYears"
                      ) {
                        innerElement = setPreviousPolicyYears(innerElement, 0);
                      }
                    });
                    element?.innerArrayControl?.push([
                      ...tempInnerArrayControl,
                    ]);
                    return {
                      ...element,
                    };
                  }

                  return {
                    ...element,
                  };
                });

                let hasNewMembers =
                  members?.length > control.dynamicControls?.length - 1;
                if (!hasNewMembers) return control;
                // console.log(hasNewMembers, " new members found");
                let startingOfNewMembersIndex =
                  control.dynamicControls?.length - 1;
                members.map((member, index) => {
                  if (index < startingOfNewMembersIndex) {
                    return;
                  }
                  const relation = member?.relation;
                  const addOnDetails = dynamicFormData?.accident?.addOnDetails;

                  let occupation = null;
                  let natureOfWork = null;

                  if (addOnDetails && addOnDetails.hasOwnProperty(relation)) {
                    const relationData = addOnDetails[relation];

                    let shouldProcess = false;

                    relationData.forEach((item) => {
                      const key = Object.keys(item)[0];
                      const value = item[key];

                      if (key === "memberCheckbox" && value === true) {
                        shouldProcess = true;
                      }

                      if (shouldProcess) {
                        if (
                          value &&
                          key === "occupation" &&
                          typeof value === "string"
                        ) {
                          occupation = JSON.parse(value);
                        } else if (
                          value &&
                          key === "occupationRisk" &&
                          typeof value === "string"
                        ) {
                          natureOfWork = JSON.parse(value);
                        }
                      }
                    });

                    // Inject values into tempControl
                    tempControl = tempControl.map((controlObj) => {
                      if (controlObj?.name === "productMemberOccupation") {
                        // *To append the options in Designation for every member.
                        if (
                          designationOptionsByRelation?.[relation]?.length >= 1
                        ) {
                          return {
                            ...controlObj,
                            options: designationOptionsByRelation?.[relation],
                            disabled: occupation ? true : false,
                          };
                        }
                        return {
                          ...controlObj,
                          disabled: occupation ? true : false,
                        };
                      } else if (
                        controlObj?.name === "productMemberNatureWork"
                      ) {
                        return {
                          ...controlObj,
                          disabled: natureOfWork ? true : false,
                        };
                      } else if (
                        dynamicFormData?.productType == "AS" &&
                        (controlObj?.name === "loanAccountNumber" ||
                          controlObj?.name === "loanPrincipalOutstanding")
                      ) {
                        const emiCover = member?.covers?.find(
                          (cover) =>
                            cover?.coverId === "EMIP" ||
                            cover?.coverId === "LOPC"
                        );

                        return {
                          ...controlObj,
                          visible: emiCover ? true : false,
                        };
                      }
                      return controlObj;
                    });

                    if (occupation && natureOfWork) {
                      setDynamicFormData((prevState) => {
                        const updatedMembers =
                          prevState.insuredMemberDetails?.map((member) => {
                            if (member.relation === relation) {
                              const isOccupationSame =
                                JSON.stringify(
                                  member.productMemberOccupation
                                ) === JSON.stringify(occupation);
                              const isNatureWorkSame =
                                JSON.stringify(
                                  member.productMemberNatureWork
                                ) === JSON.stringify(natureOfWork);

                              if (isOccupationSame && isNatureWorkSame) {
                                return member; // No change needed
                              }

                              return {
                                ...member,
                                productMemberOccupation: occupation,
                                productMemberNatureWork: natureOfWork,
                              };
                            }
                            return member;
                          });

                        return {
                          ...prevState,
                          insuredMemberDetails: updatedMembers,
                        };
                      });
                    }
                  }
                  if (dynamicFormData?.productType == "GHS") {
                    let tempControlCopy = _.cloneDeep(tempControl);
                    tempControl = tempControlCopy.map((element) => {
                      if (element.type == "overlayControl") {
                        if (element?.innerSubControls) {
                          demoMember = element?.innerSubControls.findIndex(
                            (control) => control?.name === "demoType"
                          );
                          doneButton = element?.innerSubControls.find(
                            (control) => control?.name === "doneButton"
                          );
                          element.innerSubControls = [
                            ...element?.innerSubControls.slice(
                              demoMember,
                              demoMember + 1
                            ),
                          ];
                          members.map((member) => {
                            tempMemberControl = JSON.parse(
                              JSON.stringify(element.innerSubControls[0])
                            );
                            if (member?.relation != relation) {
                              if (
                                tempMemberControl?.label &&
                                tempMemberControl?.name
                              ) {
                                tempMemberControl.label = member?.relation;
                                tempMemberControl.name = member?.relation;
                              }
                              element?.innerSubControls?.push(
                                tempMemberControl
                              );
                            }
                          });
                          element?.innerSubControls?.push(doneButton);
                          return {
                            ...element,
                          };
                        }
                      }
                      return element;
                    });

                    // control.dynamicControls = [
                    //   ...control.dynamicControls,
                    //   [...tempControl],
                    // ];
                    control.dynamicControls?.push(tempControl);
                  } else if (dynamicFormData?.typeOfBusiness == "Roll Over") {
                    let tempControlCopy = _.cloneDeep(tempControl);
                    tempControlCopy = tempControlCopy.map((element) => {
                      if (
                        element?.type === "claimInfo" &&
                        element?.name === "previousPolicyDetails" &&
                        element?.innerArrayControl &&
                        element?.innerArrayControl?.length == 1
                      ) {
                        let tempInnerArrayControl =
                          element?.innerArrayControl[0];
                        member?.[element?.name]?.forEach((policy, index) => {
                          element?.innerArrayControl?.push([
                            ...tempInnerArrayControl,
                          ]);
                        });
                        return {
                          ...element,
                        };
                      }
                      return element;
                    });
                    control.dynamicControls?.push(tempControlCopy);
                  } else {
                    control.dynamicControls?.push(tempControl);
                  }
                });
                return {
                  ...control,
                };
              } else if (control?.subControls && members?.length > 0) {
                if (control?.type == "questionnaire") {
                  demoMember = control?.subControls.findIndex(
                    (control) => control?.name === "demoMember"
                  );
                  demoTypeIndex = control?.subControls.findIndex(
                    (control) => control?.name === "demoType"
                  );
                  doneButton = control?.subControls.find(
                    (control) => control?.name === "doneButton"
                  );
                  control.subControls = [
                    ...control?.subControls.slice(demoMember, demoMember + 1),
                    ...control?.subControls.slice(
                      demoTypeIndex,
                      demoTypeIndex + 1
                    ), // Retain demoType
                  ];
                  members.map((member) => {
                    if (control?.subControls) {
                      tempMemberControl = Object.assign(
                        {},
                        control.subControls[0]
                      );
                      tempInnerControl = Object.assign(
                        {},
                        control.subControls[1]
                      );
                      if (
                        control.label &&
                        control.label.toLowerCase().includes("pregnant")
                      ) {
                        // Check if 'Spouse' is selected in insuredMemberDetails
                        const isSpouseSelected =
                          tempInnerControl.innerArrayControl[0][0].allowedRelations.includes(
                            member?.relation
                          ) && member.memberGender == "F";
                        if (!isSpouseSelected) {
                          tempInnerControl.visible = false;
                          return; // Stop further execution
                        }
                      }
                      if (tempMemberControl?.label && tempInnerControl?.label) {
                        tempMemberControl.label = member?.relation;
                        tempMemberControl.name = member?.relation.toLowerCase();
                        tempInnerControl.label = member?.relation;
                        tempInnerControl.name = member?.relation;
                        tempInnerControl.visible = true;
                      }

                      control.subControls?.push(tempMemberControl);
                      control.subControls?.push(tempInnerControl);
                    }
                  });
                  control.subControls?.push(doneButton);
                  return {
                    ...control,
                  };
                } else if (
                  control?.type == "chronicquestionnaire" &&
                  diseaseMap.hasOwnProperty(control?.label)
                ) {
                  control.visible = true;
                  demoMember = control?.subControls.findIndex(
                    (control) => control?.name === "demoMember"
                  );
                  demoTypeIndex = control?.subControls.findIndex(
                    (control) => control?.name === "demoType"
                  );
                  doneButton = control?.subControls.find(
                    (control) => control?.name === "doneButton"
                  );
                  control.subControls = [
                    ...control?.subControls.slice(demoMember, demoMember + 1),
                    ...control?.subControls.slice(
                      demoTypeIndex,
                      demoTypeIndex + 1
                    ), // Retain demoType
                  ];
                  diseaseMap[control?.label].map((member) => {
                    setDynamicFormData((prevState) => {
                      return {
                        ...prevState,
                        [control?.name]: {
                          ...prevState[control?.name],
                          [member.toLowerCase()]: true,
                        },
                      };
                    });
                    if (control?.subControls) {
                      tempMemberControl = Object.assign(
                        {},
                        control.subControls[0]
                      );
                      tempInnerControl = Object.assign(
                        {},
                        control.subControls[1]
                      );
                      if (tempMemberControl?.label && tempInnerControl?.label) {
                        tempMemberControl.label = member;
                        tempMemberControl.name = member?.toLowerCase();
                        tempMemberControl.disabled = true;
                        tempInnerControl.label = member;
                        tempInnerControl.name = member;
                        tempInnerControl.visible = true;
                      }

                      control.subControls?.push(tempMemberControl);
                      control.subControls?.push(tempInnerControl);
                    }
                  });
                  control.subControls?.push(doneButton);
                  return {
                    ...control,
                  };
                } else if (control?.type == "combinedCheckbox") {
                  return {
                    ...control,
                    subControls: control?.subControls.map((subControl) => {
                      if (subControl.type == "overlayControl") {
                        if (subControl?.innerSubControls) {
                          demoMember = subControl?.innerSubControls.findIndex(
                            (control) => control?.name === "demoType"
                          );
                          doneButton = subControl?.innerSubControls.find(
                            (control) => control?.name === "doneButton"
                          );
                          subControl.innerSubControls = [
                            ...subControl?.innerSubControls.slice(
                              demoMember,
                              demoMember + 1
                            ),
                          ];
                          members.map((member) => {
                            tempMemberControl = JSON.parse(
                              JSON.stringify(subControl.innerSubControls[0])
                            );
                            if (
                              tempMemberControl?.label &&
                              tempMemberControl?.name &&
                              tempMemberControl?.coreControls
                            ) {
                              tempMemberControl.label = member?.relation;
                              tempMemberControl.name = member?.relation;
                              tempMemberControl.coreControls[0].label =
                                member?.relation;
                            }
                            if (
                              control?.name === "hlthMeter" &&
                              (member?.relation?.includes("Son") ||
                                member?.relation?.includes("Daughter")) &&
                              Number(member?.memberAge) < 25
                            ) {
                            } else {
                              subControl?.innerSubControls?.push(
                                tempMemberControl
                              );
                            }
                          });
                          subControl?.innerSubControls?.push(doneButton);
                          return {
                            ...subControl,
                          };
                        }
                      }
                      return {
                        ...subControl,
                      };
                    }),
                  };
                }
              }
              return control;
            }),
          };
        }),
      };
    });
  };

  const setOptions = (options, name, member, coverName) => {
    if (options === undefined || options === null) return;
    // *For Deductible cover
    let deductibleData = null;
    if (dynamicFormData?.deductible) {
      deductibleData = _.cloneDeep(dynamicFormData?.deductible);
    }
    setFormJsonData((prevState) => {
      return {
        ...prevState,
        formSections: prevState?.formSections?.map((section) => {
          return {
            ...section,
            formControls: section?.formControls?.map((control) => {
              if (control?.dynamicControls) {
                return {
                  ...control,
                  dynamicControls: control?.dynamicControls?.map(
                    (dynamicControl) => {
                      dynamicControl = dynamicControl.map((control) => {
                        if (control.name === name) {
                          return {
                            ...control,
                            options: options,
                          };
                        }
                        return control;
                      });
                      return dynamicControl;
                    }
                  ),
                };
              } else if (control?.subControls && control?.name !== coverName) {
                return {
                  ...control,
                  subControls: control?.subControls?.map((subControl) => {
                    // *BELOW IF BLOCK IS WRITTEN TO AUTO SELECT DEDUCTIBLE COVER FOR (STUP) A AND B
                    if (
                      subControl.name == "addOnCover" &&
                      control.name == "deductible"
                    ) {
                      subControl.value = true;
                      subControl.disabled = true;
                      if (
                        deductibleData &&
                        deductibleData.hasOwnProperty("addOnCover")
                      ) {
                        deductibleData.addOnCover = true;

                        Object.keys(deductibleData.addOnDetails).forEach(
                          (relationKey) => {
                            const detailsArray =
                              deductibleData.addOnDetails[relationKey];

                            if (Array.isArray(detailsArray)) {
                              detailsArray.forEach((item) => {
                                if (item.hasOwnProperty("memberCheckbox")) {
                                  item.memberCheckbox = true;
                                }
                                if (item.hasOwnProperty("addOnSumInsured")) {
                                  item.addOnSumInsured =
                                    options?.[0]?.value ?? "";
                                }
                              });
                            }
                          }
                        );
                      }
                    }
                    if (subControl?.innerSubControls) {
                      return {
                        ...subControl,
                        innerSubControls: subControl?.innerSubControls?.map(
                          (innerSub, idx) => {
                            if (
                              innerSub?.coreControls &&
                              innerSub.name === member
                            ) {
                              return {
                                ...innerSub,
                                coreControls: innerSub?.coreControls?.map(
                                  (core) => {
                                    if (core.name === name) {
                                      // *BELOW IF BLOCK IS WRITTEN TO ADD ONCHANGEMETHOD FOR EVERY MEMBER IF POLICY TYPE IS FAMILY FLOATER
                                      if (
                                        core?.name === "addOnSumInsured" &&
                                        dynamicFormData?.memberPolicyType ===
                                          "Family Floater" &&
                                        formJsonData?.formTitle ===
                                          "Total Premium"
                                      ) {
                                        return {
                                          ...core,
                                          options: options,
                                          onChangeMethod:
                                            "autoSelectControlValueForAllMembers",
                                          disabled: idx > 1 ? true : false,
                                        };
                                      }

                                      // *Remove onChangeMethod only if it's specifically "autoSelectControlValueForAllMembers"
                                      const { onChangeMethod, ...rest } = core;
                                      return {
                                        ...rest,
                                        ...(onChangeMethod !==
                                          "autoSelectControlValueForAllMembers" && {
                                          onChangeMethod,
                                        }),
                                        options: options,
                                        disabled: false,
                                      };
                                    }
                                    // *BELOW IF BLOCK IS WRITTEN TO DISABLE memberCheckbox FOR EVERY MEMBER WHEN THE COVER IS DEDUCTIBLE FOR ( STUP ) A AND B
                                    if (
                                      deductibleData &&
                                      core.name === "memberCheckbox"
                                    ) {
                                      return {
                                        ...core,
                                        disabled: true,
                                      };
                                    }

                                    return core;
                                  }
                                ),
                              };
                            } else {
                              return innerSub;
                            }
                          }
                        ),
                      };
                    } else {
                      return subControl;
                    }
                  }),
                };
              } else if (control?.subControls && control?.name === coverName) {
                return {
                  ...control,
                  subControls: control?.subControls?.map((subControl) => {
                    if (subControl?.innerSubControls) {
                      return {
                        ...subControl,
                        innerSubControls: subControl?.innerSubControls?.map(
                          (innerSub) => {
                            if (
                              innerSub?.coreControls &&
                              innerSub.name === member
                            ) {
                              return {
                                ...innerSub,
                                coreControls: innerSub?.coreControls?.map(
                                  (core) => {
                                    if (core.name === name) {
                                      return {
                                        ...core,
                                        options: options,
                                      };
                                    }
                                    return core;
                                  }
                                ),
                              };
                            } else {
                              return innerSub;
                            }
                          }
                        ),
                      };
                    } else {
                      return subControl;
                    }
                  }),
                };
              } else if (control.name === name) {
                return {
                  ...control,
                  options: options,
                };
              }
              return control;
            }),
          };
        }),
      };
    });

    if (deductibleData) {
      setDynamicFormData((prev) => ({
        ...prev,
        deductible: deductibleData,
      }));
    }
  };

  global.getNatureOfWorkByOccupation = async (props) => {
    let value = null;
    let control = null;
    let controlName = null;
    let member = null;

    if (props?.length) {
      value = props[0];
      control = props[1];
      controlName = props[2];
      member = props[3];
    }
    console.log(props, " hey getNatureOfWorkByOccupation");

    if (!value || !controlName || !member) return;

    let parsedValue = value;
    if (typeof value === "string") {
      try {
        parsedValue = JSON.parse(value);
      } catch (err) {
        console.warn("Invalid JSON in occupation value", value);
      }
    }

    parsedValue = parsedValue?.name || parsedValue;

    const updateOptions = (options) => {
      setOptions(options, control?.otherControlName, member, controlName);
    };

    switch (parsedValue) {
      case "Retired":
        updateOptions([{ id: "1", value: "ND0410", name: "Retired" }]);
        break;

      case "Student":
        updateOptions([{ id: "1", value: "ND0277", name: "STUDENT" }]);
        break;

      case "Not Employed":
        updateOptions([{ id: "1", value: "ND0306", name: "Unemployed" }]);
        break;

      case "HouseWife/Husband":
        updateOptions([
          { id: "1", value: "ND0209", name: "Housewife" },
          { id: "1", value: "ND0207", name: "Househusband" },
        ]);
        break;

      case "Self Employed":
      case "Salaried":
        try {
          setOverlayLoading(true);
          const res = await getNatureOfDuty();

          if (res) {
            updateOptions(res);
          }
          setOverlayLoading(false);
        } catch (error) {
          setOverlayLoading(false);
          console.error("Failed to fetch nature of work options:", error);
        }
        break;

      default:
        console.warn("Unhandled occupation type:", parsedValue);
        break;
    }
  };

  global.updateDesignationBasedOnAnnualincome = async (props) => {
    console.log(props, "hey updateDesignationBasedOnAnnualincome");

    let control = null;
    let parentControl = null;
    let selectedControl = null;
    if (
      props?.length == 1 &&
      formSequence[formIndex]?.formName === "Insurance Details"
    ) {
      control = props[0];
    }

    if (props?.length > 2) {
      selectedControl = props[1];
      parentControl = props[0];
      control = props[2];
    }

    if (!control || !selectedControl) return;

    let selectedRelation = null;

    if (control.name === "productMemberOccupation") {
      selectedRelation =
        parentControl?.dynamicControls?.[selectedControl]?.[1]?.value || "";
    } else {
      selectedRelation = selectedControl.name;
    }

    const updatedMember = dynamicFormData?.insuredMemberDetails?.find(
      (member) => member.relation === selectedRelation
    );

    if (!updatedMember) return;

    let options = [];
    if (
      updatedMember.annualIncome !== "" &&
      Number(updatedMember.annualIncome) >= 8334
    ) {
      options = [
        { id: "1", value: "O464", name: "Retired" },
        { id: "3", value: "O553", name: "Salaried" },
        { id: "6", value: "O556", name: "Self Employed" },
      ];
    } else {
      options = [
        { id: "1", value: "O464", name: "Retired" },
        { id: "2", value: "O490", name: "Student" },
        { id: "6", value: "O554", name: "Not Employed" },
        { id: "3", value: "O555", name: "HouseWife/Husband" },
      ];
    }

    if (options?.length > 0) {
      setDesignationOptionsByRelation((prev) => ({
        ...prev,
        [selectedRelation]: options,
      }));
      setTimeout(() => {
        setOptions(
          options,
          parentControl?.name,
          selectedRelation,
          control?.name
        );
      }, 0);
    }

    let occupationData = null;
    if (updatedMember?.productMemberOccupation) {
      try {
        const parsedOccupation = JSON.parse(
          updatedMember.productMemberOccupation
        );
        occupationData = parsedOccupation?.name || null;
      } catch (err) {
        console.warn(
          "Invalid JSON for occupation:",
          updatedMember.productMemberOccupation
        );
      }
    }

    // global.getNatureOfWorkByOccupation?.(false, occupationData, parentControl);
  };

  global.autoSelectControlValueForAllMembers = (props) => {
    console.log(props, "hey autoSelectControlValueForAllMembers");
    let control = null;
    let value = null;
    let member = null;
    let coverName = null;
    let controlName = null;
    if (props?.length) {
      value = props[0];
      control = props[1];
      coverName = props[2];
      member = props[3];
      controlName = control?.name;
    }
    if (!value || !controlName || !member) return;
    else if (
      coverName === "burnBenefit" ||
      coverName === "brokenBonesBenefit" ||
      coverName === "deductible"
    ) {
      setDynamicFormData((prevState) => {
        let updatedFormData = { ...prevState };

        if (
          updatedFormData?.[coverName]?.addOnDetails &&
          typeof updatedFormData[coverName].addOnDetails === "object"
        ) {
          let addOnDetails = { ...updatedFormData[coverName].addOnDetails };

          let members = Object.keys(addOnDetails).filter((member) =>
            Array.isArray(addOnDetails[member])
          );

          members.forEach((memberKey, index) => {
            if (index !== 0) {
              addOnDetails[memberKey] = addOnDetails[memberKey].map((entry) => {
                let updatedEntry = { ...entry };

                if ("addOnSumInsured" in updatedEntry) {
                  updatedEntry.addOnSumInsured = value;
                }

                return updatedEntry;
              });
            }
          });

          updatedFormData[coverName].addOnDetails = addOnDetails;
        }

        return updatedFormData;
      });
    } else if (coverName === "hospitalCashBenefits") {
      setDynamicFormData((prevState) => {
        let updatedFormData = { ...prevState };

        if (
          updatedFormData?.[coverName]?.addOnDetails &&
          typeof updatedFormData[coverName].addOnDetails === "object"
        ) {
          let addOnDetails = { ...updatedFormData[coverName].addOnDetails };

          let members = Object.keys(addOnDetails).filter((member) =>
            Array.isArray(addOnDetails[member])
          );

          members.forEach((memberKey, index) => {
            if (index !== 0) {
              addOnDetails[memberKey] = addOnDetails[memberKey].map((entry) => {
                let updatedEntry = { ...entry };

                if ("noOfDays" in updatedEntry) {
                  updatedEntry.noOfDays = value;
                }

                return updatedEntry;
              });
            }
          });

          updatedFormData[coverName].addOnDetails = addOnDetails;
        }

        return updatedFormData;
      });
    }
  };

  global.alterSumInsuredOptions = (props) => {
    console.log(props, "hey alterSumInsuredOptions");

    let value = null;
    let control = null;
    let controlName = null;
    let member = null;

    if (Array.isArray(props) && props.length >= 4) {
      value = props[0];
      control = props[1];
      controlName = props[2];
      member = props[3];
    }

    if (!value || !control || !controlName || !member) return;

    let occupationRisk = "";
    let addOnSumInsured = "";

    setFormJsonData((prevFormJson) => {
      const updatedJson = { ...prevFormJson };

      updatedJson?.formSections?.forEach((section) => {
        section?.formControls?.forEach((parentControl) => {
          if (parentControl?.name === controlName) {
            parentControl?.subControls?.forEach((subControl) => {
              subControl?.innerSubControls?.forEach((innerSubControl) => {
                if (innerSubControl?.name === member) {
                  innerSubControl?.coreControls?.forEach((coreControl) => {
                    if (coreControl?.name === control?.name) {
                      let memberOccupation = "";
                      try {
                        memberOccupation =
                          JSON.parse(value)?.name?.toLowerCase();
                      } catch (err) {
                        console.warn("Invalid occupation value:", value);
                        memberOccupation = "";
                      }

                      if (
                        !member?.includes("Son") &&
                        !member?.includes("Daughter") &&
                        control?.name === "occupation"
                      ) {
                        if (
                          memberOccupation?.includes("house") ||
                          memberOccupation === "retired"
                        ) {
                          innerSubControl?.coreControls?.forEach(
                            (coreControl) => {
                              if (coreControl?.name === "occupationRisk") {
                                const matchingOption = Array.isArray(
                                  coreControl?.options
                                )
                                  ? coreControl.options.find(
                                      (opt) =>
                                        opt?.name?.toLowerCase() ===
                                        memberOccupation
                                    )
                                  : null;

                                if (matchingOption) {
                                  coreControl.value =
                                    JSON.stringify(matchingOption);
                                  occupationRisk =
                                    JSON.stringify(matchingOption);
                                }
                              }

                              if (coreControl?.name === "addOnSumInsured") {
                                coreControl.options = [
                                  {
                                    name: "3000000",
                                    label: "3000000",
                                    value: 3000000,
                                  },
                                ];
                                addOnSumInsured = 3000000;
                              }
                            }
                          );
                        } else {
                          const sumInsuredRule =
                            parentControl?.validationRules?.find(
                              (rule) => rule?.type === "memberLevelSumInsured"
                            );

                          if (sumInsuredRule) {
                            const memberRules = sumInsuredRule?.adults || {};
                            let maxSumInsured = memberRules?.maxSumInsured || 0;
                            let minSumInsured = memberRules?.minSumInsured || 0;

                            const matchingMember = Array.isArray(
                              dynamicFormData?.insuredMemberDetails
                            )
                              ? dynamicFormData.insuredMemberDetails.find(
                                  (insured) => insured?.relation === member
                                )
                              : null;

                            const memberAge = parseInt(
                              matchingMember?.memberAge
                            );

                            const ageThreshold =
                              memberRules?.ageBasedRules?.ageThreshold;

                            if (
                              memberRules?.ageBasedRules &&
                              !isNaN(memberAge) &&
                              memberAge < ageThreshold
                            ) {
                              maxSumInsured =
                                memberRules.ageBasedRules.maxSumInsured ||
                                maxSumInsured;
                              minSumInsured =
                                memberRules.ageBasedRules.minSumInsured ||
                                minSumInsured;
                            }

                            innerSubControl?.coreControls?.forEach(
                              (coreControl) => {
                                if (coreControl?.name === "addOnSumInsured") {
                                  const originalOptions =
                                    subControl?.innerSubControls?.[0]?.coreControls?.find(
                                      (ctrl) => ctrl?.name === "addOnSumInsured"
                                    )?.options || [];

                                  coreControl.options = originalOptions.filter(
                                    (opt) =>
                                      opt?.value >= minSumInsured &&
                                      opt?.value <= maxSumInsured
                                  );

                                  if (coreControl?.options?.length) {
                                    addOnSumInsured =
                                      coreControl.options[0].value;
                                  }
                                }
                              }
                            );
                          }
                        }
                      }
                    }
                  });
                }
              });
            });
          }
        });
      });

      return updatedJson;
    });

    setDynamicFormData((prev) => {
      const updated = { ...prev };
      const addOnDetails = updated?.[controlName]?.addOnDetails;

      if (
        addOnDetails &&
        typeof addOnDetails === "object" &&
        Array.isArray(addOnDetails[member])
      ) {
        addOnDetails[member] = addOnDetails[member].map((item) => {
          if (typeof item === "object" && !Array.isArray(item)) {
            if ("occupationRisk" in item) {
              return {
                ...item,
                occupationRisk: occupationRisk,
              };
            } else if ("addOnSumInsured" in item) {
              return {
                ...item,
                addOnSumInsured: addOnSumInsured,
              };
            }
          }
          return item;
        });
      }

      return updated;
    });
  };

  global.findFormControlByName = (controlName) => {
    if (!formJsonData || !Array.isArray(formJsonData?.formSections)) {
      console.warn("Invalid or missing formJsonData.formSections");
      return null;
    }

    for (const section of formJsonData.formSections) {
      if (!Array.isArray(section?.formControls)) continue;

      for (const control of section.formControls) {
        if (control?.name === controlName) {
          return control;
        }
      }
    }

    return null;
  };

  global.getFlsCodeViaAgentCode = async (props) => {
    const control = props[0];
    const flsAgentCode =
      AgentPortabilityAndCategoryDetails()?.isSourcingEmployee;
    if (control.name === "agentId" && flsAgentCode) {
      return;
    }

    const reqData = {
      agentCode: AgentCodeState(),
    };

    try {
      setOverlayLoading(true);
      const res = await fetchWithEncryption(
        apisUrls.GET_PARENTCODE_VIA_AGENTID,
        {
          method: "POST",
          body: JSON.stringify(reqData),
        }
      );

      if (res.data && Object.keys(res.data).length === 0) {
        setOverlayLoading(false);
        Toast.show({
          type: "error",
          text1: "No agentCode Found",
          visibilityTime: 2000,
          swipeable: false,
          bottomOffset: 100,
          position: "bottom",
        });
        return;
      }

      const options = res.data || [];

      setOptions(options, control?.name);
      setOverlayLoading(false);
    } catch (error) {
      setOverlayLoading(false);
      console.log(error);
    }
  };

  global.disableForAllOtherMembers = (arg) => {
    let coverControl = arg?.[0];

    let addOnControl = null;
    let addOnCoverControl = null;
    let addOnDetailsControl = null;
    let addOnIdControl = null;
    let addOnCoverNameControl = null;

    if (arg?.length >= 3) {
      addOnControl = _.cloneDeep(arg[2]);
      addOnControl?.subControls?.forEach((control) => {
        if (control?.name === "addOnCover") {
          addOnCoverControl = control;
        }
        if (control?.name === "addOnDetails") {
          addOnDetailsControl = control;
        }
        if (control?.name === "addOnId") {
          addOnIdControl = control;
        }
        if (control?.name === "optionalCoverName") {
          addOnCoverNameControl = control;
        }
      });
    }

    if (
      coverControl?.name &&
      dynamicFormData?.memberPolicyType === "Family Floater"
    ) {
      setDisabledCovers((prev) => {
        if (prev?.includes(coverControl.name)) {
          // console.log("CoverControl already disabled:", coverControl.name);
          return prev;
        }

        // console.log("Adding new disabled cover:", coverControl.name);
        return [...prev, coverControl.name];
      });
    } else if (
      coverControl?.name &&
      dynamicFormData?.productName === "Activ Secure" &&
      dynamicFormData?.memberPolicyType === "Multi Individual"
    ) {
      setDisabledCovers((prev) => {
        if (prev?.includes(coverControl.name) && !addOnControl) {
          console.log("CoverControl already disabled:", coverControl.name);
          return prev;
        }

        console.log("Adding new disabled cover:", coverControl.name);
        if (addOnControl) {
          return [...prev, addOnControl?.name]; // *To disable memberCheckbox for Activ Secure Product
        }
        return [...prev, coverControl.name];
      });
    } else if (
      coverControl?.name &&
      dynamicFormData?.memberPolicyType === "Multi Individual"
    ) {
      setDisabledCovers((prev) => {
        if (!prev?.includes(coverControl.name)) {
          return prev;
        }

        console.log("Removing disabled cover:", coverControl.name);
        return prev.filter((name) => name !== coverControl.name);
      });
    }
  };

  global.selectForAllMembers = (arg) => {
    let [value, coreControl, coverName] = arg;
    // console.log("inside selectForAllMembers", value, coreControl, coverName);

    if (coverName && dynamicFormData?.memberPolicyType === "Family Floater") {
      setDynamicFormData((prevState) => {
        let updatedFormData = { ...prevState };

        if (
          updatedFormData?.[coverName]?.addOnDetails &&
          typeof updatedFormData[coverName].addOnDetails === "object"
        ) {
          let addOnDetails = { ...updatedFormData[coverName].addOnDetails };
          let members = Object.keys(addOnDetails).filter((member) =>
            Array.isArray(addOnDetails[member])
          );

          if (members.length > 0) {
            let referenceMemberKey = coreControl?.label;

            if (!referenceMemberKey || !addOnDetails[referenceMemberKey]) {
              console.warn(
                `Reference member "${referenceMemberKey}" not found. Aborting.`
              );
              return prevState;
            }

            let referenceMemberData = addOnDetails[referenceMemberKey];

            if (Array.isArray(referenceMemberData)) {
              members.forEach((member) => {
                if (
                  member !== referenceMemberKey &&
                  Array.isArray(addOnDetails[member])
                ) {
                  addOnDetails[member] = addOnDetails[member].map(
                    (entry, index) => {
                      let updatedEntry = { ...entry };

                      if (
                        referenceMemberData[index] &&
                        typeof referenceMemberData[index] === "object"
                      ) {
                        Object.keys(referenceMemberData[index]).forEach(
                          (key) => {
                            if (
                              Object.prototype.hasOwnProperty.call(
                                updatedEntry,
                                key
                              )
                            ) {
                              updatedEntry[key] =
                                referenceMemberData[index][key];
                            }
                          }
                        );
                      }

                      return updatedEntry;
                    }
                  );
                }
              });
            }
          }

          updatedFormData[coverName].addOnDetails = addOnDetails;
        }

        return updatedFormData;
      });
    } else if (
      dynamicFormData?.productName === "Activ Secure" &&
      dynamicFormData?.memberPolicyType === "Multi Individual"
    ) {
      setDynamicFormData((prevState) => {
        let updatedFormData = { ...prevState };

        if (
          updatedFormData?.[coverName]?.addOnDetails &&
          typeof updatedFormData[coverName].addOnDetails === "object"
        ) {
          let addOnDetails = { ...updatedFormData[coverName].addOnDetails };

          let members = Object.keys(addOnDetails).filter((member) =>
            Array.isArray(addOnDetails[member])
          );

          members.forEach((memberKey) => {
            addOnDetails[memberKey] = addOnDetails[memberKey].map((entry) => {
              let updatedEntry = { ...entry };

              if (
                Object.prototype.hasOwnProperty.call(
                  updatedEntry,
                  "memberCheckbox"
                )
              ) {
                updatedEntry.memberCheckbox = value; // true/false from toggle
              }

              return updatedEntry;
            });
          });

          updatedFormData[coverName].addOnDetails = addOnDetails;
        }

        return updatedFormData;
      });
    }
  };

  global.setForAllOtherMember = (arg) => {
    let [value, coreControl, coverName, member] = arg;
    // console.log(
    //   "inside setForAllOtherMember",
    //   value,
    //   coreControl,
    //   coverName,
    //   member
    // );

    if (coverName && dynamicFormData?.memberPolicyType === "Family Floater") {
      setDynamicFormData((prevState) => {
        let updatedFormData = { ...prevState };

        if (
          updatedFormData?.[coverName]?.addOnDetails &&
          typeof updatedFormData[coverName].addOnDetails === "object"
        ) {
          let addOnDetails = { ...updatedFormData[coverName].addOnDetails };
          let members = Object.keys(addOnDetails).filter((m) =>
            Array.isArray(addOnDetails[m])
          );

          if (members.length > 0) {
            members.forEach((m) => {
              if (m !== member && Array.isArray(addOnDetails[m])) {
                addOnDetails[m] = addOnDetails[m].map((entry) => {
                  let updatedEntry = { ...entry };

                  if (
                    Object.prototype.hasOwnProperty.call(
                      updatedEntry,
                      "addOnSumInsured"
                    )
                  ) {
                    updatedEntry["addOnSumInsured"] = value;
                  }
                  if (
                    Object.prototype.hasOwnProperty.call(
                      updatedEntry,
                      "roomType"
                    )
                  ) {
                    updatedEntry["roomType"] = value;
                  }

                  return updatedEntry;
                });
              }
            });
          }

          updatedFormData[coverName].addOnDetails = addOnDetails;
        }

        return updatedFormData;
      });
    }
  };

  const initializeForm = (control, parentControl, grandParentControl) => {
    if (
      [
        "text",
        "email",
        "password",
        "number",
        "date",
        "custom-radio",
        "summary",
        "boldtext",
        "questionnaireSummary",
        "customizeSelect",
      ].includes(control.type) &&
      control.methodName
    ) {
      if (control?.type === "boldtext") {
        console.log(control, "Bold Text Control------>: ");
        setTimeout(() => {
          resolveMethod(control.methodName, control);
        }, 0);
      } else resolveMethod(control.methodName, control);
    }

    if (
      control?.name === "agentId" &&
      AgentPortabilityAndCategoryDetails()?.isSourcingEmployee &&
      Number(partnerId) == 53
    ) {
      control.visible = false;
    }
    if (
      dynamicFormData?.productName === "Activ Secure" &&
      grandParentControl?.subControls
    ) {
      setTimeout(() => {
        if (
          control?.postControlCreationMethod == "getSumInsured" ||
          control?.postControlCreationMethod == "setSIValues"
        ) {
          // console.log("Activ Secure - setSIValues");
          resolveMethod(
            control.postControlCreationMethod,
            control,
            parentControl,
            grandParentControl
          );
        } else if (control?.name == "memberCheckbox") {
          resolveMethod(
            control.postControlCreationMethod,
            control,
            parentControl,
            grandParentControl
          );
        }
      }, 0);
    } else if (control.postControlCreationMethod) {
      setTimeout(() => {
        resolveMethod(
          control.postControlCreationMethod,
          control,
          parentControl,
          grandParentControl
        );
      }, 0);
    }
    // * Below if block is to hide the accidentPlus cover in active secure if not allowed in api
    if (
      control?.name === "accidentPlus" &&
      !AgentPortabilityAndCategoryDetails()?.isAccidentPlusEnabled
    ) {
      control.visible = false;
    }
    // * Added customizeSelect for FLS login UI.
    if (
      (control.type === "select" || control?.type === "customizeSelect") &&
      control.options
    ) {
      // Call the method to get all options if defined and options array is empty
      if (control.getAllOption && control.options.length === 0) {
        if (parentControl) {
          resolveMethod(control.getAllOption, control, parentControl);
        } else resolveMethod(control.getAllOption, control);
      }
      if (
        control?.name === "memberGender" &&
        !Object.keys(control).includes("visible")
      ) {
        control.visible = true;
      }
      if (
        control?.name === "typeOfBusiness" &&
        AgentPortabilityAndCategoryDetails()?.isPortabilityRestricted
      ) {
        control.disabled = true;
      }
      // If the control's value is empty, set it based on the selected options
      if (control.value === "") {
        // Set control value if any option is selected
        if (control.options.length > 0) {
          const selectedOption = control.options.find(
            (option) => option.selected
          );
          const dynamicValue = dynamicFormData?.[control?.name];

          control.value =
            dynamicValue !== undefined && dynamicValue !== ""
              ? dynamicValue
              : selectedOption
              ? selectedOption.id
                ? JSON.stringify(selectedOption)
                : selectedOption.value
              : control.value;
        }

        if (control.methodName) {
          if (parentControl && grandParentControl) {
            resolveMethod(
              control.methodName,
              control,
              parentControl,
              grandParentControl
            );
          } else resolveMethod(control.methodName, control);
        }
      }
    }

    // * For ABHG employee
    if (
      AgentPortabilityAndCategoryDetails()?.isAbhiEmployeeRequired === false
    ) {
      if (control?.name === "isAbhiEmployee" && control?.visible === true) {
        control.visible = false;
      }
    }
  };
  global.changeSectionVisibility = (sectionName, visibility) => {
    setFormJsonData((prevState) => {
      return {
        ...prevState,
        formSections: prevState.formSections.map((section) => {
          if (section.sectionTitle === sectionName) {
            return {
              ...section,
              visible: visibility,
            };
          }
          return section;
        }),
      };
    });
  };

  useEffect(() => {
    // if (initializeFormFlag) {
    console.log(
      formJsonData,
      "<<<<------initializeFormFlag is true, initializing form controls---->>>"
    );
    formJsonData?.formSections.forEach((section) => {
      // * HIDE the Section if no member has chosen chronic condition
      if (section?.sectionTitle.includes("Chronic")) {
        const memberChronicCondition =
          dynamicFormData?.insuredMemberDetails.find(
            (member) =>
              member.chronicDiseases &&
              Object.entries(member.chronicDiseases)
                .filter(([key]) => key !== "HighBMI")
                .some(([, value]) => value === true)
          );
        if (
          !memberChronicCondition &&
          dynamicFormData?.memberPolicyType == "Family Floater"
        ) {
          global.changeSectionVisibility(section?.sectionTitle, false);
        } else if (
          !memberChronicCondition &&
          dynamicFormData?.memberPolicyType == "Multi Individual"
        ) {
          // Hide if no one has chronic diseases
          global.changeSectionVisibility(section?.sectionTitle, false);
        }
      }

      section.formControls.forEach((control) => {
        initializeForm(control);
        if (control.dependentControls) {
        }
        if (control.dynamicControls) {
          control.dynamicControls[0].forEach((control) => {
            initializeForm(control);
          });
          // if (section.sectionTitle === "Leads") members = [];
          if (formJsonData?.formTitle !== "Leads")
            appendForm(dynamicFormData?.insuredMemberDetails);
          setTimeout(() => {
            control.dynamicControls[0].forEach((ctrl) => {
              if (ctrl?.innerArrayControl) {
                ctrl?.innerArrayControl?.forEach((innerCtrls, idx) => {
                  if (idx > 0) {
                    innerCtrls?.forEach((innerCtrl) => {
                      initializeForm(innerCtrl, ctrl);
                    });
                  }
                });
              }
            });
          }, 0);
        }
        if (control.subControls) {
          appendForm(dynamicFormData?.insuredMemberDetails);

          setTimeout(() => {
            control.subControls.forEach((sub) => {
              sub.innerSubControls?.forEach((innerSub) => {
                innerSub.coreControls?.forEach((core) => {
                  if (innerSub?.name !== "demoType") {
                    initializeForm(core, innerSub, control);
                  }
                });
              });
            });
          }, 0);

          if (
            (control.name == "chronicCare" ||
              control.name == "chronicManagement") &&
            control?.visible &&
            dynamicFormData["isChronicCare"] !== "Y"
          ) {
            global.changeControlVisibility(control?.name, false);
          }
        }
      });
    });
    if (formJsonData.formTitle == "Insurance Details") {
      // setHospiCashData({
      //   familyGroup: dynamicFormData?.familyGroup,
      //   selectedFamilyMembers: dynamicFormData?.selectedFamilyMembers,
      //   hospiCashSelected: dynamicFormData?.hospiCashSelected,
      //   hospiCashTab: dynamicFormData?.hospiCashTab,
      // });
    }
  }, [formJsonData?.formTitle]);

  global.resetInsuredMembers = (control, planType) => {
    console.log("resetInsuredMembers called with control: ", control, planType);
    setSelectedFamilyPair([]);
    setFamilyPair("");
    setKidCount(0);
    if (planType === "Multi Individual") {
      console.log("alkdjljk-----");
      try {
        // this.changeMainFormDependentControls(control, false);

        setDynamicFormData((prev) => {
          return {
            ...prev,
            insuredMembers: "",
            insuredMemberDetails: [],
            numberOfInsuredMembers: 0,
          };
        });

        setFormJsonData((prevState) => {
          return {
            ...prevState,
            formSections: prevState?.formSections?.map((section) => {
              if (section.sectionTitle == "Insured Member Details") {
                section.formControls[0].visible = true;

                if (section.formControls[1]) {
                  section.formControls[1].visible = false;
                  while (section.formControls[1].dynamicControls.length > 1) {
                    section.formControls[1].dynamicControls.pop();
                  }
                }
                section.visible = false;
                return {
                  ...section,
                };
              }
              return section;
            }),
          };
        });
      } catch (error) {
        console.log("Error in resetInsuredMembers: ", error.message);
      }
    } else if (planType === "Family Floater") {
      // this.changeMainFormDependentControls(control, true);
      setDynamicFormData((prev) => {
        return {
          ...prev,
          insuredMembers: "",
          insuredMemberDetails: [],
          numberOfInsuredMembers: 0,
        };
      });

      setFormJsonData((prevState) => {
        return {
          ...prevState,
          formSections: prevState?.formSections?.map((section) => {
            if (
              section?.sectionTitle === "Insured Member Details" &&
              Array.isArray(section.formControls)
            ) {
              const newFormControls = [...section.formControls];

              if (newFormControls[0]) {
                newFormControls[0] = {
                  ...newFormControls[0],
                  visible:
                    dynamicFormData?.productName === "Activ Fit Preferred"
                      ? true
                      : false,
                  dynamicControls: Array.isArray(
                    newFormControls[0].dynamicControls
                  )
                    ? [newFormControls[0].dynamicControls[0]]
                    : [],
                };
              }

              if (newFormControls[1]) {
                newFormControls[1] = {
                  ...newFormControls[1],
                  visible: true,
                };
              }

              return {
                ...section,
                formControls: newFormControls,
                visible: false,
              };
            }

            return section;
          }),
        };
      });
    } else {
      if (control.dependentControls)
        // this.changeMainFormDependentControls(control, false, control.name);

        setFormJsonData((prevState) => {
          return {
            ...prevState,
            formSections: prevState?.formSections?.map((section) => {
              if (
                section.sectionTitle === "Insured Member Details" &&
                Array.isArray(section.formControls)
              ) {
                const newFormControls = [...section.formControls];

                if (newFormControls[0]) {
                  newFormControls[0].visible = false;

                  if (Array.isArray(newFormControls[0].dynamicControls)) {
                    while (newFormControls[0].dynamicControls.length > 1) {
                      newFormControls[0].dynamicControls.pop();
                    }
                  }
                }

                if (newFormControls[1]) {
                  newFormControls[1].visible = false;

                  if (Array.isArray(newFormControls[1].dynamicControls)) {
                    while (newFormControls[1].dynamicControls.length > 1) {
                      newFormControls[1].dynamicControls.pop();
                    }
                  }
                }

                return {
                  ...section,
                  formControls: newFormControls,
                };
              }

              return section;
            }),
          };
        });
    }
  };

  global.handlePolicyTypeChange = (type) => {
    let value = type[1];
    if (type[1]?.value) {
      // ! changed 0 to 1
      value = type[1].value;
    } else if (type[0]?.value) {
      value = type[0].value;
    } else if (!value) {
      value = type[0];
    }
    handleFormDataChangeFunction("memberPolicyType", value);
    // ! Added below line to avoid member not coming in Global Health Secure for resume journey

    const { productType, productVariant, insuredMembers } =
      dynamicFormData || {};

    const hasAnyInsuredMember = Object.values(insuredMembers || {}).some(
      Boolean
    );

    const isSpecialProduct =
      productType === "GHS" ||
      productType === "AS" ||
      productVariant === "Preferred 1";

    const shouldProceed =
      (!isSpecialProduct && !hasAnyInsuredMember) ||
      (!["GHS", "AS"].includes(productType) &&
        productVariant !== "Preferred 1");

    console.log("handlePolicyTypeChange called with type:------------>", type);
    if (!shouldProceed) {
      console.log("shouldProceed is false, resetting insuredMemberDetails");
      setFormJsonData((prevState) => {
        return {
          ...prevState,
          formSections: prevState?.formSections?.map((section) => {
            if (section.sectionTitle == "Insured Member Details") {
              section.formControls[0].visible = true;
              section.visible = true;
              return {
                ...section,
              };
            }
            return section;
          }),
        };
      });

      return;
    }

    setValidationMessages((prevState) => ({
      ...prevState,
      insuredMemberDetails: [],
    }));

    formJsonData?.formSections?.forEach((section) => {
      const targetControl = section?.formControls?.find(
        (formControl) => formControl.name === "memberPolicyType"
      );

      console.log("targetControl----->", targetControl);
      if (targetControl) {
        global.resetInsuredMembers(targetControl, value);
        // Call other necessary functions if required
        // getProposerRelationship();
      }
    });

    // Update the form data with the new policy type
  };

  const handleFormDataChangeFunction = (name, value) => {
    // const updatedState = updateStateRecursively(dynamicFormData, name, value);

    // setDynamicFormData(updatedState);

    setDynamicFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    setValidationMessages((prevErrors) => ({ ...prevErrors, [name]: false }));

    // console.log("handleFormDataChangeFunction--->", value);
  };

  useEffect(() => {
    const { productType, productVariant, insuredMembers } =
      dynamicFormData || {};

    const hasAnyInsuredMember = Object.values(insuredMembers || {}).some(
      Boolean
    );

    const isSpecialProduct =
      productType === "GHS" ||
      productType === "AS" ||
      productVariant === "Preferred 1";

    const shouldProceed =
      (isSpecialProduct && !hasAnyInsuredMember) ||
      (!["GHS", "AS"].includes(productType) &&
        productVariant !== "Preferred 1");

    // getProposerRelationship();

    if (dynamicFormData?.memberPolicyType && shouldProceed) {
      // setIsResumeJourney(false);
      getProposerRelationship();
    }
  }, [dynamicFormData?.memberPolicyType]);
  useEffect(() => {
    if (dynamicFormData?.memberDobProposer) {
      const age = calculateAge(dynamicFormData?.memberDobProposer);
      handleFormDataChangeFunction("memberAgeProposer", age.toString());
    }
  }, [dynamicFormData?.memberDobProposer]);

  const renderMemberDetailsItem = ({ item, index }) => (
    <View key={item.id} style={{ marginVertical: 8 }}>
      <CheckBoxInput
        checked={checkedStates[index]}
        // setChecked={handleCheckBoxChange}
        item={item}
      />
    </View>
  );

  global.alterOccupationAndNatureOfDuty = async (props) => {
    const value = props[0];
    let control = props[1];
    const coverName = props[2];
    const member = props[3];
    const key = control?.name;
    const memberOccupation = jsonParse(value, "name");
    let matchingOption = false;

    if (
      memberOccupation.toLowerCase().includes("house") ||
      memberOccupation === "Retired" ||
      memberOccupation == "STUDENT"
    ) {
      let coreControl = {};
      formJsonData?.formSections?.forEach((section) => {
        section?.formControls?.forEach((control) => {
          if (control?.name === coverName) {
            control?.subControls?.forEach((subControl) => {
              if (subControl?.name === "addOnDetails") {
                subControl?.innerSubControls?.forEach((innerArray) => {
                  if (innerArray?.name === member) {
                    innerArray?.coreControls?.forEach((coreControlItem) => {
                      if (coreControlItem?.name === "occupationRisk") {
                        const coreControlItemCopy =
                          _.cloneDeep(coreControlItem);
                        coreControl = coreControlItemCopy;
                      }
                    });
                  }
                });
              }
            });
          }
        });
      });

      const matchingOption = coreControl.options.find((option) =>
        memberOccupation.toLowerCase() === "house wife/husband"
          ? option.name.toLowerCase() === "housewife"
          : option.name.toLowerCase() === memberOccupation.toLowerCase()
      );

      if (matchingOption) {
        const riskValue = JSON.stringify(matchingOption);
        // console.log(riskValue, "riskvalue");
        setDynamicFormData((prev) => {
          const currentMemberData =
            prev[coverName]?.addOnDetails?.[member] || [];

          const updatedMemberData = currentMemberData.map((item) => {
            if (item.hasOwnProperty("occupationRisk")) {
              return { ...item, occupationRisk: riskValue };
            }
            return item;
          });

          return {
            ...prev,
            [coverName]: {
              ...prev[coverName],
              addOnDetails: {
                ...prev[coverName]?.addOnDetails,
                [member]: updatedMemberData,
              },
            },
          };
        });
      }
    } else {
      setDynamicFormData((prev) => {
        const currentMemberData = prev[coverName]?.addOnDetails?.[member] || [];

        const updatedMemberData = currentMemberData.map((item) => {
          if (item.hasOwnProperty("occupationRisk")) {
            return { ...item, occupationRisk: "" };
          }
          return item;
        });

        return {
          ...prev,
          [coverName]: {
            ...prev[coverName],
            addOnDetails: {
              ...prev[coverName]?.addOnDetails,
              [member]: updatedMemberData,
            },
          },
        };
      });
    }
  };

  global.getSumInsured = async (props) => {
    console.log(props, "hey getSumInsured 2");

    let value = null;
    let control = null;
    let coverName = null;
    let member = null;
    let isPostControlMethod = false;

    if (props?.length === 4) {
      value = props[0];
      control = props[1];
      coverName = props[2];
      member = props[3];
    }
    if (!control || !coverName) return;

    if (value != null) {
      try {
        value = JSON.parse(value)?.name;
      } catch (err) {
        console.error("Failed to parse value:", value);
      }
    } else {
      value = control?.name === "accidentPlus" ? "P4" : "P1";
      isPostControlMethod = true;
    }

    let proposer = null;
    const memberWithIncome = dynamicFormData?.insuredMemberDetails?.find(
      (m) => m?.annualIncome !== ""
    );

    if (memberWithIncome) {
      proposer = memberWithIncome?.relation;
    }

    if (isPostControlMethod === false) {
      if (member === proposer) {
        let updatedCover = _.cloneDeep(dynamicFormData?.[coverName]);

        const updatedAddOnDetails = Object.fromEntries(
          Object.entries(updatedCover?.addOnDetails)?.map(
            ([memberKey, memberValue]) => {
              if (memberKey !== proposer) {
                return [
                  memberKey,
                  memberValue?.map((ctrl) => {
                    if (ctrl.hasOwnProperty("plan")) {
                      return {
                        ...ctrl,
                        plan: "",
                      };
                    }
                    return ctrl;
                  }),
                ];
              }
              return [memberKey, memberValue];
            }
          )
        );

        updatedCover.addOnDetails = updatedAddOnDetails;

        setDynamicFormData((prev) => ({
          ...prev,
          [coverName]: updatedCover,
        }));
      } else {
        let coverData = _.cloneDeep(dynamicFormData?.[coverName]);
        let proposerPlan = coverData.addOnDetails?.[proposer]?.find(
          (item) => item?.plan
        )?.plan;
        if (isJsonObject(proposerPlan)) {
          proposerPlan = jsonParse(proposerPlan, "name");
        }
        if (proposerPlan && proposerPlan !== value) {
          Toast.show({
            type: "error",
            position: "bottom",
            text1: "Please select the same plan as chosen by the Proposer.",
            visibilityTime: 3000,
            bottomOffset: 100,
            swipeable: false,
          });
          setTimeout(() => {
            updateAddCovers(coverName, "plan", "", member);
          }, 0);
          return;
        }
      }
    }
    let annualIncome = null;
    let isEarning = 0;
    let memberAge = 0;
    let selfAnnualIncome = null;

    if (member !== "Self") {
      dynamicFormData?.insuredMemberDetails.forEach((member) => {
        if (member?.relation === "Self") {
          selfAnnualIncome = Number(member?.annualIncome);
        }
      });
    }
    dynamicFormData?.insuredMemberDetails.forEach((m) => {
      if (m.relation == member) {
        if (m.annualIncome != "" && Number(m.annualIncome) >= 8334) {
          annualIncome = Number(m.annualIncome);
          isEarning = 1;
          memberAge = m.memberAge;
        } else {
          annualIncome = selfAnnualIncome;
          isEarning = 0;
          memberAge = m.memberAge;
        }
      }
    });

    let occupationObj = dynamicFormData?.[coverName]?.addOnDetails?.[
      member
    ]?.find((item) => item?.occupation);
    let selectedOccupationRiskObj = dynamicFormData?.[
      coverName
    ]?.addOnDetails?.[member]?.find((item) => item?.occupationRisk);

    occupationObj = _.cloneDeep(occupationObj);
    selectedOccupationRiskObj = _.cloneDeep(selectedOccupationRiskObj);

    const occupation = jsonParse(occupationObj?.occupation, "name");
    const occupationRiskId = jsonParse(
      selectedOccupationRiskObj?.occupationRisk,
      "id"
    );

    const requestBody = {
      coverType: coverName || "",
      planType: value === "PA Premier" ? "P5" : value || "",
      productId: productId?.toString() || "",
      agentCode: AgentCodeState(),
      annualIncome: annualIncome || null,
      occupation: occupation || null,
      relation: member,
      riskClass: occupationRiskId || null,
      IsEarning: isEarning || 0,
      memberAge: memberAge || 0,
      partnerId: partnerId?.toString(),
    };

    try {
      setOverlayLoading(true);
      const response = await getSumInsuredList(requestBody);

      if (response?.isSuccess && Array.isArray(response.data?.siList)) {
        let defaultValue = null;
        defaultValue =
          value === "PA Premier"
            ? response?.data.siList[response?.data.siList.length - 1].value
            : response?.data.siList[0].value;

        const updatedFormJsonData = _.cloneDeep(formJsonData);
        const updatedDynamicFormData = _.cloneDeep(dynamicFormData);

        // Update `sumInsuredOptions` in formJsonData
        const formSections = updatedFormJsonData?.formSections || [];
        for (const section of formSections) {
          const controls = section?.formControls || [];
          // console.log(controls, "controls");
          for (const ctrl of controls) {
            if (ctrl.name === coverName) {
              const subControl = ctrl?.subControls || [];
              for (const subCtrl of subControl) {
                let innerSubControl = subCtrl?.innerSubControls || [];
                for (const innerCtrl of innerSubControl) {
                  const addOnSumInsuredCtrl =
                    innerCtrl?.name === member &&
                    innerCtrl?.coreControls?.find(
                      (sc) => sc.name === "addOnSumInsured"
                    );

                  const selfAddOnSumInsured = dynamicFormData?.[
                    coverName
                  ]?.addOnDetails?.["Self"]?.find(
                    (item) => item?.addOnSumInsured
                  )?.addOnSumInsured;

                  if (
                    member !== "Self" &&
                    selfAddOnSumInsured &&
                    addOnSumInsuredCtrl
                  ) {
                    addOnSumInsuredCtrl.options = response.data.siList
                      ?.filter((item) => item?.value <= selfAddOnSumInsured)
                      ?.map((item) => ({
                        name: item?.name,
                        label: item?.label,
                        value: item?.value,
                      }));
                    defaultValue =
                      addOnSumInsuredCtrl?.options[0]?.value ??
                      Number(selfAddOnSumInsured);
                  } else if (addOnSumInsuredCtrl) {
                    addOnSumInsuredCtrl.options = response.data.siList.map(
                      (item) => ({
                        name: item?.name,
                        label: item?.label,
                        value: item?.value,
                      })
                    );
                  }
                }
              }
            }
          }
        }

        updateAddCovers(coverName, "addOnSumInsured", defaultValue, member);

        // Set updated formJsonData
        setFormJsonData(updatedFormJsonData);

        // *Optionally reset the current value in dynamicFormData if needed
        // if (updatedDynamicFormData?.insuredMemberDetails) {
        //   updatedDynamicFormData.insuredMemberDetails =
        //     updatedDynamicFormData.insuredMemberDetails.map((m) => {
        //       if (m.relation === member) {
        //         return {
        //           ...m,
        //           [coverName]: {
        //             ...m[coverName],
        //             addOnSumInsured: "", // Reset or update as needed
        //           },
        //         };
        //       }
        //       return m;
        //     });
        //   setDynamicFormData(updatedDynamicFormData);
        // }
      }
      setOverlayLoading(false);
    } catch (error) {
      setOverlayLoading(false);
      console.error("Error fetching sum insured list:", error);
    }
  };

  return (
    <>
      <FormProgressHeader
        currentBar={formIndex}
        totalBars={formSequence?.length}
        currentBarHeader={formSequence[formIndex]?.formName}
      />
      {pageLoading ? (
        <Loader loading={pageLoading} text={`Loading...`} />
      ) : (
        <>
          {formJsonData?.formSections[formIndex]?.sectionTitle ===
            "Insured Member Details" && (
            <>
              <FlatList
                data={formMemberData}
                keyExtractor={(item) => item.id}
                renderItem={renderMemberDetailsItem}
                showsVerticalScrollIndicator={false}
                removeClippedSubviews={false}
              />
            </>
          )}
          <ScrollView
            showsVerticalScrollIndicator={false}
            onScroll={handleScroll}
            scrollEventThrottle={16}
            keyboardDismissMode="on-drag"
            ref={scrollViewRef}
          >
            <View style={{ gap: 16, marginBottom: 36 }}>
              {formJsonData.formSections.map((item, index) => {
                let sectionStyle = [
                  {
                    gap: 16,
                  },
                ];
                let isVisible = item?.visible ?? true;

                if (item?.sectionTitle === "Bottom Section") {
                  isVisible = false;
                }

                return (
                  isVisible && (
                    <View style={{ gap: 16 }}>
                      <View>
                        <Text style={styles.title}>{item?.sectionTitle}</Text>
                      </View>
                      <View style={sectionStyle}>
                        {item?.formControls?.map((item, index) => {
                          const isVisible =
                            item?.type === "image" ||
                            item?.type === "combinedCheckbox"
                              ? item?.visible ?? true
                              : item?.type === "custom-radio"
                              ? true
                              : item?.visible;
                          const value = dynamicFormData[item.name];
                          const isRequired = item.validators?.some(
                            (validator) => {
                              return validator.validatorName == "required";
                            }
                          );
                          const errorMessage =
                            validationMessages[item.name]?.message ||
                            item.validators?.find((v) => v.required)?.message;
                          const hasError = validationMessages[item.name];
                          const shakeAnim = hasError
                            ? shakeAnimation
                            : new Animated.Value(0);

                          return (
                            isVisible && (
                              <RenderInput
                                //   ref={(el) => (inputRefs.current[item?.name] = el)}
                                key={index}
                                item={{
                                  ...item,
                                  value: "",
                                  value: dynamicFormData[item.name],
                                  required: isRequired,
                                  message: errorMessage,
                                }}
                                onChange={handleFormDataChangeFunction}
                                shakeAnimation={shakeAnim}
                                hasError={hasError}
                                scrollOffset={scrollOffset}
                                setFormData={setDynamicFormData}
                                formData={dynamicFormData}
                                proposerOccupationData={proposerOccupationData}
                                // images={images}
                                // bankNames={bankNames}
                                // bankCity={bankCity}
                                // bankBranch={bankBranch}
                                // juspayUrl={juspayUrl}
                                // handleFileUpload={handleFileUpload}
                                selectedBtn={selectedBtn}
                                setSelectedBtn={setSelectedBtn}
                                setOpenBottomSheet={setOpenBottomSheet}
                                showOverlay={showOverlay}
                                allErrors={validationMessages}
                                setValidationMessages={setValidationMessages}
                                setOverlayLoading={setOverlayLoading}
                                // selectedFile={selectedFile}
                                updateAddCovers={updateAddCovers}
                                premiumLoading={premiumLoading}
                                // selectedTab={selectedTab}
                                // setSelectedTab={setSelectedTab}
                                formIndex={formIndex}
                                covers={covers}
                                selectedPremiumAmount={selectedPremiumAmount}
                                // hospiCashData={hospiCashData}
                                // setHospiCashData={setHospiCashData}
                                setFormJsonData={setFormJsonData}
                                // updateChronicQuestions={updateChronicQuestions}
                                // userQuestion={userQuestion}
                                formJsonData={formJsonData}
                                familyPair={familyPair}
                                setFamilyPair={setFamilyPair}
                                selectedFamilyPair={selectedFamilyPair}
                                setSelectedFamilyPair={setSelectedFamilyPair}
                                kidCount={kidCount}
                                setKidCount={setKidCount}
                                partnerId={partnerId}
                                productId={productId}
                              />
                            )
                          );
                        })}
                      </View>
                    </View>
                  )
                );
              })}
            </View>
          </ScrollView>
          {formJsonData.formSections[
            formJsonData?.formSections.length - 1
          ]?.formControls.map((control) => {
            if (control?.visible == true) {
              if (control?.type == "button" && control?.name != "back") {
                return (
                  <View style={{ marginBottom: 10 }}>
                    <GenericButton
                      title={control?.label}
                      onPress={() => {
                        if (
                          control?.methodName &&
                          global[control?.methodName]
                        ) {
                          console.log("method name:::: ", control?.methodName);
                          global[control?.methodName]?.(control);
                        } else {
                          console.log(
                            "Method not found, performing fallback",
                            control?.methodName
                          );
                          handleSubmit();
                        }
                      }}
                      disabled={control?.disabled}
                      disabledBackgroundColor="#767D93"
                    />
                  </View>
                );
              }
            }
            return null;
          })}
        </>
      )}
      <CommonBottomSheet
        props={{
          openModal: openBottomSheet,
          setOpenModal: setOpenBottomSheet,
          disableBackgroundClose: true,
          isGoBackButton: true,
          crossButtonFunction: () => {
            formJsonData.formSections.map((section) => {
              section.formControls.map((control) => {
                if (control.name == selectedControlName) {
                  if (control.type == "questionnaire") {
                    let errors = validateHealthAndLifestyleFormData(
                      dynamicFormData[control?.name],
                      control?.subControls
                    );
                    if (Object.keys(errors).length !== 0) {
                      setErrors(errors);
                      return;
                    } else {
                      setErrors({});
                    }
                    setOpenBottomSheet(false);
                    return;
                  } else {
                    let errors = validateNonQuestionnaireFormData(
                      dynamicFormData[control?.name],
                      control?.subControls || []
                    );
                    if (Object.keys(errors).length !== 0) {
                      setErrors(errors);
                      return;
                    } else {
                      setErrors({});
                    }

                    // Step 1: Save addOnId
                    const addOnId = dynamicFormData[control?.name]?.addOnId;

                    // Step 2: Get selected members
                    const membersArray = Object.entries(
                      dynamicFormData[control?.name]?.addOnDetails || {}
                    )
                      .filter(
                        ([key, value]) =>
                          Array.isArray(value) &&
                          value[0]?.memberCheckbox === true
                      )
                      .map(([key]) => key);

                    // Step 3: Get Matching members
                    const matchingMembers = membersArray.filter((member) =>
                      (covers?.[member] || []).some(
                        (cover) => cover?.coverId === addOnId
                      )
                    );

                    // Step 4: Find unmatched member in dynamicFormData
                    const unmatchedMembers = membersArray?.filter(
                      (member) =>
                        !(covers?.[member] || []).some(
                          (cover) => cover?.coverId === addOnId
                        )
                    );

                    const unselectedMembers = Object.keys(covers || {}).filter(
                      (member) => {
                        return (covers?.[member] || []).some(
                          (cover) =>
                            cover?.coverId === addOnId &&
                            !membersArray.includes(member)
                        );
                      }
                    );
                    if (unmatchedMembers?.length > 0) {
                      let formattedMembers = "";
                      if (unmatchedMembers.length === 1) {
                        formattedMembers = unmatchedMembers[0];
                      } else if (unmatchedMembers.length === 2) {
                        formattedMembers = `${unmatchedMembers[0]} and ${unmatchedMembers[1]}`;
                      } else if (unmatchedMembers.length > 2) {
                        formattedMembers = `${unmatchedMembers
                          .slice(0, -1)
                          .join(", ")} and ${unmatchedMembers.slice(-1)}`;
                      }

                      const text1 = `Please click Done Button or deselect ${formattedMembers}.`;
                      Toast.show({
                        type: "error",
                        position: "bottom",
                        text1: text1,
                        visibilityTime: 3000,
                        bottomOffset: 100,
                        swipeable: false,
                      });
                      return;
                    }
                    if (unselectedMembers?.length > 0) {
                      let formattedMembers = "";
                      if (unselectedMembers.length === 1) {
                        formattedMembers = unselectedMembers[0];
                      } else if (unselectedMembers.length === 2) {
                        formattedMembers = `${unselectedMembers[0]} and ${unselectedMembers[1]}`;
                      } else if (unselectedMembers.length > 2) {
                        formattedMembers = `${unselectedMembers
                          .slice(0, -1)
                          .join(", ")} and ${unselectedMembers.slice(-1)}`;
                      }

                      const text1 = `Please click Done Button or select the ${
                        unselectedMembers.length > 1 ? "members" : "member"
                      } ${formattedMembers} again.`;
                      Toast.show({
                        type: "error",
                        position: "bottom",
                        text1: text1,
                        visibilityTime: 3000,
                        bottomOffset: 100,
                        swipeable: false,
                      });
                      return;
                    }

                    let selectedMembers = Object.values(
                      dynamicFormData[control?.name]?.["addOnDetails"] ?? {}
                    )
                      ?.map((member) => member[0]?.["memberCheckbox"])
                      .filter((val) => val === true).length;
                    if (!selectedMembers) {
                      updateAddCovers(control?.name, "addOnCover", false);
                      if (control?.dependentAddOnControls)
                        // changeAddOnDependentControl(control, false); //! add this line to reset dependent addoncontrols
                        global.modifyCoversOfAS(control?.name, false);
                    }

                    // updateAddCovers(selectedControlName, "addOnCover", false);
                    setOpenBottomSheet(false);
                  }
                } else if (control?.dynamicControls) {
                  control?.dynamicControls?.map((dynamicControl) => {
                    dynamicControl?.map((control) => {
                      if (control.name === selectedControlName) {
                        setOpenBottomSheet(false);
                        return;
                      }
                      return null;
                    });
                    return null;
                  });
                }
              });
            });
          },
        }}
      >
        {formJsonData.formSections.map((section) => {
          return section.formControls.map((control) => {
            if (control.name == selectedControlName) {
              if (control.type == "questionnaire") {
                return (
                  // <HealthAndLifestyleContent
                  //   name={control?.name}
                  //   subControls={control?.subControls}
                  //   setFormData={setDynamicFormData}
                  //   formData={dynamicFormData}
                  //   errors={errors}
                  //   setErrors={setErrors}
                  //   setFormJsonData={setFormJsonData}
                  //   setOpenBottomSheet={setOpenBottomSheet}
                  //   updateProductQuestions={updateProductQuestions}
                  //   shakeAnimation={shakeAnimation}
                  //   validateHealthAndLifestyleFormData={
                  //     validateHealthAndLifestyleFormData
                  //   }
                  // />
                  <Text>Need to add HealthAndLifestyleContent</Text>
                );
              } else if (control.type == "combinedCheckbox") {
                // console.log(control.name, " ==---==--=--\n\n");
                return (
                  <AddCovers
                    name={control?.name}
                    subControls={control?.subControls}
                    setFormData={setDynamicFormData}
                    formData={dynamicFormData}
                    errors={errors}
                    coversValidations={coversValidations}
                    setCoversValidations={setCoversValidations}
                    setFormJsonData={setFormJsonData}
                    setOpenBottomSheet={setOpenBottomSheet}
                    handleFormDataChangeFunction={handleFormDataChangeFunction}
                    updateAddCovers={updateAddCovers}
                    covers={covers}
                    setCovers={setCovers}
                    setChronicDiseases={setChronicDiseases}
                    disabledCovers={disabledCovers}
                    validationRules={control?.validationRules}
                    formJsonData={formJsonData}
                    validateNonQuestionnaireFormData={
                      validateNonQuestionnaireFormData
                    }
                    coverControl={control}
                  />
                );
              }
            }

            return null;
          });
        })}
      </CommonBottomSheet>
    </>
  );
}
