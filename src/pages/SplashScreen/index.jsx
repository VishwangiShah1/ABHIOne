import Constants from "expo-constants";
import React, { useEffect, useRef, useState } from "react";
import {
  Animated,
  Dimensions,
  Image,
  Platform,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Button } from "react-native-paper";
import ABHI_LOGO from "../../assets/SplashScreen/ABHI_LOGO.svg";
import BGC_OVERLAY from "../../assets/SplashScreen/BackgroundOverlay2.svg";
import Carousel1 from "../../assets/SplashScreen/Carousel1.svg";
import Carousel2 from "../../assets/SplashScreen/Carousel2.svg";
import Carousel3 from "../../assets/SplashScreen/Carousel3.svg";
import Carousel4 from "../../assets/SplashScreen/Carousel4.svg";
import Carousel5 from "../../assets/SplashScreen/Carousel5.svg";
import { moderateScale, scale, verticalScale } from "../../res/scaling-utils";
import { styles } from "./style";
import { PanResponder } from "react-native";

const { height: SCREEN_HEIGHT } = Dimensions.get("window");

export default function SplashScreen({ navigation }) {
  const panResponder = useRef(null);
  // const carouselTranslateX = useRef(new Animated.Value(0)).current;

  panResponder.current = PanResponder.create({
    onStartShouldSetPanResponder: () => true,
    onMoveShouldSetPanResponder: (_, gestureState) => {
      return Math.abs(gestureState.dx) > 10;
    },
    onPanResponderRelease: (_, gestureState) => {
      if (gestureState.dx > 50) {
        if (activeIndex > 0) {
          setActiveIndex((prev) => prev - 1);
          resetCarouselInterval();
        }
      } else if (gestureState.dx < -50) {
        if (activeIndex < carouselData.length - 1) {
          setActiveIndex((prev) => prev + 1);
          resetCarouselInterval();
        }
      }
    },
  });

  //Logo
  const positionTop = useRef(
    new Animated.Value(
      Platform.OS === "ios" ? verticalScale(330) : verticalScale(310)
    )
  ).current;
  const positionLeft = useRef(new Animated.Value(scale(96))).current;
  const logoSize = useRef(new Animated.Value(moderateScale(168))).current;

  //Footer
  const [activeIndex, setActiveIndex] = useState(0);
  const footerOpacity = useRef(new Animated.Value(0)).current;
  const footerTranslateY = useRef(
    new Animated.Value(verticalScale(40))
  ).current;

  //Carousel
  const carouselOpacity = useRef(new Animated.Value(0)).current;
  const carouselTranslateY = useRef(new Animated.Value(SCREEN_HEIGHT)).current;
  const carouselImageWidth = useRef(
    new Animated.Value(moderateScale(137))
  ).current;
  const carouselImageHeight = useRef(
    new Animated.Value(moderateScale(145))
  ).current;
  const carouselLiftTranslateY = useRef(new Animated.Value(0)).current;
  const carouselFadeOpacity = useRef(new Animated.Value(1)).current;

  const carouselData = [
    {
      image: <Carousel1 width="100%" height="100%" />,
      heading:
        "One powerful app to sell better, serve smarter, and grow faster.",
      subHeading: "",
    },
    {
      image: <Carousel2 width="100%" height="100%" />,
      heading: "Create Quote >> Share >> Convert",
      subHeading:
        "Generate personalized quotes, share plans, and issue policies—all on the go.",
    },
    {
      image: <Carousel3 width="100%" height="100%" />,
      heading: "Smarter Lead Management",
      subHeading:
        "View, track, and assign multiple leads in real-time. Never miss a conversion opportunity.",
    },
    {
      image: <Carousel4 width="100%" height="100%" />,
      heading: "Track Your Earnings",
      subHeading:
        "View commission statements, performance dashboards, and payout reports.",
    },
    {
      image: <Carousel5 width="100%" height="100%" />,
      heading: "Support Customers, Close Faster",
      subHeading:
        "Handle renewals, endorsements, and claims effortlessly. Get instant updates for every key task.",
    },
  ];

  const carouselIntervalRef = useRef(null);

  const startCarouselInterval = () => {
    if (carouselIntervalRef.current) return; // Already started

    carouselIntervalRef.current = setInterval(() => {
      Animated.timing(carouselFadeOpacity, {
        toValue: 0,
        duration: 1000,
        useNativeDriver: true,
      }).start(() => {
        // After fade out, update index
        setActiveIndex((prev) => {
          const nextIndex = (prev + 1) % carouselData.length;

          // Immediately fade in the next one
          carouselFadeOpacity.setValue(0); // Ensure it's 0
          Animated.timing(carouselFadeOpacity, {
            toValue: 1,
            duration: 1000,
            useNativeDriver: true,
          }).start();

          return nextIndex;
        });
      });
    }, 4000);
  };

  // Optional: Cleanup on unmount
  useEffect(() => {
    return () => {
      if (carouselIntervalRef.current) {
        clearInterval(carouselIntervalRef.current);
      }
    };
  }, []);

  const resetCarouselInterval = () => {
    if (carouselIntervalRef.current) {
      clearInterval(carouselIntervalRef.current);
      carouselIntervalRef.current = null;
    }
    startCarouselInterval(); // restart after clearing
  };

  const animateCarouselImageSize = () => {
    // Reset size to small before expanding
    carouselImageWidth.setValue(moderateScale(137));
    carouselImageHeight.setValue(moderateScale(145));
    carouselLiftTranslateY.setValue(0);

    // Animate to expanded size
    Animated.parallel([
      Animated.timing(carouselImageWidth, {
        toValue: moderateScale(175),
        duration: 700,
        useNativeDriver: false,
      }),
      Animated.timing(carouselImageHeight, {
        toValue: moderateScale(185),
        duration: 700,
        useNativeDriver: false,
      }),
      Animated.timing(carouselLiftTranslateY, {
        toValue: -verticalScale(30),
        duration: 700,
        useNativeDriver: true,
      }),
    ]).start();
  };

  useEffect(() => {
    animateCarouselImageSize();
  }, [activeIndex]);

  const animateFooterIn = () => {
    Animated.parallel([
      Animated.timing(footerOpacity, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }),
      Animated.timing(footerTranslateY, {
        toValue: 0,
        duration: 500,
        useNativeDriver: true,
      }),
      Animated.timing(carouselOpacity, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }),
      Animated.timing(carouselTranslateY, {
        toValue: 0,
        duration: 1500,
        useNativeDriver: true,
      }),
    ]).start(() => {
      animateCarouselImageSize(); //For 1st carousel image
      startCarouselInterval();
    });
  };

  const duration = 1000;

  const animateLogo = () => {
    // Reset to initial values
    positionTop.setValue(
      Platform.OS === "ios" ? verticalScale(330) : verticalScale(310)
    );
    positionLeft.setValue(scale(96));
    logoSize.setValue(moderateScale(168));
    footerOpacity.setValue(0);
    footerTranslateY.setValue(verticalScale(40));
    carouselOpacity.setValue(0);
    carouselTranslateY.setValue(SCREEN_HEIGHT);
    carouselImageWidth.setValue(moderateScale(137));
    carouselImageHeight.setValue(moderateScale(145));
    carouselLiftTranslateY.setValue(0);

    setActiveIndex(0);

    // Start the animation
    Animated.parallel([
      Animated.timing(positionTop, {
        toValue: Platform.OS === "ios" ? verticalScale(84) : verticalScale(78),
        duration: duration,
        useNativeDriver: false,
      }),
      Animated.timing(positionLeft, {
        toValue: scale(136),
        duration: duration,
        useNativeDriver: false,
      }),
      Animated.timing(logoSize, {
        toValue: moderateScale(98),
        duration: duration,
        useNativeDriver: false,
      }),
    ]).start(() => {
      animateFooterIn();
    });
  };

  // Run once on mount
  useEffect(() => {
    setTimeout(() => {
      animateLogo();
    }, 1000);
  }, []);

  const appVersion = Constants.expoConfig.version;

  return (
    <View style={styles.safeAreaView}>
      <View style={{ flex: 1 }}>
        <BGC_OVERLAY />
      </View>
      {/* LOGO ANIMATION*/}
      <Animated.View
        style={{
          zIndex: 1,
          position: "absolute",
          top: positionTop,
          left: positionLeft,
        }}
      >
        <Animated.View
          style={{
            width: logoSize,
            height: logoSize,
          }}
        >
          <ABHI_LOGO width="100%" height="100%" />
        </Animated.View>
      </Animated.View>

      <Animated.View
        style={{
          position: "absolute",
          top: SCREEN_HEIGHT / 2 - verticalScale(130),
          width: "100%",
          alignItems: "center",
          opacity: carouselOpacity,
          transform: [
            { translateY: carouselTranslateY }, // for fade-in
            { translateY: carouselLiftTranslateY }, // for lift-up on image expand
          ],
        }}
        {...(panResponder.current && panResponder.current.panHandlers)}
      >
        <Animated.View
          style={{
            opacity: carouselFadeOpacity,
            alignItems: "center",
          }}
        >
          {/* Image */}
          <Animated.View
            style={{
              width: carouselImageWidth,
              height: carouselImageHeight,
            }}
          >
            {carouselData[activeIndex].image}
          </Animated.View>

          {/* Text */}
          <View
            style={{
              marginTop:
                activeIndex === carouselData.length - 1
                  ? verticalScale(10)
                  : verticalScale(20),
              paddingHorizontal: scale(16),
              gap: verticalScale(16),
            }}
          >
            <Text
              style={{
                fontSize: moderateScale(30),
                lineHeight: verticalScale(38),
                fontWeight: "600",
                textAlign: "center",
                paddingHorizontal: scale(16),
              }}
            >
              {carouselData[activeIndex].heading}
            </Text>
            <Text
              style={{
                color: "#4C4C4C",
                fontSize: moderateScale(12),
                lineHeight: verticalScale(17),
                fontWeight: "400",
                textAlign: "center",
                paddingHorizontal: scale(16),
              }}
            >
              {carouselData[activeIndex].subHeading}
            </Text>
            {activeIndex === carouselData.length - 1 && (
              <Button
                mode="contained"
                buttonColor="#C7222A"
                onPress={() => navigation.replace("Login")}
                style={styles.button}
                labelStyle={styles.buttonLabel}
                // disabled={true}
              >
                Continue
              </Button>
            )}
          </View>
        </Animated.View>
      </Animated.View>

      {/* Footer ANIMATION */}
      <Animated.View
        style={{
          position: "absolute",
          width: "100%",
          bottom: 0,
          opacity: footerOpacity,
          transform: [{ translateY: footerTranslateY }],
        }}
      >
        {/* Footer & Shield together */}
        <View
          style={{
            width: "100%",
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            paddingHorizontal: scale(16),
            marginBottom: verticalScale(76),
          }}
        >
          {/* Carousel Indicator */}
          <View
            style={{
              flexDirection: "row",
              gap: scale(4),
              alignItems: "center",
            }}
          >
            {carouselData.map((item, index) => {
              const isActive = index === activeIndex;
              return (
                <TouchableOpacity
                  key={index}
                  onPress={() => {
                    setActiveIndex(index);
                    resetCarouselInterval(); // 👈 resets interval on manual click
                  }}
                  style={{
                    width: isActive ? moderateScale(12) : moderateScale(8),
                    height: isActive ? moderateScale(12) : moderateScale(8),
                    borderRadius: scale(6),
                    backgroundColor: isActive ? "#cc2035" : "#e4e4e4",
                  }}
                />
              );
            })}
          </View>

          {/* Skip Text */}
          {activeIndex !== carouselData.length - 1 && (
            <TouchableOpacity>
              <Text
                style={{
                  color: "#797979",
                  fontSize: moderateScale(12),
                  lineHeight: verticalScale(17),
                  fontWeight: "600",
                }}
                onPress={() => navigation.replace("Login")}
              >
                SKIP
              </Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Shield View */}
        <View
          style={{
            justifyContent: "center",
            alignItems: "center",
            bottom: verticalScale(20),
            paddingHorizontal: scale(16),
          }}
        >
          <View
            style={{
              position: "absolute",
              justifyContent: "center",
              alignItems: "center",
              bottom: verticalScale(-25),
            }}
          >
            <Image
              source={require("../../assets/SplashScreen/SHIELD.gif")}
              style={{ width: moderateScale(124), height: moderateScale(124) }}
            />
          </View>
          <Text
            style={{
              color: "#4C4C4C",
              fontSize: moderateScale(14),
              lineHeight: verticalScale(17),
              fontWeight: "400",
            }}
          >
            App Version {appVersion}
          </Text>
        </View>
      </Animated.View>

      {/* <IconButton
        icon="refresh"
        size={24}
        onPress={animateLogo}
        style={{
          position: "absolute",
          bottom: verticalScale(150),
          //   right: scale(20),
          backgroundColor: "#cc2035",
        }}
        iconColor="#fff"
      /> */}
    </View>
  );
}
