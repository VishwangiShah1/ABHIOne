import Ionicons from "@expo/vector-icons/Ionicons";
import { useIsFocused, useNavigation } from "@react-navigation/native";
import React, { useState, useEffect, useCallback, useMemo } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Calendar as BigCalendar } from "react-native-big-calendar";
import { Calendar } from "react-native-calendars";
import {
  format,
  addDays,
  subDays,
  addWeeks,
  subWeeks,
  addMonths,
  subMonths,
  startOfDay,
  endOfDay,
  parseISO,
} from "date-fns";
import { SafeAreaView } from "react-native-safe-area-context";
import Header from "../../../components/Header/Header";
import {
  moderateScale,
  scale,
  verticalScale,
} from "../../../res/scaling-utils";
import { getThemeForMode, styles } from "./Style";
import AddEventsModal from "../../../components/Events/AddEventsModal";
import GenericButton from "../../../components/ButtonsUIs/GenericButton";
import OverlayLoadingComponent from "../../../components/OverlayLoadingComponent";
import { getEventListApi, insertEvent } from "../apis/apis";
import Toast from "react-native-toast-message";
import { enGB } from "date-fns/locale";
import DropdownComponent from "../../../components/TextInputUIs/Dropdown";
import EventListModal from "../../../components/Events/EventListModal";
import CROSS_ICON from "../../../assets/AllQuotes/crossIcon.svg";
import { gaCustomEvent } from "../../../utils/commonFunctions";
import { gaEventClickName, gaEventName } from "../../../utils/stringConstants";

// const events = [
//   {
//     title: "Meeting with Team",
//     start: new Date(2025, 4, 10, 10, 0),
//     end: new Date(2025, 4, 10, 11, 0),
//   },
//   {
//     title: "Client Call",
//     start: new Date(2025, 4, 14, 14, 0),
//     end: new Date(2025, 4, 14, 15, 0),
//   },
// ];

