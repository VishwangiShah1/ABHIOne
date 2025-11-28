// components/ClaimFormFieldRenderer.js
import React from "react";
import { View, Text, TextInput, Animated } from "react-native";
import { scale, verticalScale } from "../../../../res/scaling-utils";
import { borderWidth } from "../../../../res/dimension";
import GenericInput from "../../../../components/TextInputUIs/GenericInput";
import DropdownComponent from "../../../../components/TextInputUIs/Dropdown";
import DateInput from "../../../../components/TextInputUIs/DateInput";
import AddMoreBill from "../../../../components/Claims/AddMoreBill";
import UploadRaiseClaimDocuments from "../UploadRaiseClaimDocuments";

const ClaimFormFieldRenderer = ({
  fieldConfig,
  fieldState,
  errors,
  shakeAnimation,
  onChange,
  scrollOffset,
  formData,
  setFormData,
  setIsLoading,
  isRequired,
}) => {
  if (!fieldState?.visible) return null;
  const renderInput = () => {
    switch (fieldConfig?.type) {
      case "text":
        return (
          <GenericInput
            placeholder={`Enter ${fieldConfig?.label}`}
            value={fieldState?.value}
            onChangeText={(text) => onChange(fieldConfig?.name, text)}
            isEditable={!fieldState?.disabled}
            required={isRequired}
          />
        );
      case "number":
        return (
          <GenericInput
            placeholder={`Enter ${fieldConfig?.label}`}
            value={fieldState?.value}
            onChangeText={(text) => onChange(fieldConfig?.name, text)}
            isEditable={!fieldState?.disabled}
            keyboardType="numeric"
            required={isRequired}
          />
        );
      case "multilinetext":
        return (
          <GenericInput
            placeholder={`Enter ${fieldConfig?.label}`}
            value={fieldState?.value}
            onChangeText={(text) => onChange(fieldConfig?.name, text)}
            isEditable={!fieldState?.disabled}
            multiline={true}
            required={isRequired}
          />
        );
      case "select":
        return (
          <DropdownComponent
            label={fieldConfig?.label}
            onValueChange={(value) => onChange(fieldConfig?.name, value)}
            options={fieldState?.options}
            selectedValue={fieldState?.value}
            scrollOffset={scrollOffset}
            isDisabled={fieldState?.disabled}
            required={isRequired}
          />
        );

      case "date":
        return (
          <>
            {fieldConfig?.name === "admissionDate" ? (
              <DateInput
                placeholder={`${fieldConfig?.label}`}
                value={fieldState?.value}
                onChangeText={(text) => onChange(fieldConfig?.name, text)}
                selectedDate={fieldState?.value}
                isDisabled={fieldState?.disabled}
                maximumDate={formData?.dischargeDate?.value}
                required={isRequired}
                isYatra={true}
              />
            ) : (
              <DateInput
                placeholder={`${fieldConfig?.label}`}
                value={fieldState?.value}
                onChangeText={(text) => onChange(fieldConfig?.name, text)}
                selectedDate={fieldState?.value}
                isDisabled={fieldState?.disabled}
                minimumDate={formData?.admissionDate?.value}
                required={isRequired}
                isYatra={true}
              />
            )}
          </>
        );

      case "time":
        return (
          <DateInput
            placeholder={`${fieldConfig?.label}`}
            value={fieldState?.value}
            onChangeText={(text) => onChange(fieldConfig?.name, text)}
            selectedDate={fieldState?.value}
            isDisabled={fieldState?.disabled}
            mode="time"
            required={isRequired}
          />
        );

      case "billsArray":
        return (
          <AddMoreBill
            value={fieldState?.value}
            setFormData={setFormData}
            isEditable={!fieldState?.disabled}
          />
        );

      case "upload":
        return (
          <UploadRaiseClaimDocuments
            value={fieldState?.value}
            formData={formData}
            setFormData={setFormData}
            isEditable={!fieldState?.disabled}
            setIsLoading={setIsLoading}
          />
        );

      default:
        return (
          // <GenericInput
          //   placeholder={`Enter ${fieldConfig?.label}`}
          //   value={fieldState?.value}
          //   onChangeText={(text) => onChange(fieldConfig?.name, text)}
          //   isEditable={!fieldState?.disabled}
          // />
          <Text>{`${fieldConfig?.label}`}</Text>
        );
    }
  };

  return (
    <Animated.View style={[{ transform: [{ translateX: shakeAnimation }] }]}>
      {renderInput()}
      {errors[fieldConfig?.name] && (
        <Text style={styles.errorText}>{errors[fieldConfig?.name]}</Text>
      )}
    </Animated.View>
  );
};

const styles = {
  errorText: {
    color: "#C7222A",
    fontSize: verticalScale(12),
    marginTop: verticalScale(4),
    paddingHorizontal: scale(16),
  },
};

export default ClaimFormFieldRenderer;
