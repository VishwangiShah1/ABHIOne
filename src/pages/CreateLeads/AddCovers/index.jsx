import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  Image,
  FlatList,
  ScrollView,
  TouchableOpacity,
  Animated,
} from "react-native";
import { styles } from "./style.js";
import GenericCheckBox from "../../../components/TextInputUIs/GenericCheckBox.jsx";
import CommonBottomSheet from "../../../components/Modal/BottomSheetModal/BottomSheetModal.jsx";
import GenericButton from "../../../components/ButtonsUIs/GenericButton.jsx";
import GOLDEN_CHECK_ICON from "../../../assets/PlanDetail/GOLDEN_CHECK_ICON.svg";
import I_BUTTON_ICON from "../../../assets/PlanDetail/i_button.svg";
import {
  moderateScale,
  scale,
  verticalScale,
} from "../../../res/scaling-utils.js";
import PremiumOptionSelector from "../../../components/CreateLeads/Quote/PremiumOptionSelector/PremiumOptionSelector.jsx";
import CoverdetailsBottomSheetModal from "../../../components/TextInputUIs/CoverDetailsBottomSheetModal/index.jsx";
import ADD_MEMBER_ICON from "../../../assets/AllQuotes/AddMember.png";
import CombinedCheckbox from "../../../components/TextInputUIs/CombinedCheckbox/index.jsx";
import ProposerCheckBox from "../../../components/TextInputUIs/ProposerCheckBox.jsx";
import Toast from "react-native-toast-message";
import _ from "lodash";
import GenericInput from "../../../components/TextInputUIs/GenericInput.jsx";
import DropdownComponent from "../../../components/TextInputUIs/Dropdown/index.js";

const RenderInput = ({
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
}) => {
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

  if (!["text", "select"].includes(type)) return null;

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
      // Needs to be removed once setFormSelfMember is implemented
      // if (onChangeMethod !== "setForSelfMember") {
      // Sent insuredMemberIndex as we need it in dynamicControlsForm
      resolveMethod(onChangeMethod, name, text, item, insuredMemberIndex);
      return;
      // }
    } else {
      onChange(name, text);
    }
  };

  const renderInputComponent = () => {
    switch (type) {
      case "text":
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
      case "select":
        return (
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
                      "on Change method in dropdown"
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
                        item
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
      default:
        return null;
    }
  };

  return type != "button" ? (
    <Animated.View
      style={{ transform: [{ translateX: shakeAnimation }], width: "100%" }}
    >
      {renderInputComponent()}
      {hasError && <Text style={styles.errorText}>{message}</Text>}
    </Animated.View>
  ) : (
    renderInputComponent()
  );
};