const MyCalendar = () => {
  const navigation = useNavigation();
  const [showAddEventModal, setShowAddEventModal] = useState(false);
  const [showEventListModal, setShowEventListModal] = useState(false);
  const [currentDate, setCurrentDate] = useState(new Date());
  const [mode, setMode] = useState("day");

  const pad = (n) => String(n).padStart(2, "0");

  const getInitialEventData = () => {
    const now = new Date();
    const time24hr = `${pad(now.getHours())}:${pad(now.getMinutes())}`;
    const dateISO = now.toISOString().split("T")[0];
    return {
      eventType: "",
      eventNumber: "",
      customerName: "",
      mobileNumber: "",
      activityTitle: "",
      activityType: "",
      startDate: dateISO,
      endDate: dateISO,
      startTime: time24hr,
      endTime: time24hr,
      note: "",
      eventSchedule: [],
    };
  };

  const [eventData, setEventData] = useState(getInitialEventData());
  const [eventErrors, setEventErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [eventList, setEventList] = useState([]);
  const [events, setEvents] = useState([]);
  const [selectedEventList, setSelectedEventList] = useState([]);
  const isFocused = useIsFocused();

  const handleBackNavigation = () => {
    navigation.goBack();
  };

  const validateField = (key, value) => {
    switch (key) {
      case "eventType":
        if (!value) return "Event Type is required.";
        break;
      case "eventNumber":
        if (!value) return "Event Number is required.";
        break;
      case "customerName":
        if (!value) return "Customer Name is required.";
        break;
      case "mobileNumber":
        if (!/^\d{10}$/.test(value))
          return "Enter a valid 10-digit mobile number.";
        break;
      case "activityTitle":
        if (!value) return "Activity Title is required.";
        break;
      case "activityType":
        if (!value) return "Activity Type is required.";
        break;
      case "startDate":
        if (!value) return "Start Date is required.";
        break;
      case "endDate":
        if (!value) return "End Date is required.";
        break;
      case "startTime":
        if (!value) return "Start Time is required.";
        break;
      case "endTime":
        if (!value) return "End Time is required.";
        break;
      case "note":
        if (!value) return "Note is required.";
        break;
      default:
        return null;
    }
    return null;
  };

  const validateForm = () => {
    const errors = {};

    Object.entries(eventData).forEach(([key, value]) => {
      if (eventData.eventType === "others" && key === "eventNumber") return;

      const error = validateField(key, value);
      if (error) {
        errors[key] = error;
      }
    });
    setEventErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSaveEvent = async () => {
    const isValid = validateForm();
    if (!isValid) return;
    setIsLoading(true);
    await insertEvent(eventData);
    await fetchEventList();
    setIsLoading(false);
    setShowAddEventModal(false);
    Toast.show({
      position: "bottom",
      type: "success",
      text1: "Event created successfully",
      visibilityTime: 3000,
      bottomOffset: 120,
      swipeable: false,
    });
  };

  const handleCancelEvent = () => {
    setShowAddEventModal(false);
  };

  const fetchEventList = async () => {
    setIsLoading(true);
    const response = await getEventListApi();
    setEventList(response?.eventList);
    setIsLoading(false);
  };

  useEffect(() => {
    if (showAddEventModal) {
      setEventData(getInitialEventData());
      setEventErrors({});
    }
  }, [showAddEventModal]);

  useEffect(() => {
    if (isFocused) {
      fetchEventList();
    } else {
      setEventData(getInitialEventData());
      setEventErrors({});
    }
  }, [isFocused]);

  const getAdjustedDate = (baseDate, mode, direction = "next") => {
    const map = {
      day: direction === "next" ? addDays : subDays,
      week: direction === "next" ? addWeeks : subWeeks,
      month: direction === "next" ? addMonths : subMonths,
    };
    const adjustFn = map[mode];
    return adjustFn?.(baseDate, 1) || baseDate;
  };

  // const getAdjustedDate = (baseDate, mode, direction) => {
  //   const step = direction === "next" ? 1 : -1;

  //   if (mode === "day") return addDays(baseDate, step);
  //   if (mode === "week") return addWeeks(baseDate, step);
  //   if (mode === "month") return addMonths(baseDate, step);

  //   return baseDate;
  // };

  // const onPrev = useCallback(() => {
  //   const prevDate = getAdjustedDate(currentDate, mode, "prev");
  //   setCurrentDate(prevDate);
  // }, [currentDate, mode]);

  // const onNext = useCallback(() => {
  //   const nextDate = getAdjustedDate(currentDate, mode, "next");
  //   setCurrentDate(nextDate);
  // }, [currentDate, mode]);

  const handleDateChange = (dateOrRange) => {
    const newDate = Array.isArray(dateOrRange) ? dateOrRange[0] : dateOrRange;
    setCurrentDate(newDate);
    setIsLoading(false);
  };

  const onPrev = () => {
    setIsLoading(true);
    const prevDate = getAdjustedDate(currentDate, mode, "prev");
    handleDateChange(prevDate);
  };

  const onNext = () => {
    setIsLoading(true);
    const nextDate = getAdjustedDate(currentDate, mode, "next");
    handleDateChange(nextDate);
  };

  const getDateRangeForMode = (date, mode) => {
    let start = new Date(date);
    let end = new Date(date);

    switch (mode) {
      case "day":
        // single day
        start = startOfDay(date);
        end = endOfDay(date);
        break;
      case "week":
        const day = start.getDay();
        const diffToMonday = day === 0 ? -6 : 1 - day;
        start.setDate(start.getDate() + diffToMonday);
        end.setDate(start.getDate() + 6);
        start = startOfDay(start);
        end = endOfDay(end);
        break;
      // case "month":
      // default:
      //   start.setDate(1);
      //   end.setMonth(start.getMonth() + 1);
      //   end.setDate(0);
      //   break;
      case "month":
      default:
        start = new Date(start.getFullYear(), start.getMonth(), 1);
        end = new Date(start.getFullYear(), start.getMonth() + 1, 0);
        start = startOfDay(start);
        end = endOfDay(end);
        break;
    }

    return { start, end };
  };

  useEffect(() => {
    if (!eventList?.length) {
      setEvents([]);
      return;
    }

    setIsLoading(true);

    const { start: rangeStart, end: rangeEnd } = getDateRangeForMode(
      currentDate,
      mode
    );
    const seen = new Set();
    const parsedEvents = [];

    for (const event of eventList) {
      for (const schedule of event.eventSchedule || []) {
        const key = `${event.activityTitle}-${schedule.date}-${schedule.startTime}-${schedule.endTime}`;
        if (seen.has(key)) continue;
        seen.add(key);

        const [startHour, startMinute] = schedule.startTime
          ?.split(":")
          .map(Number);
        const [endHour, endMinute] = schedule.endTime?.split(":").map(Number);
        const [year, month, day] = schedule.date?.split("-").map(Number);

        const start = new Date(year, month - 1, day, startHour, startMinute);
        const end = new Date(year, month - 1, day, endHour, endMinute);

        // Only include events within visible range
        if (end < rangeStart || start > rangeEnd) continue;

        parsedEvents.push({
          id: `${event.id}-${schedule.date}-${schedule.startTime}`,
          title: `${event.activityTitle}`,
          start,
          end,
          resource: {
            customerName: event.customerName,
            mobileNumber: event.mobileNumber,
            note: event.note,
            agentCode: event.agentCode,
            eventType: event.eventType,
            activityType: event.activityType,
            eventStartDate: format(parseISO(event.startDate), "dd/MM/yyyy"),
            eventEndDate: format(parseISO(event.endDate), "dd/MM/yyyy"),
          },
        });
      }
    }
    setEvents(parsedEvents);
    setTimeout(() => {
      setIsLoading(false);
    }, 150);
  }, [eventList, currentDate, mode]);

  const handleShowMore = (events) => {
    setSelectedEventList(events);
    setShowEventListModal(true);
  };

  const renderTitle = () => {
    if (mode === "month") {
      return format(currentDate, "LLLL yyyy");
    }
    if (mode === "day") {
      return format(currentDate, "dd, LLL yyyy");
    }
    const jsDay = currentDate.getDay();

    const daysBackToMonday = jsDay === 0 ? 6 : jsDay - 1;

    const startOfWeek = subDays(currentDate, daysBackToMonday);
    const endOfWeek = addDays(startOfWeek, 6);

    if (format(startOfWeek, "LLLL") === format(endOfWeek, "LLLL")) {
      return `${format(startOfWeek, "d")}–${format(endOfWeek, "d LLL yyyy")}`;
    } else {
      return `${format(startOfWeek, "d LLL")} – ${format(
        endOfWeek,
        "d LLL yyyy"
      )}`;
    }
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: "#fafafa" }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <SafeAreaView style={styles.safeAreaView}>
        <Header
          title={`All Events`}
          onPress={handleBackNavigation}
          rightButton={
            <View
              style={{
                flexDirection: "row",
                gap: scale(5),
                marginBottom: verticalScale(16),
              }}
            >
              <TouchableOpacity
                style={styles.todayBtn}
                onPress={() => {
                  gaCustomEvent(gaEventName.EventsTodaysEventsClick, {
                    button_type: gaEventClickName.Button,
                  });
                  setCurrentDate(new Date());
                }}
              >
                <View style={styles.buttonContent}>
                  <Text style={styles.buttonText}>Today</Text>
                </View>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.addEventBtn}
                onPress={() => {
                  gaCustomEvent(gaEventName.EventsAddNewEventClick, {
                    button_type: gaEventClickName.Button,
                  });
                  setShowAddEventModal(true);
                }}
              >
                <View style={styles.buttonContent}>
                  <Ionicons name="add" size={20} color="#C7222A" />
                  <Text style={styles.buttonText}>Add Event</Text>
                </View>
              </TouchableOpacity>
            </View>
          }
        />
        <View style={{ flex: 1 }}>
          <View style={styles.header}>
            <View style={styles.navContainer}>
              <TouchableOpacity onPress={onPrev} style={styles.navButton}>
                <Text style={styles.navText}>‹</Text>
              </TouchableOpacity>
              <Text style={styles.title}>{renderTitle()}</Text>

              <TouchableOpacity onPress={onNext} style={styles.navButton}>
                <Text style={styles.navText}>›</Text>
              </TouchableOpacity>
            </View>

            <View style={{ flex: 1 / 2 }}>
              <DropdownComponent
                label={"Select Mode"}
                onValueChange={(value) => setMode(value)}
                options={[
                  { name: "Day", value: "day" },
                  { name: "Week", value: "week" },
                  { name: "Month", value: "month" },
                ]}
                selectedValue={mode}
                // required
                hidePlaceHolder={true}
              />
            </View>
          </View>

          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{
              paddingHorizontal: scale(4),
            }}
          >
            <View
              style={[
                styles.calendarContainer,
                { paddingHorizontal: mode === "month" ? scale(16) : scale(8) },
              ]}
            >
              <BigCalendar
                events={events}
                height={
                  mode === "month" ? verticalScale(500) : verticalScale(800)
                }
                mode={mode}
                date={currentDate}
                onSwipeEnd={(dateOrRange) => {
                  setIsLoading(true);
                  handleDateChange(dateOrRange);
                }}
                weekStartsOn={1}
                locale={enGB}
                renderHeader={mode === "day" ? () => {} : undefined}
                headerContainerStyle={
                  mode === "month"
                    ? styles.headerContainer
                    : mode === "week"
                    ? undefined
                    : undefined
                }
                bodyContainerStyle={
                  mode === "month" ? styles.bodyContainerMonth : undefined
                }
                calendarCellStyle={
                  mode === "month" ? styles.calendarCellMonth : undefined
                }
                showVerticalScrollIndicator
                theme={getThemeForMode(mode)}
                // renderEvent={(event) => renderMonthEventDot(event)}
                onPressEvent={(event) => {
                  setSelectedEventList([event]);
                  setShowEventListModal(true);
                }}
                eventCellStyle={
                  mode === "month"
                    ? styles.eventCellMonth
                    : mode === "day"
                    ? {
                        minHeight: verticalScale(20),
                      }
                    : null
                }
                eventMinHeightForMonthView={0}
                maxVisibleEventCount={2}
                moreLabel="+{moreCount}"
                onPressMoreLabel={handleShowMore}
                sortedMonthView={true}
              />
            </View>
          </ScrollView>
        </View>
      </SafeAreaView>
      <AddEventsModal
        openModal={showAddEventModal}
        setOpenModal={setShowAddEventModal}
        eventData={eventData}
        setEventData={setEventData}
        eventErrors={eventErrors}
        validateField={validateField}
        setEventErrors={setEventErrors}
        customStyle={styles.modalStyle}
        headerComponent={
          <View
            style={{
              marginHorizontal: scale(16),
              paddingTop: verticalScale(8),
              paddingBottom: verticalScale(24),
            }}
          >
            <Text
              style={{
                fontWeight: "600",
                fontSize: moderateScale(16),
                lineHeight: verticalScale(22),
                color: "#2E2E2E",
              }}
            >
              Add New Event
            </Text>
          </View>
        }
        fotterComponent={
          <View
            style={{
              marginHorizontal: scale(16),
              paddingBottom: verticalScale(16),
              rowGap: verticalScale(16),
            }}
          >
            <GenericButton
              title="Save Event"
              onPress={handleSaveEvent}
              paddingVertical={"none"}
            />
            <TouchableOpacity
              style={{
                paddingVertical: verticalScale(8),
                paddingHorizontal: scale(20),
                marginHorizontal: "30%",
                justifyContent: "center",
                alignItems: "center",
              }}
              onPress={handleCancelEvent}
            >
              <Text
                style={{
                  fontWeight: "500",
                  fontSize: moderateScale(14),
                  lineHeight: verticalScale(18),
                  color: "#C7222A",
                }}
              >
                Cancel
              </Text>
            </TouchableOpacity>
          </View>
        }
        setIsLoading={setIsLoading}
      />
      <EventListModal
        openModal={showEventListModal}
        setOpenModal={setShowEventListModal}
        selectedEventList={selectedEventList}
        customStyle={styles.modalStyle}
        headerComponent={
          <View style={styles.EventListHeaderContainer}>
            <Text style={styles.headerTitle}>Today’s Events</Text>
            <Pressable
              style={styles.closeButton}
              onPress={() => setShowEventListModal(false)}
            >
              <CROSS_ICON />
            </Pressable>
          </View>
        }
        fotterComponent={<View style={styles.EventListFooterContainer}></View>}
        setIsLoading={setIsLoading}
      />
      <OverlayLoadingComponent
        isVisible={isLoading}
        errorMessage={"Loading..."}
      />
    </KeyboardAvoidingView>
  );
};

export default MyCalendar;
