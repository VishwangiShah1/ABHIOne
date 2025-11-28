// import React from "react";
// import { View, StyleSheet, Alert, KeyboardAvoidingView, Platform, TouchableOpacity } from "react-native";
// import { WebView } from "react-native-webview";
// import { SafeAreaView } from "react-native-safe-area-context";
// import { StatusBar } from "expo-status-bar";
// import Header from "../Header/Header";
// import { styles } from "./style";
// import DOWNLOAD_ICON from "../../assets/AllQuotes/downloadIcon.svg";
// import * as FileSystem from "expo-file-system";
// import * as Sharing from "expo-sharing";

// const WebViewScreen = ({ route, navigation }) => {
//   const { url } = route.params;

//   const handleBackNavigation = () => {
//     navigation.goBack();
//   };

//   if (!url) {
//     Alert.alert("Error", "No URL provided.");
//     navigation.goBack();
//     return null;
//   }

//   const handleDownload = async () => {
//     try {
//       const fileName = url.split("/").pop(); 
//       const fileUri = `${FileSystem.documentDirectory}${fileName}`;
      
//       const { uri } = await FileSystem.downloadAsync(url, fileUri);
//       Alert.alert("Download Complete", "File downloaded successfully.");
      
//       if (await Sharing.isAvailableAsync()) {
//         await Sharing.shareAsync(uri);
//       } else {
//         Alert.alert("Sharing not available", "File saved to: " + uri);
//       }
//     } catch (error) {
//       console.error("Error downloading file:", error);
//       Alert.alert("Download Error", "An error occurred while downloading the file.");
//     }
//   };

//   return (
//     <KeyboardAvoidingView
//       style={{ flex: 1 }}
//       behavior={Platform.OS === "ios" ? "padding" : "height"}
//     >
//       <View style={{ backgroundColor: "#fff", flex: 1 }}>
//         <SafeAreaView style={styles.safeAreaView}>
//           <Header
//             title={"Brochure"}
//             onPress={handleBackNavigation}
//             rightButton={
//               <TouchableOpacity
//                 style={styles.downloadButton}
//                 onPress={handleDownload}
//               >
//                 {/* <DOWNLOAD_ICON /> */}
//                 <DOWNLOAD_ICON fill={"red"} width={54} height={34} />
//               </TouchableOpacity>
//             }
//           />
//           <StatusBar style="dark" />
//           <WebView source={{ uri: url }} style={{ flex: 1 }} />
//         </SafeAreaView>
//       </View>
//     </KeyboardAvoidingView>
//   );
// };


// export default WebViewScreen;
