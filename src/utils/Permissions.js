// import { Camera } from "expo-camera";
// // import * as Location from "expo-location";
// import { Alert, Linking } from "react-native";

// export const PERMISSIONS = {
//   CAMERA: "camera",
//   // LOCATION: "location",
// };

// // Function to open device settings
// const openAppSettings = () => {
//   Alert.alert(
//     "Permission Required",
//     "Please enable the required permissions in Settings.",
//     [
//       { text: "Cancel", style: "cancel" },
//       { text: "Open Settings", onPress: () => Linking.openSettings() },
//     ]
//   );
// };

// // Function to request location permission
// // export const requestPermission = async (permissionType) => {
// //   try {
// //     let { status } = await Location.requestForegroundPermissionsAsync();

// //     if (status !== "granted") {
// //       openAppSettings();
// //     }

// //     return status === "granted";
// //   } catch (error) {
// //     console.log("Error asking for permission:", JSON.stringify(error));
// //     return false;
// //   }
// // };

// // Function to request default permissions
// export const requestDefaultPermissions = async () => {
//   // const permissions = [PERMISSIONS.CAMERA, PERMISSIONS.LOCATION];
//   const permissions = [PERMISSIONS.CAMERA];
//   const results = {};

//   for (const permission of permissions) {
//     let granted = false;

//     switch (permission) {
//       case PERMISSIONS.CAMERA:
//         const cameraPermission = await Camera.requestCameraPermissionsAsync();
//         if (!cameraPermission.granted) {
//           openAppSettings();
//         }
//         granted = cameraPermission.granted;
//         break;

//       default:
//         // granted = await requestPermission(permission);
//         granted = false;
//         break;
//     }

//     results[permission] = granted;
//   }

//   return results;
// };
