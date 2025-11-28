import React from "react";
import { View, Text } from "react-native";
import { styles } from "./style";

export default function Notes({ notes }) {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const day = String(date.getDate()).padStart(2, "0"); // Ensures two digits for the day
    const month = String(date.getMonth() + 1).padStart(2, "0"); // Months are 0-based
    const year = date.getFullYear();
    return `${day}-${month}-${year}`;
  };

  return (
    <View style={styles.container}>
      <Text style={styles.headerText}>All Notes</Text>
      <View style={styles.notesList}>
        {notes?.map((note) => (
          <View key={note.id} style={styles.noteCard}>
            <Text style={styles.subHeadingText}>{note?.title}</Text>
            <View style={styles.row}>
              <View style={styles.column}>
                <Text style={styles.titleText}>Note ID</Text>
                <Text style={styles.subtitleText}>{note?.id}</Text>
              </View>
              <View style={styles.column}>
                <Text style={styles.titleText}>Note Type</Text>
                <Text style={styles.subtitleText}>{note?.type}</Text>
              </View>
            </View>
            <View style={styles.row}>
              <View style={styles.column}>
                <Text style={styles.titleText}>Note Start Date</Text>
                <Text style={styles.subtitleText}>
                  {formatDate(note?.startDate)}
                </Text>
              </View>
              <View style={styles.column}>
                <Text style={styles.titleText}>Note End Date</Text>
                <Text style={styles.subtitleText}>
                  {formatDate(note?.endDate)}
                </Text>
              </View>
            </View>
            <View>
              <Text style={styles.titleText}>Note</Text>
              <Text style={styles.subtitleText}>{note?.remarks}</Text>
            </View>
          </View>
        ))}
      </View>
    </View>
  );
}
