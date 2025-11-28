// import AsyncStorage from "@react-native-async-storage/async-storage";
// import { useIsFocused, useNavigation } from "@react-navigation/native";
// import React, { useEffect, useRef, useState } from "react";
// import {
//   Animated,
//   FlatList,
//   Image,
//   StyleSheet,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   View,
// } from "react-native";
// import { AgentCodeDataVar, AgentCodeState } from "../../apollo/GlobalState";
// import bell from "../assets/Dashboard/AbhiBell.png";
// import Dropdown from "../assets/Dashboard/AbhiDropdown.png";
// import AbhiId from "../assets/Dashboard/AbhiId.png";
// import searchIcon from "../assets/Dashboard/AbhiSearch.png";
// import icon from "../assets/Dashboard/AbhiSeller.png";
// import {
//   default as Explore,
//   default as exploreMore,
// } from "../assets/Dashboard/ExploreMorebtn.png";
// import Plus from "../assets/Dashboard/PlusIcon.png";
// import RaiseATicket from "../assets/Dashboard/RaiseATicket.png";
// import noise from "../assets/Dashboard/noiseIcon.png";
// import notes from "../assets/Dashboard/notesIcon.png";
// import pharmacy from "../assets/Dashboard/pharmacy.png";
// import { fetchNotificationList } from "../pages/AllNotificationsModule/apis";
// import UpdateAlert from "../pages/ExpoOTAUpdate/Expo_OTA_Update";
// import { moderateScale, scale, verticalScale } from "../res/scaling-utils";
// import { fontStyle } from "../res/theme/fonts";
// import AllTasks2 from "./DashboardComponent/ALL_TASKS/AllTasks2";
// import AllTasks from "./DashboardComponent/AllTasks";
// import DHA_HR_Portfolio from "./DashboardComponent/DHA_HR_Portfolio/DHA_HR_Portfolio";
// import ImportantTask from "./DashboardComponent/ImportantTask";
// import KnowledgeCenter from "./DashboardComponent/KnowledgeCenter/KnowledgeCenter";
// import LatestFromAbhiSlides from "./DashboardComponent/LatestFromAbhiSlides";
// import ParticipateInChallengeTo from "./DashboardComponent/ParticipateInChallenge/ParticipateInChallengeTo";
// import PerformanceOverview from "./DashboardComponent/PerformanceOverview";
// import TopSellingProduct from "./DashboardComponent/TopSellingProduct/TopSellingProduct";
// import Loader from "./Loader";
// import { getAgentProfileDetails } from "./ProfileComponents/ProfileApiModule/profileApiService";
// import ProfileModal from "./ProfileComponents/ProfileTopViewModal/index";
// export default function Dashboard() {
//   const data = [
//     {
//       id: "1",
//       title: "Noise partnership",
//       desc: "Partner with us to silence noise and \ncreate peaceful communities \nworldwide.",
//       icon: noise,
//     },
//     {
//       id: "2",
//       title: "Pharmacy partnership",
//       desc: "Partner with us to silence noise and \ncreate peaceful communities \nworldwide.",
//       icon: pharmacy,
//       exploreMore: exploreMore,
//     },
//     {
//       id: "3",
//       title: "New plan",
//       desc: "Partner with us to silence noise and \ncreate peaceful communities \nworldwide.",
//       icon: notes,
//       exploreMore: exploreMore,
//     },
//     {
//       id: "4",
//       title: "ABHA ID",
//       desc: "Partner with us to silence noise and \ncreate peaceful communities \nworldwide.",
//       icon: AbhiId,
//     },
//   ];
//   const [activeButton, setActiveButton] = useState("RaiseATicket");
//   const scrollY = useRef(new Animated.Value(0)).current;
//   const navigation = useNavigation();
//   const [isprofileModalVisible, setIsProfileModalVisible] = useState(false);
//   const [agentDetails, setAgentDetails] = useState(null);
//   const [unreadNotificationsCount, setUnreadNotificationsCount] = useState(0);
//   const isFocused = useIsFocused();
//   const [isLoading, setIsLoading] = useState(false);

//   const showProfileModal = () => {
//     setIsProfileModalVisible(!isprofileModalVisible);
//   };

