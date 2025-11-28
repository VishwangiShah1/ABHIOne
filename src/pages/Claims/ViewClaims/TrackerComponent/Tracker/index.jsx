import React, { useEffect, useRef } from "react";
import { View, Text, Animated } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { moderateScale } from "react-native-size-matters";
import { styles } from "./style";

export default function Tracker({ trackerData, claimStatus }) {
  const animatedValues = useRef(
    trackerData.map(() => ({
      dot: new Animated.Value(0),
      line: new Animated.Value(0),
      info: new Animated.Value(0),
      text: new Animated.Value(0),
    }))
  ).current;

  function formatDate(dateString) {
    const date = new Date(dateString);
    const day = date.getDate();
    const month = date.toLocaleString("default", { month: "short" });
    const year = date.getFullYear();
    const hours = date.getHours();
    const minutes = date.getMinutes();
    const ampm = hours >= 12 ? "PM" : "AM";
    const formattedHours = hours % 12 || 12;
    const formattedMinutes = minutes < 10 ? `0${minutes}` : minutes;
    const suffix =
      day % 10 === 1 && day !== 11
        ? "st"
        : day % 10 === 2 && day !== 12
        ? "nd"
        : day % 10 === 3 && day !== 13
        ? "rd"
        : "th";

    return `${day}${suffix} ${month} ${year}, ${formattedHours}:${formattedMinutes} ${ampm}`;
  }

  const getStatusStyle = (status) => {
    if (status.active === "1" && status.colour === "Green")
      return styles.completed;
    if (status.active === "2" && status.colour === "Yellow")
      return styles.active;
    if (status.active === "2" && status.colour === "Red") return styles.error;
    if (status.active === "0" && status.colour === "Grey") return styles.next;
    return styles.default;
  };

  const getTitleTextColor = (status) => {
    if (status.active === "1" && status.colour === "Green")
      return styles.titleCompleted;
    if (status.active === "2" && status.colour === "Yellow")
      return styles.titleActive;
    if (status.active === "2" && status.colour === "Red")
      return styles.titleError;
    if (status.active === "0" && status.colour === "Grey")
      return styles.titleNext;
    return styles.titleDefault;
  };
  useEffect(() => {
    let animations = [];
    trackerData.forEach((_, index) => {
      animations.push(
        Animated.timing(animatedValues[index].dot, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        })
      );

      animations.push(
        Animated.timing(animatedValues[index].info, {
          toValue: 1,
          duration: 0,
          useNativeDriver: true,
        })
      );

      animations.push(
        Animated.timing(animatedValues[index].line, {
          toValue: 1,
          duration: 350,
          useNativeDriver: true,
        })
      );

      animations.push(
        Animated.timing(animatedValues[index].text, {
          toValue: 1,
          duration: 350,
          // delay: 200,
          useNativeDriver: true,
        })
      );
    });

    Animated.sequence(animations).start();
  }, [trackerData]);

  return (
    <View style={styles.container}>
      <View>
        {trackerData?.map((item, index) => {
          const isLastItem = index === trackerData.length - 1;
          const isPending = item.active === "2";
          const showLine = !isLastItem || isPending;

          const animatedText =
            animatedValues[index]?.text || new Animated.Value(0);

          return (
            <View style={styles.itemContainer} key={index}>
              <View style={styles.dotContainer}>
                <Animated.View
                  style={[
                    styles.dot,
                    getStatusStyle(item),
                    {
                      opacity: animatedValues[index].dot,
                    },
                  ]}
                >
                  {item.active === "1" && item.colour === "Green" ? (
                    <MaterialIcons
                      name="check"
                      size={moderateScale(16)}
                      color="white"
                    />
                  ) : item.active === "2" && item.colour === "Red" ? (
                    <MaterialIcons
                      name="close"
                      size={moderateScale(16)}
                      color="white"
                    />
                  ) : (
                    <Text style={styles.dotText}>{index + 1}</Text>
                  )}
                </Animated.View>

                {showLine && (
                  <Animated.View
                    style={[
                      styles.verticalLine,
                      getStatusStyle(item),
                      {
                        transform: [
                          {
                            scaleY: animatedValues[index].line.interpolate({
                              inputRange: [0, 1],
                              outputRange: [0, 1],
                            }),
                          },
                        ],
                        transformOrigin: "top",
                      },
                    ]}
                  />
                )}
              </View>

              <View style={styles.infoContainer}>
                <Animated.Text
                  style={[
                    styles.title,
                    getTitleTextColor(item),
                    {
                      opacity: animatedText,
                      transform: [
                        {
                          translateY: animatedText.interpolate({
                            inputRange: [0, 1],
                            outputRange: [10, 0],
                          }),
                        },
                      ],
                    },
                  ]}
                >
                  {item.title}
                </Animated.Text>
                <Animated.Text
                  style={[
                    styles.date,
                    {
                      opacity: animatedText,
                      transform: [
                        {
                          translateY: animatedText.interpolate({
                            inputRange: [0, 1],
                            outputRange: [10, 0],
                          }),
                        },
                      ],
                    },
                  ]}
                >
                  {formatDate(item.statusDate)}
                </Animated.Text>
              </View>
            </View>
          );
        })}
      </View>

      {Object.keys(claimStatus?.notes || {}).length > 0 ? (
        <View>
          <View style={styles.triangleShape}></View>
          <View style={styles.commentContainer}>
            <Text style={styles.commentText}>{claimStatus?.notes}</Text>
          </View>
        </View>
      ) : null}
    </View>
  );
}
