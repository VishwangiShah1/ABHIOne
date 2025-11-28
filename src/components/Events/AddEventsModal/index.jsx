import { Text, View } from "react-native";
import React, { useEffect, useState } from "react";
import { styles } from "./style";
import CommonBottomSheet from "../../Modal/BottomSheetModal/BottomSheetModal";
import DropdownComponent from "../../TextInputUIs/Dropdown";
import GenericInput from "../../TextInputUIs/GenericInput";
import DateInput from "../../TextInputUIs/DateInput";
import Toast from "react-native-toast-message";
import {
  getEventLeadList,
  getEventProposalList,
} from "../../../pages/CalendarEvents/apis/apis";
import { scale } from "../../../res/scaling-utils";

export default function AddEventsModal(props) {
  const {
    eventData,
    setEventData,
    eventErrors,
    setEventErrors,
    validateField,
    setIsLoading,
  } = props;

  const [eventNumberOptions, setEventNumberOptions] = useState([]);

  const updateEventData = (key, value) => {
    setEventData((prev) => ({
      ...prev,
      [key]: value,
    }));

    const error = validateField(key, value);
    setEventErrors((prev) => ({
      ...prev,
      [key]: error,
    }));
  };

  const generateEventSchedule = () => {
    const { startDate, endDate, startTime, endTime } = eventData;

    if (!startDate || !endDate || !startTime || !endTime) return;

    const start = new Date(startDate);
    const end = new Date(endDate);

    if (start > end) {
      Toast.show({
        position: "bottom",
        type: "error",
        text1: "Invalid Date Range!",
        text2: "Start date cannot be after end date.",
        visibilityTime: 3000,
        bottomOffset: 120,
        swipeable: false,
      });
      return;
    }

    const schedule = [];
    const current = new Date(start);

    const formatTimeToFull = (time) => {
      if (time.length === 8) return time;
      return `${time}:00`;
    };

    while (current <= end) {
      schedule.push({
        date: current.toISOString().split("T")[0],
        startTime: formatTimeToFull(startTime),
        endTime: formatTimeToFull(endTime),
      });
      current.setDate(current.getDate() + 1);
    }

    updateEventData("eventSchedule", schedule);
  };

  useEffect(() => {
    generateEventSchedule();
  }, [
    eventData.startDate,
    eventData.endDate,
    eventData.startTime,
    eventData.endTime,
  ]);

  useEffect(() => {
    const fetchEventOptions = async () => {
      if (eventData.eventType === "lead") {
        setIsLoading(true);
        const leadsList = await getEventLeadList();
        setIsLoading(false);
        if (leadsList.length > 0) {
          const options = leadsList.map((lead) => ({
            name: lead?.leadNumber,
            value: lead?.leadNumber,
            customerName: lead?.name,
            mobileNumber: lead?.phoneNumber,
          }));
          setEventNumberOptions(options);
        }
      } else if (eventData.eventType === "Proposals") {
        setIsLoading(true);
        const proposalsList = await getEventProposalList();
        setIsLoading(false);
        if (proposalsList.length > 0) {
          const options = proposalsList.map((proposal) => ({
            name: proposal?.proposalNum,
            value: proposal?.proposalNum,
            customerName: proposal?.name,
            mobileNumber: proposal?.phoneNumber,
          }));
          setEventNumberOptions(options);
        }
      } else {
        setEventNumberOptions([]);
      }
    };

    fetchEventOptions();
  }, [eventData.eventType]);

  useEffect(() => {
    const selectedOption = eventNumberOptions?.find(
      (option) => option?.value === eventData.eventNumber
    );
    if (selectedOption) {
      setEventData((prev) => ({
        ...prev,
        customerName: selectedOption?.customerName,
        mobileNumber: selectedOption?.mobileNumber,
      }));
      setEventErrors((prev) => ({
        ...prev,
        customerName: "",
        mobileNumber: "",
      }));
    } else {
      setEventData((prev) => ({
        ...prev,
        customerName: "",
        mobileNumber: "",
      }));
    }
  }, [eventData.eventNumber]);

  return (
    <CommonBottomSheet props={{ ...props }}>
      <View style={styles.mainContainer}>
        <View>
          <DropdownComponent
            label={"Select Event Type"}
            onValueChange={(value) => {
              setEventData((prev) => ({
                ...prev,
                eventType: value,
                eventNumber: value === "others" ? null : "",
              }));

              if (value !== "others") {
                const error = validateField("eventType", value);
                setEventErrors((prev) => ({
                  ...prev,
                  eventType: error,
                }));
              } else {
                // Optional: clear the error if "others" is selected
                setEventErrors((prev) => ({
                  ...prev,
                  eventNumber: null,
                }));
              }
            }}
            options={[
              { name: "Leads", value: "lead" },
              { name: "Proposals", value: "Proposals" },
              { name: "Others", value: "others" },
            ]}
            selectedValue={eventData.eventType}
            required
          />
          {eventErrors.eventType && (
            <Text style={styles.errorText}>{eventErrors.eventType}</Text>
          )}
        </View>
        {eventData.eventType && eventData.eventType !== "others" && (
          <View>
            {(eventData.eventType === "lead" ||
              eventData.eventType === "Proposals") && (
              <>
                <DropdownComponent
                  label={
                    eventData.eventType === "lead"
                      ? "Lead Number"
                      : "Proposal Number"
                  }
                  onValueChange={(value) =>
                    updateEventData("eventNumber", value)
                  }
                  options={eventNumberOptions}
                  selectedValue={eventData.eventNumber}
                  required
                />

                {eventErrors.eventNumber && (
                  <Text style={styles.errorText}>
                    {eventErrors.eventNumber}
                  </Text>
                )}
              </>
            )}
          </View>
        )}

        <View>
          <GenericInput
            placeholder={"Customer Name"}
            value={eventData.customerName}
            onChangeText={(text) => updateEventData("customerName", text)}
            isEditable={true}
            required
          />
          {eventErrors.customerName && (
            <Text style={styles.errorText}>{eventErrors.customerName}</Text>
          )}
        </View>

        <View>
          <GenericInput
            placeholder={"Mobile Number"}
            keyboardType="number-pad"
            maxLength={10}
            value={eventData.mobileNumber}
            onChangeText={(num) => updateEventData("mobileNumber", num)}
            isEditable={true}
            required
          />
          {eventErrors.mobileNumber && (
            <Text style={styles.errorText}>{eventErrors.mobileNumber}</Text>
          )}
        </View>

        <View>
          <GenericInput
            placeholder={"Activity Title"}
            value={eventData.activityTitle}
            onChangeText={(text) => updateEventData("activityTitle", text)}
            isEditable={true}
            required
          />
          {eventErrors.activityTitle && (
            <Text style={styles.errorText}>{eventErrors.activityTitle}</Text>
          )}
        </View>
        <View>
          <DropdownComponent
            label={"Activity Type"}
            onValueChange={(value) => updateEventData("activityType", value)}
            options={[
              { name: "Callback", value: "Callback" },
              { name: "Demo", value: "Demo" },
              { name: "Other", value: "Other" },
              { name: "Meeting", value: "Meeting" },
              { name: "Birthday", value: "Birthday" },
              { name: "Follow-up", value: "Follow-up" },
              { name: "Training", value: "Training" },
              { name: "Webinar", value: "Webinar" },
              { name: "Email", value: "Email" },
              { name: "Phone Call", value: "Phone Call" },
              { name: "In-person", value: "In-person" },
              { name: "Survey", value: "Survey" },
              { name: "Support", value: "Support" },
              { name: "Appointment", value: "Appointment" },
              { name: "Task", value: "Task" },
              { name: "Project Review", value: "Project Review" },
              { name: "Workshop", value: "Workshop" },
              { name: "Consultation", value: "Consultation" },
            ]}
            selectedValue={eventData.activityType}
            required
          />
          {eventErrors.activityType && (
            <Text style={styles.errorText}>{eventErrors.activityType}</Text>
          )}
        </View>
        <View style={{ flexDirection: "row", columnGap: scale(10) }}>
          <View style={{ flex: 1 }}>
            <DateInput
              placeholder={"Start Date"}
              value={eventData.startDate}
              onChangeText={(date) => updateEventData("startDate", date)}
              selectedDate={eventData.startDate}
              isDisabled={false}
              required
              maximumDate={eventData.endDate || "2100-01-01"}
            />
            {(eventErrors.startTime || eventErrors.startDate) && (
              <Text style={styles.errorText}>{eventErrors.startDate}</Text>
            )}
          </View>
          <View style={{ flex: 1 }}>
            <DateInput
              placeholder={`Start Time`}
              value={eventData.startTime}
              onChangeText={(text) => updateEventData("startTime", text)}
              selectedDate={eventData.startTime}
              isDisabled={false}
              required
              mode="time"
            />
            {(eventErrors.startTime || eventErrors.startDate) && (
              <Text style={styles.errorText}>{eventErrors.startTime}</Text>
            )}
          </View>
        </View>

        <View style={{ flexDirection: "row", columnGap: scale(10) }}>
          <View style={{ flex: 1 }}>
            <DateInput
              placeholder={"End Date"}
              value={eventData.endDate}
              onChangeText={(date) => updateEventData("endDate", date)}
              selectedDate={eventData.endDate}
              isDisabled={false}
              required
              minimumDate={eventData.startDate}
              maximumDate={"2100-01-01"}
            />
            {(eventErrors.endDate || eventErrors.endTime) && (
              <Text style={styles.errorText}>{eventErrors.endDate}</Text>
            )}
          </View>
          <View style={{ flex: 1 }}>
            <DateInput
              placeholder={`End Time`}
              value={eventData.endTime}
              onChangeText={(text) => updateEventData("endTime", text)}
              selectedDate={eventData.endTime}
              isDisabled={false}
              required
              mode="time"
            />
            {(eventErrors.endDate || eventErrors.endTime) && (
              <Text style={styles.errorText}>{eventErrors.endTime}</Text>
            )}
          </View>
        </View>

        <View>
          <GenericInput
            placeholder={"Note"}
            value={eventData.note}
            onChangeText={(text) => updateEventData("note", text)}
            isEditable={true}
            required
          />
          {eventErrors.note && (
            <Text style={styles.errorText}>{eventErrors.note}</Text>
          )}
        </View>
      </View>
    </CommonBottomSheet>
  );
}