//   useEffect(() => {
//     const fetchAgentDetails = async () => {
//       try {
//         setIsLoading(true);
//         const response = await getAgentProfileDetails(AgentCodeState());
//         AgentCodeDataVar({ ...AgentCodeDataVar(), ...response });
//         AsyncStorage.setItem(
//           "AgentFirstName",
//           response?.firstName.split(" ")[0]
//         );
//         setAgentDetails({
//           firstName: response?.firstName || "User",
//           lastName: response?.lastName || "",
//           agentCode: response?.agentCode || "",
//         });
//       } catch (error) {
//         console.error("Error fetching agent details:", error);
//       } finally {
//         setIsLoading(false);
//       }
//     };

//     fetchAgentDetails();
//   }, []);

//   useEffect(() => {
//     const fetchNotifications = async () => {
//       setIsLoading(true);
//       const response = await fetchNotificationList();
//       const unreadNotificationsCount = response.filter(
//         (notification) => notification.isRead === false
//       ).length;
//       console.log("unreadNotificationsCount", unreadNotificationsCount);
//       setUnreadNotificationsCount(unreadNotificationsCount);
//       setIsLoading(false);
//     };
//     if (isFocused) {
//       fetchNotifications();
//       // Reset scrollY animation to show the header
//       Animated.timing(scrollY, {
//         toValue: 0,
//         duration: 300,
//         useNativeDriver: true,
//       }).start();
//     }
//   }, [isFocused]);

//   const getInitials = (firstName, lastName) => {
//     const firstInitial = firstName?.charAt(0).toUpperCase() || "";
//     const lastInitial = lastName?.charAt(0).toUpperCase() || "";
//     return `${firstInitial}${lastInitial}`;
//   };

//   // const fullName =
//   //   agentDetails?.firstName && agentDetails?.lastName
//   //     ? `${agentDetails.firstName} ${agentDetails.lastName}`
//   //     : "Ajay";

//   const NameInitials = getInitials(
//     agentDetails?.firstName,
//     agentDetails?.lastName
//   );

//   const handleButtonClick = (buttonName, screenName) => {
//     const sourcePage = "Dashboard";
//     setActiveButton(buttonName);
//     if (screenName === "UpdateLeads") {
//       navigation.navigate(screenName, {
//         sourcePage,
//       });
//     } else {
//       navigation.navigate(screenName);
//     }
//   };

//   // Hide and show animation of the header
//   const translateY = scrollY.interpolate({
//     inputRange: [0, 220],
//     outputRange: [0, -220],
//     extrapolate: "clamp",
//   });

//   return (
//     <>
//       <Animated.View
//         style={[
//           styles.maincontainer,
//           {
//             transform: [{ translateY }],
//           },
//         ]}
//       >
//         <View
//           style={{
//             position: "absolute",
//             backgroundColor: "#f2f2f2",
//             top: 0,
//             left: 0,
//             right: 0,
//             zIndex: 100,
//             gap: 14,
//           }}
//         >
//           <UpdateAlert />
//           <View style={styles.MainChild1}>
//             <Text style={styles.salutationText}>
//               Good morning,{"\n"}
//               {agentDetails?.firstName}
//             </Text>
//             <View style={styles.mainChild2}>
//               <TouchableOpacity
//                 style={styles.touchableDropdown}
//                 // here we were use to set the open modal state as true for PaymentLinkBottomSheet or Payment Type
//                 // onPress={() => navigation.navigate("CustomerProfile")}
//                 onPress={showProfileModal}
//               >
//                 <Image source={icon} style={styles.sellerIcon} />
//                 <Text style={styles.as}>{NameInitials}</Text>
//                 <Image
//                   source={Dropdown}
//                   style={styles.Dropdown}
//                   resizeMode="contain"
//                 />
//               </TouchableOpacity>
//               <TouchableOpacity
//                 style={styles.notificationContainer}
//                 onPress={() => navigation.navigate("NotificationPage")}
//               >
//                 {unreadNotificationsCount > 0 && (
//                   <View style={styles.notificationNum}>
//                     <Text style={styles.notificationText}>
//                       {unreadNotificationsCount}
//                     </Text>
//                   </View>
//                 )}

//                 <Image source={bell} style={styles.notificationBell} />
//               </TouchableOpacity>
//             </View>
//           </View>

//           <View style={styles.btnContainer}>
//             {/* <TouchableOpacity
//               style={[styles.raiseATicket, { opacity: 0.5 }]}
//               onPress={() => navigation.navigate("RaiseTicket")}
//               disabled={true}
//             >
//               <Image
//                 source={RaiseATicket}
//                 style={[styles.RaiseATicketIcon, { tintColor: "#C7222A" }]}
//               />
//               <Text
//                 style={[
//                   styles.RaiseATicketFont,
//                   {
//                     color: "#C7222A",
//                   },
//                 ]}
//               >
//                 Raise a Ticket
//               </Text>
//             </TouchableOpacity> */}

