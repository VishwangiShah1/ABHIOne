import { Text, View } from "react-native";
import React from "react";
import { styles } from "./style";
import CommonBottomSheet from "../../Modal/BottomSheetModal/BottomSheetModal";
import { scale } from "../../../res/scaling-utils";

export default function EventListModal(props) {
  const { selectedEventList } = props;

  const renderEventCard = (
    event,
    startTime,
    endTime,
    startDateStr,
    endDateStr
  ) => {
    return (
      <View key={event?.id} style={styles.cardContainer}>
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
          }}
        >
          <View style={{ flex: 1, marginRight: scale(8) }}>
            <Text style={styles.title}>{event?.title}</Text>
          </View>
          <Text style={styles.text1}>{`${startTime} - ${endTime}`}</Text>
        </View>
        {/* <Text style={styles.text2}>
          {`Customer Name: ${event?.resource?.customerName},`}
        </Text> */}
        <View style={{ flex: 1 }}>
          <Text style={styles.text2}>{event?.resource?.note}</Text>
        </View>
        <View>
          <Text style={styles.text1}>{`${startDateStr} - ${endDateStr}`}</Text>
        </View>
      </View>
    );
  };

  return (
    <CommonBottomSheet props={{ ...props }}>
      <View style={styles.mainContainer}>
        {selectedEventList.map((e) => {
          const startDate = new Date(e?.start);
          const endDate = new Date(e?.end);

          const startTime = startDate?.toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          });
          const endTime = endDate?.toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          });

          return renderEventCard(
            e,
            startTime,
            endTime,
            e?.resource?.eventStartDate,
            e?.resource?.eventEndDate
          );
        })}
      </View>
    </CommonBottomSheet>
  );
}