const AddCovers = ({
  name,
  subControls,
  formData,
  setFormData,
  errors,
  coversValidations,
  setCoversValidations,
  setFormJsonData,
  setOpenCoverMembersModal,
  updateAddCovers,
  covers,
  setCovers,
  // setChronicDiseases,
  disabledCovers,
  validationRules,
  formJsonData,
  validateNonQuestionnaireFormData,
  resolveMethod,
  setIsRecalculate,
  changeMainFormDependentControls,
  changeAddOnDependentControl,
  coverControl,
  disableSelectedMembersInDependent,
}) => {
  // console.log(
  //   name,
  //   subControls,
  //   formData,
  //   setFormData,
  //   errors,
  //   coversValidations,
  //   setCoversValidations,
  //   setFormJsonData,
  //   setOpenCoverMembersModal,
  //   updateAddCovers,
  //   covers,
  //   setCovers,
  //   // setChronicDiseases,
  //   disabledCovers,
  //   validationRules,
  //   formJsonData,
  //   validateNonQuestionnaireFormData,
  //   "AddCovers"
  // );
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
      changeMainFormDependentControls(coreControl, item?.marked, member, name);
    }
  };

  const updateCoversWithSubControl = (subControl, data) => {
    // console.log("updateCoversWithSubControl-------------->", data, subControl);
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

    // if (
    //   formData?.hasOwnProperty("isChronicCare") &&
    //   formData?.isChronicCare == "Y"
    // ) {
    //   setChronicDiseases((prevDiseases) => {
    //     const updatedDiseases = { ...prevDiseases };

    //     Object.keys(data).forEach((member) => {
    //       const memberData = data[member];
    //       const memberChecked = memberData.some(
    //         (item) => item.memberCheckbox === true
    //       );

    //       if (!updatedDiseases[member]) updatedDiseases[member] = "";

    //       if (memberChecked) {
    //         let diseases = [];

    //         memberData.forEach((item) => {
    //           if (typeof item === "object" && !Array.isArray(item)) {
    //             Object.keys(item).forEach((key) => {
    //               if (item[key] === true && key !== "memberCheckbox") {
    //                 diseases.push(key);
    //               }
    //             });
    //           }
    //         });

    //         updatedDiseases[member] = diseases.join(", ");
    //       }
    //     });
    //     return updatedDiseases;
    //   });
    // }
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
      quoteData: {
        ...quoteData,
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
                    // Render coreControls if available
                    if (innerSubControl?.coreControls && innerIndex > 0) {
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
                                // console.log(
                                //   tempValue,
                                //   memberCopy,
                                //   "jhghhhjgfhhg"
                                // );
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
                                // console.log(
                                //   coreControl,
                                //   "<-----------coreControl"
                                // );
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
                        // setOpenCoverMembersModal(false);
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
                          formData[name]?.[subControl?.name]
                        );
                        if (selectedMembers) {
                          updateAddCovers(name, "addOnCover", true);
                          setIsRecalculate(true);
                          // modifyCoversOfAS(name, true);
                          if (coverControl?.dependentAddOnControls) {
                            // changeAddOnDependentControl(coverControl, true);
                            Object.entries(
                              formData[name]?.[subControl?.name]
                            )?.forEach(([member, fields]) => {
                              const checkbox = fields.find((field) =>
                                field.hasOwnProperty("memberCheckbox")
                              );
                              if (checkbox?.memberCheckbox === true) {
                                disableSelectedMembersInDependent(
                                  coverControl?.dependentAddOnControls,
                                  member,
                                  true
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
                                    false
                                  );
                                }
                              }
                            });

                            if (
                              formData?.insuredMemberDetails &&
                              selectedMembers ===
                                formData?.insuredMemberDetails?.length
                            ) {
                              changeAddOnDependentControl(coverControl, true);
                            }
                          }
                        } else {
                          // modifyCoversOfAS(name, false);
                          // console.log("else");
                          updateAddCovers(name, "addOnCover", false);
                          if (coverControl?.dependentAddOnControls) {
                            changeAddOnDependentControl(coverControl, false);
                            // Object.entries(
                            //   formData[name]?.[subControl?.name]
                            // )?.forEach(([member, fields]) => {
                            //   const checkbox = fields.find((field) =>
                            //     field.hasOwnProperty("memberCheckbox")
                            //   );
                            //   if (checkbox?.memberCheckbox !== true) {
                            //     let isMemberChecked = false;

                            //     coverControl?.dependentAddOnControls?.forEach(
                            //       (item) => {
                            //         const key = item?.dependentAddOnName;

                            //         if (formData?.hasOwnProperty(key)) {
                            //           Object.entries(
                            //             formData[key]?.[subControl?.name]
                            //           )?.forEach(
                            //             ([innerMember, innerFields]) => {
                            //               if (innerMember === member) {
                            //                 const innerCheckbox =
                            //                   innerFields.find((innerField) =>
                            //                     innerField.hasOwnProperty(
                            //                       "memberCheckbox"
                            //                     )
                            //                   );
                            //                 if (
                            //                   innerCheckbox &&
                            //                   innerCheckbox?.memberCheckbox ===
                            //                     true
                            //                 ) {
                            //                   isMemberChecked = true;
                            //                 }
                            //               }
                            //             }
                            //           );
                            //         }
                            //       }
                            //     );
                            //     if (!isMemberChecked) {
                            //       disableSelectedMembersInDependent(
                            //         coverControl?.dependentAddOnControls,
                            //         member,
                            //         false
                            //       );
                            //     }
                            //   }
                            // });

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

                        setOpenCoverMembersModal(false);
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

const AddCoversBottomSheet = (props) => {
  const {
    premiumOptions,
    checkedStates,
    setCheckedStates,
    productFeaturesJSON,
    setProductFeaturesJSON,
    onSelectingAddOns,
    productFeaturesDATA,
    setProductFeaturesDATA,
    updateAddCovers,
    errors,
    setErrors,
    validationMessages,
    setValidationMessages,
    covers,
    setCovers,
    disabledCovers,
    resolveMethod,
    changeControlVisibility,
    isRecalculate,
    setIsRecalculate,
    changeMainFormDependentControls,
  } = props;
  const getIconSource = (iconPath) => {
    switch (iconPath) {
      case "../../../../assets/logo/activeOne.svg":
        return require("../../../assets/PlanDetail/ActiveOne.png");
      default:
        return require("../../../assets/PlanDetail/ActiveOne.png");
    }
  };

  const [totalPremium, setTotalPremium] = useState("₹1,788");
  // const [selectedTab, setSelectedTab] = useState(0);
  //state for onpenig modal for  CoverDetailsBSModal
  const [openCoverDetailModal, setOpenCoverDetailModal] = useState(false);
  const [coverDetailItem, setCoverDetailItem] = useState(null);
  const [openCoverMembersModal, setOpenCoverMembersModal] = useState(false);
  const [selectedControlName, setSelectedControlName] = useState();
  const [coversValidations, setCoversValidations] = useState({});

  const handelCoverDetail = (item) => {
    // console.log("inside cover============>>>>>>>>", coverDetailItem);
    setOpenCoverDetailModal(true);
    setCoverDetailItem(item);
  };

  useEffect(() => {
    props.setPremiumAmount(
      premiumOptions[props.selectedPremiumAmountIndex]?.amount || 0
    );
  }, [props.selectedPremiumAmountIndex]);

  const options = [
    {
      id: "0",
      name: "Recommended Add-Ons",
    },
    {
      id: "1",
      name: "Super-TopUp Add-Ons",
    },
  ];

  // Initialize `checkedStates` when modal opens
  // useEffect(() => {
  //   if (props.openModal) {
  //     console.log("selectedAddOns", props.selectedAddOns);
  //     const initialStates = {};

  //     productFeaturesJSON?.forEach((parentControl) => {
  //       if (!parentControl?.visible) return;
  //       parentControl?.subControls?.forEach((control) => {
  //         if (control?.type === "checkbox" && control?.visible) {
  //           // console.log("  Initializing checkbox:", parentControl.name);
  //           initialStates[parentControl.name] = props.selectedAddOns.includes(
  //             parentControl.name
  //           );
  //         }
  //       });
  //     });

  //     setCheckedStates(initialStates);
  //   }
  // }, [props.openModal]);

  // const handleCheckBoxChange = (props) => {
  // console.log(props, "handleCheckBoxChange ======> ...........");
  // const isSelected = !checkedStates[props?.parentControl?.name];
  // setCheckedStates((prevStates) => ({
  //   ...prevStates,
  //   [props?.parentControl?.name]: isSelected,
  // }));
  // Trigger the parent's callback after local state update
  // onSelectingAddOns(props?.parentControl?.label, isSelected);
  // setTotalPremium((prevPremium) => {
  //   const addonPremium = parseInt(control?.premium) || 1788;
  //   return isSelected
  //     ? prevPremium + addonPremium
  //     : prevPremium - addonPremium;
  // });
  // };

  useEffect(() => {
    // Update the total premium when the base premium changes
    const basePremium =
      Math.round(
        parseFloat(premiumOptions[props.selectedPremiumAmountIndex]?.amount)
      ) || 0;

    const addonPremium = Object.entries(checkedStates)
      .filter(([_, isChecked]) => isChecked)
      .reduce((sum, [featureName]) => {
        const feature = props.productItem.productFeatures.find(
          (item) => item.featureName === featureName
        );
        return sum + Math.round(parseFloat(feature?.premium) || 1788); // Default premium
      }, 0);

    setTotalPremium(basePremium);
  }, [props.selectedPremiumAmountIndex, premiumOptions]);

  // const CheckboxContent = ({ props }) => {
  //   return (
  //     <View style={styles.checkboxContentContainer}>
  //       <Text numberOfLines={2} style={[styles.mainTitle, { width: "70%" }]}>
  //         {props?.control?.label}
  //         {/* <TouchableOpacity onPress={() => handelCoverDetail(props?.control)}>
  //           <Text style={{ marginLeft: 6 }}>
  //             <I_BUTTON_ICON />
  //           </Text>
  //         </TouchableOpacity> */}
  //       </Text>

  //       <View style={styles.rightContainer}>
  //         <TouchableOpacity onPress={() => handleCheckBoxChange(props)}>
  //           <Image
  //             source={ADD_MEMBER_ICON}
  //             style={{
  //               resizeMode: "contain",
  //               width: moderateScale(24),
  //               height: moderateScale(24),
  //             }}
  //           />
  //         </TouchableOpacity>
  //       </View>
  //     </View>
  //   );
  // };

  const keyFeaturesArray = JSON.parse(props.productItem.keyFeatures);

  const showOverlay = (name) => {
    console.log("showOverlayy: ", name);
    setOpenCoverMembersModal((prev) => !prev);
    setSelectedControlName(name);
  };

  const validateNonQuestionnaireFormData = (
    coverFormDATA,
    coverFormJSON,
    subControl = null
  ) => {
    const errors = {};
    let addOnDetailsData = coverFormDATA?.addOnDetails || {};
    const addOnDetailsControl =
      subControl === null
        ? coverFormJSON.find((control) => control.name === "addOnDetails")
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
          control.visibleLabel || control.type === "select"; // * had to write control.type as visibleLabel is false or not available in some cases of health boosters        const valueObj = memberData[index] || {};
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

  const changeAddOnDependentControl = (control, isCoverSelected) => {
    let visibility = isCoverSelected ? false : true;
    changeMainFormDependentControls(control, visibility);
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

  const disableSelectedMembersInDependent = (
    dependentAddOnControls,
    selectedMember,
    checkboxSelect
  ) => {
    if (!dependentAddOnControls || !selectedMember) return;

    console.log("disableSelectedMembersInDependent called with:");

    // formJsonData?.formSections.forEach((section) => {
    //   section.formControls.forEach((controls) => {
    //     if (
    //       dependentAddOnControls?.some(
    //         (item) => item.dependentAddOnName === controls?.name
    //       )
    //     ) {
    //       controls?.subControls?.forEach((subControl) => {
    //         subControl?.innerSubControls?.forEach((innerSubControl) => {
    //           if (innerSubControl?.name === selectedMember) {
    //             innerSubControl?.coreControls?.forEach((coreControl) => {
    //               if (coreControl?.name === "memberCheckbox") {
    //                 if (checkboxSelect) {
    //                   coreControl.disabled = true;
    //                 } else {
    //                   coreControl.disabled = false;
    //                 }
    //               } else if (coreControl?.name === "addOnSumInsured") {
    //                 if (checkboxSelect) {
    //                   coreControl.disabled = true;
    //                 } else {
    //                   coreControl.disabled = false;
    //                 }
    //               }
    //             });
    //           }
    //         });
    //       });
    //     }
    //   });
    // });
    setProductFeaturesJSON((prevState) => {
      const updatedState = prevState.map((control) => {
        const isDependent = dependentAddOnControls?.some(
          (item) => item.dependentAddOnName === control?.name
        );

        if (!isDependent) return control;

        const updatedSubControls = control?.subControls?.map((subControl) => {
          const updatedInnerSubControls = subControl?.innerSubControls?.map(
            (innerSubControl) => {
              if (innerSubControl?.name !== selectedMember)
                return innerSubControl;

              const updatedCoreControls = innerSubControl?.coreControls?.map(
                (coreControl) => {
                  if (
                    coreControl?.name === "memberCheckbox" ||
                    coreControl?.name === "addOnSumInsured"
                  ) {
                    return {
                      ...coreControl,
                      disabled: !!checkboxSelect, // ensure boolean
                    };
                  }
                  return coreControl;
                }
              );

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
        });

        return {
          ...control,
          subControls: updatedSubControls,
        };
      });

      return updatedState;
    });
  };

  const handleCheckbox = (checked, keyToUpdate, parentControl) => {
    console.log(
      checked?.marked,
      keyToUpdate,
      parentControl,
      "handleCheckbox arguments"
    );
    if (checked?.marked == false) {
      setIsRecalculate(true);
    }
    updateAddCovers(
      parentControl?.name,
      keyToUpdate,
      checked?.marked,
      null,
      parentControl?.subControls
    );
    if (checked?.marked) {
      showOverlay(parentControl.name);
    } else {
      // modifyCoversOfAS(parentControl?.name, false);
      if (parentControl?.dependentAddOnControls) {
        changeAddOnDependentControl(parentControl, false);
        const dependentCheckedMembers = [];

        Object.entries(
          productFeaturesDATA?.quoteData?.[parentControl?.name]?.[
            "addOnDetails"
          ] || {}
        ).forEach(([member, fields]) => {
          const checkbox = fields.find((field) => "memberCheckbox" in field);

          console.log(member, "member");
          if (checkbox?.memberCheckbox !== true) return;

          // const isCheckedInDependent = item?.dependentAddOnControls?.some(
          //   (dep) => {
          //     const depKey = dep?.dependentAddOnName;
          //     const depMemberData =
          //       formData?.[depKey]?.[keyToUpdate]?.[member];
          //     return depMemberData?.some(
          //       (depField) => depField?.memberCheckbox === true
          //     );
          //   }
          // );

          // if (isCheckedInDependent) {
          dependentCheckedMembers.push(member);
          // }
        });

        // *Enable members who are checked in the current addOn for other addOns which are in dependentAddOnControls
        dependentCheckedMembers.forEach((member) => {
          disableSelectedMembersInDependent(
            parentControl?.dependentAddOnControls,
            member,
            false
          );
        });
      }
    }
  };

  return (
    <>
      <CommonBottomSheet props={props} snapPoints={["85%"]}>
        <View style={styles.mainContainer}>
          <View style={styles.productInfo}>
            <View style={styles.titleContainer}>
              <Image
                source={getIconSource(props.productItem.imageUrl)}
                style={styles.icon}
              />
              <View style={styles.infoLeftContainer}>
                <Text style={styles.productHeading}>
                  {props.productItem.productName}
                </Text>
                <Text style={styles.productHeading2}>
                  Aditya Birla Health Insurance
                </Text>
                <Text style={styles.productHeading3}>23-22-0175217-00</Text>
              </View>
              <View style={styles.infoLeftContainerRight}>
                <Text style={styles.productHeading2}>
                  Total Premium/ incl tax
                </Text>
                <Text style={styles.productHeading4}>
                  ₹{totalPremium.toLocaleString("en-IN")}
                </Text>
              </View>
            </View>
            {/* <View style={styles.planFeaturesView}>
              {keyFeaturesArray.map((feature, index) => (
                <View key={index} style={styles.planFeatureItem}>
                  <GOLDEN_CHECK_ICON
                    height={verticalScale(18)}
                    width={scale(18)}
                  />
                  <View style={{ flex: 1 }}>
                    <Text style={styles.planFeatureText}>{feature}</Text>
                  </View>
                </View>
              ))}
            </View> */}
            <View style={styles.addCoverContainer}>
              <Text style={styles.subHeading}>Upgrade benefits</Text>
              {/* <ScrollView
                showsHorizontalScrollIndicator={false}
                horizontal
                contentContainerStyle={{
                  paddingVertical: verticalScale(8),
                  paddingLeft: scale(2),
                  paddingRight: scale(12),
                  gap: moderateScale(10),
                }}
              >
                {options.map((option, index) => (
                  <TouchableOpacity
                    key={index}
                    onPress={() => setSelectedTab(index)}
                    style={[
                      styles.premiumOptionsView,
                      {
                        backgroundColor:
                          selectedTab === index ? "#FEE0DD" : "#FFFFFF",
                      },
                    ]}
                  >
                    <Text
                      style={[
                        styles.priceText,
                        {
                          color: selectedTab === index ? "#C7222A" : "#2E2E2E",
                        },
                      ]}
                    >
                      {option.name}
                    </Text>
                  </TouchableOpacity>
                ))}
              </ScrollView> */}
              <View>
                {/* {props.productItem.productFeatures.map((feature) => (
                  <View key={feature.featureName} style={{ marginVertical: 8 }}>
                    <GenericCheckBox
                      checked={checkedStates[feature.featureName] || false}
                      setChecked={() =>
                        handleCheckBoxChange(feature.featureName)
                      }
                      item={feature}
                      RenderInsideComponent={CheckboxContent}
                      type={"type2.1"}
                    />
                  </View>
                ))} */}
                <View
                  style={{
                    maxHeight: verticalScale(250),
                  }}
                >
                  <ScrollView
                    showsVerticalScrollIndicator={true}
                    contentContainerStyle={{
                      gap: verticalScale(8),
                    }}
                    nestedScrollEnabled={true}
                  >
                    {/* {productFeaturesJSON?.map((parentControl) =>
                      parentControl?.subControls?.map((control) => {
                        if (control?.type === "checkbox" && control?.visible) {
                          return (
                            <View key={control?.name} style={{ gap: 8 }}>
                              <GenericCheckBox
                                checked={checkedStates[control?.name] || false}
                                setChecked={() => handleCheckBoxChange(control)}
                                item={control}
                                RenderInsideComponent={CheckboxContent}
                                type={"type2.1"}
                              />
                            </View>
                          );
                        }
                        return null;
                      })
                    )} */}

                    {productFeaturesJSON?.map((parentControl) => {
                      // console.log("Parent Control:", parentControl);
                      if (!parentControl?.visible) return;
                      return parentControl?.subControls?.map((control) => {
                        if (control?.type === "checkbox" && control?.visible) {
                          // console.log(
                          //   "    Rendering Checkbox Control:",
                          //   control
                          // );
                          const props = { control, parentControl };
                          // console.log("Control Props:", props);
                          let checkboxControl =
                            parentControl?.subControls?.find(
                              (obj) => obj?.type == "checkbox"
                            );
                          return (
                            <View key={parentControl?.name} style={{ gap: 8 }}>
                              {/* <GenericCheckBox
                                checked={
                                  checkedStates[parentControl?.name] || false
                                }
                                setChecked={() => handleCheckBoxChange(props)}
                                item={control}
                                RenderInsideComponent={CheckboxContent}
                                type={"type2.1"}
                                props={props}
                              /> */}
                              <CombinedCheckbox
                                key={
                                  productFeaturesDATA?.quoteData?.[
                                    parentControl?.name
                                  ]?.[checkboxControl?.name]
                                }
                                formControl={parentControl}
                                showOverlay={showOverlay}
                                checked={
                                  productFeaturesDATA?.quoteData?.[
                                    parentControl?.name
                                  ]?.[checkboxControl?.name]
                                }
                                setChecked={(checked) =>
                                  handleCheckbox(
                                    checked,
                                    checkboxControl?.name,
                                    parentControl
                                  )
                                }
                                checkBoxType="type2.1"
                                paddingVertical={"none"}
                              />
                            </View>
                          );
                        }

                        return null;
                      });
                    })}
                  </ScrollView>
                </View>

                {/* <PremiumOptionSelector
                  selectedIndex={props.selectedPremiumAmountIndex}
                  setSelectedIndex={props.setSelectedPremiumAmountIndex}
                  options={premiumOptions}
                />
              </View> */}
              </View>
              <PremiumOptionSelector
                selectedIndex={props.selectedPremiumAmountIndex}
                setSelectedIndex={props.setSelectedPremiumAmountIndex}
                options={premiumOptions}
              />
              <View style={styles.applyButtonContainer}>
                <GenericButton
                  title={isRecalculate ? "Re-calculate" : "Done"}
                  onPress={() => props?.handleApply("Add Covers")}
                />
              </View>
            </View>
          </View>
        </View>
        {/* // put the CoverDetailsBSModal, will except as prop for opneing  modals */}
        <CoverdetailsBottomSheetModal
          openModal={openCoverDetailModal}
          setOpenModal={setOpenCoverDetailModal}
          coverDetails={coverDetailItem}
        />
        <CommonBottomSheet
          props={{
            openModal: openCoverMembersModal,
            setOpenModal: setOpenCoverMembersModal,
            disableBackgroundClose: true,
            isGoBackButton: true,
            crossButtonFunction: () => {
              productFeaturesJSON?.map((control) => {
                // console.log("control=============>>>>>>", control);
                if (control.name == selectedControlName) {
                  if (control.type != "questionnaire") {
                    let errors = validateNonQuestionnaireFormData(
                      productFeaturesDATA?.quoteData[control?.name],
                      control?.subControls || []
                    );
                    if (Object.keys(errors).length !== 0) {
                      setErrors(errors);
                      return;
                    } else {
                      setErrors({});
                    }

                    // Step 1: Save addOnId
                    const addOnId =
                      productFeaturesDATA?.quoteData[control?.name]?.addOnId;

                    // Step 2: Get selected members
                    const membersArray = Object.entries(
                      productFeaturesDATA?.quoteData[control?.name]
                        ?.addOnDetails || {}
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

                    // Step 4: Find unmatched member in productFeaturesDATA?.quoteData
                    const unmatchedMembers = membersArray?.filter(
                      (member) =>
                        !(covers?.[member] || []).some(
                          (cover) => cover?.coverId === addOnId
                        )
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

                    let selectedMembers = Object.values(
                      productFeaturesDATA?.quoteData[control?.name]?.[
                        "addOnDetails"
                      ] ?? {}
                    )
                      ?.map((member) => member[0]?.["memberCheckbox"])
                      .filter((val) => val === true).length;
                    if (!selectedMembers) {
                      updateAddCovers(control?.name, "addOnCover", false);
                      if (control?.dependentAddOnControls)
                        changeAddOnDependentControl(control, false);
                      // modifyCoversOfAS(control?.name, false);
                    }

                    // updateAddCovers(selectedControlName, "addOnCover", false);
                    setOpenCoverMembersModal(false);
                  }
                } else if (control?.dynamicControls) {
                  control?.dynamicControls.map((dynamicControl) => {
                    dynamicControl?.map((control) => {
                      if (control.name === selectedControlName) {
                        setOpenCoverMembersModal(false);
                        return;
                      }
                      return null;
                    });
                    return null;
                  });
                }
              });
            },
          }}
        >
          {productFeaturesJSON?.map((control) => {
            if (control.name == selectedControlName) {
              if (control.type == "combinedCheckbox") {
                // console.log(control.name, " ==---==--=--\n\n");
                return (
                  <AddCovers
                    setOpenCoverMembersModal={setOpenCoverMembersModal}
                    name={control?.name}
                    subControls={control?.subControls}
                    formData={productFeaturesDATA?.quoteData}
                    setFormData={setProductFeaturesDATA}
                    formJsonData={productFeaturesJSON}
                    setFormJsonData={setProductFeaturesJSON}
                    errors={errors}
                    coversValidations={coversValidations}
                    setCoversValidations={setCoversValidations}
                    updateAddCovers={updateAddCovers}
                    covers={covers}
                    setCovers={setCovers}
                    // setChronicDiseases={setChronicDiseases}
                    disabledCovers={disabledCovers}
                    validationRules={control?.validationRules}
                    validateNonQuestionnaireFormData={
                      validateNonQuestionnaireFormData
                    }
                    resolveMethod={resolveMethod}
                    setIsRecalculate={setIsRecalculate}
                    coverControl={control}
                    changeMainFormDependentControls={
                      changeMainFormDependentControls
                    }
                    changeAddOnDependentControl={changeAddOnDependentControl}
                    disableSelectedMembersInDependent={
                      disableSelectedMembersInDependent
                    }
                  />
                );
              }
            }
            return null;
          })}
        </CommonBottomSheet>
      </CommonBottomSheet>
    </>
  );
};

export default AddCoversBottomSheet;