//             <TouchableOpacity
//               style={[styles.raiseATicket, { backgroundColor: "#C7222A" }]}
//               onPress={() => handleButtonClick("GetQuote", "GetQuotes")}
//             >
//               <Image source={Plus} style={styles.RaiseATicketIcon} />
//               <Text style={[styles.RaiseATicketFont]}>Get Quote</Text>
//             </TouchableOpacity>

//             <TouchableOpacity
//               style={[styles.raiseATicket, { backgroundColor: "#C7222A" }]}
//               // onPress={() => handleButtonClick("CreateLead", "AllQuotes")}
//               onPress={() => handleButtonClick("CreateLead", "UpdateLeads")}
//             >
//               <Image source={Plus} style={styles.RaiseATicketIcon} />
//               <Text style={[styles.RaiseATicketFont]}>Create Lead</Text>
//             </TouchableOpacity>
//           </View>

//           <View style={{ height: 56, paddingTop: 16 }}>
//             <View style={styles.searchContainer}>
//               <Image source={searchIcon} style={styles.searchIcon} />
//               <TextInput
//                 placeholder="Search here.."
//                 style={styles.searchHere}
//               />
//             </View>
//           </View>
//         </View>
//       </Animated.View>

//       {isLoading ? (
//         <Loader loading={isLoading} text="Loading..." />
//       ) : (
//         <Animated.ScrollView
//           showsVerticalScrollIndicator={false}
//           scrollEventThrottle={16}
//           onScroll={Animated.event(
//             [{ nativeEvent: { contentOffset: { y: scrollY } } }],
//             { useNativeDriver: true }
//           )}
//           contentContainerStyle={{ paddingTop: 180 }}
//         >
//           <View style={{ gap: 40 }}>
//             <ImportantTask />
//             <View
//               // colors={["#FFF5EC", "#FFFFFF"]}

//               style={{
//                 borderColor: "red",
//                 gap: 32,
//                 // paddingHorizontal: 16,
//                 paddingBottom: 24,
//                 // marginTop: 23,
//                 // borderWidth:1,
//                 // backgroundColor: "#F7F7F7",
//               }}
//             >
//               <View style={styles.headerContainer}>
//                 <View style={styles.titleContainer}>
//                   <Text style={fontStyle.subHeading}>Latest from ABHI</Text>
//                 </View>
//                 <View style={styles.exploreContainer}>
//                   <Text style={styles.exploreText}>Explore More</Text>
//                   <Image
//                     source={Explore}
//                     style={styles.exploreIcon}
//                     resizeMode="contain"
//                   />
//                 </View>
//               </View>
//               <FlatList
//                 data={data}
//                 keyExtractor={(item) => item.id}
//                 renderItem={({ item }) => (
//                   <LatestFromAbhiSlides
//                     icon={item.icon}
//                     exploreMore={item.exploreMore}
//                     title={item.title}
//                     desc={item.desc}
//                   />
//                 )}
//                 horizontal={true}
//                 ItemSeparatorComponent={() => <View style={{ width: 17 }} />}
//                 showsHorizontalScrollIndicator={false}
//               />
//             </View>

//             <View
//               style={{
//                 // borderWidth: 1,
//                 // borderColor:"red",
//                 // paddingHorizontal: 22,
//                 // paddingVertical: 16,
//                 // backgroundColor: "#fff",
//                 gap: 12,
//                 // height:900
//               }}
//             >
//               <PerformanceOverview />
//             </View>
//             <AllTasks />
//             <AllTasks2 />
//             <KnowledgeCenter />
//             <TopSellingProduct />
//             <DHA_HR_Portfolio />
//             <ParticipateInChallengeTo />
//           </View>
//         </Animated.ScrollView>
//       )}
//       {/* Profile Modal */}
//       <ProfileModal
//         isVisible={isprofileModalVisible}
//         toggleModal={showProfileModal}
//       />
//     </>
//   );
// }

// const styles = StyleSheet.create({
//   maincontainer: {
//     // borderWidth: 1,
//     flexDirection: "column",
//     gap: 12,
//     display: "flex",
//     // marginBottom: 23,
//     elevation: 4,
//     zIndex: 100,
//   },
//   MainChild1: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     alignItems: "center",
//   },
//   salutationText: {
//     fontSize: 22,
//     fontWeight: "600",
//     lineHeight: 24.2,
//     color: "#000",
//     alignItems: "center",
//   },
//   mainChild2: {
//     flexDirection: "row",
//     gap: 23,
//     // paddingVertical: 8,
//     paddingHorizontal: 4,
//     // borderWidth:1,
//   },
//   touchableDropdown: {
//     flexDirection: "row",
//     alignItems: "center",
//     justifyContent: "center",
//     gap: 6,
//     backgroundColor: "#FFE7E5",
//     borderRadius: 24,
//     paddingHorizontal: 12,
//     paddingVertical: 8,
//   },
//   sellerIcon: {
//     height: 14,
//     width: 14,
//   },
//   as: {
//     fontSize: 12.44,
//     lineHeight: 13.69,
//     fontWeight: "500",
//     alignSelf: "center",
//     color: "#C7222A",
//   },
//   Dropdown: {
//     // borderWidth: 1,
//     color: "#C7222A",
//     width: 10,
//     paddingRight: 2,
//   },
//   notificationNum: {
//     position: "absolute",
//     zIndex: 1,
//     height: moderateScale(18),
//     width: moderateScale(18),
//     padding: moderateScale(1),
//     backgroundColor: "#C7222A",
//     top: -2,
//     right: scale(-6),
//     borderRadius: moderateScale(16),
//     alignSelf: "center",
//     alignItems: "center",
//     justifyContent: "center",
//   },
//   notificationBell: {
//     height: moderateScale(20),
//     width: moderateScale(20),
//   },
//   notificationText: {
//     fontSize: moderateScale(10),
//     fontWeight: "600",
//     lineHeight: verticalScale(12),
//     color: "#FFF",
//   },
//   notificationContainer: {
//     alignItems: "center",
//     justifyContent: "center",
//   },
//   btnContainer: {
//     flexDirection: "row",
//     gap: 8,
//     alignItems: "center",
//     justifyContent: "center",
//   },
//   raiseATicket: {
//     flex: 1,
//     backgroundColor: "#FFF",
//     flexDirection: "row",
//     // borderWidth: 1,
//     // width: 107,
//     // height: 32,
//     alignItems: "center",
//     justifyContent: "center",
//     gap: 2,
//     paddingVertical: 8,
//     paddingHorizontal: 11,
//     borderRadius: 8,
//   },
//   RaiseATicketIcon: {
//     height: 12.8,
//     width: 12.8,
//     tintColor: "#FFF",
//   },
//   RaiseATicketFont: {
//     fontSize: 13,
//     lineHeight: 16,
//     fontWeight: "500",
//     alignSelf: "center",
//     color: "#FFF",
//   },

//   activeButton: {
//     backgroundColor: "#FFF",
//     // borderColor: "#C7222A",
//   },
//   activeText: {
//     color: "#C7222A",
//   },
//   activeIcon: {
//     tintColor: "#C7222A",
//   },
//   searchContainer: {
//     // height: 56,
//     paddingHorizontal: 12,
//     // paddingVertical:8,
//     borderWidth: 1,
//     borderColor: "#E6E6E6",
//     borderRadius: 20,
//     flexDirection: "row",
//     alignItems: "center",
//     backgroundColor: "#FAFAFA",
//     gap: 8,

//     shadowColor: "#5680B3",
//     shadowOffset: { width: 2, height: 2 },
//     shadowOpacity: 0.12,
//     shadowRadius: 5,
//     elevation: 5,
//   },
//   searchIcon: {
//     width: 17.5,
//     height: 17.5,
//   },
//   searchHere: {
//     flex: 1,
//     fontSize: 12,
//     paddingLeft: 0,
//     paddingHorizontal: 12,
//     paddingVertical: 8,
//   },

//   headerContainer: {
//     flexDirection: "row",
//     alignItems: "center",
//     gap: 12,
//     // top: 18,
//     paddingTop: 18,
//   },
//   titleContainer: {
//     // borderWidth: 1,
//     width: "62%",
//     height: "100%",
//   },
//   titleText: {
//     fontSize: 22,
//     lineHeight: 28,
//     fontWeight: "600",
//   },
//   exploreContainer: {
//     // borderWidth: 1,
//     width: "34%",

//     flexDirection: "row",
//     justifyContent: "space-around",
//     alignItems: "center",
//   },
//   exploreText: {
//     fontSize: 14,
//     lineHeight: 24,
//     fontWeight: "400",
//     color: "#C7222A",
//   },
//   exploreIcon: {
//     width: 6.67,
//     width: 4.3,
//   },
// });
